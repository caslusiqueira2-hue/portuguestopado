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
const quizClasses = [
  { id: 1, pergunta: "Em uma das opções, a classe gramatical da palavra destacada foi corretamente identificada entre parênteses. Assinale-a.", opcoes: ["a) funcionários da LIMPEZA todos os dias [adjetivo]", "b) o banheiro virou um CAOS. [substantivo]", "c) procurar nas escolas QUE fazem parte [conjunção]", "d) no horário do almoço E duravam 1 hora [preposição]", "e) é uma PRÁTICA bastante recorrente [verbo]"], correta: 1, explicacao: "A palavra 'CAOS' é um substantivo, pois é precedida do artigo 'um'. 'Limpeza' seria substantivo, 'que' é pronome relativo, 'e' é conjunção, e 'prática' é substantivo neste contexto." },
  { id: 2, pergunta: "Foi /um/ dos primeiros a perceber /o/ gênio do escritor e /o/ estimulou sem trégua /a/ acreditar em si mesmo. Os termos 'o', 'o', 'a' constituem, respectivamente:", opcoes: ["a) artigo – preposição – pronome", "b) preposição – pronome – artigo", "c) artigo – pronome – preposição", "d) preposição – artigo – pronome", "e) pronome – artigo – preposição"], correta: 2, explicacao: "'O gênio' (artigo acompanhando substantivo), 'o estimulou' (pronome oblíquo substituindo o escritor), 'a acreditar' (preposição regendo o verbo)." },
  { id: 3, pergunta: "Há um 'a' empregado com função de preposição em:", opcoes: ["a) '...ele não viu a moto se aproximar'", "b) '...olha de um lado a outro a vigiar a pista'", "c) '...é possível que nem notemos a falta...'", "d) '...para a travessia'"], correta: 1, explicacao: "Em 'olha de um lado a outro', o 'a' é uma preposição ligando os elementos. Nos demais casos, exerce função de artigo (a moto, a falta, a travessia)." }
];

function SecQuizClasses() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});
  const corretas = Object.keys(revelados).filter(k => respostas[Number(k)] === quizClasses.find(q => q.id === Number(k))?.correta).length;
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Pratique agora!" subtitle="Questões de morfologia no estilo IFRN." />
      {Object.keys(revelados).length === quizClasses.length && (
        <div style={{ background: corretas === quizClasses.length ? "#22C97A18" : "#F59E0B18", border: `1px solid ${corretas === quizClasses.length ? "#22C97A40" : "#F59E0B40"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>{corretas === quizClasses.length ? "🏆" : corretas >= 2 ? "💪" : "📚"}</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{corretas}/{quizClasses.length} corretas</p>
            <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>{corretas === quizClasses.length ? "Perfeito! Você dominou o conteúdo." : "Revise a função de cada classe de palavras."}</p>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {quizClasses.map((q, qi) => {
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

export function LessonClasses({ modulo, area, onHome, onClarityLab, onNextLesson , onUpdateProgress }) {
  const sections = ["Nomes e Determinantes", "Pronomes", "Verbos e Conectivos", "Pratique Agora"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo, onUpdateProgress);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-clas-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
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
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: `1px solid ${BORDER}`, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, color: "#111827",  }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Compreenda as funções de cada classe de palavras na construção do sentido do texto.</p>
          </div>
          <button onClick={onClarityLab} style={{ padding: "10px 20px", background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 8, color: "#B91C1C", fontSize: 12, fontWeight: 800, cursor: "pointer", letterSpacing: "0.04em" }}>MODO FEYNMAN</button>
        </div>

        <div id="sec-clas-0" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="1" title="Nomes e Determinantes" subtitle="O núcleo nominal e seus qualificadores." />

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Main table replacement */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#1D4ED8", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>PALAVRA DETERMINADA – NÚCLEO</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>O <b style={{ color: "#1D4ED8" }}>GAROTO</b> INTELIGENTE</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE <b style={{ color: "#1D4ED8" }}>CANTO</b> MATINAL</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 4px", textAlign: "center" }}>O <b style={{ color: "#1D4ED8" }}>CANTAR</b> MATINAL</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 8 }}>("cantar" passa de verbo a substantivo)</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}>OS BONS <b style={{ color: "#1D4ED8" }}>ESTUDANTES</b></p>
                </div>

                <div id="aura-topic-adjetivo" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#047857", margin: "0 0 10px", textAlign: "center" }}>ADJETIVO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE – QUALIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>O GAROTO <b style={{ color: "#047857" }}>INTELIGENTE</b></p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#047857" }}>MATINAL</b></p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}>OS <b style={{ color: "#047857" }}>BONS</b> ESTUDANTES</p>
                </div>
              </div>

              {/* Box Locuções */}
              <div style={{ background: "#22C97A15", border: "1px solid #22C97A40", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#047857", margin: "0 0 10px" }}>LOCUÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px" }}>Expressões que expressam o sentido de uma palavra.</p>
                <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#047857" }}>MATINAL</b> (Adjetivo)</p>
                <p style={{ fontSize: 13, color: "#111827", margin: "0 0 16px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#047857" }}>DA MANHÃ</b> (Locução adjetiva)</p>
                <p style={{ fontSize: 13, fontWeight: 800, color: "#047857", margin: 0, textAlign: "center" }}>LOCUÇÃO ADJETIVA = PREPOSIÇÃO + SUBSTANTIVO</p>
              </div>

              {/* Artigo e Numeral */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div id="aura-topic-artigo" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#92400E", margin: "0 0 10px", textAlign: "center" }}>ARTIGO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE ESPECIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}><b style={{ color: "#92400E" }}>O</b> ESTUDANTE</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}><b style={{ color: "#92400E" }}>A</b> ESTUDANTE</p>
                </div>

                <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#9D174D", margin: "0 0 10px", textAlign: "center" }}>NUMERAL</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE QUANTIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}><b style={{ color: "#9D174D" }}>DOIS</b> GAROTOS</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}><b style={{ color: "#9D174D" }}>MEIA</b> PIZZA</p>
                </div>
              </div>

              {/* Substantivo Concreto e Abstrato */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO CONCRETO</p>
                  <p style={{ fontSize: 11, color: "#1D4ED8", textAlign: "center", marginBottom: 16 }}>EXISTÊNCIA INDEPENDENTE</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Caderno</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Flor</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: 0, textAlign: "center" }}>Ar</p>
                </div>

                <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO ABSTRATO</p>
                  <p style={{ fontSize: 11, color: "#9D174D", textAlign: "center", marginBottom: 16 }}>EXISTÊNCIA DEPENDENTE</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Saudade</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Coragem</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: 0, textAlign: "center" }}>Acesso</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-clas-1" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="2" title="Pronomes" subtitle="Substituem ou acompanham o nome." />

            <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 20, marginBottom: 20 }}>
              <p style={{ fontSize: 14, color: "#111827", margin: "0 0 10px" }}>Pronome é a palavra que se usa em lugar do nome, ou a ele se refere, ou ainda, que acompanha o nome qualificando-o de alguma forma.</p>
              <div style={{ background: "#F59E0B15", borderLeft: "3px solid #F59E0B", padding: "10px 14px", borderRadius: "0 8px 8px 0" }}>
                <p style={{ fontSize: 13, color: "#374151", margin: 0 }}><strong>Dica do gramatiqueiro:</strong> os pronomes exercem um enorme valor coesivo no texto. Portanto, muita atenção aos seus valores anafóricos, catafóricos e dêiticos.</p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 52 }}>
              {/* Pronomes Pessoais Table */}
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, overflow: "hidden" }}>
                <div style={{ background: "#F3F4F6", border: "1.5px solid #111827", padding: "12px 16px", borderBottom: `1px solid ${BORDER}` }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0, textAlign: "center" }}>TABELA DOS PRONOMES PESSOAIS</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gap: 1, background: BORDER }}>
                  {/* Header */}
                  <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 12 }}></div>
                  <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 12, display: "flex", alignItems: "center", justifyContent: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "#4B5563", margin: 0 }}>CASO RETO</p></div>
                  <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 12 }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#4B5563", margin: "0 0 8px", textAlign: "center" }}>CASO OBLÍQUO</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, textAlign: "center" }}>Átonos</p>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, textAlign: "center" }}>Tônicos</p>
                    </div>
                  </div>
                  {/* Rows */}
                  {[
                    ["1ª P. singular", "Eu", "Me", "Mim, Comigo"],
                    ["2ª P. singular", "Tu", "Te", "Ti, Contigo"],
                    ["3ª P. singular", "Ele/Ela", "Se, O, A, Lhe", "Si, Consigo, Ele/Ela"],
                    ["1ª P. plural", "Nós", "Nos", "Conosco, Nós"],
                    ["2ª P. plural", "Vós", "Vos", "Convosco, Vós"],
                    ["3ª P. plural", "Eles/Elas", "Se, Os, As, Lhes", "Consigo, Eles/Elas"],
                  ].map((row, i) => (
                    <div key={i} style={{ display: "contents" }}>
                      <div style={{ background: CARD_BG, padding: "10px 12px", display: "flex", alignItems: "center" }}><p style={{ fontSize: 12, color: "#374151", margin: 0 }}>{row[0]}</p></div>
                      <div style={{ background: CARD_BG, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "center" }}><p style={{ fontSize: 12, color: "#111827", margin: 0 }}>{row[1]}</p></div>
                      <div style={{ background: CARD_BG, padding: "10px 12px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, height: "100%", alignItems: "center" }}>
                          <p style={{ fontSize: 12, color: "#4B5563", margin: 0, textAlign: "center" }}>{row[2]}</p>
                          <p style={{ fontSize: 12, color: "#4B5563", margin: 0, textAlign: "center" }}>{row[3]}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Atenção BOX */}
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", margin: "0 0 8px" }}>ATENÇÃO, FORMAS ESPECIAIS!</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Verbos terminados em <strong>-z, -s ou -r</strong>: o pronome assume a forma <strong>lo, los, la, las</strong>.</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: "0 0 4px" }}>fiz + o = fi-lo</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: "0 0 4px" }}>fazeis + o = fazê-lo</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: 0 }}>dizer + a = dizê-la</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Verbos terminados em <strong>som nasal</strong>: o pronome assume as formas <strong>no, nos, na, nas</strong>.</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: "0 0 4px" }}>viram + o = viram-no</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: "0 0 4px" }}>repõe + os = repõe-nos</p>
                    <p style={{ fontSize: 12, color: "#1D4ED8", margin: 0 }}>retém + a = retém-na</p>
                  </div>
                </div>
              </div>

              {/* Uniformidade de Tratamento */}
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 8px" }}>Uniformidade de Tratamento</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", lineHeight: 1.5 }}>Ao longo do texto, não mude a pessoa do tratamento. Se chamamos alguém de "você", não usamos "te" ou "teu".</p>
                <p style={{ fontSize: 12, color: "#B91C1C", margin: "0 0 4px" }}>✗ Quando você vier, eu te abraçarei e enrolar-me-ei nos teus cabelos.</p>
                <p style={{ fontSize: 12, color: "#047857", margin: "0 0 4px" }}>✓ Quando você vier, eu a abraçarei e enrolar-me-ei nos seus cabelos.</p>
                <p style={{ fontSize: 12, color: "#047857", margin: 0 }}>✓ Quando tu vieres, eu te abraçarei e enrolar-me-ei nos teus cabelos.</p>
              </div>

              {/* Grid 2 cols for Possessivos and Demonstrativos */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Demonstrativos</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 12px" }}>Explicita posição em relação ao espaço, tempo ou discurso.</p>

                  <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>No espaço:</p>
                  <ul style={{ margin: "0 0 12px", paddingLeft: 16, color: "#374151", fontSize: 12, lineHeight: 1.6 }}>
                    <li><strong>Este</strong> carro (aqui): perto de quem fala.</li>
                    <li><strong>Esse</strong> carro (aí): perto de quem ouve.</li>
                    <li><strong>Aquele</strong> carro (lá): afastado de ambos.</li>
                  </ul>

                  <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>No tempo:</p>
                  <ul style={{ margin: "0 0 12px", paddingLeft: 16, color: "#374151", fontSize: 12, lineHeight: 1.6 }}>
                    <li><strong>Este</strong> ano: presente.</li>
                    <li><strong>Esse</strong> ano: passado próximo.</li>
                    <li><strong>Aquele</strong> ano: passado distante.</li>
                  </ul>

                  <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>"O", "A" como demonstrativos:</p>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.5 }}>Quando antecedem "que" e equivalem a "aquele/aquela".<br />Ex: Não ouvi <strong>o</strong> que disseste. (aquilo que)</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                    <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Possessivos</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px" }}>Indicam a pessoa gramatical e posse.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 4px" }}><strong>1ª pessoa:</strong> meu, minha, nosso, nossa.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 4px" }}><strong>2ª pessoa:</strong> teu, tua, vosso, vossa.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: 0 }}><strong>3ª pessoa:</strong> seu, sua.</p>
                  </div>

                  <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                    <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Indefinidos & Interrogativos</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px", lineHeight: 1.5 }}><strong>Indefinidos:</strong> algum, nenhum, todo, muito, pouco, tanto, quanto, qualquer, tudo, nada, algo.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}><strong>Interrogativos:</strong> Que, Quem, Qual, Quanto.</p>
                  </div>
                </div>
              </div>

              {/* Pronomes Relativos */}
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Relativos</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 16px", lineHeight: 1.5 }}>Representam nomes já mencionados anteriormente e com os quais se relacionam. Introduzem as orações subordinadas adjetivas.</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div style={{ border: `1.5px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
                    <div style={{ background: "#F3F4F6", border: "1.5px solid #111827", padding: "8px 12px", borderBottom: `1px solid ${BORDER}` }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: 0 }}>VARIÁVEIS</p></div>
                    <div style={{ padding: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <p style={{ fontSize: 12, color: "#374151", margin: 0 }}>o qual, os quais<br />cujo, cujos<br />quanto, quantos</p>
                      <p style={{ fontSize: 12, color: "#374151", margin: 0 }}>a qual, as quais<br />cuja, cujas<br />quanta, quantas</p>
                    </div>
                  </div>
                  <div style={{ border: `1.5px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
                    <div style={{ background: "#F3F4F6", border: "1.5px solid #111827", padding: "8px 12px", borderBottom: `1px solid ${BORDER}` }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: 0 }}>INVARIÁVEIS</p></div>
                    <div style={{ padding: 12 }}>
                      <p style={{ fontSize: 12, color: "#374151", margin: 0 }}>quem, que, onde</p>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "3px solid #4F7CFF", padding: "10px 14px" }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>O Pronome "QUE"</p>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>Relativo universal. Pode ser substituído por "o qual" e variações. Ás vezes equivale a "o que/coisa que".</p>
                    </div>
                    <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "3px solid #22C97A", padding: "10px 14px" }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>O qual, a qual...</p>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>Usados por clareza ou após preposições mais fortes. Ex: ...sitio da minha tia, <strong>o qual</strong> visitei.</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "3px solid #F59E0B", padding: "10px 14px" }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>O Pronome "CUJO"</p>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>Concorda com o consequente. Indica posse. Ex: O caderno <strong>cujas folhas</strong> estão rasgadas.</p>
                    </div>
                    <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "3px solid #EC4899", padding: "10px 14px" }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>Os relativos ONDE e QUEM</p>
                      <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}><strong>Onde:</strong> só indica lugar (substituível por "em que").<br /><strong>Quem:</strong> refere-se a pessoa, precedido de preposição.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-clas-2" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="3" title="Verbos e Conectivos" subtitle="Ações e ligações no texto." />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
              {[
                { t: "AÇÃO", e: "Andou por todo o bairro", c: "#22C97A" },
                { t: "ESTADO", e: "Andou doente", c: "#8B5CF6" },
                { t: "FEN NATUREZA", e: "Choveu na cidade", c: "#3B82F6" },
                { t: "EXISTÊNCIA", e: "Há muitos alunos", c: "#F59E0B" }
              ].map(x => (
                <div key={x.t} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderTop: `3px solid ${x.c}`, borderRadius: 8, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 900, color: "#111827", margin: "0 0 8px" }}>{x.t}</p>
                  <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>Ex: {x.e}</p>
                </div>
              ))}
            </div>

            {/* MARIO */}
            <div style={{ background: "#F3F4F6", border: `2px solid ${RED}`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 20, marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -20, right: -20, opacity: 0.1, fontSize: 150, fontWeight: 900, color: "#B91C1C", userSelect: "none" }}>M</div>
              <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", margin: "0 0 8px" }}>VERBOS IRREGULARES (MARIO)</p>
              <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px", maxWidth: "80%" }}>Verbos terminados em -IAR que conjugam diferentemente dos outros.</p>

              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "center" }}>
                <div>
                  {[
                    ["M", "EDIAR"],
                    ["A", "NSIAR"],
                    ["R", "EMEDIAR"],
                    ["I", "NCENDIAR/INTERMEDIAR"],
                    ["O", "DIAR"]
                  ].map(x => (
                    <p key={x[0]} style={{ fontSize: 14, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}><span style={{ color: "#B91C1C" }}>{x[0]}</span>{x[1]}</p>
                  ))}
                </div>
                <div style={{ borderLeft: `1px solid ${BORDER}`, paddingLeft: 20 }}>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 6px" }}>Exemplo (Eu): <span style={{ color: "#B91C1C" }}>medeio</span> / <span style={{ color: "#B91C1C" }}>anseio</span> / <span style={{ color: "#B91C1C" }}>remedeio</span></p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Exemplo (Ele): <span style={{ color: "#B91C1C" }}>odeia</span> / <span style={{ color: "#B91C1C" }}>medeia</span> / <span style={{ color: "#B91C1C" }}>intermedeia</span></p>
                </div>
              </div>
            </div>

            {/* Vozes Verbais */}
            <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, overflow: "hidden", marginBottom: 20 }}>
              <div style={{ background: RED, padding: "12px 16px" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0, textAlign: "center" }}>VOZES VERBAIS</p>
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#92400E", margin: "0 0 6px", textAlign: "center" }}>VOZ ATIVA: QUANDO O SUJEITO PRATICA A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>LUCAS BANHOU A CRIANÇA.</p>
                </div>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#92400E", margin: "0 0 6px", textAlign: "center" }}>VOZ PASSIVA: QUANDO O SUJEITO SOFRE A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>A CRIANÇA FOI BANHADA POR LUCAS.</p>
                </div>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#92400E", margin: "0 0 6px", textAlign: "center" }}>VOZ REFLEXIVA: QUANDO O SUJEITO PRATICA E SOFRE A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>LUCAS BANHOU-SE NO RIO.</p>
                </div>

                <div style={{ marginTop: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 900, color: "#111827", margin: "0 0 12px", textAlign: "center", background: "#E5E7EB", padding: "8px", borderRadius: 4 }}>TROCA DAS VOZES VERBAIS</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
                    <div style={{ background: "#8B5CF6", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>LUCAS</div>
                    <div style={{ background: "#3B82F6", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>COMPROU</div>
                    <div style={{ background: "#84CC16", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>UMA CASA.</div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", margin: "-10px 0 10px" }}>
                    <span style={{ fontSize: 24, color: "#4B5563" }}>↓</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                    <div style={{ background: "#8B5CF6", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>UMA CASA</div>
                    <div style={{ background: "#3B82F6", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>FOI COMPRADA</div>
                    <div style={{ background: "#84CC16", padding: 12, borderRadius: 6, textAlign: "center", color: "#111827", fontSize: 11, fontWeight: 800 }}>POR LUCAS.</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 16px", textAlign: "center" }}>FORMAS NOMINAIS</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  <div style={{ textAlign: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Infinitivo</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Termina em -r</p></div>
                  <div style={{ textAlign: "center", borderLeft: `1px solid ${BORDER}`, borderRight: `1px solid ${BORDER}` }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Gerúndio</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Termin. em -ndo</p></div>
                  <div style={{ textAlign: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Particípio</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>-ado, -ido ou irreg.</p></div>
                </div>
              </div>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>LOCUÇÃO VERBAL</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 12px", textAlign: "center" }}>Junção de verbos para expressar um evento.</p>
                <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: 10, textAlign: "center" }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0 }}><strong>Estou fazendo</strong> várias coisas.<br /><span style={{ fontSize: 10, color: "#4B5563" }}>(Estou = auxiliar | fazendo = principal)</span></p>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Particípio Abundante Box */}
              <div style={{ background: "#F3F4F6", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", margin: "0 0 12px", textAlign: "center" }}>PARTICÍPIO ABUNDANTE</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px", textAlign: "center", lineHeight: 1.5 }}>Verbos que possuem duas formas no particípio. Use o verbo auxiliar correto:</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div style={{ border: `1.5px solid ${BORDER}`, background: CARD_BG, borderRadius: 8, padding: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px", textAlign: "center" }}>FORMA REGULAR (ado/ido)</p>
                    <p style={{ fontSize: 11, color: "#1D4ED8", margin: "0 0 14px", textAlign: "center", fontWeight: 700 }}>VERBOS AUXILIARES: TER ou HAVER</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Ex: Ele já <strong style={{ color: "#111827" }}>tinha aceitado</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Ex: Eu <strong style={{ color: "#111827" }}>havia pagado</strong> a conta.</p>
                  </div>
                  <div style={{ border: `1.5px solid ${BORDER}`, background: CARD_BG, borderRadius: 8, padding: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px", textAlign: "center" }}>FORMA IRREGULAR (curta)</p>
                    <p style={{ fontSize: 11, color: "#92400E", margin: "0 0 14px", textAlign: "center", fontWeight: 700 }}>VERBOS AUXILIARES: SER ou ESTAR</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Ex: O acordo <strong style={{ color: "#111827" }}>foi aceito</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Ex: A conta já <strong style={{ color: "#111827" }}>está paga</strong>.</p>
                  </div>
                </div>
              </div>

              {/* Modos Verbais */}
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 12px", textAlign: "center" }}>MODOS VERBAIS & CORRELAÇÃO</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
                  <div style={{ background: "#22C97A15", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#047857", margin: "0 0 4px" }}>INDICATIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Certeza ("cheguei")</p>
                  </div>
                  <div style={{ background: "#F59E0B15", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#92400E", margin: "0 0 4px" }}>SUBJUNTIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Dúvida / Hipótese ("chegasse")</p>
                  </div>
                  <div style={{ background: "#EC489915", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#9D174D", margin: "0 0 4px" }}>IMPERATIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Ordem</p>
                  </div>
                </div>

                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", fontWeight: 700 }}>Correlação Verbal (Simultaneidade na oração):</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Pretérito Imperfeito (Sub) ⇆ Futuro do Pretérito (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}>Se eu <span style={{ color: "#B91C1C" }}>tivesse</span> estudado, <span style={{ color: "#B91C1C" }}>teria</span> passado.</span>
                  </div>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Presente (Sub) ⇆ Presente (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}><span style={{ color: "#B91C1C" }}>Quero</span> que todos <span style={{ color: "#B91C1C" }}>aprendam</span>.</span>
                  </div>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Futuro (Sub) ⇆ Futuro do Presente (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}>Quando vocês <span style={{ color: "#B91C1C" }}>errarem</span>, <span style={{ color: "#B91C1C" }}>aprenderão</span> também.</span>
                  </div>
                </div>
              </div>

              {/* ADVÉRBIOS */}
              <div id="aura-topic-adverbio" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#1D4ED8", margin: "0 0 10px" }}>ADVÉRBIOS E LOCUÇÕES ADVERBIAIS</p>
                <div style={{ borderLeft: "3px solid #4F7CFF", paddingLeft: 12, marginBottom: 16 }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: "0 0 6px", lineHeight: 1.5 }}>Modificam verbo, adjetivo ou outro advérbio. São palavras <strong style={{ color: "#111827" }}>INVARIÁVEIS</strong>.</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0 }}>Neymar joga <strong style={{ color: "#1D4ED8" }}>bem</strong>. / Neymar joga <strong style={{ color: "#1D4ED8" }}>muito</strong> bem. / Neymar é feio <strong style={{ color: "#1D4ED8" }}>demais</strong>.</p>
                </div>

                <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px" }}>Sempre exprimem circunstâncias:</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 16px" }}>Lugar, intensidade, tempo, modo, meio, instrumento, afirmação, negação...</p>

                <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 6px" }}>Locução Adverbial (duas ou mais palavras):</p>
                  <ul style={{ margin: 0, paddingLeft: 16, color: "#374151", fontSize: 12, lineHeight: 1.6 }}>
                    <li><strong>Lugar:</strong> à esquerda, à direita, de longe, por aqui.</li>
                    <li><strong>Afirmação:</strong> por certo, sem dúvida.</li>
                    <li><strong>Modo:</strong> às pressas, frente a frente, de cor.</li>
                    <li><strong>Tempo:</strong> de noite, hoje em dia, de vez em quando.</li>
                  </ul>
                </div>
              </div>

              {/* PREPOSIÇÕES */}
              <div id="aura-topic-preposicao" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#047857", margin: "0 0 10px" }}>PREPOSIÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", lineHeight: 1.5 }}>São conectivos solicitados por um nome (substantivo, adjetivo, advérbio) ou verbo.</p>

                <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: 12, marginBottom: 16 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#047857", margin: "0 0 6px", textAlign: "center" }}>AS PREPOSIÇÕES (Ritmo Escravos de Jó)</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0, textAlign: "center", lineHeight: 1.5 }}>A, ANTE, APÓS<br />ATÉ, COM, CONTRA, DE,<br />DESDE, ENTRE, PARA, EM, PERANTE, POR<br />SEM, SOBRE, TRÁS,<br />SEM, SOB, TRÁS,<br />SEM, SOB, TRÁS, TRÁS, TRÁS.</p>
                </div>

                <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px" }}>Valor Semântico das Preposições:</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Posse:</strong> Livros <u>do</u> professor.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Causa:</strong> Morreram <u>de</u> desnutrição.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Matéria:</strong> Artefatos <u>de</u> couro.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Assunto:</strong> Discutimos <u>sobre</u> as obras.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Companhia:</strong> Iremos <u>com</u> você.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Finalidade:</strong> Preparamo-nos <u>para</u> os festejos.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Instrumento:</strong> Feriu-se <u>com</u> a faca.</p>
                  <p style={{ fontSize: 11, color: "#374151", margin: 0 }}><strong>Tempo:</strong> Prazo <u>de</u> 20 dias.</p>
                </div>
              </div>

              {/* CONJUNÇÕES */}
              <div id="aura-topic-conjuncao" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#92400E", margin: "0 0 10px" }}>CONJUNÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px", lineHeight: 1.5 }}>Conectivos que ligam orações ou termos de mesmo valor sintático.</p>

                <div style={{ border: `1.5px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr 3fr", background: "#F3F4F6", border: "1.5px solid #111827", borderBottom: `1px solid ${BORDER}` }}>
                    <div style={{ padding: "8px 10px" }}><p style={{ fontSize: 11, fontWeight: 800, color: "#374151", margin: 0 }}>TIPO</p></div>
                    <div style={{ padding: "8px 10px" }}><p style={{ fontSize: 11, fontWeight: 800, color: "#374151", margin: 0 }}>CONECTIVOS</p></div>
                    <div style={{ padding: "8px 10px" }}><p style={{ fontSize: 11, fontWeight: 800, color: "#374151", margin: 0 }}>EXEMPLOS</p></div>
                  </div>
                  {[
                    ["ADITIVAS", "E, Nem, Não só... mas também", "Não só comi como também bebi."],
                    ["ADVERSATIVAS", "Mas, Porém, Contudo, Todavia, No entanto", "O café estava bom, todavia o bolo estava melhor."],
                    ["ALTERNATIVAS", "Ou, Ou...ou, Ora...ora, Quer...quer", "Ou você estuda, ou você reprova."],
                    ["CONCLUSIVAS", "Logo, Pois (deslocado), Portanto, Por conseguinte", "Estudei muito, por conseguinte passei."],
                    ["EXPLICATIVAS", "Pois, Que, Porque, Porquanto", "Feche a porta, que está perigoso."],
                    ["CAUSAIS", "Pois, Porque, Visto que, Como, Já que", "Eu consegui passar, porquanto estudei muito."],
                    ["CONCESSIVAS", "Embora, Conquanto, Não obstante, Ainda que", "Conquanto estivesse chovendo, eu fui."],
                    ["CONDICIONAIS", "Se, Caso, Sem que, Desde que", "Caso eu te ligue, nós iremos."],
                    ["CONFORMATIVAS", "Conforme, Consoante, Como, Segundo", "Conforme foi combinado, quero minha parte."],
                    ["FINAIS", "Para que, A fim de que, De modo que", "Estudou a fim de passar."],
                    ["PROPORCIONAIS", "À medida que, À proporção que", "À medida que estudo, aprendo."],
                    ["TEMPORAIS", "Quando, Enquanto, Assim que, Logo que", "Quando chegar, ficarei feliz."]
                  ].map((row, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 3fr 3fr", borderBottom: i < 11 ? `1px solid ${BORDER}` : "none", background: i % 2 === 0 ? "transparent" : "#FAF8F3" }}>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center" }}><p style={{ fontSize: 11, fontWeight: 700, color: "#92400E", margin: 0 }}>{row[0]}</p></div>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center", borderLeft: `1px solid ${BORDER}` }}><p style={{ fontSize: 11, color: "#374151", margin: 0, lineHeight: 1.4 }}>{row[1]}</p></div>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center", borderLeft: `1px solid ${BORDER}` }}><p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.4, fontStyle: "italic" }}>{row[2]}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERJEIÇÃO */}
              <div id="aura-topic-interjeicao" style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderLeft: "4px solid #EC4899", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#9D174D", margin: "0 0 6px" }}>INTERJEIÇÃO</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 8px", lineHeight: 1.5 }}>Expressa sentimentos e emoções agudas. Raramente abordada, mas importante.</p>
                <p style={{ fontSize: 12, color: "#374151", margin: 0, fontStyle: "italic", fontWeight: 700 }}>Meu Deus! Droga! Parabéns!</p>
              </div>

            </div>
          </section>
        </div>

        <div id="sec-clas-3" style={{ scrollMarginTop: 68 }}><SecQuizClasses /></div>

      <div style={{marginTop:28,marginBottom:24}}><button type="button" className="aura-action aura-action--mint" onClick={onNextLesson}>Concluir esta aula e avançar <ChevronRight size={17}/></button></div>
      </main >
    </div >
  );
}

/* ══════════════════════════════════════════════════
   LESSON PAGE — Sintaxe — Termos da Oração
══════════════════════════════════════════════════ */

