import React, { useState, useCallback } from "react";
import { Calendar, Clock, BookOpen, Brain, Target, Sparkles, ChevronRight, ChevronLeft, Plus, X, RotateCw, GraduationCap, Zap, Sun, Moon, Coffee, Timer, Loader2, TrendingUp, Download, CheckCircle2 } from "lucide-react";

const ACCENT = "#00E599";
const INK = "#111827";
const BG = "#FAF8F3";
const CARD_BG = "#FFFFFF";
const BORDER = "#111827";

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
  "Passar no IFRN (Meta Principal)",
  "Melhorar o rendimento geral",
  "Recuperar matérias com defasagem",
  "Gabaritar a prova de Português",
  "Rotina intensiva de reta final",
];
const DIFFICULTIES = ["Fácil", "Média", "Difícil"];
const URGENCIES = ["Normal", "Importante", "Urgente"];

function StepIndicator({ current, total }) {
  return (
    <div className="step-indicator" style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", marginBottom: 28 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === current ? 36 : 12,
            height: 12,
            borderRadius: 6,
            background: i === current ? ACCENT : i < current ? "#FEF08A" : "#E5E7EB",
            border: `2px solid ${INK}`,
            boxShadow: i === current ? `2px 2px 0px ${INK}` : "none",
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      ))}
    </div>
  );
}

function InputField({ label, icon: Icon, value, onChange, type = "text", placeholder }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800, color: INK, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {Icon && <Icon size={15} color="#059669" strokeWidth={2.5} />}
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "13px 16px", borderRadius: 12,
          background: "#FAF8F3", border: `2px solid ${INK}`, boxShadow: `2px 2px 0px ${INK}`,
          color: INK, fontSize: 14, fontWeight: 600, fontFamily: "inherit", outline: "none",
          boxSizing: "border-box", transition: "all 0.15s ease",
        }}
        onFocus={e => { e.target.style.background = "#FFFFFF"; e.target.style.boxShadow = `3px 3px 0px ${ACCENT}`; }}
        onBlur={e => { e.target.style.background = "#FAF8F3"; e.target.style.boxShadow = `2px 2px 0px ${INK}`; }}
      />
    </div>
  );
}

function SelectField({ label, icon: Icon, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800, color: INK, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {Icon && <Icon size={15} color="#059669" strokeWidth={2.5} />}
        {label}
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map(opt => {
          const val = typeof opt === "string" ? opt : opt.value;
          const lbl = typeof opt === "string" ? opt : opt.label;
          const active = value === val;
          return (
            <button
              key={val}
              type="button"
              onClick={() => onChange(val)}
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                border: `2px solid ${INK}`,
                boxShadow: active ? `3px 3px 0px ${INK}` : `1.5px 1.5px 0px ${INK}`,
                background: active ? ACCENT : "#FAF8F3",
                color: INK,
                fontSize: 13,
                fontWeight: active ? 900 : 700,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.15s ease",
                transform: active ? "translate(-1px, -1px)" : "none",
              }}
            >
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
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800, color: INK, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        <Calendar size={15} color="#059669" strokeWidth={2.5} />
        Dias disponíveis para estudar
      </label>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {DAYS_OPTIONS.map(d => {
          const active = selected.includes(d.key);
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => {
                onChange(active ? selected.filter(s => s !== d.key) : [...selected, d.key]);
              }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${INK}`,
                boxShadow: active ? `3px 3px 0px ${INK}` : `1.5px 1.5px 0px ${INK}`,
                background: active ? "#FEF08A" : "#FAF8F3",
                color: INK,
                fontSize: 14,
                fontWeight: 900,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.15s ease",
                transform: active ? "translate(-1px, -1px)" : "none",
              }}
            >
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
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800, color: INK, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        <BookOpen size={15} color="#059669" strokeWidth={2.5} />
        Disciplinas e Prioridades
      </label>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {subjects.map((s, i) => (
          <div key={i} style={{
            padding: 16, borderRadius: 14, background: "#FAF8F3", border: `2px solid ${INK}`,
            boxShadow: `3px 3px 0px ${INK}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <input
                value={s.name} onChange={e => updateSubject(i, "name", e.target.value)}
                placeholder="Ex: Português, Redação, Matemática"
                style={{
                  flex: 1, padding: "10px 14px", borderRadius: 10,
                  background: "#FFFFFF", border: `2px solid ${INK}`,
                  color: INK, fontSize: 14, fontWeight: 700, fontFamily: "inherit", outline: "none",
                }}
              />
              <button
                type="button"
                onClick={() => removeSubject(i)}
                style={{
                  width: 36, height: 36, borderRadius: 10, border: `2px solid ${INK}`,
                  boxShadow: `2px 2px 0px ${INK}`, background: "#FEE2E2", color: "#991B1B",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <div>
                <span style={{ fontSize: 11, color: "#4B5563", display: "block", marginBottom: 4, fontWeight: 800, textTransform: "uppercase" }}>Dificuldade</span>
                <div style={{ display: "flex", gap: 6 }}>
                  {DIFFICULTIES.map(d => (
                    <button key={d} type="button" onClick={() => updateSubject(i, "difficulty", d)} style={{
                      padding: "5px 12px", borderRadius: 8, fontSize: 11, fontWeight: 800, fontFamily: "inherit", cursor: "pointer",
                      border: `1.5px solid ${INK}`,
                      background: s.difficulty === d ? ACCENT : "#FFFFFF",
                      color: INK,
                    }}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: "#4B5563", display: "block", marginBottom: 4, fontWeight: 800, textTransform: "uppercase" }}>Urgência</span>
                <div style={{ display: "flex", gap: 6 }}>
                  {URGENCIES.map(u => (
                    <button key={u} type="button" onClick={() => updateSubject(i, "urgency", u)} style={{
                      padding: "5px 12px", borderRadius: 8, fontSize: 11, fontWeight: 800, fontFamily: "inherit", cursor: "pointer",
                      border: `1.5px solid ${INK}`,
                      background: s.urgency === u ? "#FEF08A" : "#FFFFFF",
                      color: INK,
                    }}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addSubject}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "12px 16px", borderRadius: 12,
            border: `2px dashed ${INK}`, background: "#FFFFFF",
            color: INK, fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit",
            transition: "all 0.15s ease",
          }}
        >
          <Plus size={16} strokeWidth={2.5} /> Adicionar disciplina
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

  const [name, setName] = useState("");
  const [grade, setGrade] = useState("9º ano");
  const [goal, setGoal] = useState("Passar no IFRN (Meta Principal)");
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

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <>
            <span style={{ display: "inline-block", background: "#FEF08A", border: `1.5px solid ${INK}`, padding: "2px 10px", borderRadius: 6, fontSize: 10, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 6 }}>
              Passo 1 de 4
            </span>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: INK, margin: "0 0 6px", letterSpacing: "-0.02em" }}>Identificação do Aluno</h3>
            <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 24, fontWeight: 600 }}>Personalize as bases da sua rotina para o IFRN.</p>
            <InputField label="Seu nome ou apelido" icon={GraduationCap} value={name} onChange={setName} placeholder="Como gostaria de ser chamado?" />
            <SelectField label="Ano escolar atual" icon={BookOpen} value={grade} onChange={setGrade} options={GRADES} />
            <SelectField label="Objetivo no preparatório" icon={Target} value={goal} onChange={setGoal} options={GOALS} />
          </>
        );
      case 1:
        return (
          <>
            <span style={{ display: "inline-block", background: "#FEF08A", border: `1.5px solid ${INK}`, padding: "2px 10px", borderRadius: 6, fontSize: 10, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 6 }}>
              Passo 2 de 4
            </span>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: INK, margin: "0 0 6px", letterSpacing: "-0.02em" }}>Janelas de Horário</h3>
            <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 24, fontWeight: 600 }}>Mapeamos seu dia para garantir um plano sustentável e produtivo.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <InputField label="Horário de acordar" icon={Sun} value={wakeTime} onChange={setWakeTime} type="time" />
              <InputField label="Horário de dormir" icon={Moon} value={sleepTime} onChange={setSleepTime} type="time" />
            </div>
            <InputField label="Turno escolar" icon={Clock} value={schoolHours} onChange={setSchoolHours} placeholder="Ex: 07:00 às 12:00" />
            <InputField label="Tempo de locomoção" icon={Clock} value={commuteTime} onChange={setCommuteTime} placeholder="Ex: 30 minutos" />
            <InputField label="Compromissos fixos" icon={Calendar} value={fixedActivities} onChange={setFixedActivities} placeholder="Ex: Curso de inglês terça e quinta" />
            <InputField label="Horas livres diárias para estudo" icon={Timer} value={hoursPerDay} onChange={setHoursPerDay} placeholder="Ex: 2 horas" />
            <MultiSelectDays selected={availableDays} onChange={setAvailableDays} />
          </>
        );
      case 2:
        return (
          <>
            <span style={{ display: "inline-block", background: "#FEF08A", border: `1.5px solid ${INK}`, padding: "2px 10px", borderRadius: 6, fontSize: 10, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 6 }}>
              Passo 3 de 4
            </span>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: INK, margin: "0 0 6px", letterSpacing: "-0.02em" }}>Disciplinas e Foco</h3>
            <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 24, fontWeight: 600 }}>Defina suas prioridades e formato predileto de estudo.</p>
            <SubjectManager subjects={subjects} onChange={setSubjects} />
            <SelectField label="Melhor período de concentração" icon={Coffee} value={preferredPeriod} onChange={setPreferredPeriod}
              options={[
                { value: "manha", label: "☀️ Manhã" },
                { value: "tarde", label: "🌤️ Tarde" },
                { value: "noite", label: "🌙 Noite" },
              ]}
            />
            <SelectField label="Tempo por bloco de estudo" icon={Timer} value={sessionLength} onChange={setSessionLength}
              options={[
                { value: "curta", label: "Curtos (25 min)" },
                { value: "média", label: "Médios (35 min)" },
                { value: "longa", label: "Longos (50 min)" },
              ]}
            />
          </>
        );
      case 3:
        return (
          <>
            <span style={{ display: "inline-block", background: "#FEF08A", border: `1.5px solid ${INK}`, padding: "2px 10px", borderRadius: 6, fontSize: 10, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 6 }}>
              Passo 4 de 4
            </span>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: INK, margin: "0 0 6px", letterSpacing: "-0.02em" }}>Estratégia de Aprendizado</h3>
            <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 24, fontWeight: 600 }}>Como a Inteligência Artificial deve estruturar seus blocos?</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { key: "simple", icon: Zap, title: "Modo Direto e Essencial", desc: "Cronograma equilibrado e enxuto. Perfeito para manter ritmo regular sem sobrecarga." },
                { key: "advanced", icon: Brain, title: "Modo Avançado (Padrão IFRN)", desc: "Distribui em Teoria, Prática de Questões, Revisão Ativa e Simulados periódicos." },
              ].map(m => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMode(m.key)}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: 16, padding: 18, borderRadius: 14,
                    border: `2.5px solid ${INK}`,
                    boxShadow: mode === m.key ? `4px 4px 0px ${INK}` : `2px 2px 0px ${INK}`,
                    background: mode === m.key ? "#D1FAE5" : "#FAF8F3",
                    cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: mode === m.key ? ACCENT : "#FFFFFF",
                    border: `2px solid ${INK}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <m.icon size={20} color={INK} strokeWidth={2.5} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 900, color: INK }}>{m.title}</div>
                    <div style={{ fontSize: 12, color: "#4B5563", marginTop: 4, lineHeight: 1.5, fontWeight: 600 }}>{m.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 24, padding: 18, borderRadius: 14, background: "#FEF08A", border: `2px solid ${INK}`, boxShadow: `3px 3px 0px ${INK}` }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: INK, marginBottom: 8, textTransform: "uppercase" }}>📋 Resumo do seu Perfil</div>
              <div style={{ fontSize: 12, color: INK, lineHeight: 1.8, fontWeight: 700 }}>
                <div><strong>Ano:</strong> {grade} | <strong>Meta:</strong> {goal}</div>
                <div><strong>Carga:</strong> {hoursPerDay}h/dia | <strong>Período:</strong> {preferredPeriod}</div>
                <div><strong>Matérias:</strong> {subjects.map(s => s.name).filter(Boolean).join(", ") || "Nenhuma"}</div>
              </div>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  const TYPE_COLORS = {
    Teoria: { bg: "#BAE6FD", border: INK, text: INK },
    Prática: { bg: "#D1FAE5", border: INK, text: INK },
    Revisão: { bg: "#FEF08A", border: INK, text: INK },
    Simulado: { bg: "#E9D5FF", border: INK, text: INK },
    Pausa: { bg: "#FAF8F3", border: INK, text: "#6B7280" },
    Descanso: { bg: "#FAF8F3", border: INK, text: "#6B7280" },
  };

  const DAY_SHORT = {
    "Segunda-feira": "Seg", "Terça-feira": "Ter", "Quarta-feira": "Qua",
    "Quinta-feira": "Qui", "Sexta-feira": "Sex", "Sábado": "Sáb", "Domingo": "Dom",
  };

  if (step === TOTAL_STEPS || result) {
    return (
      <div style={{ padding: "28px 20px 80px", maxWidth: 1100, margin: "0 auto", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 14 }}>
          <div>
            <span style={{ display: "inline-block", background: ACCENT, border: `1.5px solid ${INK}`, padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 4 }}>
              Plano de Estudos IA
            </span>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: INK, margin: 0, letterSpacing: "-0.02em" }}>
              📅 Sua Rotina Inteligente para o IFRN
            </h2>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => window.print()}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                borderRadius: 12, border: `2px solid ${INK}`, background: ACCENT,
                boxShadow: `3px 3px 0px ${INK}`, color: INK, fontSize: 13, cursor: "pointer",
                fontFamily: "inherit", fontWeight: 900,
              }}
            >
              <Download size={15} strokeWidth={2.5} /> Baixar PDF
            </button>
            <button
              onClick={resetForm}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
                borderRadius: 12, border: `2px solid ${INK}`, background: "#FFFFFF",
                boxShadow: `3px 3px 0px ${INK}`, color: INK, fontSize: 13, cursor: "pointer",
                fontFamily: "inherit", fontWeight: 800,
              }}
            >
              <RotateCw size={15} strokeWidth={2.5} /> Refazer Rotina
            </button>
          </div>
        </div>

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, padding: 18, borderRadius: 14, background: "#D1FAE5", border: `2px solid ${INK}`, boxShadow: `3px 3px 0px ${INK}` }}>
            <Loader2 size={22} color="#059669" className="animate-spin" />
            <span style={{ fontSize: 15, color: INK, fontWeight: 800 }}>A IA está construindo seu cronograma de estudos sob medida...</span>
          </div>
        )}

        {error && (
          <div style={{ marginBottom: 20, padding: 16, borderRadius: 14, background: "#FEE2E2", border: `2px solid ${INK}`, boxShadow: `3px 3px 0px ${INK}`, color: "#991B1B", fontSize: 14, fontWeight: 700 }}>
            {error}
          </div>
        )}

        {result && (
          <div>
            {/* Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 28 }}>
              {[
                { icon: Clock, label: "Horas Semanais", value: result.summary?.weeklyHours || "12 horas", bg: "#FEF08A" },
                { icon: Target, label: "Foco Prioritário", value: result.summary?.prioritizedSubjects || "Português & Redação", bg: "#D1FAE5" },
                { icon: TrendingUp, label: "Metodologia", value: result.summary?.mainStrategy || "Ciclos Pomodoro + Fixação Ativa", bg: "#BAE6FD" },
              ].map((card, i) => (
                <div key={i} style={{
                  padding: 18, borderRadius: 16, background: card.bg, border: `2.5px solid ${INK}`,
                  boxShadow: `4px 4px 0px ${INK}`, display: "flex", alignItems: "center", gap: 14,
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: "#FFFFFF", border: `2px solid ${INK}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <card.icon size={20} color={INK} strokeWidth={2.5} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: INK, fontWeight: 900, textTransform: "uppercase", letterSpacing: 0.5 }}>{card.label}</div>
                    <div style={{ fontSize: 14, color: INK, fontWeight: 900, marginTop: 3 }}>{card.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Weekly Grid */}
            <div style={{
              overflowX: "auto", borderRadius: 18, border: `3px solid ${INK}`,
              boxShadow: `6px 6px 0px ${INK}`, background: "#FFFFFF", marginBottom: 28,
            }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${result.days?.length || 5}, minmax(160px, 1fr))` }}>
                {result.days?.map((day, di) => (
                  <div key={di} style={{
                    borderRight: di < (result.days?.length || 5) - 1 ? `2px solid ${INK}` : "none",
                  }}>
                    <div style={{
                      padding: "14px 12px", textAlign: "center",
                      borderBottom: `2.5px solid ${INK}`,
                      background: "#FEF08A",
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: INK, textTransform: "uppercase", letterSpacing: 0.5 }}>
                        {DAY_SHORT[day.name] || day.name}
                      </div>
                      <div style={{ fontSize: 11, color: "#4B5563", marginTop: 2, fontWeight: 700 }}>
                        {day.slots?.filter(s => !s.isBreak).length || 0} sessões
                      </div>
                    </div>

                    <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                      {day.slots?.map((slot, si) => {
                        const styleConfig = TYPE_COLORS[slot.type] || TYPE_COLORS.Prática;
                        return (
                          <div key={si} style={{
                            padding: "10px 12px", borderRadius: 10,
                            background: styleConfig.bg, border: `1.5px solid ${INK}`,
                            boxShadow: `2px 2px 0px ${INK}`,
                          }}>
                            <div style={{ fontSize: 10, fontWeight: 900, color: INK, textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
                              <span>{slot.time || "Sessão"}</span>
                              <span>{slot.type}</span>
                            </div>
                            <div style={{ fontSize: 12, fontWeight: 800, color: INK, marginTop: 4 }}>
                              {slot.subject || slot.activity || slot.name}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: BG,
      backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)",
      backgroundSize: "26px 26px",
      padding: "36px 20px 80px",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <span style={{
            display: "inline-block", background: "#FEF08A", border: `2px solid ${INK}`,
            boxShadow: `2px 2px 0px ${INK}`, borderRadius: 999, padding: "4px 14px",
            fontSize: 11, fontWeight: 900, color: INK, textTransform: "uppercase", marginBottom: 12,
          }}>
            Assistente de Produtividade AURA
          </span>
          <h1 style={{ fontSize: 30, fontWeight: 900, color: INK, letterSpacing: "-0.03em", margin: "0 0 8px" }}>
            Gerador de Rotina IA
          </h1>
          <p style={{ fontSize: 14, color: "#4B5563", margin: 0, fontWeight: 600 }}>
            Crie um plano de estudos blindado e realista para ser aprovado no IFRN.
          </p>
        </div>

        {/* Wizard Card */}
        <div style={{
          background: "#FFFFFF", border: `3px solid ${INK}`, borderRadius: 24,
          boxShadow: `8px 8px 0px ${INK}`, padding: "36px 32px", overflow: "hidden",
        }}>
          <StepIndicator current={step} total={TOTAL_STEPS} />

          {renderStep()}

          {/* Nav Buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "14px 22px",
                  borderRadius: 12, border: `2px solid ${INK}`, background: "#FAF8F3",
                  boxShadow: `3px 3px 0px ${INK}`, color: INK, fontWeight: 800, fontSize: 14,
                  cursor: "pointer", fontFamily: "inherit",
                }}
              >
                <ChevronLeft size={16} strokeWidth={2.5} /> Voltar
              </button>
            )}

            <button
              type="button"
              onClick={step === TOTAL_STEPS - 1 ? generateRoutine : () => setStep(step + 1)}
              disabled={!canNext() || loading}
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "16px 24px", borderRadius: 12, border: `2.5px solid ${INK}`,
                background: ACCENT, boxShadow: `4px 4px 0px ${INK}`, color: INK,
                fontWeight: 900, fontSize: 15, cursor: canNext() && !loading ? "pointer" : "not-allowed",
                fontFamily: "inherit", textTransform: "uppercase", letterSpacing: 0.5,
                opacity: canNext() && !loading ? 1 : 0.6,
              }}
            >
              {loading ? (
                <><Loader2 size={18} className="animate-spin" /> Gerando Rotina com IA…</>
              ) : step === TOTAL_STEPS - 1 ? (
                <>Gerar Minha Rotina Agora →</>
              ) : (
                <>Próximo Passo →</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
