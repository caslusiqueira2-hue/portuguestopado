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
export function LessonFonologia({ modulo, area, onHome, onNextLesson , onUpdateProgress }) {
  const sections = ["Tipos de Fonemas", "Encontros Vocálicos", "Número de Sílabas", "Sílaba Tônica", "Acentuação Gráfica"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo, onUpdateProgress);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-fon-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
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
        {/* Module header */}
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: `1px solid ${BORDER}`, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, color: "#111827",  }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine as regras de fonologia e acentuação gráfica de acordo com a norma-padrão.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[`${sections.length} seções`, "Conteúdo oficial IFRN"].map(b => (
                <div key={b} style={{ padding: "3px 10px", borderRadius: 20, background: "#F3F4F6", border: `1.5px solid ${BORDER}`, fontSize: 10, color: "#4B5563" }}>{b}</div>
              ))}
            </div>
          </div>
        </div>

        <div id="sec-fon-0" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="1" title="Tipos de Fonemas" subtitle="Diferença entre vogais, consoantes e semivogais." />
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #4F7CFF" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Vogais</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>Sons emitidos sem obstrução. Em toda sílaba, há uma vogal, mas apenas uma!</p>
              </div>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #22C97A" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Consoantes</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>Sons emitidos com obstrução. São apoios para vogais.</p>
              </div>
              <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #F59E0B" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Semivogais</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>Na pronúncia de determinada palavra, as semivogais possuem um som mais fraco que as vogais.</p>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-fon-1" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="2" title="Encontros Vocálicos" subtitle="Agrupamentos de vogais e semivogais." />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#1D4ED8", margin: "0 0 4px" }}>DITONGO</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 10px" }}>Encontro de uma vogal e semivogal numa mesma sílaba.</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ flex: 1, background: "#FAF8F3", border: "1.5px solid #111827", padding: "10px", borderRadius: 8 }}>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: "0 0 4px" }}>Crescente (SV + V)</p>
                    <p style={{ fontSize: 13, color: "#374151", margin: 0 }}>sé-ri-e <span style={{ color: "#4B5563" }}>(i=sv, e=v)</span></p>
                  </div>
                  <div style={{ flex: 1, background: "#FAF8F3", border: "1.5px solid #111827", padding: "10px", borderRadius: 8 }}>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: "0 0 4px" }}>Decrescente (V + SV)</p>
                    <p style={{ fontSize: 13, color: "#374151", margin: 0 }}>pai <span style={{ color: "#4B5563" }}>(a=v, i=sv)</span></p>
                  </div>
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#047857", margin: "0 0 4px" }}>TRITONGO</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px" }}>Sequência de SV + V + SV numa só sílaba.</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, fontStyle: "italic" }}>Ex: Pa-ra-guai / quão</p>
              </div>
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#92400E", margin: "0 0 4px" }}>HIATO</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px" }}>Vogais que pertencem a sílabas diferentes.</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, fontStyle: "italic" }}>Ex: sa-í-da / po-e-si-a</p>
              </div>
            </div>
          </section>
        </div>

        <div id="sec-fon-2" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="3" title="Número de Sílabas" subtitle="Classificação quanto à quantidade." />
            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[{ l: "Monossílabas", d: "1 sílaba", e: "mãe, flor, lá, meu" },
              { l: "Dissílabas", d: "2 sílabas", e: "ca-fé, i-ra, a-í" },
              { l: "Trissílabas", d: "3 sílabas", e: "ci-ne-ma, pró-xi-mo" },
              { l: "Polissílabas", d: "4+ sílabas", e: "a-ve-ni-da, li-te-ra-tu-ra" }
              ].map(x => (
                <div key={x.l} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 8, padding: "12px" }}>
                  <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", margin: "0 0 2px" }}>{x.l}</p>
                  <p style={{ fontSize: 11, color: "#4B5563", margin: "0 0 6px" }}>{x.d}</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: 0, fontStyle: "italic" }}>{x.e}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div id="sec-fon-3" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="4" title="Sílaba Tônica" subtitle="Classificação pela sílaba mais forte." />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[{ t: "Oxítonas", d: "Última sílaba", e: "avó, urubu, parabéns" },
              { t: "Paroxítonas", d: "Penúltima sílaba", e: "dócil, suavemente, banana" },
              { t: "Proparoxítonas", d: "Antepenúltima sílaba", e: "máximo, parábola, íntimo" }
              ].map(x => (
                <div key={x.t} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAF8F3", border: "1.5px solid #111827", padding: "14px", borderRadius: 8 }}>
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

        <div id="sec-fon-4" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="5" title="Acentuação Gráfica" subtitle="Regras fundamentais de acentuação." />
            <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#B91C1C", margin: "0 0 8px", textTransform: "uppercase" }}>Monossílabos e Oxítonas</p>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 6px" }}>Acentuam-se os terminados em <strong>a(s), e(s), o(s)</strong>.</p>
              <p style={{ fontSize: 13, color: "#4B5563", margin: 0 }}>Oxítonas também acentuam-se terminadas em <strong>em(ens)</strong>.</p>
            </div>
            <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#1D4ED8", margin: "0 0 8px", textTransform: "uppercase" }}>Paroxítonas</p>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 6px" }}>SÃO ACENTUADOS OS QUE TERMINAM EM:</p>
              <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.6 }}>-L, -R, -N, -X, -PS, -OM(ONS), -Ã(S), -ÃO(S), -UM(UNS), -I(S), -U(S), DITONGO ORAL</p>
            </div>
            <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#047857", margin: "0 0 8px", textTransform: "uppercase" }}>Proparoxítonas</p>
              <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>TODAS SÃO ACENTUADAS!</p>
            </div>
            <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#92400E", margin: "0 0 8px", textTransform: "uppercase" }}>Regra do Hiato</p>
              <p style={{ fontSize: 13, color: "#374151", margin: 0 }}>Acentuam-se o "I" e "U" tônicos quando formam hiato com a vogal anterior, sozinhos na sílaba ou com "S".</p>
            </div>
          </section>
        </div>

      <div style={{marginTop:28,marginBottom:24}}><button type="button" className="aura-action aura-action--mint" onClick={onNextLesson}>Concluir esta aula e avançar <ChevronRight size={17}/></button></div>
      </main>
    </div>
  );
}

