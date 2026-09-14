import React, { useState, useCallback, useRef } from "react";
import { Calendar, Clock, BookOpen, Brain, Target, Sparkles, ChevronRight, ChevronLeft, Plus, X, RotateCw, GraduationCap, Zap, Sun, Moon, Coffee, Timer, Loader2, Lightbulb, TrendingUp, Download } from "lucide-react";

const ACCENT = "#10B981";
const BG = "#09090b";
const CARD_BG = "#18181b";
const BORDER = "rgba(255,255,255,0.06)";

const DAYS_OPTIONS = [
  { key: "seg", label: "Seg" },
  { key: "ter", label: "Ter" },
  { key: "qua", label: "Qua" },
  { key: "qui", label: "Qui" },
  { key: "sex", label: "Sex" },
  { key: "sab", label: "Sáb" },
  { key: "dom", label: "Dom" },
];

const GRADES = ["6º ano", "7º ano", "8º ano", "9º ano", "1º ano EM", "2º ano EM", "3º ano EM"];
const GOALS = [
  "Melhorar as notas",
  "Passar no IFRN",
  "Preparação para vestibular",
  "Recuperar matérias atrasadas",
  "Manter bom desempenho",
];
const DIFFICULTIES = ["Fácil", "Média", "Difícil"];
const URGENCIES = ["Normal", "Importante", "Urgente"];

function StepIndicator({ current, total }) {
  return (
    <div className="step-indicator" style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`step-dot ${i === current ? "step-dot-active" : ""}`} style={{
          width: i === current ? 32 : 10, height: 10, borderRadius: 5,
          background: i <= current ? ACCENT : "rgba(255,255,255,0.1)",
          transition: "all 0.3s",
        }} />
      ))}
    </div>
  );
}

function InputField({ label, icon: Icon, value, onChange, type = "text", placeholder }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#ccc", marginBottom: 8 }}>
        {Icon && <Icon size={14} color={ACCENT} />}
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "12px 16px", borderRadius: 10,
          background: "rgba(255,255,255,0.04)", border: `1px solid ${BORDER}`,
          color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none",
          transition: "border 0.2s",
        }}
        onFocus={e => e.target.style.borderColor = `${ACCENT}40`}
        onBlur={e => e.target.style.borderColor = BORDER}
      />
    </div>
  );
}

function SelectField({ label, icon: Icon, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#ccc", marginBottom: 8 }}>
        {Icon && <Icon size={14} color={ACCENT} />}
        {label}
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map(opt => {
          const val = typeof opt === "string" ? opt : opt.value;
          const lbl = typeof opt === "string" ? opt : opt.label;
          const active = value === val;
          return (
            <button key={val} onClick={() => onChange(val)} style={{
              padding: "8px 16px", borderRadius: 8, border: `1px solid ${active ? ACCENT : BORDER}`,
              background: active ? `${ACCENT}15` : "rgba(255,255,255,0.03)",
              color: active ? ACCENT : "#999", fontSize: 13, fontWeight: active ? 700 : 500,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
            }}>
              {lbl}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MultiSelectDays({ selected, onChange }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#ccc", marginBottom: 8 }}>
        <Calendar size={14} color={ACCENT} />
        Dias disponíveis para estudar
      </label>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {DAYS_OPTIONS.map(d => {
          const active = selected.includes(d.key);
          return (
            <button key={d.key} onClick={() => {
              onChange(active ? selected.filter(s => s !== d.key) : [...selected, d.key]);
            }} style={{
              width: 48, height: 48, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${active ? ACCENT : BORDER}`,
              background: active ? `${ACCENT}15` : "rgba(255,255,255,0.03)",
              color: active ? ACCENT : "#888", fontSize: 13, fontWeight: active ? 700 : 500,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
            }}>
              {d.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SubjectManager({ subjects, onChange }) {
  const addSubject = () => onChange([...subjects, { name: "", difficulty: "Média", urgency: "Normal" }]);
  const removeSubject = (i) => onChange(subjects.filter((_, idx) => idx !== i));
  const updateSubject = (i, field, val) => {
    const updated = [...subjects];
    updated[i] = { ...updated[i], [field]: val };
    onChange(updated);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#ccc", marginBottom: 12 }}>
        <BookOpen size={14} color={ACCENT} />
        Matérias
      </label>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {subjects.map((s, i) => (
          <div key={i} style={{
            padding: 16, borderRadius: 12, background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <input
                value={s.name} onChange={e => updateSubject(i, "name", e.target.value)}
                placeholder="Nome da matéria"
                style={{
                  flex: 1, padding: "8px 12px", borderRadius: 8,
                  background: "rgba(255,255,255,0.04)", border: `1px solid ${BORDER}`,
                  color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none",
                }}
              />
              <button onClick={() => removeSubject(i)} style={{
                width: 32, height: 32, borderRadius: 8, border: "none",
                background: "rgba(239,68,68,0.1)", color: "#ef4444", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <X size={14} />
              </button>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div>
                <span style={{ fontSize: 11, color: "#666", display: "block", marginBottom: 4 }}>Dificuldade</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {DIFFICULTIES.map(d => (
                    <button key={d} onClick={() => updateSubject(i, "difficulty", d)} style={{
                      padding: "4px 10px", borderRadius: 6, fontSize: 11, fontFamily: "inherit", cursor: "pointer",
                      border: `1px solid ${s.difficulty === d ? ACCENT : BORDER}`,
                      background: s.difficulty === d ? `${ACCENT}15` : "transparent",
                      color: s.difficulty === d ? ACCENT : "#888",
                    }}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: "#666", display: "block", marginBottom: 4 }}>Urgência</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {URGENCIES.map(u => (
                    <button key={u} onClick={() => updateSubject(i, "urgency", u)} style={{
                      padding: "4px 10px", borderRadius: 6, fontSize: 11, fontFamily: "inherit", cursor: "pointer",
                      border: `1px solid ${s.urgency === u ? "#f59e0b" : BORDER}`,
                      background: s.urgency === u ? "rgba(245,158,11,0.1)" : "transparent",
                      color: s.urgency === u ? "#f59e0b" : "#888",
                    }}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
        <button onClick={addSubject} style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          padding: "12px 16px", borderRadius: 10,
          border: `1px dashed ${BORDER}`, background: "transparent",
          color: "#888", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}>
          <Plus size={14} /> Adicionar matéria
        </button>
      </div>
    </div>
  );
}

export default function RotinaDiaria({ session }) {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("advanced");

  // Form state
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("9º ano");
  const [goal, setGoal] = useState("Passar no IFRN");
  const [wakeTime, setWakeTime] = useState("06:00");
  const [sleepTime, setSleepTime] = useState("22:00");
  const [schoolHours, setSchoolHours] = useState("07:00 às 12:00");
  const [commuteTime, setCommuteTime] = useState("30 min");
  const [fixedActivities, setFixedActivities] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("2");
  const [availableDays, setAvailableDays] = useState(["seg", "ter", "qua", "qui", "sex"]);
  const [subjects, setSubjects] = useState([
    { name: "Português", difficulty: "Média", urgency: "Importante" },
    { name: "Matemática", difficulty: "Difícil", urgency: "Urgente" },
  ]);
  const [preferredPeriod, setPreferredPeriod] = useState("tarde");
  const [sessionLength, setSessionLength] = useState("média");
  const [frequentBreaks, setFrequentBreaks] = useState(true);

  const TOTAL_STEPS = 4;

  const canNext = () => {
    if (step === 0) return grade && goal;
    if (step === 1) return wakeTime && sleepTime;
    if (step === 2) return subjects.length > 0 && subjects.every(s => s.name.trim());
    return true;
  };

  const generateRoutine = useCallback(async () => {
    setLoading(true);
    setResult(null);
    setError("");

    const studentData = {
      name, grade, goal, wakeTime, sleepTime, schoolHours, commuteTime,
      fixedActivities, hoursPerDay, availableDays, subjects,
      preferredPeriod, sessionLength, frequentBreaks,
    };

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-routine`;
      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ studentData, mode }),
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Erro ao gerar rotina.");
      }

      const data = await resp.json();
      if (data.error) throw new Error(data.error);
      setResult(data.routine);
      setStep(TOTAL_STEPS);
    } catch (e) {
      setError(e.message || "Erro desconhecido.");
    } finally {
      setLoading(false);
    }
  }, [name, grade, goal, wakeTime, sleepTime, schoolHours, commuteTime, fixedActivities, hoursPerDay, availableDays, subjects, preferredPeriod, sessionLength, frequentBreaks, mode]);

  const resetForm = () => {
    setStep(0);
    setResult("");
    setError("");
  };

  // Step content
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Informações Básicas</h3>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Conte-nos sobre você para personalizar sua rotina.</p>
            <InputField label="Seu nome" icon={GraduationCap} value={name} onChange={setName} placeholder="Como podemos te chamar?" />
            <SelectField label="Sua série" icon={BookOpen} value={grade} onChange={setGrade} options={GRADES} />
            <SelectField label="Seu objetivo principal" icon={Target} value={goal} onChange={setGoal} options={GOALS} />
          </>
        );
      case 1:
        return (
          <>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Sua Rotina Diária</h3>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Precisamos entender sua rotina para encaixar os estudos.</p>
            <div className="resp-grid-2" style={{ display: "grid", gap: 12 }}>
              <InputField label="Acorda às" icon={Sun} value={wakeTime} onChange={setWakeTime} type="time" />
              <InputField label="Dorme às" icon={Moon} value={sleepTime} onChange={setSleepTime} type="time" />
            </div>
            <InputField label="Horário da escola" icon={Clock} value={schoolHours} onChange={setSchoolHours} placeholder="Ex: 07:00 às 12:00" />
            <InputField label="Tempo de deslocamento" icon={Clock} value={commuteTime} onChange={setCommuteTime} placeholder="Ex: 30 min" />
            <InputField label="Atividades fixas" icon={Calendar} value={fixedActivities} onChange={setFixedActivities} placeholder="Ex: futebol terça e quinta, inglês sábado" />
            <InputField label="Horas por dia para estudar" icon={Timer} value={hoursPerDay} onChange={setHoursPerDay} placeholder="Ex: 2" />
            <MultiSelectDays selected={availableDays} onChange={setAvailableDays} />
          </>
        );
      case 2:
        return (
          <>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Matérias & Preferências</h3>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Adicione suas matérias e defina suas preferências.</p>
            <SubjectManager subjects={subjects} onChange={setSubjects} />
            <SelectField label="Período preferido" icon={Coffee} value={preferredPeriod} onChange={setPreferredPeriod}
              options={[
                { value: "manha", label: "☀️ Manhã" },
                { value: "tarde", label: "🌤️ Tarde" },
                { value: "noite", label: "🌙 Noite" },
              ]}
            />
            <SelectField label="Duração das sessões" icon={Timer} value={sessionLength} onChange={setSessionLength}
              options={[
                { value: "curta", label: "Curtas (25 min)" },
                { value: "média", label: "Médias (35 min)" },
                { value: "longa", label: "Longas (50 min)" },
              ]}
            />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: "#ccc", marginBottom: 8 }}>
                <Coffee size={14} color={ACCENT} />
                Pausas frequentes?
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {[true, false].map(v => (
                  <button key={String(v)} onClick={() => setFrequentBreaks(v)} style={{
                    padding: "8px 20px", borderRadius: 8, border: `1px solid ${frequentBreaks === v ? ACCENT : BORDER}`,
                    background: frequentBreaks === v ? `${ACCENT}15` : "transparent",
                    color: frequentBreaks === v ? ACCENT : "#888", fontSize: 13, fontWeight: frequentBreaks === v ? 700 : 500,
                    cursor: "pointer", fontFamily: "inherit",
                  }}>
                    {v ? "Sim" : "Não"}
                  </button>
                ))}
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Modo de Geração</h3>
            <p style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Escolha o nível de detalhamento da sua rotina.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { key: "simple", icon: Zap, title: "Modo Simples", desc: "Menos blocos, linguagem acessível. Ideal para alunos mais novos." },
                { key: "advanced", icon: Brain, title: "Modo Avançado", desc: "Divide em teoria, exercícios, revisão e simulados. Para quem quer o máximo." },
              ].map(m => (
                <button key={m.key} onClick={() => setMode(m.key)} style={{
                  display: "flex", alignItems: "flex-start", gap: 16, padding: 20, borderRadius: 14,
                  border: `1px solid ${mode === m.key ? ACCENT : BORDER}`,
                  background: mode === m.key ? `${ACCENT}08` : "rgba(255,255,255,0.02)",
                  cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                  transition: "all 0.2s",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: mode === m.key ? `${ACCENT}15` : "rgba(255,255,255,0.05)",
                    border: `1px solid ${mode === m.key ? `${ACCENT}30` : BORDER}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <m.icon size={20} color={mode === m.key ? ACCENT : "#666"} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: mode === m.key ? "#fff" : "#aaa" }}>{m.title}</div>
                    <div style={{ fontSize: 12, color: "#888", marginTop: 4, lineHeight: 1.5 }}>{m.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Summary */}
            <div style={{ marginTop: 24, padding: 16, borderRadius: 12, background: "rgba(16,185,129,0.05)", border: `1px solid ${ACCENT}20` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: ACCENT, marginBottom: 8 }}>📋 Resumo dos seus dados</div>
              <div style={{ fontSize: 12, color: "#aaa", lineHeight: 1.8 }}>
                <div><strong>Série:</strong> {grade} | <strong>Objetivo:</strong> {goal}</div>
                <div><strong>Escola:</strong> {schoolHours} | <strong>Horas/dia:</strong> {hoursPerDay}h</div>
                <div><strong>Matérias:</strong> {subjects.map(s => s.name).filter(Boolean).join(", ") || "Nenhuma"}</div>
                <div><strong>Dias:</strong> {availableDays.map(d => DAYS_OPTIONS.find(o => o.key === d)?.label).join(", ")}</div>
              </div>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  const TYPE_COLORS = {
    Teoria: { bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.25)", text: "#60a5fa" },
    Prática: { bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.25)", text: "#34d399" },
    Revisão: { bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.25)", text: "#fbbf24" },
    Simulado: { bg: "rgba(168,85,247,0.12)", border: "rgba(168,85,247,0.25)", text: "#c084fc" },
    Pausa: { bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.08)", text: "#888" },
    Descanso: { bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.08)", text: "#888" },
  };

  const DAY_SHORT = {
    "Segunda-feira": "Seg", "Terça-feira": "Ter", "Quarta-feira": "Qua",
    "Quinta-feira": "Qui", "Sexta-feira": "Sex", "Sábado": "Sáb", "Domingo": "Dom",
  };

  // Result view
  if (step === TOTAL_STEPS || result) {
    return (
      <div style={{ padding: "24px 16px", maxWidth: 1100, margin: "0 auto" }}>
        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @media print {
            body * { visibility: hidden !important; }
            #rotina-print-area, #rotina-print-area * { visibility: visible !important; }
            #rotina-print-area {
              position: absolute !important; left: 0 !important; top: 0 !important;
              width: 100% !important; padding: 20px !important;
              background: #fff !important; color: #000 !important;
            }
            #rotina-print-area div { background: #fff !important; color: #222 !important; border-color: #ccc !important; }
            #rotina-print-area span { color: #333 !important; }
            .no-print { display: none !important; }
          }
        `}</style>

        {/* Header */}
        <div className="no-print" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{
            fontSize: 22, fontWeight: 800, margin: 0,
            background: `linear-gradient(135deg, ${ACCENT}, #fff)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            📅 Sua Rotina de Estudos
          </h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => window.print()} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "8px 16px",
              borderRadius: 8, border: `1px solid ${ACCENT}40`, background: `${ACCENT}10`,
              color: ACCENT, fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 600,
            }}>
              <Download size={13} /> Baixar PDF
            </button>
            <button onClick={resetForm} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "8px 16px",
              borderRadius: 8, border: `1px solid ${BORDER}`, background: "rgba(255,255,255,0.03)",
              color: "#aaa", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
            }}>
              <RotateCw size={13} /> Refazer
            </button>
          </div>
        </div>

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, padding: 16, borderRadius: 12, background: `${ACCENT}08`, border: `1px solid ${ACCENT}20` }}>
            <Loader2 size={18} color={ACCENT} style={{ animation: "spin 1s linear infinite" }} />
            <span style={{ fontSize: 14, color: ACCENT, fontWeight: 600 }}>Gerando sua rotina personalizada com IA...</span>
          </div>
        )}

        {error && (
          <div style={{ marginBottom: 16, padding: 14, borderRadius: 10, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444", fontSize: 13 }}>
            {error}
          </div>
        )}

        {result && (
          <div id="rotina-print-area">
            {/* Print Header */}
            <div style={{ display: "none" }} className="print-only">
              <h1 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>📅 Rotina de Estudos – {name || "Estudante"}</h1>
              <p style={{ fontSize: 12, color: "#888", marginBottom: 16 }}>{grade} | {goal} | Gerado por Plataforma AURA — IFRN</p>
            </div>
            {/* Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
              {[
                { icon: Clock, label: "Horas/semana", value: result.summary?.weeklyHours || "—" },
                { icon: Target, label: "Foco principal", value: result.summary?.prioritizedSubjects || "—" },
                { icon: TrendingUp, label: "Estratégia", value: result.summary?.mainStrategy || "—" },
              ].map((card, i) => (
                <div key={i} style={{
                  padding: 16, borderRadius: 14, background: CARD_BG, border: `1px solid ${BORDER}`,
                  display: "flex", alignItems: "flex-start", gap: 12,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: `${ACCENT}12`, border: `1px solid ${ACCENT}20`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <card.icon size={16} color={ACCENT} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{card.label}</div>
                    <div style={{ fontSize: 13, color: "#ddd", fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>{card.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
              {Object.entries(TYPE_COLORS).filter(([k]) => k !== "Descanso").map(([type, c]) => (
                <div key={type} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: c.text }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: c.bg, border: `1px solid ${c.border}` }} />
                  {type}
                </div>
              ))}
            </div>

            {/* Weekly Grid */}
            <div style={{
              overflowX: "auto", borderRadius: 16, border: `1px solid ${BORDER}`,
              background: CARD_BG, marginBottom: 24,
            }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${result.days?.length || 1}, minmax(150px, 1fr))`, minWidth: result.days?.length > 4 ? result.days.length * 160 : "auto" }}>
                {/* Day Headers */}
                {result.days?.map((day, di) => (
                  <div key={di} style={{
                    padding: "14px 12px", textAlign: "center",
                    borderBottom: `2px solid ${ACCENT}30`,
                    borderRight: di < result.days.length - 1 ? `1px solid ${BORDER}` : "none",
                    background: `${ACCENT}06`,
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: ACCENT, textTransform: "uppercase", letterSpacing: 1 }}>
                      {DAY_SHORT[day.name] || day.name}
                    </div>
                    <div style={{ fontSize: 10, color: "#666", marginTop: 2 }}>
                      {day.slots?.filter(s => !s.isBreak).length || 0} sessões
                    </div>
                  </div>
                ))}

                {/* Slot Columns */}
                {result.days?.map((day, di) => (
                  <div key={`col-${di}`} style={{
                    borderRight: di < result.days.length - 1 ? `1px solid ${BORDER}` : "none",
                    padding: 8, display: "flex", flexDirection: "column", gap: 6,
                  }}>
                    {day.slots?.map((slot, si) => {
                      const colors = TYPE_COLORS[slot.type] || TYPE_COLORS.Pausa;
                      return (
                        <div key={si} style={{
                          padding: slot.isBreak ? "6px 10px" : "10px 12px",
                          borderRadius: 10,
                          background: colors.bg,
                          border: `1px solid ${colors.border}`,
                          transition: "transform 0.15s",
                        }}>
                          {/* Time */}
                          <div style={{ fontSize: 10, fontWeight: 700, color: colors.text, opacity: 0.8, marginBottom: slot.isBreak ? 0 : 4 }}>
                            {slot.startTime} – {slot.endTime}
                          </div>
                          {!slot.isBreak && (
                            <>
                              <div style={{ fontSize: 12, fontWeight: 600, color: "#e5e5e5", lineHeight: 1.4, marginBottom: 4 }}>
                                {slot.activity}
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
                                <span style={{
                                  fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                                  background: colors.bg, color: colors.text, textTransform: "uppercase", letterSpacing: 0.5,
                                }}>
                                  {slot.type}
                                </span>
                                {slot.tool && slot.tool !== "-" && slot.tool !== "Externo" && (
                                  <span style={{
                                    fontSize: 9, fontWeight: 600, padding: "2px 6px", borderRadius: 4,
                                    background: "rgba(255,255,255,0.06)", color: "#aaa",
                                  }}>
                                    🛠 {slot.tool}
                                  </span>
                                )}
                              </div>
                            </>
                          )}
                          {slot.isBreak && (
                            <span style={{ fontSize: 11, color: "#666" }}>☕ {slot.activity}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            {result.tips?.length > 0 && (
              <div style={{ padding: 20, borderRadius: 14, background: CARD_BG, border: `1px solid ${BORDER}`, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <Lightbulb size={16} color="#fbbf24" />
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>Dicas Personalizadas</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {result.tips.map((tip, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 12, color: ACCENT, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✦</span>
                      <span style={{ fontSize: 13, color: "#bbb", lineHeight: 1.6 }}>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Strategy */}
            {result.weeklyStrategy && (
              <div style={{ padding: 20, borderRadius: 14, background: `${ACCENT}06`, border: `1px solid ${ACCENT}15` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <Brain size={16} color={ACCENT} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>Estratégia Semanal</span>
                </div>
                <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.7, margin: 0 }}>{result.weeklyStrategy}</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Form wizard
  return (
    <div style={{ padding: "24px 16px", maxWidth: 560, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 16, margin: "0 auto 16px",
          background: `linear-gradient(135deg, ${ACCENT}20, ${ACCENT}08)`,
          border: `1px solid ${ACCENT}25`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Sparkles size={26} color={ACCENT} />
        </div>
        <h2 style={{
          fontSize: 22, fontWeight: 800, margin: "0 0 8px",
          background: `linear-gradient(135deg, ${ACCENT}, #fff)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Planejador de Rotina IA
        </h2>
        <p style={{ fontSize: 13, color: "#888", margin: 0 }}>
          Gere uma rotina de estudos personalizada com inteligência artificial
        </p>
      </div>

      <StepIndicator current={step} total={TOTAL_STEPS} />

      {/* Card */}
      <div style={{
        padding: 24, borderRadius: 16, background: CARD_BG, border: `1px solid ${BORDER}`,
      }}>
        {renderStep()}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, gap: 12 }}>
        {step > 0 ? (
          <button onClick={() => setStep(s => s - 1)} style={{
            display: "flex", alignItems: "center", gap: 6, padding: "12px 20px",
            borderRadius: 10, border: `1px solid ${BORDER}`, background: "transparent",
            color: "#aaa", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
          }}>
            <ChevronLeft size={16} /> Voltar
          </button>
        ) : <div />}

        {step < TOTAL_STEPS - 1 ? (
          <button onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()} style={{
            display: "flex", alignItems: "center", gap: 6, padding: "12px 24px",
            borderRadius: 10, border: "none",
            background: canNext() ? ACCENT : "rgba(255,255,255,0.05)",
            color: canNext() ? "#000" : "#555", fontSize: 14, fontWeight: 700,
            cursor: canNext() ? "pointer" : "not-allowed", fontFamily: "inherit",
            transition: "all 0.2s",
          }}>
            Próximo <ChevronRight size={16} />
          </button>
        ) : (
          <button onClick={generateRoutine} disabled={loading} style={{
            display: "flex", alignItems: "center", gap: 8, padding: "12px 28px",
            borderRadius: 10, border: "none",
            background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
            color: "#000", fontSize: 14, fontWeight: 800,
            cursor: loading ? "wait" : "pointer", fontFamily: "inherit",
            boxShadow: `0 4px 20px ${ACCENT}40`,
            transition: "all 0.2s",
          }}>
            {loading ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Gerando...</> : <><Sparkles size={16} /> Gerar Rotina</>}
          </button>
        )}
      </div>
    </div>
  );
}
