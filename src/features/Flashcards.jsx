import React, { useState, useRef, useEffect, useCallback } from "react";
import { supabase } from "../integrations/supabase/client.ts";
import { Home, BookOpen, Timer, RotateCcw, FileText, PenTool, Search, ChevronDown, User, Flame, Trophy, Target, Award, Medal, Star, Brain, Eye, AlertTriangle, Info, HelpCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Settings, Puzzle, Layers, Link2, PenLine, Volume2, Type, Shapes, BookMarked, ListChecks, Quote, Globe, Network, Zap, Lightbulb, ArrowRight, MapPin, Calendar, Clock, Ban, Shield, FileCheck, Clipboard, CreditCard, GraduationCap, ScrollText, Scale, Compass, MessageSquare, Hash, Minus, BarChart3, CircleDot, Play, Pause, RotateCw, Sparkles, Footprints, ShieldCheck, Crown, X, LogOut, Camera, Upload, Trash2, ImageIcon } from "lucide-react";
import userProfile from "../assets/user_profile.png";
import logoBrand from "../assets/logo_main.png";
import logoTopado from "../assets/logo_main.png";
import logoTopadoNew from "../assets/logo_main.png";
import iconTopado from "../assets/icon_topado.png";
import ModuleCard from "../components/LessonCoverCard.jsx";
import { ACCENT, ACCENT_DARK, RED, BG, CARD_BG, CARD_BG_HOVER, BORDER, BORDER_GLOW, CosmicBackground, AREA_ICONS, IconBadge, AreaIcon, INITIAL_CATALOG, getAllModulos, STREAK_MEDALS, XP_LEVELS, getLevelInfo, getNextLevelXp } from "../shared/auraCore.jsx";
export function FlashcardsTool({ catalog, session }) {
  /* ── Sync Logic ───────────────────────────────── */
  // Get all topics from catalog that have some progress
  const activeTopics = (catalog?.areas || []).flatMap(a =>
    (a.modulos || []).filter(m => m.progresso > 0).map(m => m.title)
  );

  /* ── State ─────────────────────────────────────── */
  const SEED_CARDS = [
    { id: 1, topic: "Interpretação", front: "O que é inferência?", back: "Identificar informações IMPLÍCITAS — o que o texto sugere sem afirmar diretamente.", difficulty: null },
    { id: 2, topic: "Interpretação", front: "O que é extrapolação?", back: "Ir além do que o texto afirma, acrescentando ideias que não estão escritas.", difficulty: null },
    { id: 3, topic: "Interpretação", front: "O que é redução?", back: "Focar em apenas um aspecto do texto, ignorando ideias secundárias importantes.", difficulty: null },
    { id: 4, topic: "Coesão", front: "O que é anáfora?", back: "Referência a um termo mencionado anteriormente no texto (retomada).", difficulty: null },
    { id: 5, topic: "Coesão", front: "O que é catáfora?", back: "Referência antecipada a um termo que será mencionado adiante no texto.", difficulty: null },
    { id: 6, topic: "Fonologia", front: "O que é ditongo?", back: "Encontro de uma vogal e uma semivogal na mesma sílaba. Ex: cai-xa, pei-xe.", difficulty: null },
    { id: 7, topic: "Fonologia", front: "O que é hiato?", back: "Encontro de duas vogais em sílabas separadas. Ex: sa-ú-de, po-e-ta.", difficulty: null },
    { id: 8, topic: "Classes", front: "O que é um advérbio?", back: "Palavra invariável que modifica verbos, adjetivos ou outros advérbios, indicando circunstância.", difficulty: null },
    { id: 9, topic: "Classes", front: "O que são conjunções coordenativas conclusivas?", back: "Conectivos que expressam conclusão: logo, portanto, por conseguinte, pois (posposto).", difficulty: null },
    { id: 10, topic: "Acentuação", front: "Quando ocorre o acento no hiato?", back: "Quando o hiato é formado por I ou U tônico, sozinho na sílaba ou seguido de S. Ex: saúde, País.", difficulty: null },
    { id: 11, topic: "Sintaxe — Termos da Oração", front: "Qual a regra S-V-C na pontuação?", back: "NUNCA separar Sujeito, Verbo e Complementos por vírgula na ordem direta.", difficulty: null },
    { id: 12, topic: "Sintaxe — Termos da Oração", front: "A vírgula no vocativo é...", back: "Sempre OBRIGATÓRIA. Ex: 'Maria, venha cá!'.", difficulty: null },
  ];

  const [cards,setCards]=useState(SEED_CARDS);
  const [ready,setReady]=useState(false);
  const [syncError,setSyncError]=useState("");
  const [saving,setSaving]=useState(false);
  const uid=session?.user?.id;
  const stored=useRef(false);
  const [legacyCards,setLegacyCards]=useState(null);
  useEffect(()=>{
    let alive=true;setReady(false);
    if(!uid)return;
    supabase.from("aura_student_state").select("data").eq("user_id",uid).eq("kind","flashcards").maybeSingle().then(({data,error})=>{
      if(!alive)return;
      if(error){setSyncError("Não foi possível carregar seus cartões. Reabra esta ferramenta para tentar novamente.");return;}
      stored.current=Array.isArray(data?.data);setCards(stored.current?data.data:SEED_CARDS);setReady(true);
      try{if(!localStorage.getItem("aura_flashcards_imported:"+uid)){const old=JSON.parse(localStorage.getItem("ifrn_memory_cards")||"null");if(Array.isArray(old)&&old.length)setLegacyCards(old.filter(c=>c&&c.id!=null&&typeof c.front==="string"&&typeof c.back==="string").slice(0,500));}}catch{}
    });
    return ()=>{alive=false;};
  },[uid]);
  const saveCardChanges=async(changes)=>{
    if(!ready||saving)return false;
    setSaving(true);setSyncError("");
    try {
      const {data,error}=await supabase.rpc("aura_save_flashcards",{_cards:stored.current?changes:[...cards.filter(c=>!changes.some(x=>x.id===c.id)),...changes]});
      if(error||!Array.isArray(data))throw error||new Error("Dados inválidos");
      stored.current=true;setCards(data);return true;
    }catch{setSyncError("Não foi possível salvar o cartão. Tente novamente.");return false;}
    finally{setSaving(false);}
  };

  /* Training session state */
  const [mode, setMode] = useState("dashboard"); // "dashboard" | "training" | "complete"
  const [sessionCards, setSessionCards] = useState([]);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionResults, setSessionResults] = useState({ acertei: 0, dificil: 0, errei: 0 });

  /* Add card state */
  const [showAdd, setShowAdd] = useState(false);
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [newTopic, setNewTopic] = useState("Interpretação");



  /* ── Derived ───────────────────────────────────── */
  const dueToday = cards.filter(c => c.difficulty === null || c.difficulty === "errei" || c.difficulty === "dificil");
  const estMinutes = Math.max(1, Math.ceil(dueToday.length * 0.6));
  const topics = [...new Set(cards.map(c => c.topic))];
  const topicStats = topics.map(t => {
    const topicCards = cards.filter(c => c.topic === t);
    const correct = topicCards.filter(c => c.difficulty === "acertei").length;
    return { topic: t, rate: topicCards.length ? Math.round((correct / topicCards.length) * 100) : 0, total: topicCards.length };
  }).sort((a, b) => b.rate - a.rate);
  const retentionRate = cards.length ? Math.round((cards.filter(c => c.difficulty === "acertei").length / cards.length) * 100) : 0;
  const strongest = topicStats[0];
  const weakest = topicStats[topicStats.length - 1];

  /* ── Handlers ──────────────────────────────────── */
  const startTraining = () => {
    const shuffled = [...dueToday].sort(() => Math.random() - 0.5);
    setSessionCards(shuffled);
    setSessionIdx(0);
    setRevealed(false);
    setSessionResults({ acertei: 0, dificil: 0, errei: 0 });
    setMode("training");
  };

  const evaluate=async(result)=>{
    if(saving)return;
    const card=sessionCards[sessionIdx];
    if(!await saveCardChanges([{...card,difficulty:result,updatedAt:new Date().toISOString()}]))return;
    setSessionResults(prev => ({ ...prev, [result]: prev[result] + 1 }));
    const next = sessionIdx + 1;
    if (next >= sessionCards.length) {
      setMode("complete");
    } else {
      setRevealed(false);
      setTimeout(() => setSessionIdx(next), 180);
    }
  };

  const addCard=async()=>{
    if(!newFront.trim()||!newBack.trim()||saving)return;
    if(await saveCardChanges([{id:crypto.randomUUID(),topic:newTopic,front:newFront.trim(),back:newBack.trim(),difficulty:null,updatedAt:new Date().toISOString()}])){
      setNewFront("");setNewBack("");setShowAdd(false);
    }
  };

  if(!ready)return <main style={{padding:32,textAlign:"center"}} role="status">
        {syncError||"Carregando seus cartões..."}</main>;
  /* ── IMMERSIVE TRAINING MODE ───────────────────── */
  if (mode === "training") {
    const card = sessionCards[sessionIdx];
    const progress = sessionIdx / sessionCards.length;
    return (
      <div className="flashcard-immersive" style={{ position: "fixed", inset: 0, background: BG, zIndex: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
        {syncError && <div role="alert" style={{position:"absolute",top:50,left:16,right:16,color:"#B91C1C",textAlign:"center"}}>{syncError}</div>}
        {/* Top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
          <div style={{ height: 2, background: `#F3F4F6` }}>
            <div style={{ height: "100%", width: `${progress * 100}%`, background: RED, transition: "width 0.4s ease" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px" }}>
            <button onClick={() => setMode("dashboard")} style={{ background: "none", border: "none", color: "#444", fontSize: 13, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}>
              ENCERRAR
            </button>
            <span style={{ fontSize: 12, color: "#333", fontWeight: 600, letterSpacing: "0.06em" }}>
              {sessionIdx + 1} / {sessionCards.length}
            </span>
            <span style={{ fontSize: 11, color: "#333", letterSpacing: "0.05em", textTransform: "uppercase" }}>{card.topic}</span>
          </div>
        </div>

        {/* Card */}
        <div className="flashcard-view-container" style={{ width: "100%", maxWidth: 600, padding: "0 24px" }}>
          <div className="aura-panel aura-flashcard" style={{
            minHeight: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            padding: "48px 40px", textAlign: "center",
          }}>
            {!revealed ? (
              <p style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700, color: "#111827", lineHeight: 1.45, letterSpacing: "-0.01em", margin: 0 }}>
                {card.front}
              </p>
            ) : (
              <div style={{ animation: "fadeInUp 0.2s ease" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Resposta</p>
                <p style={{ fontSize: "clamp(16px, 2.5vw, 22px)", fontWeight: 500, color: "#374151", lineHeight: 1.6, margin: 0 }}>
                  {card.back}
                </p>
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "#F3F4F6", margin: "0 0 32px" }} />

          {/* Actions */}
          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              style={{ width: "100%", padding: "16px 0", background: "#F3F4F6", border: "1.5px solid #CBD5E1", borderRadius: 8, color: "#4B5563", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em", transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.color = "#111827"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.color = "#111827"; }}
            >
              MOSTRAR RESPOSTA
            </button>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { key: "errei", label: "ERREI", bg: "rgba(192,57,43,0.12)", border: "rgba(192,57,43,0.3)", color: "#C0392B" },
                { key: "dificil", label: "DIFÍCIL", bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.1)", color: "#4B5563" },
                { key: "acertei", label: "ACERTEI", bg: "#D1FAE5", border: "#047857", color: "#065F46" },
              ].map(btn => (
                <button
                  key={btn.key}
                  onClick={() => evaluate(btn.key)}
                  style={{ padding: "14px 0", background: btn.bg, border: `1px solid ${btn.border}`, borderRadius: 7, color: btn.color, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.06em", transition: "all 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.75"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <style>{`@keyframes fadeInUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
      </div>
    );
  }

  /* ── SESSION COMPLETE ──────────────────────────── */
  if (mode === "complete") {
    const total = sessionCards.length;
    const pct = total ? Math.round((sessionResults.acertei / total) * 100) : 0;
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40, fontFamily: "inherit" }}>
        <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Sessão concluída</p>
          <div style={{ fontSize: "clamp(56px, 8vw, 80px)", fontWeight: 900, color: "#111827", lineHeight: 1, marginBottom: 8 }}>{pct}<span style={{ fontSize: "40%", color: "#555" }}>%</span></div>
          <p style={{ fontSize: 13, color: "#555", marginBottom: 40 }}>taxa de acerto nesta sessão</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 40 }}>
            {[
              { label: "ACERTEI", val: sessionResults.acertei, color: "#111827" },
              { label: "DIFÍCIL", val: sessionResults.dificil, color: "#555" },
              { label: "ERREI", val: sessionResults.errei, color: "#B91C1C" },
            ].map(s => (
              <div key={s.label} style={{ padding: "16px 12px", background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 8 }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: s.color, marginBottom: 4 }}>{s.val}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.08em" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              onClick={startTraining}
              style={{ padding: "13px 32px", background: RED, border: "none", borderRadius: 6, color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >REPETIR ERROS</button>
            <button
              onClick={() => setMode("dashboard")}
              style={{ padding: "13px 32px", background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 6, color: "#666", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
            >VER PAINEL</button>
          </div>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ─────────────────────────────────── */
  return (
    <div style={{ flex: 1, maxWidth: 900, margin: "0 auto", padding: "52px 40px 100px", width: "100%" }}>
      {syncError && <p role="alert" style={{color:"#B91C1C"}}>{syncError}</p>}
      {legacyCards?.length>0 && <div className="aura-panel" style={{padding:16,marginBottom:18}}><p>Encontramos cartões antigos neste navegador. Importe apenas os seus.</p><button className="aura-action aura-action--mint" disabled={saving} onClick={async()=>{if(confirm("Estes cartões pertencem à sua conta?")&&await saveCardChanges(legacyCards)){localStorage.setItem("aura_flashcards_imported:"+uid,"1");setLegacyCards(null);}}}>Importar meus cartões</button></div>}

      {/* Header */}
      <div style={{ marginBottom: 52 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Laboratório de Revisão</p>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, color: "#111827", letterSpacing: "-0.03em", marginBottom: 8, textTransform: "uppercase" }}>Treino de Hoje</h1>
        <p style={{ fontSize: 14, color: "#444", marginBottom: 36 }}>
          {dueToday.length} itens para revisar &middot; estimativa {estMinutes} min
        </p>
        <button
          onClick={dueToday.length > 0 ? startTraining : undefined}
          disabled={dueToday.length === 0}
          style={{ padding: "14px 36px", background: dueToday.length > 0 ? "#00E599" : "#E5E7EB", border: "none", borderRadius: 6, color: dueToday.length > 0 ? "#111827" : "#333", fontSize: 14, fontWeight: 700, cursor: dueToday.length > 0 ? "pointer" : "default", fontFamily: "inherit", letterSpacing: "0.04em", transition: "opacity 0.15s" }}
          onMouseEnter={e => dueToday.length > 0 && (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          {dueToday.length > 0 ? "INICIAR TREINO" : "TUDO REVISADO"}
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 52 }} className="memory-stats-grid">
        {[
          { label: "Retenção", val: `${retentionRate}%`, sub: "taxa geral" },
          { label: "Para revisar", val: dueToday.length, sub: "itens hoje" },
          { label: "Mais forte", val: strongest?.topic ?? "—", sub: `${strongest?.rate ?? 0}% acerto`, small: true },
          { label: "Mais fraco", val: weakest?.topic ?? "—", sub: `${weakest?.rate ?? 0}% acerto`, small: true },
        ].map(s => (
          <div key={s.label} style={{ padding: "20px 20px 18px", background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 8 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 10px" }}>{s.label}</p>
            <p style={{ fontSize: s.small ? 16 : 28, fontWeight: 900, color: "#111827", margin: "0 0 4px", lineHeight: 1.2 }}>{s.val}</p>
            <p style={{ fontSize: 11, color: "#444", margin: 0 }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: `#F3F4F6`, marginBottom: 40 }} />

      {/* Topic breakdown */}
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Desempenho por Tema</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {topicStats.map(ts => (
            <div key={ts.topic} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 12, color: "#555", width: 120, flexShrink: 0 }}>{ts.topic}</span>
              <div style={{ flex: 1, height: 3, background: "#F3F4F6", borderRadius: 99 }}>
                <div style={{ height: "100%", width: `${ts.rate}%`, background: ts.rate > 60 ? "#00E599" : "#FCA5A5", borderRadius: 99, opacity: ts.rate > 60 ? 0.6 : 0.9, transition: "width 0.4s ease" }} />
              </div>
              <span style={{ fontSize: 11, color: "#444", width: 36, textAlign: "right", flexShrink: 0 }}>{ts.rate}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add card */}
      <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 32 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: showAdd ? 24 : 0 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>Adicionar item</p>
          <button
            onClick={() => setShowAdd(v => !v)}
            style={{ background: "none", border: `1.5px solid ${BORDER}`, borderRadius: 4, color: "#555", fontSize: 11, fontWeight: 600, padding: "5px 14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
          >{showAdd ? "CANCELAR" : "NOVO ITEM"}</button>
        </div>

        {showAdd && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "fadeInUp 0.2s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input value={newFront} onChange={e => setNewFront(e.target.value)} placeholder="Pergunta"
                style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#111827", fontSize: 13, outline: "none", fontFamily: "inherit" }} />
              <select value={newTopic} onChange={e => setNewTopic(e.target.value)}
                style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#111827", fontSize: 13, outline: "none", fontFamily: "inherit" }}>
                {["Interpretação", "Coesão", "Fonologia", "Classes", "Acentuação", "Ortografia"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <textarea value={newBack} onChange={e => setNewBack(e.target.value)} placeholder="Resposta" rows={3}
              style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#111827", fontSize: 13, outline: "none", fontFamily: "inherit", resize: "none" }} />
            <button onClick={addCard}
              style={{ alignSelf: "flex-end", padding: "11px 28px", background: RED, border: "none", borderRadius: 6, color: "#111827", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >SALVAR</button>
          </div>
        )}
      </div>
    </div>
  );
}


/* ══════════════════════════════════════════════════
   CORRETOR TOPADO PAGE — IA nativa Lovable
══════════════════════════════════════════════════ */

