import React, { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import { Users, Key, UserCheck, UserX, Copy, Plus, Trash2, Search, BarChart3, ArrowLeft, RefreshCw, CheckCircle, XCircle, Clock, MessageSquare, Mail, Eye, EyeOff, Edit3, Save, X, Calendar, Zap, CreditCard } from "lucide-react";

const BG = "#FAF8F3";
const CARD_BG = "#FFFFFF";
const ACCENT = "#047857";
const RED = "#C0392B";
const BORDER = "#111827";

function generateCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    if (i === 4) code += "-";
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function AdminPanel({ session, onHome }) {
  const [tab, setTab] = useState("students");
  const [students, setStudents] = useState([]);
  const [codes, setCodes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [generating, setGenerating] = useState(false);
  const [codeCount, setCodeCount] = useState(1);
  const [trialDays, setTrialDays] = useState(""); 
  const [copiedCode, setCopiedCode] = useState(null);
  const [studentProgress, setStudentProgress] = useState({});
  const [studentXp, setStudentXp] = useState({});
  const [editingXp, setEditingXp] = useState(null); // user_id being edited
  const [xpValue, setXpValue] = useState("");

  const PAGE_SIZE=25;
  const [page,setPage]=useState(0);
  const [query,setQuery]=useState("");
  const [total,setTotal]=useState(0);
  const [summary,setSummary]=useState({students:0,active:0,codes:0,unread:0});
  const [loadError,setLoadError]=useState("");
  const requestId=useRef(0);
  const loadSummary=useCallback(async()=>{
    const count=(table,filter)=>{let q=supabase.from(table).select("id",{count:"exact",head:true});return filter?q.eq(...filter):q;};
    const r=await Promise.all([count("profiles"),count("profiles",["is_active",true]),count("access_codes",["is_used",false]),count("contact_messages",["is_read",false])]);
    if(r.some(x=>x.error)){setLoadError("Não foi possível atualizar as estatísticas.");return;}
    setSummary({students:r[0].count||0,active:r[1].count||0,codes:r[2].count||0,unread:r[3].count||0});
  },[]);
  useEffect(()=>{loadSummary();},[loadSummary]);
  useEffect(()=>{const id=setTimeout(()=>{setPage(0);setQuery(search.trim());},300);return()=>clearTimeout(id);},[search]);
  const loadPage=useCallback(async()=>{
    const request=++requestId.current;setLoading(true);setLoadError("");
    try{
      let table,fields;
      if(tab==="students"){table="profiles";fields="id,user_id,display_name,avatar_url,is_active,expires_at,created_at";}
      if(tab==="codes"){table="access_codes";fields="id,code,is_used,trial_days,created_at,used_by,used_at";}
      if(tab==="messages"){table="contact_messages";fields="id,user_name,user_email,message,is_read,created_at";}
      if(tab==="payments"){table="payments";fields="id,customer_name,customer_email,plan_type,transaction_id,amount,status,created_at";}
      let q=supabase.from(table).select(fields,{count:"exact"}).order("created_at",{ascending:false}).order("id",{ascending:false});
      if(tab==="students"&&query){
        if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(query))q=q.eq("user_id",query);
        else q=q.ilike("display_name","%"+query.replace(/[%_]/g,"")+"%");
      }
      const {data,error,count}=await q.range(page*PAGE_SIZE,page*PAGE_SIZE+PAGE_SIZE-1);
      if(request!==requestId.current)return;
      if(error)throw error;
      setTotal(count||0);
      if(page>0&&count&&page*PAGE_SIZE>=count){setPage(Math.max(0,Math.ceil(count/PAGE_SIZE)-1));return;}
      if(tab==="students"){
        const rows=data||[];const ids=rows.map(r=>r.user_id);
        const [progress,xp]=ids.length?await Promise.all([supabase.rpc("aura_admin_progress",{_users:ids}),supabase.from("user_xp").select("user_id,total_xp,level").in("user_id",ids)]):[{data:[]},{data:[]}];
        if(request!==requestId.current)return;
        if(progress.error||xp.error)throw progress.error||xp.error;
        setStudents(rows);setStudentProgress(Object.fromEntries((progress.data||[]).map(x=>[x.user_id,x])));
        setStudentXp(Object.fromEntries((xp.data||[]).map(x=>[x.user_id,x])));
      }else if(tab==="codes")setCodes(data||[]);
      else if(tab==="messages")setMessages(data||[]);
      else setPayments(data||[]);
    }catch{if(request===requestId.current)setLoadError("Não foi possível carregar esta página. Clique em Atualizar.");}
    finally{if(request===requestId.current)setLoading(false);}
  },[tab,page,query]);
  useEffect(()=>{loadPage();return()=>{requestId.current+=1;};},[loadPage]);
  const refresh=()=>{loadPage();loadSummary();};

  const toggleActive = async (userId, currentStatus) => {
    const updates = { is_active: !currentStatus };
    if (currentStatus) {
      // Deactivating - clear expiry
      updates.expires_at = null;
    }
    const {error}=await supabase.from("profiles").update(updates).eq("user_id",userId);
    if(error){setLoadError("Não foi possível atualizar o aluno.");return;}refresh();
  };

  const removeStudent = async (userId) => {
    if (!confirm("Tem certeza que deseja remover a inscrição deste aluno? Ele perderá o acesso à plataforma.")) return;
    const {error}=await supabase.from("profiles").update({is_active:false,expires_at:null}).eq("user_id",userId);
    if(error){setLoadError("Não foi possível desativar o aluno.");return;}refresh();
  };

  const saveXp = async (userId) => {
    const newXp = parseInt(xpValue);
    if (isNaN(newXp) || newXp < 0) return;
    const {error}=await supabase.rpc("aura_admin_set_xp",{_uid:userId,_xp:newXp});
    if(error){setLoadError("Não foi possível alterar o XP.");return;}
    refresh();
    setEditingXp(null);
    setXpValue("");
  };

  const generateCodes = async (isTrial = false) => {
    setGenerating(true);
    const newCodes = [];
    const days = isTrial && trialDays ? parseInt(trialDays) : null;
    for (let i = 0; i < codeCount; i++) {
      newCodes.push({ 
        code: generateCode(), 
        created_by: session.user.id,
        trial_days: days,
      });
    }
    const {error}=await supabase.from("access_codes").insert(newCodes);
    if(error)setLoadError("Não foi possível gerar códigos.");else{setPage(0);refresh();}
    setGenerating(false);
  };

  const deleteCode = async (id) => {
    const {error}=await supabase.from("access_codes").delete().eq("id",id);
    if(error)setLoadError("Não foi possível excluir o código.");else refresh();
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredStudents=students;
  const activeCount=summary.active,unusedCodes=summary.codes;

  const formatDate = (d) => d ? new Date(d).toLocaleDateString("pt-BR") : "—";
  const isExpired = (expiresAt) => expiresAt && new Date(expiresAt) < new Date();

  const inputStyle = {
    background: "#FFFFFF",
    border: "1px solid #CBD5E1",
    borderRadius: 8,
    padding: "10px 14px",
    color: "#111827",
    fontSize: 13,
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    outline: "none",
  };

  const tabBtn = (label, icon, key) => (
    <button
      onClick={() => {setTab(key);setPage(0);setTotal(0);}}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "10px 20px", borderRadius: 10,
        background: tab === key ? "#00E599" : "#FFFFFF",
        border: "2px solid #111827", boxShadow: tab === key ? "3px 3px 0 #111827" : "none",
        color: "#111827",
        fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
        transition: "all 0.2s",
      }}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="aura-admin" style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 100px", fontFamily: "'Plus Jakarta Sans', sans-serif", animation: "slideIn 0.3s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <button onClick={onHome} style={{ background: "none", border: "none", color: "#555", fontSize: 13, cursor: "pointer", fontFamily: "inherit", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <ArrowLeft size={14} /> Voltar
          </button>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#111827", margin: 0 }}>Painel do Administrador</h1>
        </div>
        <button onClick={refresh} style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 8, padding: "8px 16px", color: "#4B5563", fontSize: 13, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          <RefreshCw size={14} /> Atualizar
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Total de Alunos", value: summary.students, icon: <Users size={18} color={ACCENT} />, color: ACCENT },
          { label: "Alunos Ativos", value: activeCount, icon: <UserCheck size={18} color="#22c55e" />, color: "#047857" },
          { label: "Alunos Inativos", value: summary.students - activeCount, icon: <UserX size={18} color="#ef4444" />, color: "#B91C1C" },
          { label: "Códigos Disponíveis", value: unusedCodes, icon: <Key size={18} color="#f59e0b" />, color: "#92400E" },
        ].map(s => (
          <div key={s.label} className="aura-panel aura-admin-card" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "20px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}15`, border: `1px solid ${s.color}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#111827" }}>{s.value}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        {tabBtn("Alunos", <Users size={14} />, "students")}
        {tabBtn("Códigos de Acesso", <Key size={14} />, "codes")}
        {tabBtn(`Mensagens${summary.unread ? ` (${summary.unread})` : ""}`, <MessageSquare size={14} />, "messages")}
        {tabBtn("Pagamentos", <CreditCard size={14} />, "payments")}
      </div>

      {loadError && <p role="alert" style={{color:"#B91C1C",marginBottom:12}}>{loadError}</p>}
      {loading && tab!=="students" && <p role="status" style={{padding:"12px"}}>Carregando...</p>}
      {/* Students Tab */}
      {tab === "students" && (
        <div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 8, padding: "0 14px" }}>
              <Search size={14} color="#555" />
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Buscar aluno..."
                style={{ ...inputStyle, border: "none", background: "transparent", flex: 1, padding: "12px 0" }}
              />
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: 60, color: "#555" }}>Carregando...</div>
          ) : filteredStudents.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, color: "#555" }}>Nenhum aluno encontrado</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filteredStudents.map(student => {
                const progress=studentProgress[student.user_id]||{};
                const totalModules=progress.total||0;
                const completedModules=progress.completed||0;
                const avgProgress=progress.average||0;
                const xp = studentXp[student.user_id];
                const expired = isExpired(student.expires_at);
                const isEditingThis = editingXp === student.user_id;

                return (
                  <div key={student.user_id} className="aura-panel aura-admin-card" style={{
                    background: CARD_BG,
                    border: `1px solid ${expired ? "rgba(239,68,68,0.3)" : student.is_active ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)"}`,
                    borderRadius: 12,
                    padding: "16px 20px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                      {/* Avatar */}
                      <div style={{
                        width: 40, height: 40, borderRadius: 8,
                        background: student.is_active ? "rgba(16,185,129,0.15)" : "#F3F4F6",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        border: `1px solid ${student.is_active ? "rgba(16,185,129,0.3)" : BORDER}`,
                        flexShrink: 0,
                      }}>
                        {student.avatar_url ? (
                          <img src={student.avatar_url} style={{ width: "100%", height: "100%", borderRadius: 8, objectFit: "cover" }} alt="" />
                        ) : (
                          <Users size={18} color={student.is_active ? ACCENT : "#555"} />
                        )}
                      </div>

                      {/* Info */}
                      <div style={{ flex: 1, minWidth: 150 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{student.display_name || "Sem nome"}</div>
                        <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>
                          {student.user_id}
                        </div>
                      </div>

                      {/* Progress */}
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: 16, fontWeight: 800, color: ACCENT }}>{completedModules}</div>
                          <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase" }}>Completos</div>
                        </div>
                        <div style={{ width: 1, height: 28, background: BORDER }} />
                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: 16, fontWeight: 800, color: "#92400E" }}>{avgProgress}%</div>
                          <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase" }}>Progresso</div>
                        </div>
                      </div>

                      {/* XP display/edit */}
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                        {isEditingThis ? (
                          <>
                            <input
                              value={xpValue}
                              onChange={e => setXpValue(e.target.value)}
                              type="number"
                              min="0"
                              style={{ ...inputStyle, width: 80, padding: "6px 10px", fontSize: 13 }}
                              autoFocus
                              onKeyDown={e => e.key === "Enter" && saveXp(student.user_id)}
                            />
                            <button onClick={() => saveXp(student.user_id)} style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 6, padding: 6, cursor: "pointer", color: ACCENT, display: "flex" }}>
                              <Save size={12} />
                            </button>
                            <button onClick={() => { setEditingXp(null); setXpValue(""); }} style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 6, padding: 6, cursor: "pointer", color: "#4B5563", display: "flex" }}>
                              <X size={12} />
                            </button>
                          </>
                        ) : (
                          <>
                            <div style={{ textAlign: "center" }}>
                              <div style={{ fontSize: 16, fontWeight: 800, color: "#6D28D9" }}>{xp?.total_xp || 0}</div>
                              <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase" }}>XP</div>
                            </div>
                            <button
                              onClick={() => { setEditingXp(student.user_id); setXpValue(String(xp?.total_xp || 0)); }}
                              title="Editar XP"
                              style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: 6, padding: 6, cursor: "pointer", color: "#6D28D9", display: "flex" }}
                            >
                              <Edit3 size={12} />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Status Badge */}
                      <div style={{
                        padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                        background: expired ? "rgba(239,68,68,0.1)" : student.is_active ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
                        color: expired ? "#B91C1C" : student.is_active ? ACCENT : "#B91C1C",
                        border: `1px solid ${expired ? "rgba(239,68,68,0.2)" : student.is_active ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
                        flexShrink: 0,
                      }}>
                        {expired ? "Expirado" : student.is_active ? "Ativo" : "Inativo"}
                      </div>

                      {/* Actions */}
                      <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                        <button
                          onClick={() => toggleActive(student.user_id, student.is_active)}
                          style={{
                            padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 700,
                            background: student.is_active ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                            border: `1px solid ${student.is_active ? "rgba(239,68,68,0.2)" : "rgba(16,185,129,0.2)"}`,
                            color: student.is_active ? "#B91C1C" : ACCENT,
                            cursor: "pointer", fontFamily: "inherit",
                            display: "flex", alignItems: "center", gap: 6,
                            transition: "all 0.2s", flexShrink: 0,
                          }}
                        >
                          {student.is_active ? <><UserX size={12} /> Desativar</> : <><UserCheck size={12} /> Ativar</>}
                        </button>
                        {student.is_active && (
                          <button
                            onClick={() => removeStudent(student.user_id)}
                            title="Remover inscrição"
                            style={{
                              padding: "8px 10px", borderRadius: 8,
                              background: "rgba(239,68,68,0.05)",
                              border: "1px solid rgba(239,68,68,0.15)",
                              color: "#B91C1C", cursor: "pointer",
                              display: "flex", alignItems: "center",
                              fontFamily: "inherit",
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Codes Tab */}
      {tab === "codes" && !loading && (
        <div>
          {/* Info banner */}
          <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 12, color: "#92400E", display: "flex", alignItems: "center", gap: 8 }}>
            <Calendar size={14} />
            Cada código ativado concede ao aluno <strong>1 ano de acesso</strong> à plataforma.
          </div>

          {/* Generate Section — Regular */}
          <div className="aura-panel" style={{
            background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12,
            padding: 24, marginBottom: 16,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Gerar Códigos Regulares</div>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 16 }}>Acesso padrão de <strong style={{ color: "#4B5563" }}>1 ano</strong></div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "#4B5563" }}>Quantidade:</span>
                <select
                  value={codeCount}
                  onChange={e => setCodeCount(Number(e.target.value))}
                  style={{ ...inputStyle, width: 80, cursor: "pointer" }}
                >
                  {[1, 5, 10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <button
                onClick={() => generateCodes(false)}
                disabled={generating}
                style={{
                  padding: "10px 24px", borderRadius: 10,
                  background: "#00E599",
                  border: "2px solid #111827", color: "#111827", fontWeight: 700, fontSize: 13,
                  cursor: generating ? "wait" : "pointer", fontFamily: "inherit",
                  opacity: generating ? 0.7 : 1,
                  display: "flex", alignItems: "center", gap: 8,
                  boxShadow: "3px 3px 0 #111827",
                }}
              >
                <Plus size={14} />
                {generating ? "Gerando..." : "Gerar Códigos"}
              </button>
            </div>
          </div>

          {/* Generate Section — Trial/Test */}
          <div className="aura-panel" style={{
            background: CARD_BG, border: `1px solid rgba(245,158,11,0.2)`, borderRadius: 12,
            padding: 24, marginBottom: 24,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#92400E", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <Clock size={16} /> Gerar Códigos de Teste
            </div>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 16 }}>Acesso temporário com duração personalizada</div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "#4B5563" }}>Quantidade:</span>
                <select
                  value={codeCount}
                  onChange={e => setCodeCount(Number(e.target.value))}
                  style={{ ...inputStyle, width: 80, cursor: "pointer" }}
                >
                  {[1, 5, 10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "#4B5563" }}>Duração:</span>
                <select
                  value={trialDays}
                  onChange={e => setTrialDays(e.target.value)}
                  style={{ ...inputStyle, width: 140, cursor: "pointer", borderColor: "rgba(245,158,11,0.3)" }}
                >
                  <option value="">Selecione</option>
                  <option value="1">1 dia</option>
                  <option value="3">3 dias</option>
                  <option value="7">7 dias (1 semana)</option>
                  <option value="14">14 dias (2 semanas)</option>
                  <option value="30">30 dias (1 mês)</option>
                  <option value="60">60 dias (2 meses)</option>
                  <option value="90">90 dias (3 meses)</option>
                  <option value="180">180 dias (6 meses)</option>
                </select>
              </div>
              <button
                onClick={() => generateCodes(true)}
                disabled={generating || !trialDays}
                style={{
                  padding: "10px 24px", borderRadius: 10,
                  background: trialDays ? "#FEF08A" : "#F3F4F6",
                  border: "none", color: trialDays ? "#fff" : "#555", fontWeight: 700, fontSize: 13,
                  cursor: generating || !trialDays ? "not-allowed" : "pointer", fontFamily: "inherit",
                  opacity: generating ? 0.7 : 1,
                  display: "flex", alignItems: "center", gap: 8,
                  boxShadow: trialDays ? "3px 3px 0 #111827" : "none",
                }}
              >
                <Plus size={14} />
                {generating ? "Gerando..." : "Gerar Códigos de Teste"}
              </button>
            </div>
          </div>

          {/* Codes List */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {codes.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60, color: "#555" }}>Nenhum código gerado ainda</div>
            ) : codes.map(code => (
              <div key={code.id} className="aura-panel aura-admin-card" style={{
                background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10,
                padding: "14px 20px",
                display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
              }}>
                <div style={{
                  fontFamily: "monospace", fontSize: 16, fontWeight: 700,
                  color: code.is_used ? "#555" : "#111827",
                  letterSpacing: "0.05em",
                  textDecoration: code.is_used ? "line-through" : "none",
                  flex: 1, minWidth: 120,
                }}>
                  {code.code}
                </div>

                {/* Trial badge */}
                {code.trial_days && (
                  <div style={{
                    padding: "4px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700,
                    background: "rgba(245,158,11,0.1)", color: "#92400E",
                    border: "1px solid rgba(245,158,11,0.2)",
                    display: "flex", alignItems: "center", gap: 4,
                  }}>
                    <Clock size={10} />
                    Teste · {code.trial_days} {code.trial_days === 1 ? "dia" : "dias"}
                  </div>
                )}

                <div style={{
                  padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                  background: code.is_used ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                  color: code.is_used ? "#ef4444" : ACCENT,
                  border: `1px solid ${code.is_used ? "rgba(239,68,68,0.2)" : "rgba(16,185,129,0.2)"}`,
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  {code.is_used ? <><XCircle size={10} /> Usado</> : <><CheckCircle size={10} /> Disponível</>}
                </div>

                <div style={{ fontSize: 11, color: "#555", display: "flex", alignItems: "center", gap: 4 }}>
                  <Clock size={10} />
                  Criado
                </div>

                {!code.is_used && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => copyCode(code.code)}
                      style={{
                        padding: "6px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                        background: copiedCode === code.code ? "rgba(16,185,129,0.15)" : "#F3F4F6",
                        border: `1px solid ${copiedCode === code.code ? "rgba(16,185,129,0.3)" : BORDER}`,
                        color: copiedCode === code.code ? ACCENT : "#888",
                        cursor: "pointer", fontFamily: "inherit",
                        display: "flex", alignItems: "center", gap: 4,
                      }}
                    >
                      <Copy size={10} />
                      {copiedCode === code.code ? "Copiado!" : "Copiar"}
                    </button>
                    <button
                      onClick={() => deleteCode(code.id)}
                      style={{
                        padding: "6px 12px", borderRadius: 6,
                        background: "rgba(239,68,68,0.05)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        color: "#B91C1C", cursor: "pointer", fontSize: 11,
                        display: "flex", alignItems: "center", gap: 4,
                        fontFamily: "inherit",
                      }}
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Messages Tab */}
      {tab === "messages" && !loading && (
        <div>
          {messages.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, color: "#555" }}>Nenhuma mensagem recebida</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.map(m => (
                <div key={m.id} className="aura-panel aura-admin-card" style={{
                  background: CARD_BG,
                  border: `1px solid ${m.is_read ? BORDER : "rgba(16,185,129,0.2)"}`,
                  borderRadius: 12, padding: "16px 20px",
                  borderLeft: m.is_read ? undefined : "3px solid #10B981",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{m.user_name || "Estudante"}</div>
                      <div style={{ fontSize: 11, color: "#555" }}>{m.user_email}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 11, color: "#555" }}>Recebido</span>
                      <button
                        onClick={async () => {
                          const {error}=await supabase.from("contact_messages").update({is_read:!m.is_read}).eq("id",m.id);
                          if(error)setLoadError("Não foi possível atualizar a mensagem.");else refresh();
                        }}
                        title={m.is_read ? "Marcar como não lida" : "Marcar como lida"}
                        style={{
                          background: "#F3F4F6", border: `1.5px solid ${BORDER}`,
                          borderRadius: 6, padding: "4px 8px", cursor: "pointer", color: "#4B5563",
                          display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontFamily: "inherit",
                        }}
                      >
                        {m.is_read ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                      <button
                        onClick={async () => {
                          const {error}=await supabase.from("contact_messages").delete().eq("id",m.id);
                          if(error)setLoadError("Não foi possível excluir a mensagem.");else refresh();
                        }}
                        style={{
                          background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)",
                          borderRadius: 6, padding: "4px 8px", cursor: "pointer", color: "#B91C1C",
                          display: "flex", alignItems: "center", fontFamily: "inherit",
                        }}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {tab === "payments" && !loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {payments.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, color: "#555" }}>Nenhum pagamento registrado</div>
          ) : (
            payments.map(p => (
              <div key={p.id} className="aura-panel aura-admin-card" style={{
                background: CARD_BG, border: `1px solid ${p.status === 'approved' ? 'rgba(16,185,129,0.2)' : BORDER}`,
                borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: p.status === 'approved' ? 'rgba(16,185,129,0.1)' : '#F3F4F6', display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${p.status === 'approved' ? 'rgba(16,185,129,0.2)' : BORDER}` }}>
                  <CreditCard size={18} color={p.status === 'approved' ? ACCENT : "#555"} />
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{p.customer_name || "Convidado"}</div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>{p.customer_email} • {p.plan_type === 'completo' ? 'Plano Completo' : 'Plano Básico'}</div>
                  <div style={{ fontSize: 10, color: "#444", marginTop: 4 }}>ID: {p.transaction_id}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#111827" }}>R$ {p.amount?.toFixed(2)}</div>
                </div>
                <div style={{
                  padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                  background: p.status === 'approved' ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                  color: p.status === 'approved' ? ACCENT : "#92400E",
                  border: `1px solid ${p.status === 'approved' ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"}`,
                }}>
                  {p.status === 'approved' ? "Aprovado" : p.status === 'pending' ? "Pendente" : p.status}
                </div>
              </div>
            ))
          )}
        </div>
      )}
      <nav aria-label="Paginação" style={{display:"flex",gap:10,justifyContent:"center",alignItems:"center",flexWrap:"wrap",marginTop:24}}>
        <button className="aura-action aura-action--compact" disabled={loading||page===0} onClick={()=>setPage(v=>Math.max(0,v-1))}>Anterior</button>
        <span style={{fontSize:13}}>Página {page+1} de {Math.max(1,Math.ceil(total/PAGE_SIZE))} · {total} registros</span>
        <button className="aura-action aura-action--compact" disabled={loading||(page+1)*PAGE_SIZE>=total} onClick={()=>setPage(v=>v+1)}>Próxima</button>
      </nav>
    </div>
  );
}
