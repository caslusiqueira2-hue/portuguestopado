import { callAI } from "../shared/aiClient.js";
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
const SIMULADO_TOPICS = [
  { id: "interpretacao", label: "Interpretação de Texto", icon: BookOpen, color: "#1D4ED8", desc: "Inferência, tipologias, ideia principal" },
  { id: "fonologia", label: "Fonologia", icon: Volume2, color: "#047857", desc: "Fonemas, sílabas, acentuação" },
  { id: "classes", label: "Classes de Palavras", icon: Shapes, color: "#92400E", desc: "Substantivos, verbos, pronomes..." },
  { id: "formacao", label: "Formação de Palavras", icon: Puzzle, color: "#6D28D9", desc: "Derivação, composição, afixos" },
  { id: "sintaxe", label: "Sintaxe", icon: Network, color: "#9D174D", desc: "Sujeito, predicado, orações" },
  { id: "ortografia", label: "Ortografia e Pontuação", icon: PenLine, color: "#B91C1C", desc: "Crase, vírgula, por que/porque" },
];

export function SimuladoIAPage({ session, onOpenLesson, catalog, onCompleted }) {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [quantity, setQuantity] = useState(10);
  const [phase, setPhase] = useState("setup"); // setup, loading, quiz, result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [error,setError]=useState(null);
  const [attemptId,setAttemptId]=useState(null);
  const [result,setResult]=useState(null);
  const [saving,setSaving]=useState(false);

  const generateQuestions = async () => {
    if (selectedTopics.length === 0) return;
    setPhase("loading");
    setError(null);

    try {
      const topicIds = selectedTopics.map(t => t.id);
      const resp = await callAI("generate-questions", { topics: topicIds, quantity });

      if (!resp.ok) {
        const err = await resp.json();
        throw new Error(err.error || "Erro ao gerar questões");
      }

      const data = await resp.json();
      if (data.attemptId && data.questions && data.questions.length > 0) {
        setAttemptId(data.attemptId);setResult(null);setSelectedAnswer(null);setShowExplanation(false);
        setQuestions(data.questions);
        setCurrent(0);
        setAnswers({});
        setPhase("quiz");
      } else {
        throw new Error("Nenhuma questão gerada");
      }
    } catch (e) {
      setError(e.message);
      setPhase("setup");
    }
  };

  const handleAnswer = (idx) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setAnswers(prev => ({ ...prev, [current]: idx }));
    setShowExplanation(true);
  };

  const nextQuestion=async()=>{
    if(saving||selectedAnswer===null)return;
    if(current<questions.length-1){setCurrent(current+1);setSelectedAnswer(null);setShowExplanation(false);return;}
    setSaving(true);setError(null);
    try{
      const all=questions.map((_,i)=>i===current?selectedAnswer:answers[i]);
      const {data,error}=await supabase.rpc("aura_complete_simulado",{_attempt:attemptId,_answers:all});
      if(error||!data)throw error||new Error("Não foi possível salvar");
      setResult(data);setPhase("result");onCompleted?.();
    }catch{setError("Não foi possível salvar o simulado. Clique novamente em finalizar para tentar.");}
    finally{setSaving(false);}
  };
  const score=result?.correct??questions.filter((q,i)=>answers[i]===q.correta).length;
  const toggleTopic = (topic) => {
    setSelectedTopics(prev => {
      const exists = prev.find(t => t.id === topic.id);
      if (exists) return prev.filter(t => t.id !== topic.id);
      return [...prev, topic];
    });
  };
  const topicLabels = selectedTopics.map(t => t.label).join(", ") || "Temas";

  // SETUP phase
  if (phase === "setup") {
    return (
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 100px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px",
            borderRadius: 20, background: "rgba(16,185,129,0.1)", border: "1.5px solid #111827",
            fontSize: 11, fontWeight: 700, color: ACCENT_DARK, marginBottom: 16,
          }}>
            <Sparkles size={14} /> Powered by IA
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#111827", marginBottom: 8, letterSpacing: "-0.03em" }}>Simulado IA</h1>
          <p style={{ fontSize: 14, color: "#4B5563", maxWidth: 400, margin: "0 auto" }}>
            Questões geradas por Inteligência Artificial no estilo das provas do IFRN
          </p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1.5px solid #111827",
            borderRadius: 12, padding: "14px 18px", marginBottom: 24,
            display: "flex", alignItems: "center", gap: 10, color: "#B91C1C", fontSize: 13,
          }}>
            <AlertTriangle size={16} /> {error}
          </div>
        )}

        {/* Topic Selection */}
        <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 14 }}>Escolha os temas <span style={{ fontSize: 11, fontWeight: 500, color: "#4B5563" }}>(selecione um ou mais)</span></h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10, marginBottom: 32 }}>
          {SIMULADO_TOPICS.map(topic => {
            const active = selectedTopics.some(t => t.id === topic.id);
            return (
              <button key={topic.id} onClick={() => toggleTopic(topic)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "16px",
                borderRadius: 14, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                background: active ? `${topic.color}15` : CARD_BG,
                border: active ? `2px solid ${topic.color}50` : `1.5px solid ${BORDER}`,
                transition: "all 0.2s",
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: `${topic.color}15`, border: `1px solid ${topic.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <topic.icon size={18} strokeWidth={1.5} color={topic.color} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: active ? topic.color : "#111827" }}>{topic.label}</div>
                  <div style={{ fontSize: 11, color: "#4B5563", marginTop: 2 }}>{topic.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quantity Selection */}
        <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 14 }}>Quantidade de questões</h3>
        <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
          {[5, 10, 15].map(n => (
            <button key={n} onClick={() => setQuantity(n)} style={{
              flex: 1, padding: "16px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
              background: quantity === n ? `${ACCENT}15` : CARD_BG,
              border: quantity === n ? `2px solid ${ACCENT}50` : `1.5px solid ${BORDER}`,
              color: quantity === n ? ACCENT_DARK : "#4B5563",
              fontSize: 20, fontWeight: 900, transition: "all 0.2s",
            }}>
              {n}
              <div style={{ fontSize: 10, fontWeight: 600, color: "#555", marginTop: 4 }}>questões</div>
            </button>
          ))}
        </div>

        {/* Generate Button */}
        <button
          onClick={generateQuestions}
          disabled={selectedTopics.length === 0}
          style={{
            width: "100%", padding: "18px 32px", borderRadius: 14,
            background: selectedTopics.length > 0 ? `#00E599` : "#F3F4F6",
            border: "none",
            color: selectedTopics.length > 0 ? "#111827" : "#555",
            fontWeight: 800, fontSize: 15, cursor: selectedTopics.length > 0 ? "pointer" : "not-allowed",
            fontFamily: "inherit", transition: "all 0.3s",
            boxShadow: selectedTopics.length > 0 ? "4px 4px 0 #111827" : "none",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}
        >
          <Brain size={20} /> Gerar Simulado
        </button>
      </main>
    );
  }

  // LOADING phase
  if (phase === "loading") {
    return (
      <main style={{ maxWidth: 600, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20, margin: "0 auto 24px",
          background: `linear-gradient(135deg, ${ACCENT}20, ${ACCENT}05)`,
          border: `1px solid ${ACCENT}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "pulse 1.5s ease-in-out infinite",
        }}>
          <Brain size={36} color={ACCENT_DARK} />
        </div>
        <style>{`@keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.05); } }`}</style>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#111827", marginBottom: 8 }}>Gerando seu simulado...</h2>
        <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 8 }}>A IA está criando {quantity} questões sobre {topicLabels}</p>
        <p style={{ fontSize: 11, color: "#444" }}>Isso pode levar alguns segundos</p>
      </main>
    );
  }

  // QUIZ phase
  if (phase === "quiz") {
    const q = questions[current];
    if (!q) return null;

    return (
      <main style={{ maxWidth: 700, margin: "0 auto", padding: "32px 24px 100px" }}>
        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#555" }}>
            {current + 1}/{questions.length}
          </span>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: "#E5E7EB", overflow: "hidden" }}>
            <div style={{
              width: `${((current + 1) / questions.length) * 100}%`, height: "100%",
              background: "#00E599", borderRadius: 2,
              transition: "width 0.4s ease",
            }} />
          </div>
          {selectedTopics.map(t => (
            <span key={t.id} style={{
              padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700,
              background: `${t.color}15`, color: t.color,
              border: `1px solid ${t.color}30`,
            }}>
              {t.label}
            </span>
          ))}
        </div>

        {/* Question Card */}
        <div className="aura-panel" style={{
          background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 20, padding: "28px 24px",
          boxShadow: "4px 4px 0 #111827",
        }}>
          {/* Base text */}
          {q.texto_base && (
            <div className="aura-panel" style={{
              background: "#F3F4F6", border: `1.5px solid ${BORDER}`,
              borderLeft: `3px solid ${selectedTopics[0]?.color || ACCENT}`,
              borderRadius: "0 12px 12px 0", padding: "16px 18px", marginBottom: 20,
              fontSize: 13, color: "#4B5563", lineHeight: 1.8, fontStyle: "italic",
            }}>
              {q.texto_base}
            </div>
          )}

          {/* Question */}
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", lineHeight: 1.7, marginBottom: 20 }}>
            {q.enunciado}
          </h3>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {q.alternativas.map((alt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === q.correta;
              const showResult = selectedAnswer !== null;
              let bg = "#FFFFFF";
              let borderColor = BORDER;
              let textColor = "#111827";

              if (showResult) {
                if (isCorrect) {
                  bg = "#D1FAE5";
                  borderColor = "#047857";
                  textColor = "#065F46";
                } else if (isSelected && !isCorrect) {
                  bg = "#FECACA";
                  borderColor = "#B91C1C";
                  textColor = "#991B1B";
                }
              }

              return (
                <button key={idx} onClick={() => handleAnswer(idx)} style={{
                  display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px",
                  borderRadius: 12, cursor: selectedAnswer !== null ? "default" : "pointer",
                  fontFamily: "inherit", textAlign: "left",
                  background: bg, border: `1px solid ${borderColor}`,
                  transition: "all 0.2s", width: "100%",
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 800,
                    background: showResult && isCorrect ? `${ACCENT}20` : showResult && isSelected ? "rgba(239,68,68,0.15)" : "#F3F4F6",
                    color: textColor,
                    border: `1px solid ${borderColor}`,
                  }}>
                    {showResult && isCorrect ? <CheckCircle size={16} /> : showResult && isSelected ? <XCircle size={16} /> : String.fromCharCode(65 + idx)}
                  </div>
                  <span style={{ fontSize: 13, color: textColor, lineHeight: 1.6, flex: 1 }}>
                    {alt.replace(/^[A-D]\)\s*/, "")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div style={{
              marginTop: 20, padding: "16px 18px", borderRadius: 12,
              background: `linear-gradient(135deg, ${ACCENT}08, ${ACCENT}03)`,
              border: `1px solid ${ACCENT}20`,
              borderLeft: `3px solid ${ACCENT}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <Lightbulb size={16} color={ACCENT_DARK} />
                <span style={{ fontSize: 11, fontWeight: 800, color: ACCENT_DARK, textTransform: "uppercase", letterSpacing: "0.08em" }}>Explicação</span>
              </div>
              <p style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.7, margin: 0 }}>{q.explicacao}</p>
            </div>
          )}

          {/* Next button */}
          {selectedAnswer !== null && (
            {error && <p role="alert" style={{color:"#B91C1C",fontSize:13,margin:"10px 0"}}>{error}</p>}
              <button disabled={saving} onClick={nextQuestion} style={{
              marginTop: 20, width: "100%", padding: "14px", borderRadius: 12,
              background: "#00E599",
              border: "none", color: "#111827", fontWeight: 700, fontSize: 14,
              cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              {current < questions.length - 1 ? (
                <><span>Próxima questão</span><ChevronRight size={18} /></>
              ) : (
                <><span>Ver resultado</span><Trophy size={18} /></>
              )}
            </button>
          )}
        </div>
      </main>
    );
  }

  // RESULT phase
  if (phase === "result") {
    const pct = Math.round((score / questions.length) * 100);
    const resultColor = pct >= 70 ? "#047857" : pct >= 50 ? "#92400E" : "#B91C1C";

    // Per-topic performance analysis
    const topicStats = {};
    questions.forEach((q, i) => {
      const slug = q.topic || "geral";
      if (!topicStats[slug]) topicStats[slug] = { total: 0, correct: 0 };
      topicStats[slug].total++;
      if (answers[i] === q.correta) topicStats[slug].correct++;
    });

    const topicDescMap = {};
    SIMULADO_TOPICS.forEach(t => { topicDescMap[t.id] = t; });

    const weakTopics = Object.entries(topicStats)
      .filter(([, s]) => (s.correct / s.total) < 0.6)
      .sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total));

    const strongTopics = Object.entries(topicStats)
      .filter(([, s]) => (s.correct / s.total) >= 0.8);

    let feedbackLines = [];
    if (pct >= 80) {
      feedbackLines.push("🎯 Desempenho excelente! Você demonstra domínio sólido dos conteúdos.");
    } else if (pct >= 60) {
      feedbackLines.push("👍 Bom desempenho! Mas ainda há espaço para melhorar em alguns temas.");
    } else {
      feedbackLines.push("📚 Você precisa reforçar seus estudos. Não desanime, a prática leva à perfeição!");
    }

    if (weakTopics.length > 0) {
      weakTopics.forEach(([slug, s]) => {
        const tp = topicDescMap[slug];
        const tpName = tp ? tp.label : slug;
        const tpPct = Math.round((s.correct / s.total) * 100);
        if (tpPct === 0) {
          feedbackLines.push(`🔴 ${tpName}: Você errou todas as questões. Revise esse módulo com atenção!`);
        } else {
          feedbackLines.push(`🟡 ${tpName}: Acertou ${tpPct}% (${s.correct}/${s.total}). Recomendo revisar esse conteúdo.`);
        }
      });
    }

    if (strongTopics.length > 0) {
      strongTopics.forEach(([slug, s]) => {
        const tp = topicDescMap[slug];
        const tpName = tp ? tp.label : slug;
        feedbackLines.push(`🟢 ${tpName}: Ótimo domínio! (${s.correct}/${s.total} acertos)`);
      });
    }

    if (pct < 70) {
      feedbackLines.push("💡 Dica: Refaça as aulas dos módulos com pior desempenho antes de tentar outro simulado.");
    }

    return (
      <main style={{ maxWidth: 600, margin: "0 auto", padding: "40px 24px 100px", textAlign: "center" }}>
        <div style={{
          width: 100, height: 100, borderRadius: 24, margin: "0 auto 24px",
          background: `${resultColor}15`, border: `2px solid ${resultColor}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {pct >= 70 ? <Trophy size={44} color={resultColor} /> : pct >= 50 ? <Star size={44} color={resultColor} /> : <Target size={44} color={resultColor} />}
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 8 }}>
          {pct >= 70 ? "Excelente!" : pct >= 50 ? "Bom trabalho!" : "Continue praticando!"}
        </h2>
        <p style={{ fontSize: 14, color: "#4B5563", marginBottom: 32 }}>
          Simulado de {topicLabels}
        </p>

        {/* Score ring */}
        <div style={{
          width: 140, height: 140, borderRadius: "50%", margin: "0 auto 32px",
          background: `conic-gradient(${resultColor} ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `4px 4px 0 #111827`,
        }}>
          <div style={{
            width: 116, height: 116, borderRadius: "50%", background: BG,
            display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
          }}>
            <span style={{ fontSize: 32, fontWeight: 900, color: resultColor }}>{score}</span>
            <span style={{ fontSize: 11, color: "#555" }}>de {questions.length}</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 32 }}>
          {[
            { label: "Acertos", value: score, color: ACCENT_DARK },
            { label: "Erros", value: questions.length - score, color: "#B91C1C" },
            { label: "XP ganho", value: `+${result?.xp ?? 0}`, color: "#92400E" },
          ].map(s => (
            <div key={s.label} style={{
              padding: "14px", borderRadius: 14,
              background: CARD_BG, border: `1.5px solid ${BORDER}`,
            }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#555", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feedback pedagógico */}
        <div style={{
          textAlign: "left", padding: "20px 22px", borderRadius: 16,
          background: CARD_BG, border: `1.5px solid ${BORDER}`,
          marginBottom: 32,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Lightbulb size={18} color={ACCENT_DARK} />
            <span style={{ fontSize: 13, fontWeight: 800, color: ACCENT_DARK, textTransform: "uppercase", letterSpacing: "0.06em" }}>Feedback do Professor IA</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {feedbackLines.map((line, i) => (
              <p key={i} style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.7, margin: 0 }}>{line}</p>
            ))}
          </div>
        </div>

        {/* Per-topic bars */}
        {Object.keys(topicStats).length > 1 && (
          <div style={{
            textAlign: "left", padding: "20px 22px", borderRadius: 16,
            background: CARD_BG, border: `1.5px solid ${BORDER}`,
            marginBottom: 32,
          }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 14, display: "block" }}>Desempenho por tema</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {Object.entries(topicStats).map(([slug, s]) => {
                const tp = topicDescMap[slug];
                const tpPct = Math.round((s.correct / s.total) * 100);
                const barColor = tpPct >= 80 ? "#047857" : tpPct >= 50 ? "#92400E" : "#B91C1C";
                return (
                  <div key={slug}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: tp?.color || "#4B5563" }}>
                        {tp?.label || slug}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: barColor }}>{tpPct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: "#E5E7EB", overflow: "hidden" }}>
                      <div style={{
                        width: `${tpPct}%`, height: "100%", borderRadius: 3,
                        background: barColor, transition: "width 0.6s ease",
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Recommended lessons for weak topics */}
        {weakTopics.length > 0 && onOpenLesson && catalog && (
          <div style={{
            textAlign: "left", padding: "20px 22px", borderRadius: 16,
            background: CARD_BG, border: `1.5px solid ${BORDER}`,
            marginBottom: 32,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <BookOpen size={18} color={ACCENT_DARK} />
              <span style={{ fontSize: 13, fontWeight: 800, color: ACCENT_DARK, textTransform: "uppercase", letterSpacing: "0.06em" }}>Aulas Recomendadas</span>
            </div>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 14 }}>Revise essas aulas para melhorar nos temas mais fracos:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {weakTopics.map(([slug]) => {
                const area = catalog.areas.find(a => a.slug === slug);
                if (!area) return null;
                return area.modulos.slice(0, 2).map(mod => (
                  <button key={mod.slug} onClick={() => onOpenLesson({ area, modulo: mod })} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                    borderRadius: 10, background: "#F3F4F6", border: `1.5px solid ${BORDER}`,
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left", width: "100%",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.06)"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.borderColor = BORDER; }}
                  >
                    {area.icon && <area.icon size={16} color={ACCENT_DARK} strokeWidth={1.5} />}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{mod.title}</div>
                      <div style={{ fontSize: 11, color: "#555" }}>{area.title}</div>
                    </div>
                    <ChevronRight size={14} color="#555" />
                  </button>
                ));
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => { setPhase("setup"); setSelectedAnswer(null); setShowExplanation(false); }} style={{
            flex: 1, padding: "14px", borderRadius: 12,
            background: "#F3F4F6", border: `1.5px solid ${BORDER}`,
            color: "#4B5563", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
          }}>
            Novo simulado
          </button>
          <button onClick={generateQuestions} style={{
            flex: 1, padding: "14px", borderRadius: 12,
            background: "#00E599",
            border: "none", color: "#111827", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <RotateCcw size={14} /> Repetir tema
          </button>
        </div>
      </main>
    );
  }

  return null;
}

