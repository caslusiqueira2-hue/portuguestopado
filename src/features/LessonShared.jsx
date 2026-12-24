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
export function Callout({ icon, title, children, color }) {
  const c = color || ACCENT;
  return (
    <div className="aura-lesson-callout" style={{
      background: "#FAF8F3",
      border: `2px solid #111827`,
      borderLeft: `5px solid ${c}`,
      borderRadius: 12,
      padding: "16px 20px",
      marginBottom: 20,
      boxShadow: "3px 3px 0px #111827",
    }}>
      <p style={{ fontSize: 12, fontWeight: 900, color: "#111827", margin: "0 0 6px", display: "flex", alignItems: "center", gap: 8, letterSpacing: "0.04em", textTransform: "uppercase" }}>
        <span style={{ fontSize: 16 }}>{icon}</span>{title}
      </p>
      <div style={{ fontSize: 14, color: "#1F2937", lineHeight: 1.7, fontWeight: 600 }}>{children}</div>
    </div>
  );
}

export function SectionDivider() {
  return (
    <div style={{ height: 2, margin: "0 0 16px", background: "#111827" }} />
  );
}

export function SectionTitle({ number, title, subtitle }) {
  return (
    <div style={{ margin: "0 0 28px" }}>
      <SectionDivider />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: "#FEF08A",
          border: `2px solid #111827`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 900, color: "#111827", flexShrink: 0,
          boxShadow: `2px 2px 0px #111827`,
        }}>{number}</div>
        <h2 style={{
          fontSize: 22, fontWeight: 900, margin: 0, letterSpacing: "-0.02em",
          color: "#111827",
        }}>{title}</h2>
      </div>
      {subtitle && <p style={{ fontSize: 13, color: "#4B5563", marginLeft: 46, lineHeight: 1.6, fontWeight: 600 }}>{subtitle}</p>}
    </div>
  );
}

export function SecResumo({ onHome, onNextLesson }) {
  return (
    <section style={{ marginBottom: 20 }}>
      <SectionTitle number="10" title="Mapa mental — o que não esquecer" subtitle="Os 5 pontos que você precisa ter na ponta da língua na hora da prova." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[
          { icon: "🧠", title: "Inferência ≠ Decodificação", desc: "Inferência é o implícito; decodificação é o explícito." },
          { icon: "🚀", title: "Cuidado com a Extrapolação", desc: "Não adicione informações que não estão no texto." },
          { icon: "🔬", title: "Leia o texto TODO", desc: "A Redução acontece quando você para de ler cedo demais." },
          { icon: "⭐", title: "Encontre a ideia principal", desc: "Ela é o mapa do texto. Identifique-a antes de responder." },
          { icon: "📋", title: "Identifique a tipologia", desc: "Cada tipologia pede um olhar diferente na interpretação." },
        ].map((item, i) => (
          <div key={i} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "14px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, background: RED + "15", border: `1px solid ${RED}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{item.icon}</div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", margin: "0 0 3px" }}>{item.title}</p>
              <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          </div>
        ))}
        <div style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}30`, borderRadius: 10, padding: "14px 14px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6, textAlign: "center" }}>
          <span style={{ fontSize: 26 }}>🏆</span>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>Módulo concluído!</p>
          <button onClick={onNextLesson || onHome} style={{
            marginTop: 6, padding: "10px 24px", borderRadius: 8,
            background: "#00E599",
            border: "none", color: "#111827", fontSize: 12, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit",
            boxShadow: `4px 4px 0 #111827`,
            transition: "all 0.25s",
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; e.currentTarget.style.transform = "translateY(0)"; }}
          >Concluir aula e avançar →</button>
        </div>
      </div>
    </section>
  );
}



/* Open each catalog lesson at its own topic without duplicating the area reader. */
const LESSON_STARTS = {
  "interp-x-decod": [0, null],
  "erros-interp": [1, "sec-int-1"],
  generos: [2, "sec-int-2"],
  tipologia: [3, "sec-int-3"],
  citacao: [5, "sec-int-5"],
  variacao: [6, "sec-int-6"],
  coesao: [7, "sec-int-7"],
  fonemas: [0, null],
  encontros: [1, "sec-fon-1"],
  silabas: [2, "sec-fon-2"],
  acentuacao: [4, "sec-fon-4"],
  derivacao: [0, null],
  "tipos-deriv": [0, "aura-topic-tipos-deriv"],
  composicao: [1, "sec-form-1"],
  abreviacao: [2, "aura-topic-abreviacao"],
  hibridismo: [2, "aura-topic-hibridismo"],
  onomatopeia: [2, "aura-topic-onomatopeia"],
  estrangeirismo: [2, "aura-topic-estrangeirismo"],
  substantivo: [0, null],
  artigo: [0, "aura-topic-artigo"],
  adjetivo: [0, "aura-topic-adjetivo"],
  pronome: [1, "sec-clas-1"],
  verbo: [2, "sec-clas-2"],
  adverbio: [2, "aura-topic-adverbio"],
  preposicao: [2, "aura-topic-preposicao"],
  conjuncao: [2, "aura-topic-conjuncao"],
  interjeicao: [2, "aura-topic-interjeicao"],
  termos: [3, "sec-syn-3"],
  sujeito: [6, "sec-syn-6"],
  "conc-verbal": [8, "sec-syn-8"],
  "conc-nominal": [9, "sec-syn-9"],
  "sub-sub": [11, "sec-syn-11"],
  "sub-adj": [12, "sec-syn-12"],
  crase: [0, null],
  pontuacao: [1, "sec-orto-1"],
};

export function useLessonNavigation(modulo,onUpdateProgress) {
  const [activeSec, setActiveSecRaw] = useState(() => (LESSON_STARTS[modulo.slug] || [0])[0]);
  const [showSidebar, setShowSidebar] = useState(false);
  const visited=useRef(new Set());
  const setActiveSec=i=>{setActiveSecRaw(i);if(onUpdateProgress&&!visited.current.has(i)){visited.current.add(i);onUpdateProgress(modulo.slug,Math.min(75,visited.current.size*25));}};
  useEffect(() => {
    const [section, target] = LESSON_STARTS[modulo.slug] || [0, null];
    visited.current=new Set();setActiveSecRaw(section);
    setShowSidebar(false);
    if (!target) { window.scrollTo(0, 0); return; }
    const raf = requestAnimationFrame(() => {
      const anchor = document.getElementById(target);
      if (anchor) anchor.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(raf);
  }, [modulo.slug]);
  return { activeSec, setActiveSec, showSidebar, setShowSidebar };
}

export function LessonMenuToggle({ area, showSidebar, setShowSidebar }) {
  const toggleRef = useRef(null);
  useEffect(() => {
    if (!showSidebar) return;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setShowSidebar(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showSidebar, setShowSidebar]);
  return (
    <>
      {showSidebar && <button type="button" className="aura-lesson-backdrop" aria-label="Fechar sumário" onClick={() => setShowSidebar(false)} />}
      <button
        ref={toggleRef}
        type="button"
        className="mobile-sidebar-toggle"
        aria-label={showSidebar ? "Fechar sumário" : "Abrir sumário"}
        aria-expanded={showSidebar}
        aria-controls={`aura-lesson-sidebar-${area.slug}`}
        style={{ position: "fixed", display: "none" }}
        onClick={() => setShowSidebar(v => !v)}
      >
        {showSidebar ? <X size={19} aria-hidden="true" /> : <ListChecks size={19} aria-hidden="true" />}
        {showSidebar ? "Fechar" : "Sumário"}
      </button>
    </>
  );
}

export function SecCrase() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="17" title="Estudo da Crase" subtitle="A fusão da preposição A com o artigo A." />

      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "24px", textAlign: "center", marginBottom: 24 }}>
        <p style={{ fontSize: 32, fontWeight: 900, color: "#B91C1C", marginBottom: 8 }}>a + a = à</p>
        <p style={{ fontSize: 12, color: "#4B5563" }}>Preposição (Pedida pelo verbo) + Artigo (Aceito pelo substantivo)</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 12, fontWeight: 900, color: "#B91C1C", marginBottom: 10 }}>CRASES OBRIGATÓRIAS</p>
          <ul style={{ fontSize: 12, color: "#374151", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>Locuções femininas (À noite, À medida que).</li>
            <li>Horas determinadas (Às 15h).</li>
            <li>Expressão "À moda de" (mesmo implícita).</li>
          </ul>
        </div>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 12, fontWeight: 900, color: "#4B5563", marginBottom: 10 }}>CRASES FACULTATIVAS</p>
          <ul style={{ fontSize: 12, color: "#374151", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>Antes de nomes próprios femininos.</li>
            <li>Depois da preposição ATÉ.</li>
            <li>Antes de pronome possessivo feminino singular.</li>
          </ul>
        </div>
      </div>

      <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 20 }}>
        <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", marginBottom: 14 }}>MACETE PARA LUGARES</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(192,57,43,0.05)", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 12, color: "#B91C1C", fontWeight: 700 }}>Se vou A e volto DA...</p>
            <p style={{ fontSize: 14, color: "#111827", marginTop: 4 }}>CRASE HÁ!</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Vou à Bahia (Volto da Bahia)</p>
          </div>
          <div style={{ background: "#F3F4F6", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 12, color: "#4B5563", fontWeight: 700 }}>Se vou A e volto DE...</p>
            <p style={{ fontSize: 14, color: "#111827", marginTop: 4 }}>CRASE PRA QUÊ?</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Vou a Natal (Volto de Natal)</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <Callout icon="⚖️" title="Paralelismo Sintático" color="#3B82F6">
          <p style={{ fontSize: 12, color: "#111827" }}>A aula vai <strong>das</strong> 19h <strong>às</strong> 22h. (✅ ADEQUADO)</p>
          <p style={{ fontSize: 12, color: "#111827" }}>A aula vai <strong>de</strong> 19h <strong>a</strong> 22h. (✅ ADEQUADO)</p>
          <p style={{ fontSize: 12, color: "#111827" }}>A aula vai <strong>de</strong> 19h <strong>às</strong> 22h. (❌ INADEQUADO)</p>
        </Callout>
      </div>
    </section>
  );
}

export function SecPontuacao() {
  const commaRules = [
    { t: "Separar Aposto", ex: "Recife, a Veneza brasileira, desenvolveu-se muito." },
    { t: "Isolar Vocativo", ex: "Marcos, estamos à sua espera!" },
    { t: "Antes de Conetivos", ex: "Estudou muito, logo passou no concurso." },
    { t: "Termos Explicativos", ex: "isto é, por exemplo, ou seja, digo." },
    { t: "Adjuntos Adverbiais", ex: "Ontem, o garoto estudou Português." },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="18" title="Estudo da Pontuação" subtitle="Pausas, entonação e clareza sintática." />

      <div style={{ marginBottom: 24 }}>
        <Callout icon="🚫" title="REGRA DE OURO: Ordem S-V-C" color="#C0392B">
          <p style={{ fontSize: 14, color: "#111827", fontWeight: 700 }}>NÃO se usa vírgula para separar a ordem DIRETA!</p>
          <p style={{ fontSize: 13, color: "#374151", marginTop: 8 }}>[Sujeito] + [Verbo] + [Complementos]</p>
          <p style={{ fontSize: 12, color: "#111827", marginTop: 8 }}>Os professores do cursinho, estão preparados. (❌ PROIBIDO)</p>
        </Callout>
      </div>

      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#B91C1C", marginBottom: 16 }}>CASOS DE USO DA VÍRGULA</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {commaRules.map((r, i) => (
            <div key={i} style={{ background: "#F3F4F6", padding: 12, borderRadius: 8, border: `1.5px solid ${BORDER}` }}>
              <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>{i + 1}. {r.t}</p>
              <p style={{ fontSize: 12, color: "#374151" }}>{r.ex}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", marginBottom: 12 }}>OUTROS SINAIS</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>PONTO E VÍRGULA (;)</p>
              <p style={{ fontSize: 11, color: "#4B5563" }}>Separa itens de uma lista ou orações coordenadas extensas.</p>
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>DOIS PONTOS (:)</p>
              <p style={{ fontSize: 11, color: "#4B5563" }}>Introduz uma fala, explicação ou enumeração.</p>
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>TRAVESSÃO (—)</p>
              <p style={{ fontSize: 11, color: "#4B5563" }}>Isola termos explicativos ou enfatiza informações.</p>
            </div>
          </div>
        </div>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", marginBottom: 12 }}>CASOS ESPECIAIS</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>ASPAS ("")</p>
              <p style={{ fontSize: 11, color: "#4B5563" }}>Citações, estrangeirismos, ironia ou gírias.</p>
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#111827" }}>ELIPSE / ZEUGMA</p>
              <p style={{ fontSize: 11, color: "#4B5563" }}>Vírgula indica omissão de um termo. Ex: "Eu gosto de café; ele, de chá."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

