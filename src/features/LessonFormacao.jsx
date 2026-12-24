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
const quizFormacao = [
  { id: 1, pergunta: "Assinale a alternativa cuja palavra deriva diretamente de substantivo.", opcoes: ["a) Ridiculamente.", "b) Incapacidade.", "c) Bandidagem.", "d) Tolerância.", "e) Segurança."], correta: 2, explicacao: "Bandidagem deriva do substantivo 'bandido'. 'Ridiculamente' deriva de adjetivo, 'Incapacidade' de adjetivo, etc." },
  { id: 2, pergunta: "Considerando o processo de formação de palavras, assinale a alternativa em que todas apresentam derivação prefixal.", opcoes: ["a) Revisionista, preconceito.", "b) Reinterpretados, realmente.", "c) Preconceito, realmente.", "d) Realmente, revisionista.", "e) Reinterpretados, preconceito."], correta: 4, explicacao: "'Reinterpretados' tem o prefixo 're-', e 'preconceito' tem o prefixo 'pre-'. Ambas sofrem derivação prefixal." },
  { id: 3, pergunta: "O vocábulo 'palavrão', perdeu o valor de aumentativo, passando a significar 'palavra chula'. A opção em que esse caso NÃO está representado por nenhum dos termos é:", opcoes: ["a) cartão – homenzarrão – garrafão.", "b) caixão – portão – colherão.", "c) papelão – facão – jarrão.", "d) casarão – panelão – pratão.", "e) pezão – cabeção – fardão."], correta: 0, explicacao: "Em 'cartão' o sufixo -ão não tem mais valor aumentativo primariamente na linguagem comum, perdeu esse valor assim como palavrão." }
];

function SecQuizFormacao() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});
  const corretas = Object.keys(revelados).filter(k => respostas[Number(k)] === quizFormacao.find(q => q.id === Number(k))?.correta).length;
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Pratique agora!" subtitle="Questões de formação de palavras no estilo IFRN." />
      {Object.keys(revelados).length === quizFormacao.length && (
        <div style={{ background: corretas === quizFormacao.length ? "#22C97A18" : "#F59E0B18", border: `1px solid ${corretas === quizFormacao.length ? "#22C97A40" : "#F59E0B40"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>{corretas === quizFormacao.length ? "🏆" : corretas >= 2 ? "💪" : "📚"}</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{corretas}/{quizFormacao.length} corretas</p>
            <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>{corretas === quizFormacao.length ? "Perfeito! Você dominou o conteúdo." : "Revise os conceitos de processos de formação e tente novamente."}</p>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {quizFormacao.map((q, qi) => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;
          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1px solid ${rev ? (acertou ? "#22C97A40" : "#FF6B4A40") : BORDER}`, borderRadius: 10, padding: "18px 18px", overflow: "hidden" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rev ? (acertou ? "#22C97A20" : "#FF6B4A20") : RED + "20", border: `1px solid ${rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: rev ? (acertou ? "#047857" : "#B91C1C") : RED }}>{qi + 1}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", lineHeight: 1.55, margin: 0 }}>{q.pergunta}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {q.opcoes.map((op, oi) => {
                  let bg = "#FFFFFF", border = BORDER, cor = "#374151";
                  if (rev) {
                    if (oi === q.correta) { bg = "#22C97A15"; border = "#22C97A50"; cor = "#22C97A"; }
                    else if (oi === resp && oi !== q.correta) { bg = "#FF6B4A15"; border = "#FF6B4A50"; cor = "#FF6B4A"; }
                  } else if (oi === resp) { bg = RED + "15"; border = RED + "50"; cor = "#ddd"; }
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

export function LessonFormacao({ modulo, area, onHome, onNextLesson , onUpdateProgress }) {
  const sections = ["Processos de Derivação", "Composição", "Outros Processos", "Pratique Agora"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo, onUpdateProgress);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-form-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? RED + "15" : "transparent", border: `1px solid ${activeSec === i ? RED + "30" : "transparent"}`, color: activeSec === i ? "#374151" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? RED + "30" : "#FAF8F3", border: `1px solid ${activeSec === i ? RED + "50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? RED : "#444" }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: BORDER, margin: "16px 0" }} />
        <button onClick={onHome} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", color: "#4B5563", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Voltar à home
        </button>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, padding: "36px 44px 80px", overflowX: "hidden", maxWidth: 840 }}>
        <div style={{ marginBottom: 52, paddingBottom: 32, borderBottom: `1px solid rgba(16,185,129,0.1)` }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, color: "#111827",  }}>{modulo.title}</h1>
          <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Compreenda como as palavras são criadas e estruturadas em português, através da derivação, composição e outros processos.</p>
        </div>

        <div id="sec-form-0" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="1" title="Derivação" subtitle="Formação a partir de um único radical." />

            <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 16px" }}>A derivação parte sempre de um <strong>único radical</strong> (diferente da composição).</p>

              <div id="aura-topic-tipos-deriv" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ borderLeft: "3px solid #4F7CFF", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Prefixal</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo de prefixo à palavra primitiva.</p>
                  <p style={{ fontSize: 12, color: "#1D4ED8", margin: 0 }}>Ex: crer → <span style={{ color: "#111827" }}>des</span>crer | ler → <span style={{ color: "#111827" }}>re</span>ler</p>
                </div>
                <div style={{ borderLeft: "3px solid #22C97A", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Sufixal</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo de sufixo, podendo mudar a classe gramatical.</p>
                  <p style={{ fontSize: 12, color: "#047857", margin: 0 }}>Ex: atual → atual<span style={{ color: "#111827" }}>izar</span> | feliz → feliz<span style={{ color: "#111827" }}>mente</span></p>
                </div>
                <div style={{ borderLeft: "3px solid #F59E0B", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Prefixal e Sufixal</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo não simultâneo (se tirar um, a palavra ainda existe).</p>
                  <p style={{ fontSize: 12, color: "#92400E", margin: 0 }}>Ex: <span style={{ color: "#111827" }}>des</span>leal<span style={{ color: "#111827" }}>dade</span> | <span style={{ color: "#111827" }}>in</span>feliz<span style={{ color: "#111827" }}>mente</span></p>
                </div>
                <div style={{ borderLeft: "3px solid #EC4899", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Parassintética</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo SIMULTÂNEO de afixos (não existe só com um).</p>
                  <p style={{ fontSize: 12, color: "#9D174D", margin: 0 }}>Ex: <span style={{ color: "#111827" }}>e</span>mud<span style={{ color: "#111827" }}>ecer</span> (não existe "emudo" nem "mudecer")</p>
                </div>
                <div style={{ borderLeft: "3px solid #8B5CF6", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Regressiva / Imprópria</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Regressiva: redução (comprar → a compra). Imprópria: muda de classe ("o andar", "falei baixo").</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-form-1" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="2" title="Composição" subtitle="União de dois ou mais radicais." />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Justaposição</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Não ocorre alteração fonética (perda de som) ao juntar os radicais.</p>
                <div style={{ background: "#22C97A15", borderLeft: "2px solid #22C97A", padding: "8px 10px", borderRadius: "0 6px 6px 0" }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, fontStyle: "italic" }}>couve-flor, passatempo, girassol</p>
                </div>
              </div>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Aglutinação</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Ocorre supressão de um ou mais elementos fonéticos.</p>
                <div style={{ background: "#F59E0B15", borderLeft: "2px solid #F59E0B", padding: "8px 10px", borderRadius: "0 6px 6px 0" }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, fontStyle: "italic" }}>embora (em boa hora), planalto (plano alto)</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-form-2" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="3" title="Outros Processos" subtitle="Hibridismo, abreviação e onomatopeia." />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[{ t: "Abreviação Vocabular", d: "Redução da forma plena.", e: "auto (automóvel), cine (cinema)" },
              { t: "Hibridismo", d: "Elementos de línguas diferentes.", e: "auto (grego) + móvel (latim)" },
              { t: "Onomatopeia", d: "Imitação de sons e vozes da natureza.", e: "miau, zum-zum, chocalhar" },
              { t: "Estrangeirismo", d: "Incorporação de palavras de outra língua.", e: "shopping, sutiã, abaju" }
              ].map((x, i) => (
                <div key={x.t} id={`aura-topic-${["abreviacao","hibridismo","onomatopeia","estrangeirismo"][i]}`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAF8F3", border: "1.5px solid #111827", padding: "14px", borderRadius: 8 }}>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 800, color: "#374151", margin: "0 0 2px" }}>{x.t}</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>{x.d}</p>
                  </div>
                  <span style={{ fontSize: 12, color: "#4B5563", fontStyle: "italic" }}>{x.e}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div id="sec-form-3" style={{ scrollMarginTop: 68 }}><SecQuizFormacao /></div>

      <div style={{marginTop:28,marginBottom:24}}><button type="button" className="aura-action aura-action--mint" onClick={onNextLesson}>Concluir esta aula e avançar <ChevronRight size={17}/></button></div>
      </main>
    </div>
  );
}


