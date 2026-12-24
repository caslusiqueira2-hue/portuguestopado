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
import { Callout, SectionDivider, SectionTitle, SecResumo, useLessonNavigation, LessonMenuToggle, SecCrase, SecPontuacao } from "./LessonShared.jsx";
const ortografiaQuiz = [
  { id: 1, pergunta: "Em 'Vou ___ cidade de Natal', o uso da crase é:", opcoes: ["Obrigatório", "Proibido", "Facultativo", "Depende do contexto"], correta: 1, explicacao: "Se vou A e volto DE (Natal), crase pra quê? Não se usa crase antes de nomes de cidades que não admitem artigo." },
  { id: 2, pergunta: "FUNCERN 2019: No trecho 'poderemos assistir à queda de um deles', a crase ocorre por:", opcoes: ["Exigência de artigo do termo regente e preposição do termo regido", "Exigência de preposição do termo regente (assistir) e artigo do termo regido (queda)", "Uso facultativo antes de substantivo feminino", "Trata-se de uma locução adverbial de tempo"], correta: 1, explicacao: "O verbo 'assistir' (no sentido de ver/presenciar) exige a preposição 'A', e o substantivo 'queda' admite o artigo feminino 'A'. A + A = À." },
  { id: 3, pergunta: "Na frase 'Os alunos do IF, estão focados', a vírgula está incorreta porque:", opcoes: ["Separa o sujeito do verbo", "Separa o verbo do complemento", "Separa o adjunto adnominal do núcleo", "Não há erro na frase"], correta: 0, explicacao: "A regra de ouro da pontuação proíbe separar o Sujeito do Verbo (Ordem S-V-C) por vírgula." },
  { id: 4, pergunta: "Qual frase apresenta uso FACULTATIVO da crase?", opcoes: ["Fui à escola.", "Entreguei o presente à Maria.", "Chegamos às 10 horas.", "O filme vai das 19h às 21h."], correta: 1, explicacao: "Antes de nomes próprios femininos, o uso do artigo é facultativo, logo a crase também é." },
  { id: 5, pergunta: "Assinale a alternativa que apresenta a pontuação CORRETA:", opcoes: ["O menino, comprou um livro.", "O menino comprou, um livro.", "O menino comprou um livro, ontem.", "O menino comprou um livro ontem."], correta: 3, explicacao: "Na ordem direta (S-V-C), não se deve usar vírgula separando os termos." }
];

function SecOrtografiaQuiz() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="3" title="Quiz de Fixação" subtitle="Teste seus conhecimentos sobre crase e pontuação." />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {ortografiaQuiz.map(q => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;

          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>{q.id}. {q.pergunta}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {q.opcoes.map((op, oi) => {
                  const border = rev ? (oi === q.correta ? "#22C97A40" : oi === resp ? "#C0392B40" : BORDER) : (resp === oi ? RED + "40" : BORDER);
                  const bg = rev ? (oi === q.correta ? "#22C97A10" : oi === resp ? "#C0392B10" : "transparent") : (resp === oi ? RED + "08" : "transparent");
                  const cor = rev ? (oi === q.correta ? "#22C97A" : oi === resp ? RED : "#aaa") : (resp === oi ? RED : "#aaa");

                  return (
                    <button key={oi} type="button" className="aura-quiz-option" aria-pressed={oi === resp} aria-label={op + (rev ? (oi === q.correta ? " — resposta correta" : oi === resp ? " — resposta incorreta" : "") : "")} disabled={Boolean(rev)} data-answer-state={rev ? (oi === q.correta ? "correct" : oi === resp ? "incorrect" : "idle") : (oi === resp ? "selected" : "idle")} onClick={() => !rev && setRespostas(r => ({ ...r, [q.id]: oi }))}
                      style={{ width: "100%", padding: "10px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 7, color: cor, fontSize: 12, textAlign: "left", cursor: rev ? "default" : "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, background: "#F3F4F6", border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: cor }}>
                        {rev && oi === q.correta ? "✓" : rev && oi === resp && oi !== q.correta ? "✗" : String.fromCharCode(65 + oi)}
                      </span>
                      {op}
                    </button>
                  );
                })}
              </div>
              {resp !== undefined && !rev && (
                <button onClick={() => setRevelados(r => ({ ...r, [q.id]: true }))}
                  style={{ padding: "8px 18px", borderRadius: 7, background: "#FECACA", border: "2px solid #111827", color: "#111827", boxShadow: "3px 3px 0 #111827", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#047857" : "#92400E", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{q.explicacao}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function LessonOrtografia({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
  const sections = [
    "Estudo da Crase",
    "Estudo da Pontuação",
    "Quiz de Fixação"
  ];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);


  const handleSectionClick = (i) => {
    setActiveSec(i);
    setShowSidebar(false);
    document.getElementById(`sec-orto-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

    if (onUpdateProgress) {
      const progress = Math.min(75, Math.round(((i + 1) / sections.length) * 100));
      onUpdateProgress(modulo.slug, progress);
    }
  };

  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: "1px solid rgba(255,255,255,0.06)", padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => handleSectionClick(i)}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? "#C0392B15" : "transparent", border: `1px solid ${activeSec === i ? "#C0392B30" : "transparent"}`, color: activeSec === i ? "#374151" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? "#C0392B30" : "#FAF8F3", border: `1px solid ${activeSec === i ? "#C0392B50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? "#C0392B" : "#444" }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "#E5E7EB", margin: "16px 0" }} />
        <button onClick={onHome} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: "#FAF8F3", border: "2px solid #111827", boxShadow: "2px 2px 0px #111827", color: "#4B5563", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Voltar à home
        </button>
      </aside>

      <main style={{ flex: 1, padding: "36px 44px 80px", overflowX: "hidden", maxWidth: 840 }}>
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, color: "#111827",  }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine o uso da crase e as regras de pontuação para o IFRN.</p>
          </div>
        </div>

        <div id="sec-orto-0" style={{ scrollMarginTop: 68 }}><SecCrase /></div>
        <div id="sec-orto-1" style={{ scrollMarginTop: 68 }}><SecPontuacao /></div>
        <div id="sec-orto-2" style={{ scrollMarginTop: 68 }}><SecOrtografiaQuiz /></div>
      <div style={{marginTop:28,marginBottom:24}}><button type="button" className="aura-action aura-action--mint" onClick={onNextLesson}>Concluir esta aula e avançar <ChevronRight size={17}/></button></div>
      </main>
    </div>
  );
}

