import React, { useState, useRef, useEffect, useCallback } from "react";
import TreinoDiario from "./TreinoDiario.jsx";
import RotinaDiaria from "./RotinaDiaria.jsx";
import AuthPage from "./AuthPage.jsx";
import SalesPage from "./SalesPage.jsx";
import AdminPanel from "./AdminPanel.jsx";
import AlterarSenha from "./AlterarSenha.jsx";
import { supabase } from "./integrations/supabase/client.ts";
import { Home, BookOpen, Timer, RotateCcw, FileText, PenTool, Search, ChevronDown, User, Flame, Trophy, Target, Award, Medal, Star, Brain, Eye, AlertTriangle, Info, HelpCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Settings, Puzzle, Layers, Link2, PenLine, Volume2, Type, Shapes, BookMarked, ListChecks, Quote, Globe, Network, Zap, Lightbulb, ArrowRight, MapPin, Calendar, Clock, Ban, Shield, FileCheck, Clipboard, CreditCard, GraduationCap, ScrollText, Scale, Compass, MessageSquare, Hash, Minus, BarChart3, CircleDot, Play, Pause, RotateCw, Sparkles, Footprints, ShieldCheck, Crown, X, LogOut, Camera, Upload, Trash2, ImageIcon } from "lucide-react";
import userProfile from "./assets/user_profile.png";
import logoBrand from "./assets/logo_main.png";
import logoTopado from "./assets/logo_main.png";
import logoTopadoNew from "./assets/logo_main.png";
import iconTopado from "./assets/icon_topado.png";
import coverInterpretacao from "./assets/cover_interpretacao.png";
import coverFonologia from "./assets/cover_fonologia.png";
import coverClasses from "./assets/cover_classes.png";
import coverFormacao from "./assets/cover_formacao.png";
import coverSintaxe from "./assets/cover_sintaxe.png";
import coverOrtografia from "./assets/cover_ortografia.png";
import ModuleCard from "./components/LessonCoverCard.jsx";
import "./responsive.css";

/* ══════════════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════════════ */
const ACCENT = "#00E599"; // Neon Mint
const ACCENT_DARK = "#059669"; // Emerald
const RED = "#EF4444";
const BG = "#FAF8F3"; // Warm cream canvas
const CARD_BG = "#FFFFFF"; // Clean white card
const CARD_BG_HOVER = "#F9FAFB"; // Soft gray hover
const BORDER = "#111827"; // Ink black border
const BORDER_GLOW = "#111827";

/* ── NeoBrutalist Dynamic Grid Canvas ── */
function CosmicBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId;
    let w, h, lastFrame = 0;
    const particles = [];
    const COUNT = 45;
    const SYMS = ["+", "×", "●", "■", "▲", "✦", "—", "A", "B", "C", "?", "!"];
    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    function init() {
      resize(); particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.18 - 0.02,
          size: Math.random() * 1.5 + 0.8, opacity: Math.random() * 0.12 + 0.03,
          type: Math.random() > 0.4 ? "symbol" : "dot",
          symbol: SYMS[Math.floor(Math.random() * SYMS.length)],
        });
      }
    }
    function draw(now = 0) {
      animId = requestAnimationFrame(draw);
      if (document.hidden || now - lastFrame < 32) return;
      lastFrame = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        ctx.globalAlpha = p.opacity;
        if (p.type === "dot") {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = "#111827"; ctx.fill();
        } else {
          ctx.fillStyle = "#111827";
          ctx.font = `bold ${p.size * 9}px 'Plus Jakarta Sans', monospace`;
          ctx.fillText(p.symbol, p.x, p.y);
        }
      }
      ctx.globalAlpha = 1;
    }
    init(); animId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)", backgroundSize: "26px 26px", opacity: 0.28 }} />
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
    </div>
  );
}

/* ── Icon Badge Wrapper ── */
const AREA_ICONS = {
  interpretacao: FileText,
  fonologia: Volume2,
  formacao: Puzzle,
  classes: BookMarked,
  sintaxe: Network,
  ortografia: PenLine,
};

function IconBadge({ icon: Icon, size = 16, color, bg, style: extraStyle }) {
  const c = color || ACCENT;
  if (!Icon) return null;
  return (
    <div style={{
      width: size + 12, height: size + 12, borderRadius: 8, flexShrink: 0,
      background: bg || `${c}15`,
      border: `1px solid ${c}25`,
      display: "flex", alignItems: "center", justifyContent: "center",
      ...extraStyle,
    }}>
      <Icon size={size} strokeWidth={1.5} color={c} />
    </div>
  );
}

/* Renders an inline icon from area slug or icon component */
function AreaIcon({ area, size = 14, color }) {
  const Icon = area?.icon || AREA_ICONS[area?.slug] || AREA_ICONS[area?.emoji];
  if (!Icon) return null;
  return <Icon size={size} strokeWidth={1.5} color={color || ACCENT} style={{ flexShrink: 0 }} />;
}

/* ══════════════════════════════════════════════════
   CATALOG DATA
══════════════════════════════════════════════════ */
const INITIAL_CATALOG = {
  areas: [
    {
      slug: "interpretacao", emoji: "interpretacao", icon: FileText, coverImage: coverInterpretacao,
      title: "Interpretação e Análise de Textos",
      descricao: "Leitura, compreensão e análise de textos de diferentes gêneros.",
      modulos: [
        { slug: "interp-x-decod", title: "Interpretação × Decodificar", subtopicos: ["O que é interpretar?", "O que é analisar?", "Inferência vs. Decodificação", "Ideia principal e secundárias"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "erros-interp", title: "Erros de Interpretação", subtopicos: ["Extrapolação", "Redução", "Contradição", "Como evitar erros em provas"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "generos", title: "Gêneros Textuais", subtopicos: ["Gênero textual", "Forma e estrutura", "Conteúdo e tema", "Intencionalidade do autor", "Artigo de opinião", "Notícia", "Crônica"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "tipologia", title: "Tipologia Textual", subtopicos: ["Narrativo", "Descritivo", "Expositivo", "Argumentativo", "Injuntivo", "Dialogal"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "citacao", title: "Citação", subtopicos: ["Citação direta", "Citação indireta", "Ilha textual"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "variacao", title: "Variação Linguística", subtopicos: ["Variação regional", "Variação social", "Variação histórica", "Formal e informal"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "coesao", title: "Coesão e Coerência", subtopicos: ["Coesão referencial", "Anáfora", "Catáfora", "Elipse", "Encapsulamento", "Sinônimos"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
    {
      slug: "fonologia", emoji: "fonologia", icon: Volume2, coverImage: coverFonologia,
      title: "Fonologia e Acentuação",
      descricao: "Sons, sílabas e acentuação gráfica.",
      modulos: [
        { slug: "fonemas", title: "Tipos de Fonemas", subtopicos: ["Vogais", "Consoantes", "Semivogais"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "encontros", title: "Encontros Vocálicos", subtopicos: ["Ditongo", "Tritongo", "Hiato"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "silabas", title: "Separação e Tonicidade", subtopicos: ["Monossílabas", "Oxítonas", "Paroxítonas", "Proparoxítonas"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "acentuacao", title: "Acentuação Gráfica", subtopicos: ["Regra básica", "Regra do Hiato", "Acentos Diferenciais"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
    {
      slug: "formacao", emoji: "formacao", icon: Puzzle, coverImage: coverFormacao,
      title: "Formação de Palavras",
      descricao: "Como as palavras são formadas e estruturadas.",
      modulos: [
        { slug: "derivacao", title: "Derivação", subtopicos: ["Derivação prefixal", "Derivação sufixal", "Derivação parassintética", "Derivação regressiva", "Derivação imprópria"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "tipos-deriv", title: "Tipos de Derivação", subtopicos: ["Prefixos mais usados", "Sufixos nominais", "Sufixos verbais"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "composicao", title: "Composição", subtopicos: ["Justaposição", "Aglutinação", "Diferenças e exemplos"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "abreviacao", title: "Abreviação Vocabular", subtopicos: ["Siglas", "Abreviatura", "Símbolos"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "hibridismo", title: "Hibridismo", subtopicos: ["O que é hibridismo?", "Hibridismo greco-latino", "Exemplos"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "onomatopeia", title: "Onomatopeia", subtopicos: ["Definição e exemplos", "Uso na literatura"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "estrangeirismo", title: "Estrangeirismo", subtopicos: ["Anglicismo", "Galicismo", "Outros estrangeirismos"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
    {
      slug: "classes", emoji: "classes", icon: BookMarked, coverImage: coverClasses,
      title: "Classes de Palavras",
      descricao: "As 10 classes gramaticais e suas funções.",
      modulos: [
        { slug: "substantivo", title: "Substantivo", subtopicos: ["Classificação", "Próprio e comum", "Concreto e abstrato", "Coletivos", "Flexão"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "artigo", title: "Artigo", subtopicos: ["Artigo definido", "Artigo indefinido", "Uso do artigo"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "adjetivo", title: "Adjetivo", subtopicos: ["Classificação", "Locução adjetiva", "Graus do adjetivo"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "pronome", title: "Pronomes", subtopicos: ["Pessoais do caso reto", "Pessoais oblíquos", "Possessivos", "Demonstrativos", "Indefinidos", "Relativos", "Interrogativos", "Colocação pronominal"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "verbo", title: "Verbos", subtopicos: ["Infinitivo, gerúndio e particípio", "Modos verbais", "Tempos verbais", "Verbos irregulares", "Voz ativa, passiva e reflexiva", "Verbos impessoais"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "adverbio", title: "Advérbios", subtopicos: ["Classificação", "Locuções adverbiais", "Grau dos advérbios"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "preposicao", title: "Preposições", subtopicos: ["Preposições essenciais", "Preposições acidentais", "Locuções prepositivas"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "conjuncao", title: "Conjunções", subtopicos: ["Coordenativas", "Subordinativas", "Locuções conjuntivas"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "interjeicao", title: "Interjeição", subtopicos: ["Definição", "Tipos", "Locuções interjetivas"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
    {
      slug: "sintaxe", emoji: "sintaxe", icon: Network, coverImage: coverSintaxe,
      title: "Sintaxe — Termos da Oração",
      descricao: "Estrutura das orações e relações entre termos.",
      modulos: [
        { slug: "termos", title: "Termos da Oração", subtopicos: ["Sujeito e predicado", "Objeto direto", "Objeto indireto", "Complemento nominal", "Adjunto adnominal", "Adjunto adverbial", "Aposto", "Vocativo"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "sujeito", title: "Estudo do Sujeito", subtopicos: ["Sujeito simples", "Sujeito composto", "Sujeito oculto", "Sujeito indeterminado", "Oração sem sujeito"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "conc-verbal", title: "Concordância Verbal", subtopicos: ["Regra geral", "Sujeito composto antes do verbo", "Sujeito composto depois do verbo", "Pronome relativo que/quem", "Casos especiais"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "conc-nominal", title: "Concordância Nominal", subtopicos: ["Regra geral", "Adjetivo com vários substantivos", "Casos especiais"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "sub-sub", title: "Orações Subordinadas Substantivas", subtopicos: ["Subjetiva", "Objetiva direta", "Objetiva indireta", "Completiva nominal", "Predicativa", "Apositiva"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "sub-adj", title: "Orações Subordinadas Adjetivas", subtopicos: ["Restritiva", "Explicativa", "Pronomes relativos", "Reduzidas"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
    {
      slug: "ortografia", emoji: "ortografia", icon: PenLine, coverImage: coverOrtografia,
      title: "Crase e Pontuação",
      descricao: "Uso correto da crase e dos sinais de pontuação.",
      modulos: [
        { slug: "crase", title: "Crase", subtopicos: ["O que é crase?", "Casos obrigatórios", "Casos proibidos", "Casos facultativos", "Crase antes de pronomes", "Crase antes de nomes próprios", "Dicas para a prova"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "pontuacao", title: "Pontuação", subtopicos: ["Vírgula — uso correto", "Vírgula — uso incorreto", "Ponto final", "Ponto e vírgula", "Dois-pontos", "Travessão", "Reticências", "Aspas", "Parênteses"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
  ],
};

function getAllModulos(cat) {
  if (!cat || !cat.areas) return [];
  return cat.areas.flatMap(a => (a.modulos || []).map(m => ({ area: a, modulo: m })));
}

/* ══════════════════════════════════════════════════
   STREAK SYSTEM
══════════════════════════════════════════════════ */
function getToday() {
  return new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
}

function getStreak() {
  const raw = localStorage.getItem("ifrn_streak");
  if (!raw) return { count: 0, lastDate: null };
  try { return JSON.parse(raw); } catch { return { count: 0, lastDate: null }; }
}

function updateStreak() {
  const today = getToday();
  const streak = getStreak();
  if (streak.lastDate === today) return streak; // already counted today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  let newCount;
  if (streak.lastDate === yesterdayStr) {
    newCount = streak.count + 1;
  } else {
    newCount = 1; // reset
  }

  const newStreak = { count: newCount, lastDate: today };
  localStorage.setItem("ifrn_streak", JSON.stringify(newStreak));
  return newStreak;
}

function checkStreakAlive() {
  const streak = getStreak();
  if (!streak.lastDate) return { count: 0, lastDate: null };
  const today = getToday();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];
  if (streak.lastDate === today || streak.lastDate === yesterdayStr) return streak;
  // streak broken
  const reset = { count: 0, lastDate: null };
  localStorage.setItem("ifrn_streak", JSON.stringify(reset));
  return reset;
}

const STREAK_MEDALS = [
  { days: 7, icon: Award, label: "1 Semana", color: "#CD7F32" },
  { days: 15, icon: Medal, label: "Quinzena", color: "#C0C0C0" },
  { days: 30, icon: Trophy, label: "1 Mês", color: "#FFD700" },
];

/* ── XP & Level System ── */
const XP_LEVELS = [
  { level: 1, name: "Iniciante", minXp: 0, color: "#71717a", icon: "📘" },
  { level: 2, name: "Aprendiz", minXp: 100, color: "#22C97A", icon: "📗" },
  { level: 3, name: "Estudante", minXp: 250, color: "#4F7CFF", icon: "📙" },
  { level: 4, name: "Dedicado", minXp: 500, color: "#a78bfa", icon: "⭐" },
  { level: 5, name: "Avançado", minXp: 1000, color: "#F59E0B", icon: "🔥" },
  { level: 6, name: "Expert", minXp: 2000, color: "#EC4899", icon: "💎" },
  { level: 7, name: "Mestre", minXp: 3500, color: "#FF6B4A", icon: "🏆" },
  { level: 8, name: "Grão-Mestre", minXp: 5500, color: "#FFD700", icon: "👑" },
  { level: 9, name: "Lenda", minXp: 8000, color: "#FF4500", icon: "🌟" },
  { level: 10, name: "AURA Máxima", minXp: 12000, color: "#10B981", icon: "⭐" },
];

function getLevelInfo(level) {
  return XP_LEVELS.find(l => l.level === level) || XP_LEVELS[0];
}

function getNextLevelXp(level) {
  const next = XP_LEVELS.find(l => l.level === level + 1);
  return next ? next.minXp : null;
}

/* ── Award XP helper ── */
async function awardXp(userId, amount, source = "other") {
  if (!userId) return;
  try {
    await supabase.rpc("award_xp", { _user_id: userId, _xp_amount: amount, _source: source });
  } catch (e) {
    console.error("Error awarding XP:", e);
  }
}

/* ── Ranking Card (Top 5 for Home) ── */
function RankingCard({ onOpenRanking, session }) {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.rpc("get_leaderboard", { _limit: 5 }).then(({ data }) => {
      if (data) setLeaders(data);
      setLoading(false);
    });
  }, []);

  const podiumColors = ["#FFD700", "#C0C0C0", "#CD7F32"];

  return (
    <div style={{
      background: `linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(24,24,27,0.8) 100%)`,
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      border: "1px solid rgba(16,185,129,0.15)",
      borderRadius: 20, padding: "24px 24px 16px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "rgba(255,215,0,0.12)", border: "1px solid rgba(255,215,0,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Crown size={18} strokeWidth={1.5} color="#FFD700" />
          </div>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.02em" }}>Ranking</h3>
            <p style={{ fontSize: 11, color: "#71717a", margin: 0 }}>Top 5 da plataforma</p>
          </div>
        </div>
        <button onClick={onOpenRanking} style={{
          padding: "6px 14px", borderRadius: 8,
          background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)",
          color: ACCENT, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.2)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(16,185,129,0.1)"; }}
        >
          Ver tudo →
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: "#555", fontSize: 13 }}>Carregando...</div>
      ) : leaders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: "#555", fontSize: 13 }}>
          Nenhum estudante no ranking ainda. Comece a estudar para aparecer aqui!
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {leaders.map((u, i) => {
            const lvl = getLevelInfo(u.level);
            const isMe = session?.user?.id === u.user_id;
            return (
              <div key={u.user_id} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                borderRadius: 12,
                background: isMe ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.02)",
                border: isMe ? "1px solid rgba(16,185,129,0.2)" : "1px solid transparent",
                transition: "all 0.2s",
              }}>
                {/* Position */}
                <div style={{
                  width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: i < 3 ? 14 : 12, fontWeight: 900,
                  color: i < 3 ? podiumColors[i] : "#555",
                  background: i < 3 ? `${podiumColors[i]}15` : "rgba(255,255,255,0.03)",
                  border: i < 3 ? `1px solid ${podiumColors[i]}30` : "1px solid rgba(255,255,255,0.05)",
                }}>
                  {i < 3 ? ["🥇","🥈","🥉"][i] : i + 1}
                </div>

                {/* Avatar */}
                <div style={{
                  width: 32, height: 32, borderRadius: 8, overflow: "hidden", flexShrink: 0,
                  border: `2px solid ${lvl.color}40`,
                }}>
                  <img src={u.avatar_url || userProfile} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                </div>

                {/* Name & Level */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: isMe ? ACCENT : "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {u.display_name}{isMe && " (você)"}
                  </div>
                  <div style={{ fontSize: 10, color: lvl.color, fontWeight: 700 }}>
                    {lvl.icon} {lvl.name}
                  </div>
                </div>

                {/* XP */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 900, color: ACCENT }}>{u.total_xp.toLocaleString()}</div>
                  <div style={{ fontSize: 9, color: "#555", fontWeight: 600, textTransform: "uppercase" }}>XP</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Full Ranking Page ── */
function RankingPage({ session, onHome }) {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myXp, setMyXp] = useState(null);

  useEffect(() => {
    supabase.rpc("get_leaderboard", { _limit: 50 }).then(({ data }) => {
      if (data) setLeaders(data);
      setLoading(false);
    });
    if (session?.user) {
      supabase.from("user_xp").select("*").eq("user_id", session.user.id).single().then(({ data }) => {
        if (data) setMyXp(data);
      });
    }
  }, [session]);

  const podiumColors = ["#FFD700", "#C0C0C0", "#CD7F32"];
  const myRank = leaders.findIndex(l => l.user_id === session?.user?.id) + 1;
  const lvl = myXp ? getLevelInfo(myXp.level) : XP_LEVELS[0];
  const nextXp = myXp ? getNextLevelXp(myXp.level) : 100;
  const currentLevelXp = lvl.minXp;
  const progress = myXp && nextXp ? Math.min(100, ((myXp.total_xp - currentLevelXp) / (nextXp - currentLevelXp)) * 100) : 0;

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 100px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🏆</div>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 8, letterSpacing: "-0.03em" }}>Ranking AURA</h1>
        <p style={{ fontSize: 14, color: "#71717a" }}>Os alunos mais engajados da plataforma</p>
      </div>

      {/* My Stats Card */}
      {myXp && (
        <div style={{
          background: `linear-gradient(135deg, ${lvl.color}10 0%, rgba(24,24,27,0.8) 100%)`,
          border: `1px solid ${lvl.color}25`,
          borderRadius: 20, padding: "24px", marginBottom: 32,
          boxShadow: `0 8px 32px ${lvl.color}08`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 36 }}>{lvl.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: lvl.color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                Nível {myXp.level} · {lvl.name}
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#fff" }}>{myXp.total_xp.toLocaleString()} XP</div>
            </div>
            {myRank > 0 && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: myRank <= 3 ? podiumColors[myRank - 1] : ACCENT }}>#{myRank}</div>
                <div style={{ fontSize: 10, color: "#71717a", fontWeight: 600 }}>POSIÇÃO</div>
              </div>
            )}
          </div>

          {/* Progress bar to next level */}
          {nextXp && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#555", fontWeight: 600, marginBottom: 6 }}>
                <span>Nível {myXp.level}</span>
                <span>{myXp.total_xp}/{nextXp} XP</span>
                <span>Nível {myXp.level + 1}</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div style={{
                  width: `${progress}%`, height: "100%", borderRadius: 3,
                  background: `linear-gradient(90deg, ${lvl.color}, ${ACCENT})`,
                  transition: "width 0.6s ease",
                }} />
              </div>
            </div>
          )}

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 16 }}>
            {[
              { label: "Aulas", value: myXp.lessons_completed, icon: BookOpen, color: ACCENT },
              { label: "Treinos", value: myXp.training_sessions, icon: Target, color: "#F59E0B" },
              { label: "Sessões", value: myXp.study_sessions, icon: Timer, color: "#a78bfa" },
            ].map(s => (
              <div key={s.label} style={{
                textAlign: "center", padding: "12px 8px", borderRadius: 12,
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
              }}>
                <s.icon size={16} strokeWidth={1.5} color={s.color} style={{ marginBottom: 4 }} />
                <div style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>{s.value}</div>
                <div style={{ fontSize: 10, color: "#555", fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* XP Guide */}
      <div style={{
        background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 16, padding: "20px", marginBottom: 32,
      }}>
        <h3 style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <Zap size={16} color={ACCENT} /> Como ganhar XP
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          {[
            { action: "Completar uma aula", xp: "+100 XP", color: ACCENT },
            { action: "Avançar seção da aula", xp: "+15 XP", color: "#4F7CFF" },
            { action: "Sessão de treino", xp: "+50 XP", color: "#F59E0B" },
            { action: "Sessão de estudo (Pomodoro)", xp: "+30 XP", color: "#a78bfa" },
          ].map(g => (
            <div key={g.action} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 14px", borderRadius: 10,
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
            }}>
              <span style={{ fontSize: 12, color: "#999" }}>{g.action}</span>
              <span style={{ fontSize: 12, fontWeight: 800, color: g.color }}>{g.xp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Full Leaderboard */}
      <h3 style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 16 }}>Classificação Geral</h3>
      {loading ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#555", fontSize: 13 }}>Carregando ranking...</div>
      ) : leaders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
          <p style={{ color: "#555", fontSize: 14 }}>Nenhum estudante no ranking ainda.</p>
          <p style={{ color: "#444", fontSize: 12 }}>Complete aulas e treinos para ser o primeiro!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {leaders.map((u, i) => {
            const uLvl = getLevelInfo(u.level);
            const isMe = session?.user?.id === u.user_id;
            return (
              <div key={u.user_id} style={{
                display: "flex", alignItems: "center", gap: 14, padding: "14px 16px",
                borderRadius: 14,
                background: isMe ? "rgba(16,185,129,0.08)" : i < 3 ? `${podiumColors[i]}08` : "rgba(255,255,255,0.02)",
                border: isMe ? "1px solid rgba(16,185,129,0.25)" : i < 3 ? `1px solid ${podiumColors[i]}20` : "1px solid rgba(255,255,255,0.05)",
                transition: "all 0.2s",
              }}>
                {/* Position */}
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: i < 3 ? 18 : 14, fontWeight: 900,
                  color: i < 3 ? podiumColors[i] : "#555",
                  background: i < 3 ? `${podiumColors[i]}12` : "rgba(255,255,255,0.03)",
                  border: i < 3 ? `1px solid ${podiumColors[i]}25` : "1px solid rgba(255,255,255,0.05)",
                }}>
                  {i < 3 ? ["🥇","🥈","🥉"][i] : i + 1}
                </div>

                {/* Avatar */}
                <div style={{
                  width: 40, height: 40, borderRadius: 10, overflow: "hidden", flexShrink: 0,
                  border: `2px solid ${uLvl.color}40`,
                }}>
                  <img src={u.avatar_url || userProfile} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: isMe ? ACCENT : "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {u.display_name}{isMe && " (você)"}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
                    <span style={{ fontSize: 11, color: uLvl.color, fontWeight: 700 }}>{uLvl.icon} Nv.{u.level} {uLvl.name}</span>
                    <span style={{ fontSize: 10, color: "#444" }}>·</span>
                    <span style={{ fontSize: 10, color: "#555" }}>{u.lessons_completed} aulas</span>
                  </div>
                </div>

                {/* XP */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: ACCENT }}>{u.total_xp.toLocaleString()}</div>
                  <div style={{ fontSize: 9, color: "#555", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>XP</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

function getStreakMessage(count) {
  if (count === 0) return "Comece a estudar para iniciar seu foguinho!";
  if (count === 1) return "Primeiro dia! Continue amanhã";
  if (count < 5) return `Você está há ${count} dias estudando!`;
  if (count < 10) return `${count} dias seguidos! Impressionante!`;
  if (count < 20) return `${count} dias de streak! Você é imparável!`;
  if (count < 30) return `${count} dias! Lenda em formação!`;
  return `${count} dias de streak! Você é um MONSTRO!`;
}

function StreakBadge({ count }) {
  const [hov, setHov] = useState(false);
  if (count === 0) return null;
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 5,
        padding: "4px 10px", borderRadius: 20,
        background: hov ? "rgba(255,140,0,0.2)" : "rgba(255,140,0,0.1)",
        border: "1px solid rgba(255,140,0,0.3)",
        cursor: "default",
        transition: "all 0.2s",
      }}
    >
      <Flame size={14} strokeWidth={2} color="#FF8C00" />
      <span style={{ fontSize: 13, fontWeight: 800, color: "#FF8C00" }}>{count}</span>
    </div>
  );
}

function StreakSection({ streak }) {
  const medals = STREAK_MEDALS;
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(255,140,0,0.08) 0%, rgba(255,60,0,0.04) 100%)",
      border: "1px solid rgba(255,140,0,0.15)",
      borderRadius: 12, padding: "20px 24px", marginBottom: 32,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <IconBadge icon={Flame} size={20} color="#FF8C00" bg="rgba(255,140,0,0.15)" />
        <div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FF8C00" }}>
            {streak.count} {streak.count === 1 ? "dia" : "dias"}
          </div>
          <div style={{ fontSize: 13, color: "#999", fontWeight: 500 }}>
            {getStreakMessage(streak.count)}
          </div>
        </div>
      </div>

      {/* Medals */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
        {medals.map(m => {
          const earned = streak.count >= m.days;
          return (
            <div key={m.days} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "6px 14px", borderRadius: 20,
              background: earned ? `${m.color}18` : "rgba(255,255,255,0.03)",
              border: `1px solid ${earned ? m.color + "40" : "rgba(255,255,255,0.06)"}`,
              opacity: earned ? 1 : 0.4,
              transition: "all 0.3s",
            }}>
              {m.icon ? React.createElement(m.icon, { size: 14, strokeWidth: 1.5, color: earned ? m.color : "#555" }) : null}
              <span style={{ fontSize: 12, fontWeight: 700, color: earned ? m.color : "#555" }}>{m.label}</span>
              {earned && <CheckCircle size={10} strokeWidth={2} color={m.color} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   SHARED COMPONENTS — COLLAPSIBLE LEFT SIDEBAR
══════════════════════════════════════════════════ */

function SidebarNavItem({ label, icon: Icon, active, onClick, variant, collapsed, isLocked }) {
  const [hov, setHov] = useState(false);
  const isRed = variant === "red";
  const activeColor = isRed ? RED : ACCENT;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLocked ? `${label} — Plano Completo` : label}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={collapsed ? label : undefined}
      style={{
        width: "100%",
        display: "flex", alignItems: "center", gap: 12,
        padding: collapsed ? "10px 0" : "10px 14px",
        justifyContent: collapsed ? "center" : "flex-start",
        borderRadius: 10,
        border: active ? "2px solid #111827" : hov ? "2px solid #111827" : "2px solid transparent",
        boxShadow: active || hov ? "2.5px 2.5px 0px #111827" : "none",
        background: active ? (isRed ? "#FECACA" : "#00E599") : hov ? "#FAF8F3" : "transparent",
        color: "#111827",
        fontSize: 13,
        fontWeight: active ? 900 : 700,
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.15s ease",
        position: "relative",
        transform: active || hov ? "translate(-1px, -1px)" : "none",
      }}
    >
      {Icon && <Icon size={18} strokeWidth={active ? 2.5 : 2} color="#111827" />}
      {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
      {!collapsed && isLocked && <ShieldCheck size={14} color="#92400E" aria-hidden="true" />}
    </button>
  );
}

function GlobalNav({ page, onHome, onPomodoro, onFlashcards, onCorretorTopado, onProfile, onEdital, onTreino, onAdmin, onRanking, onSimulado, onRotina, areaTitle, moduloTitle, searchQuery, onSearch, streak, userAvatar, onLogout, isAdmin, userPlan }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = mobileDrawerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => drawer?.querySelector("button")?.focus({ preventScroll: true }));
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const items = Array.from(drawer.querySelectorAll("button:not(:disabled), a[href]"));
      const first = items[0], last = items[items.length - 1];
      if (!first) return;
      if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      if (drawer?.contains(document.activeElement)) mobileToggleRef.current?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  const COLLAPSED_W = 56;
  const EXPANDED_W = 240;
  const currentW = sidebarOpen ? EXPANDED_W : COLLAPSED_W;

  // Top priority items
  const topItems = [
    { label: "Aulas Topadas", icon: BookOpen, key: "aula", onClick: () => { onHome(); setMobileOpen(false); setTimeout(() => document.getElementById("trilhas")?.scrollIntoView({ behavior: "smooth" }), 100); } },
    { label: "Trilha da Aprovação", icon: Target, key: "treino", onClick: () => { onTreino(); setMobileOpen(false); }, isLocked: userPlan === 'basico' && !isAdmin },
    { label: "Corretor AURA IA", icon: PenTool, key: "corretor", onClick: () => { onCorretorTopado(); setMobileOpen(false); }, variant: "red", isLocked: userPlan === 'basico' && !isAdmin },
  ];

  const otherItems = [
    { label: "Início", icon: Home, key: "home", onClick: () => { onHome(); setMobileOpen(false); } },
    { label: "Flashcards", icon: Layers, key: "flashcards", onClick: () => { onFlashcards(); setMobileOpen(false); } },
    { label: "Simulado IA", icon: Brain, key: "simulado", onClick: () => { onSimulado(); setMobileOpen(false); }, isLocked: userPlan === 'basico' && !isAdmin },
    { label: "Ranking", icon: Crown, key: "ranking", onClick: () => { onRanking(); setMobileOpen(false); } },
    { label: "Foco Lendário", icon: Timer, key: "pomodoro", onClick: () => { onPomodoro(); setMobileOpen(false); } },
    { label: "Edital", icon: ScrollText, key: "edital", onClick: () => { onEdital(); setMobileOpen(false); } },
    { label: "Rotina IA", icon: Calendar, key: "rotina", onClick: () => { onRotina(); setMobileOpen(false); }, isLocked: userPlan === 'basico' && !isAdmin },
  ];

  if (isAdmin && onAdmin) {
    otherItems.push({ label: "Admin", icon: Shield, key: "admin", onClick: () => { onAdmin(); setMobileOpen(false); } });
  }

  const sidebarContent = (collapsed) => (
    <>
      {/* Avatar toggle at top */}
      <div style={{
        padding: collapsed ? "20px 0 16px" : "20px 16px 16px",
        display: "flex", flexDirection: "column", alignItems: "center",
        borderBottom: "1px solid rgba(16,185,129,0.08)",
        cursor: "pointer",
      }}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        onMouseEnter={() => !sidebarOpen && setSidebarOpen(true)}
      >
        <div style={{
          width: collapsed ? 36 : 44, height: collapsed ? 36 : 44,
          borderRadius: 10, overflow: "hidden", flexShrink: 0,
          border: sidebarOpen ? "2px solid rgba(16,185,129,0.4)" : "2px solid rgba(255,255,255,0.1)",
          transition: "all 0.2s",
          boxShadow: sidebarOpen ? "0 0 12px rgba(16,185,129,0.15)" : "none",
        }}>
          <img src={userAvatar || userProfile} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="User" />
        </div>
      </div>

      {/* Top priority: Aulas, Treino, Corretor */}
      <div style={{ padding: collapsed ? "12px 8px" : "12px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {!collapsed && (
          <div style={{ fontSize: 10, fontWeight: 800, color: "#444", textTransform: "uppercase", letterSpacing: "0.1em", padding: "4px 16px 6px" }}>
            PRINCIPAL
          </div>
        )}
        {topItems.map(item => (
          <SidebarNavItem key={item.key} label={item.label} icon={item.icon} active={page === item.key} onClick={item.onClick} variant={item.variant} collapsed={collapsed} isLocked={item.isLocked} />
        ))}
      </div>

      {/* Divider */}
      <div style={{ margin: "0 " + (collapsed ? "8px" : "16px"), height: 1, background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.15), transparent)" }} />

      {/* Other nav */}
      <div style={{ padding: collapsed ? "12px 8px" : "12px 12px", flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {!collapsed && (
          <div style={{ fontSize: 10, fontWeight: 800, color: "#444", textTransform: "uppercase", letterSpacing: "0.1em", padding: "4px 16px 6px" }}>
            NAVEGAÇÃO
          </div>
        )}
        {otherItems.map(item => (
          <SidebarNavItem key={item.key} label={item.label} icon={item.icon} active={page === item.key} onClick={item.onClick} variant={item.variant} collapsed={collapsed} isLocked={item.isLocked} />
        ))}
      </div>

      {/* Streak */}
      {streak?.count > 0 && (
        <div style={{ padding: collapsed ? "4px 8px" : "4px 16px" }}>
          <div title={collapsed ? `${streak.count} dias de streak` : undefined} style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: collapsed ? "8px 0" : "8px 12px",
            justifyContent: collapsed ? "center" : "flex-start",
            borderRadius: 8,
            background: "rgba(255,140,0,0.06)",
            border: "1px solid rgba(255,140,0,0.12)",
          }}>
            <Flame size={16} strokeWidth={2} color="#FF8C00" />
            {!collapsed && <>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#FF8C00" }}>{streak.count}</span>
              <span style={{ fontSize: 11, color: "#FF8C0080" }}>dias</span>
            </>}
          </div>
        </div>
      )}

      {/* Bottom: Profile & Logout */}
      <div style={{ padding: collapsed ? "12px 8px" : "12px 16px", position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, left: collapsed ? 8 : 16, right: collapsed ? 8 : 16, height: 1,
          background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)",
        }} />

        <button
          onClick={() => { onProfile(); setMobileOpen(false); }}
          title={collapsed ? "Meu Perfil" : undefined}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10,
            padding: collapsed ? "8px 0" : "8px 12px",
            justifyContent: collapsed ? "center" : "flex-start",
            borderRadius: 8,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            cursor: "pointer", fontFamily: "inherit",
            marginBottom: 6,
          }}
        >
          <User size={16} strokeWidth={1.5} color="#888" />
          {!collapsed && <span style={{ fontSize: 12, fontWeight: 600, color: "#999" }}>Meu Perfil</span>}
        </button>

        <button
          onClick={() => { onLogout?.(); setMobileOpen(false); }}
          title={collapsed ? "Sair" : undefined}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "8px 0", borderRadius: 8,
            background: "rgba(239,68,68,0.06)",
            border: "1px solid rgba(239,68,68,0.12)",
            color: "#ef4444", fontSize: 12, fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
          }}
        >
          <LogOut size={14} strokeWidth={1.5} />
          {!collapsed && <span>Sair</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile hamburger header */}
      <div className="sidebar-mobile-header nav-top-bar" style={{
        display: "none",
        position: "sticky", top: 0, zIndex: 200,
        height: 56, alignItems: "center", justifyContent: "space-between",
        padding: "0 16px",
        background: "rgba(9,9,11,0.85)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(16,185,129,0.1)",
      }}>
        <button ref={mobileToggleRef} type="button" aria-label={mobileOpen ? "Fechar menu principal" : "Abrir menu principal"} aria-expanded={mobileOpen} aria-controls="aura-main-menu" onClick={() => setMobileOpen(!mobileOpen)} style={{
          background: "none", border: "none", cursor: "pointer", padding: 4, color: "#fff",
        }}>
          {mobileOpen ? <X size={22} /> : <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ width: 20, height: 2, background: "#888", borderRadius: 2 }} />
            <div style={{ width: 16, height: 2, background: "#888", borderRadius: 2 }} />
            <div style={{ width: 20, height: 2, background: "#888", borderRadius: 2 }} />
          </div>}
        </button>
        <img src={logoTopadoNew} alt="Plataforma AURA" style={{ height: 32, objectFit: "contain" }} />
        <StreakBadge count={streak?.count || 0} />
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{
          position: "fixed", inset: 0, zIndex: 299,
          background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
        }} />
      )}

      {/* Desktop sidebar — collapsible */}
      <aside
        className="app-sidebar"
        aria-label="Menu principal"
        onMouseLeave={() => setSidebarOpen(false)}
        style={{
          width: currentW,
          height: "100vh",
          position: "fixed", left: 0, top: 0,
          zIndex: 300,
          display: "flex", flexDirection: "column",
          background: "#FFFFFF",
          borderRight: "2.5px solid #111827",
          boxShadow: "3px 0px 0px #111827",
          overflowY: "auto", overflowX: "hidden",
          transition: "width 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          flexShrink: 0,
        }}
      >
        {sidebarContent(!sidebarOpen)}
      </aside>

      {/* Mobile sidebar */}
      <aside id="aura-main-menu" ref={mobileDrawerRef} aria-label="Menu principal" aria-hidden={!mobileOpen} inert={mobileOpen ? undefined : ""} className="app-sidebar-mobile" style={{
        width: 260, height: "100vh",
        position: "fixed", left: 0, top: 0, zIndex: 300,
        display: "none",
        flexDirection: "column",
        background: "#FFFFFF",
        borderRight: "3px solid #111827",
        boxShadow: "6px 0px 0px #111827",
        overflowY: "auto", overflowX: "hidden",
        transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        {sidebarContent(false)}
      </aside>
    </>
  );
}

/* ══════════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════════ */

function TrackRail({ title, descricao, children, id, icon: Icon }) {
  const ref = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = () => {
    const el = ref.current; if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  useEffect(() => {
    const el = ref.current; if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(el);
    Array.from(el.children).forEach(child => ro?.observe(child));
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [children]);

  const scroll = dir => {
    const el = ref.current;
    if (!el) return;
    const distance = Math.max(160, Math.round(el.clientWidth * 0.8));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir === "r" ? distance : -distance, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section id={id} className="track-rail" style={{ marginBottom: 56 }}>
      {/* Header da seção */}
      <div className="track-rail-header" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Icon or decorative line */}
          {Icon ? (
            <IconBadge icon={Icon} size={18} color={ACCENT} />
          ) : (
            <div style={{ width: 3, height: 28, borderRadius: 2, background: `linear-gradient(180deg, ${ACCENT}, transparent)` }} />
          )}
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#fff", margin: "0 0 2px", letterSpacing: "-0.03em" }}>{title}</h2>
            {descricao && <p style={{ fontSize: 12, color: "#52525b", margin: 0, letterSpacing: "0.01em" }}>{descricao}</p>}
          </div>
        </div>
        {/* Setas integradas no header */}
        <div className="track-rail-arrows" style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {[{ dir: "l", active: canLeft }, { dir: "r", active: canRight }].map(({ dir, active }) => (
            <button type="button" key={dir} disabled={!active} aria-label={dir === "l" ? `Voltar em ${title}` : `Avançar em ${title}`} onClick={() => scroll(dir)} style={{
              width: 34, height: 34, borderRadius: 10,
              background: active ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${active ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)"}`,
              color: active ? ACCENT : "rgba(255,255,255,0.2)",
              fontSize: 16, cursor: active ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "inherit", transition: "all 0.2s",
            }}
              onMouseEnter={e => { if (active) { e.currentTarget.style.background = "rgba(16,185,129,0.15)"; e.currentTarget.style.boxShadow = "0 0 12px rgba(16,185,129,0.15)"; } }}
              onMouseLeave={e => { if (active) { e.currentTarget.style.background = "rgba(16,185,129,0.08)"; e.currentTarget.style.boxShadow = "none"; } }}
            >
              {dir === "l" ? "‹" : "›"}
            </button>
          ))}
        </div>
      </div>

      {/* Trilho com fade nas bordas */}
      <div style={{ position: "relative" }}>
        {/* Fade esquerda */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 8, width: 20, zIndex: 5,
          background: `linear-gradient(to right, ${BG}, transparent)`,
          pointerEvents: "none",
          opacity: canLeft ? 1 : 0, transition: "opacity 0.2s",
        }} />
        {/* Fade direita */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 8, width: 28, zIndex: 5,
          background: `linear-gradient(to left, ${BG}, transparent)`,
          pointerEvents: "none",
          opacity: canRight ? 1 : 0, transition: "opacity 0.2s",
        }} />

        <div ref={ref} role="region" aria-label={title} tabIndex={0} className="track-rail-container" onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault(); scroll(event.key === "ArrowRight" ? "r" : "l");
          }
        }} style={{
          display: "flex", gap: 12, overflowX: "auto",
          paddingBottom: 10, paddingTop: 4,
          scrollbarWidth: "none", msOverflowStyle: "none",
        }}>
          {children}
        </div>
      </div>
    </section>
  );
}

function ModulePanel({ modulo, area, onClose, onOpenLesson }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const lastFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusId = requestAnimationFrame(() => dialogRef.current?.querySelector("button")?.focus({ preventScroll: true }));
    const h = e => {
      if (e.key === "Escape") { closeRef.current(); return; }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"));
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (!first) return;
      if (e.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    };
    window.addEventListener("keydown", h);
    return () => {
      cancelAnimationFrame(focusId);
      window.removeEventListener("keydown", h);
      document.body.style.overflow = previousOverflow;
      if (lastFocused?.isConnected) lastFocused.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, backdropFilter: "blur(12px)" }} />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="aura-module-title" className="module-modal-container" style={{
        position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: "90%", maxWidth: 800, 
        background: "linear-gradient(145deg, #0f0f14 0%, #0B0B0F 100%)",
        border: "1px solid rgba(16,185,129,0.12)",
        borderRadius: 28, padding: "48px 60px", zIndex: 1001, display: "flex", gap: 60,
        boxShadow: "0 32px 64px rgba(0,0,0,0.5), 0 0 40px rgba(16,185,129,0.05)",
        animation: "fadeInUp 0.3s ease-out"
      }}>
        <button type="button" className="aura-dialog-close" aria-label="Fechar detalhes da aula" onClick={onClose} style={{ position: "absolute", top: 24, right: 24, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%", width: 40, height: 40, color: "#fff", cursor: "pointer", fontSize: 24, transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.1)"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)"; }} onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}>&times;</button>

        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", background: RED + "15", color: RED, padding: "4px 12px", borderRadius: 4, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>{area.title}</div>
          <h2 id="aura-module-title" style={{ fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 16, letterSpacing: "-0.02em", textTransform: "uppercase" }}>{modulo.title}</h2>
          <p style={{ fontSize: 15, color: "#555", marginBottom: 40, lineHeight: 1.6 }}>{area.descricao}</p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              type="button" className="aura-dialog-cta" onClick={() => { onClose(); onOpenLesson({ area, modulo }); }}
              style={{ padding: "14px 32px", background: `linear-gradient(135deg, ${ACCENT}, #059669)`, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", boxShadow: "0 4px 16px rgba(16,185,129,0.2)", letterSpacing: "0.02em" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(16,185,129,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.2)"; }}
            >EXPLORAR CONTEÚDO</button>
          </div>
        </div>

        <div className="module-modal-side" style={{ width: 240, borderLeft: "1px solid rgba(255,255,255,0.05)", paddingLeft: 40 }}>
          <h4 style={{ fontSize: 10, color: "#444", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Tópicos</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(modulo.subtopicos || []).map((st, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: RED, opacity: 0.3 }} />
                <span style={{ fontSize: 13, color: "#888" }}>{st}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════
   REDACAO PAGE (AI CHATBOT)
══════════════════════════════════════════════════ */


function ProfilePage({ user, onUpdateUser, onHome, onUpgrade, session, userPlan }) {
  const [tempName, setTempName] = useState(user.name);
  const [saved, setSaved] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(user.avatar);
  const fileInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setAvatarPreview(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const save = async () => {
    onUpdateUser({ ...user, name: tempName, avatar: avatarPreview });
    localStorage.setItem("ifrn_user_avatar", avatarPreview);

    // Sync to DB
    if (session?.user) {
      await supabase.from("profiles").update({
        display_name: tempName,
        avatar_url: avatarPreview,
      }).eq("user_id", session.user.id);
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 640, margin: "40px auto", padding: "0 24px", animation: "slideIn 0.3s ease" }}>
      <button onClick={onHome} style={{ background: "none", border: "none", color: "#666", fontSize: 13, cursor: "pointer", marginBottom: 20 }}>← Voltar para Início</button>

      <h1 style={{ fontSize: 32, fontWeight: 900, color: "#fff", marginBottom: 40 }}>Editar Perfil</h1>

      <div className="profile-grid" style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, alignItems: "start", background: CARD_BG, padding: 32, borderRadius: 12, border: `1px solid ${BORDER}` }}>
        <div className="profile-avatar-wrapper" style={{ position: "relative" }}>
          <div style={{ width: 120, height: 120, borderRadius: 8, background: RED, overflow: "hidden", border: "4px solid rgba(255,255,255,0.1)" }}>
            <img src={avatarPreview} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="Avatar" />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: "none" }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{ position: "absolute", bottom: -10, right: -10, width: 36, height: 36, borderRadius: "50%", background: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", transition: "transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >✏️</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 800, color: "#555", textTransform: "uppercase", marginBottom: 8 }}>Plano Atual</label>
            <div style={{ 
              padding: "12px 16px", 
              background: userPlan === 'completo' ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.03)", 
              borderRadius: 6, 
              border: userPlan === 'completo' ? `1px solid ${ACCENT}40` : "1px solid rgba(255,255,255,0.05)", 
              fontSize: 14, 
              color: userPlan === 'completo' ? ACCENT : "#aaa",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <span>{userPlan === 'completo' ? "🏆 Plano Completo" : (userPlan === 'basico' ? "📘 Plano Básico" : "Nenhum")}</span>
              {userPlan === 'basico' && (
                <button 
                  onClick={onUpgrade}
                  style={{ background: ACCENT, color: "#000", border: "none", borderRadius: 4, padding: "4px 12px", fontSize: 11, fontWeight: 800, cursor: "pointer" }}
                >
                  UPGRADE
                </button>
              )}
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 900, color: "#111827", textTransform: "uppercase", marginBottom: 8 }}>Nome de Exibição</label>
            <input
              value={tempName}
              onChange={e => setTempName(e.target.value)}
              placeholder="Seu nome"
              style={{ width: "100%", background: "#FFFFFF", border: "2px solid #111827", boxShadow: "2px 2px 0px #111827", borderRadius: 8, padding: "12px 16px", color: "#111827", fontSize: 15, fontWeight: 700, fontFamily: "inherit", outline: "none" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 900, color: "#111827", textTransform: "uppercase", marginBottom: 8 }}>Configurações de Idioma</label>
            <div style={{ padding: "12px 16px", background: "#FAF8F3", borderRadius: 8, border: "2px solid #111827", fontSize: 14, color: "#111827", fontWeight: 700 }}>Português (Brasil)</div>
          </div>

          <button
            onClick={save}
            style={{
              alignSelf: "flex-start", padding: "12px 32px",
              background: saved ? "#00E599" : "#FEF08A",
              color: "#111827",
              border: "2px solid #111827",
              boxShadow: "3px 3px 0px #111827",
              cursor: "pointer", fontFamily: "inherit",
              transition: "all 0.15s ease",
            }}
          >
            {saved ? "✓ Salvo" : "Salvar Alterações"}
          </button>
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <h3 style={{ fontSize: 14, fontWeight: 800, color: "#555", textTransform: "uppercase", marginBottom: 20 }}>Suas Estatísticas</h3>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[
            { label: "Aulas Concluídas", val: "12" },
            { label: "Módulos Iniciados", val: "3" },
            { label: "Dias Ativos", val: "0" }
          ].map(stat => (
            <div key={stat.label} style={{ background: "rgba(255,255,255,0.02)", padding: 20, borderRadius: 6, border: `1px solid ${BORDER}` }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", marginBottom: 4 }}>{stat.val}</div>
              <div style={{ fontSize: 11, color: "#555", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactSection({ session }) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!msg.trim() || !session?.user) return;
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      user_id: session.user.id,
      user_name: session.user.user_metadata?.display_name || "Estudante",
      user_email: session.user.email,
      message: msg.trim(),
    });
    setSending(false);
    if (!error) { setSent(true); setMsg(""); setTimeout(() => { setSent(false); setOpen(false); }, 2500); }
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px 24px" }}>
      {!open ? (
        <button onClick={() => setOpen(true)} style={{
          display: "flex", alignItems: "center", gap: 8, margin: "0 auto",
          padding: "10px 24px", borderRadius: 10,
          background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)",
          color: "#10B981", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(16,185,129,0.12)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(16,185,129,0.06)"}
        >
          <MessageSquare size={15} strokeWidth={1.5} />
          Fale Conosco
        </button>
      ) : (
        <div style={{
          background: "rgba(24,24,27,0.6)", backdropFilter: "blur(16px)",
          border: "1px solid rgba(16,185,129,0.12)", borderRadius: 14,
          padding: "24px", maxWidth: 500, margin: "0 auto",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, color: "#fff", margin: 0 }}>Envie uma mensagem</h3>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", padding: 4 }}>
              <X size={16} />
            </button>
          </div>
          {sent ? (
            <div style={{ textAlign: "center", padding: "20px 0", color: "#34d399", fontSize: 14, fontWeight: 600 }}>
              ✓ Mensagem enviada com sucesso!
            </div>
          ) : (
            <>
              <textarea
                value={msg} onChange={e => setMsg(e.target.value.slice(0, 1000))}
                placeholder="Escreva sua dúvida, sugestão ou feedback..."
                rows={4}
                style={{
                  width: "100%", background: "rgba(9,9,11,0.7)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 13,
                  fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", resize: "vertical",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(16,185,129,0.3)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <span style={{ fontSize: 11, color: "#555" }}>{msg.length}/1000</span>
                <button onClick={handleSend} disabled={sending || !msg.trim()} style={{
                  padding: "9px 20px", borderRadius: 8,
                  background: msg.trim() ? "#10B981" : "#333", border: "none",
                  color: "#fff", fontSize: 13, fontWeight: 700, cursor: msg.trim() ? "pointer" : "not-allowed",
                  fontFamily: "inherit", opacity: sending ? 0.7 : 1,
                  boxShadow: msg.trim() ? "0 4px 16px rgba(16,185,129,0.25)" : "none",
                }}>
                  {sending ? "Enviando..." : "Enviar"}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════
   SIMULADO IA — AI-generated IFRN-style questions
══════════════════════════════════════════════════ */
const SIMULADO_TOPICS = [
  { id: "interpretacao", label: "Interpretação de Texto", icon: BookOpen, color: "#4F7CFF", desc: "Inferência, tipologias, ideia principal" },
  { id: "fonologia", label: "Fonologia", icon: Volume2, color: "#22C97A", desc: "Fonemas, sílabas, acentuação" },
  { id: "classes", label: "Classes de Palavras", icon: Shapes, color: "#F59E0B", desc: "Substantivos, verbos, pronomes..." },
  { id: "formacao", label: "Formação de Palavras", icon: Puzzle, color: "#a78bfa", desc: "Derivação, composição, afixos" },
  { id: "sintaxe", label: "Sintaxe", icon: Network, color: "#EC4899", desc: "Sujeito, predicado, orações" },
  { id: "ortografia", label: "Ortografia e Pontuação", icon: PenLine, color: "#FF6B4A", desc: "Crase, vírgula, por que/porque" },
];

function SimuladoIAPage({ session, onOpenLesson, catalog }) {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [quantity, setQuantity] = useState(10);
  const [phase, setPhase] = useState("setup"); // setup, loading, quiz, result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [error, setError] = useState(null);

  const generateQuestions = async () => {
    if (selectedTopics.length === 0) return;
    setPhase("loading");
    setError(null);

    try {
      const topicIds = selectedTopics.map(t => t.id);
      const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-questions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ topics: topicIds, quantity }),
      });

      if (!resp.ok) {
        const err = await resp.json();
        throw new Error(err.error || "Erro ao gerar questões");
      }

      const data = await resp.json();
      if (data.questions && data.questions.length > 0) {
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

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setPhase("result");
      // Award XP & save results
      if (session?.user) {
        const finalAnswers = { ...answers, [current]: selectedAnswer };
        const finalScore = questions.filter((q, i) => finalAnswers[i] === q.correta).length;
        const xpEarned = finalScore * 10 + 20;
        supabase.rpc("award_xp", { _user_id: session.user.id, _xp_amount: xpEarned, _source: "training" }).then(() => {});
        
        // Save simulado results for cross-module analytics
        const tStats = {};
        questions.forEach((q, i) => {
          const slug = q.topic || "geral";
          if (!tStats[slug]) tStats[slug] = { total: 0, correct: 0 };
          tStats[slug].total++;
          if (finalAnswers[i] === q.correta) tStats[slug].correct++;
        });
        const weakT = Object.entries(tStats).filter(([, s]) => (s.correct / s.total) < 0.6).map(([slug]) => slug);
        supabase.from("simulado_results").insert({
          user_id: session.user.id,
          topics: selectedTopics.map(t => t.id),
          total_questions: questions.length,
          correct_answers: finalScore,
          score_pct: Math.round((finalScore / questions.length) * 100),
          topic_stats: tStats,
          weak_topics: weakT,
        }).then(() => {});
      }
    }
  };

  const score = questions.filter((q, i) => answers[i] === q.correta).length;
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
            borderRadius: 20, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)",
            fontSize: 11, fontWeight: 700, color: ACCENT, marginBottom: 16,
          }}>
            <Sparkles size={14} /> Powered by IA
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 8, letterSpacing: "-0.03em" }}>Simulado IA</h1>
          <p style={{ fontSize: 14, color: "#71717a", maxWidth: 400, margin: "0 auto" }}>
            Questões geradas por Inteligência Artificial no estilo das provas do IFRN
          </p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 12, padding: "14px 18px", marginBottom: 24,
            display: "flex", alignItems: "center", gap: 10, color: "#ef4444", fontSize: 13,
          }}>
            <AlertTriangle size={16} /> {error}
          </div>
        )}

        {/* Topic Selection */}
        <h3 style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 14 }}>Escolha os temas <span style={{ fontSize: 11, fontWeight: 500, color: "#71717a" }}>(selecione um ou mais)</span></h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10, marginBottom: 32 }}>
          {SIMULADO_TOPICS.map(topic => {
            const active = selectedTopics.some(t => t.id === topic.id);
            return (
              <button key={topic.id} onClick={() => toggleTopic(topic)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "16px",
                borderRadius: 14, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                background: active ? `${topic.color}15` : CARD_BG,
                border: active ? `2px solid ${topic.color}50` : `1px solid ${BORDER}`,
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
                  <div style={{ fontSize: 13, fontWeight: 700, color: active ? topic.color : "#fff" }}>{topic.label}</div>
                  <div style={{ fontSize: 11, color: "#71717a", marginTop: 2 }}>{topic.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quantity Selection */}
        <h3 style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 14 }}>Quantidade de questões</h3>
        <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
          {[5, 10, 15].map(n => (
            <button key={n} onClick={() => setQuantity(n)} style={{
              flex: 1, padding: "16px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
              background: quantity === n ? `${ACCENT}15` : CARD_BG,
              border: quantity === n ? `2px solid ${ACCENT}50` : `1px solid ${BORDER}`,
              color: quantity === n ? ACCENT : "#999",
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
            background: selectedTopics.length > 0 ? `linear-gradient(135deg, ${ACCENT}, #059669)` : "rgba(255,255,255,0.05)",
            border: "none",
            color: selectedTopics.length > 0 ? "#fff" : "#555",
            fontWeight: 800, fontSize: 15, cursor: selectedTopics.length > 0 ? "pointer" : "not-allowed",
            fontFamily: "inherit", transition: "all 0.3s",
            boxShadow: selectedTopics.length > 0 ? "0 4px 20px rgba(16,185,129,0.3)" : "none",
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
          <Brain size={36} color={ACCENT} />
        </div>
        <style>{`@keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.05); } }`}</style>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#fff", marginBottom: 8 }}>Gerando seu simulado...</h2>
        <p style={{ fontSize: 13, color: "#71717a", marginBottom: 8 }}>A IA está criando {quantity} questões sobre {topicLabels}</p>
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
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <div style={{
              width: `${((current + 1) / questions.length) * 100}%`, height: "100%",
              background: `linear-gradient(90deg, ${ACCENT}, #059669)`, borderRadius: 2,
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
        <div style={{
          background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 20, padding: "28px 24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}>
          {/* Base text */}
          {q.texto_base && (
            <div style={{
              background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`,
              borderLeft: `3px solid ${selectedTopics[0]?.color || ACCENT}`,
              borderRadius: "0 12px 12px 0", padding: "16px 18px", marginBottom: 20,
              fontSize: 13, color: "#bbb", lineHeight: 1.8, fontStyle: "italic",
            }}>
              {q.texto_base}
            </div>
          )}

          {/* Question */}
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.7, marginBottom: 20 }}>
            {q.enunciado}
          </h3>

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {q.alternativas.map((alt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === q.correta;
              const showResult = selectedAnswer !== null;
              let bg = "rgba(255,255,255,0.03)";
              let borderColor = BORDER;
              let textColor = "#ccc";

              if (showResult) {
                if (isCorrect) {
                  bg = "rgba(16,185,129,0.1)";
                  borderColor = "rgba(16,185,129,0.4)";
                  textColor = ACCENT;
                } else if (isSelected && !isCorrect) {
                  bg = "rgba(239,68,68,0.1)";
                  borderColor = "rgba(239,68,68,0.4)";
                  textColor = "#ef4444";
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
                    background: showResult && isCorrect ? `${ACCENT}20` : showResult && isSelected ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.05)",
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
                <Lightbulb size={16} color={ACCENT} />
                <span style={{ fontSize: 11, fontWeight: 800, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.08em" }}>Explicação</span>
              </div>
              <p style={{ fontSize: 13, color: "#a1a1aa", lineHeight: 1.7, margin: 0 }}>{q.explicacao}</p>
            </div>
          )}

          {/* Next button */}
          {selectedAnswer !== null && (
            <button onClick={nextQuestion} style={{
              marginTop: 20, width: "100%", padding: "14px", borderRadius: 12,
              background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
              border: "none", color: "#fff", fontWeight: 700, fontSize: 14,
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
    const resultColor = pct >= 70 ? ACCENT : pct >= 50 ? "#F59E0B" : "#ef4444";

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

        <h2 style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginBottom: 8 }}>
          {pct >= 70 ? "Excelente!" : pct >= 50 ? "Bom trabalho!" : "Continue praticando!"}
        </h2>
        <p style={{ fontSize: 14, color: "#71717a", marginBottom: 32 }}>
          Simulado de {topicLabels}
        </p>

        {/* Score ring */}
        <div style={{
          width: 140, height: 140, borderRadius: "50%", margin: "0 auto 32px",
          background: `conic-gradient(${resultColor} ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 0 40px ${resultColor}20`,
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
            { label: "Acertos", value: score, color: ACCENT },
            { label: "Erros", value: questions.length - score, color: "#ef4444" },
            { label: "XP ganho", value: `+${score * 10 + 20}`, color: "#F59E0B" },
          ].map(s => (
            <div key={s.label} style={{
              padding: "14px", borderRadius: 14,
              background: CARD_BG, border: `1px solid ${BORDER}`,
            }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#555", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feedback pedagógico */}
        <div style={{
          textAlign: "left", padding: "20px 22px", borderRadius: 16,
          background: CARD_BG, border: `1px solid ${BORDER}`,
          marginBottom: 32,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Lightbulb size={18} color={ACCENT} />
            <span style={{ fontSize: 13, fontWeight: 800, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.06em" }}>Feedback do Professor IA</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {feedbackLines.map((line, i) => (
              <p key={i} style={{ fontSize: 13, color: "#bbb", lineHeight: 1.7, margin: 0 }}>{line}</p>
            ))}
          </div>
        </div>

        {/* Per-topic bars */}
        {Object.keys(topicStats).length > 1 && (
          <div style={{
            textAlign: "left", padding: "20px 22px", borderRadius: 16,
            background: CARD_BG, border: `1px solid ${BORDER}`,
            marginBottom: 32,
          }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: "#fff", marginBottom: 14, display: "block" }}>Desempenho por tema</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {Object.entries(topicStats).map(([slug, s]) => {
                const tp = topicDescMap[slug];
                const tpPct = Math.round((s.correct / s.total) * 100);
                const barColor = tpPct >= 80 ? ACCENT : tpPct >= 50 ? "#F59E0B" : "#ef4444";
                return (
                  <div key={slug}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: tp?.color || "#999" }}>
                        {tp?.label || slug}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: barColor }}>{tpPct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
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
            background: CARD_BG, border: `1px solid ${BORDER}`,
            marginBottom: 32,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <BookOpen size={18} color={ACCENT} />
              <span style={{ fontSize: 13, fontWeight: 800, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.06em" }}>Aulas Recomendadas</span>
            </div>
            <p style={{ fontSize: 12, color: "#71717a", marginBottom: 14 }}>Revise essas aulas para melhorar nos temas mais fracos:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {weakTopics.map(([slug]) => {
                const area = catalog.areas.find(a => a.slug === slug);
                if (!area) return null;
                return area.modulos.slice(0, 2).map(mod => (
                  <button key={mod.slug} onClick={() => onOpenLesson({ area, modulo: mod })} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                    borderRadius: 10, background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`,
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left", width: "100%",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.06)"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = BORDER; }}
                  >
                    {area.icon && <area.icon size={16} color={ACCENT} strokeWidth={1.5} />}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{mod.title}</div>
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
            background: "rgba(255,255,255,0.04)", border: `1px solid ${BORDER}`,
            color: "#999", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
          }}>
            Novo simulado
          </button>
          <button onClick={generateQuestions} style={{
            flex: 1, padding: "14px", borderRadius: 12,
            background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
            border: "none", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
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

function AppFooter({ session }) {
  return (
    <footer style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px 60px" }}>
      <ContactSection session={session} />
      <div style={{ height: 1, margin: "32px 0", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
      <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.2)", margin: 0, letterSpacing: "0.02em" }}>
        Todos os direitos reservados — Prof. Christian Siqueira © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

function CatalogSearch({ value, onChange }) {
  return (
    <div className="aura-home-search-region">
      <div className="aura-catalog-search" role="search">
        <Search size={20} aria-hidden="true" />
        <input type="search" aria-label="Buscar aulas ou tópicos" placeholder="Buscar aulas ou tópicos..." value={value} onChange={e => onChange(e.target.value)} />
        {value && <button type="button" aria-label="Limpar busca" onClick={() => onChange("")}><X size={18} aria-hidden="true" /></button>}
      </div>
    </div>
  );
}

function normalizeCatalogText(value) { return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

function HomePage({ onOpenLesson, onClarityLab, searchQuery, onSearch, catalog, streak, session, onRanking, onTreino, onSimulado, userPlan, isAdmin, onUpgrade }) {
  const [panel, setPanel] = useState(null);
  const [weakAreas, setWeakAreas] = useState([]);

  // Load latest simulado weak areas for recommendations
  useEffect(() => {
    if (!session?.user) return;
    supabase.from("simulado_results")
      .select("weak_topics, topic_stats")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (data && data.length > 0) {
          // Aggregate weak topics from recent simulados
          const weakMap = {};
          data.forEach(r => {
            (r.weak_topics || []).forEach(t => {
              weakMap[t] = (weakMap[t] || 0) + 1;
            });
          });
          setWeakAreas(Object.entries(weakMap).sort((a, b) => b[1] - a[1]).map(([slug]) => slug));
        }
      });
  }, [session]);

  // Filtragem inteligente baseada na busca
  const allModulos = getAllModulos(catalog);
  const searchLower = normalizeCatalogText(searchQuery);

  const filteredModulos = allModulos.filter(x =>
    normalizeCatalogText(x.modulo.title).includes(searchLower) ||
    normalizeCatalogText(x.area.title).includes(searchLower) ||
    (x.modulo.subtopicos || []).some(s => normalizeCatalogText(s).includes(searchLower))
  );

  const inProgress = filteredModulos.filter(x => x.modulo.progresso > 0 && x.modulo.progresso < 100);
  const recommended = filteredModulos.filter(x => !x.modulo.bloqueado).slice(0, 10);

  // Next mission: first incomplete module from Trilha
  const nextMission = allModulos.find(x => x.modulo.progresso < 100 && !x.modulo.bloqueado);

  // Weak area recommendations from simulado
  const weakRecommendations = weakAreas.slice(0, 3).flatMap(slug => {
    const area = catalog.areas.find(a => a.slug === slug);
    if (!area) return [];
    return area.modulos.filter(m => m.progresso < 100).slice(0, 1).map(m => ({ area, modulo: m }));
  });

  // Se estiver buscando, mostrar layout simplificado de resultados
  if (searchLower) {
    return (
      <>
      <CatalogSearch value={searchQuery} onChange={onSearch} />
      <main className="search-results-page" style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 48px 100px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginBottom: 8 }}>Resultados para "{searchQuery}"</h2>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 40 }}>{filteredModulos.length} módulos encontrados</p>

        {filteredModulos.length > 0 ? (
          <div className="search-results-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20 }}>
            {filteredModulos.map(({ area, modulo }, i) => (
              <ModuleCard key={`search:${modulo.slug}`} modulo={modulo} area={area} onClick={() => setPanel({ area, modulo })} size={i === 0 ? "large" : undefined} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 20, textTransform: "uppercase", letterSpacing: "0.08em" }}>Nenhum resultado</span>
            <p style={{ color: "#888" }}>Nenhum módulo encontrado com esse nome.</p>
          </div>
        )}
        {panel && <ModulePanel modulo={panel.modulo} area={panel.area} onClose={() => setPanel(null)} onOpenLesson={onOpenLesson} onClarityLab={onClarityLab} />}
      </main>
      </>
    );
  }

  return (
    <>
      <CatalogSearch value={searchQuery} onChange={onSearch} />
      {userPlan === 'basico' && (
        <div style={{
          background: `linear-gradient(90deg, ${ACCENT}20, transparent)`,
          borderBottom: `1px solid ${ACCENT}30`,
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          animation: "fadeIn 0.5s ease"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Crown size={16} color={ACCENT} />
            <span style={{ fontSize: 13, color: ACCENT, fontWeight: 700 }}>
              Você está no Plano Básico. Desbloqueie a IA Corretora e Simulados agora!
            </span>
          </div>
          <button 
            onClick={onUpgrade}
            style={{ 
              background: ACCENT, color: "#000", border: "none", borderRadius: 6, 
              padding: "6px 16px", fontSize: 12, fontWeight: 800, cursor: "pointer",
              boxShadow: `0 4px 12px ${ACCENT}30`
            }}
          >
            FAZER UPGRADE
          </button>
        </div>
      )}
      {/* HERO */}
      <header className="hero-section" style={{
        position: "relative", overflow: "hidden", padding: "72px 32px 56px",
        background: `
          radial-gradient(ellipse 60% 50% at 80% 0%, rgba(16,185,129,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 55% 70% at -5% -10%, rgba(16,185,129,0.06) 0%, transparent 55%),
          ${BG}
        `,
      }}>
        <div className="hero-content-wrapper" style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 4, padding: "4px 12px", fontSize: 11, color: "#71717a", marginBottom: 28, background: "rgba(255,255,255,0.02)", letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: 600 }}>
              Preparatório IFRN &middot; 9º ano &middot; Professor Christian Siqueira
            </div>
            <img
              src={logoTopadoNew}
              alt="Plataforma AURA — Português para o IFRN"
              style={{
                width: "clamp(260px, 65vw, 680px)",
                height: "auto",
                display: "block",
                margin: "0 auto 24px auto",
              }}
            />
            <p style={{ fontSize: 16, color: "#a1a1aa", lineHeight: 1.7, maxWidth: 480, marginBottom: 36, fontWeight: 500, margin: "0 auto 36px" }}>
              Seu futuro começa aqui. Preparação completa para o IFRN.
            </p>
            <div className="hero-buttons" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <button onClick={() => { const t = (inProgress.length ? inProgress : recommended)[0]; if (t) setPanel(t); }}
                style={{ padding: "14px 32px", borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #059669)`, border: "none", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.25s", letterSpacing: "-0.01em", boxShadow: "0 4px 16px rgba(16,185,129,0.2)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 8px 30px rgba(16,185,129,0.35)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.2)"; }}
              >▶ Continuar estudando</button>
              <button onClick={() => document.getElementById("trilhas")?.scrollIntoView({ behavior: "smooth" })}
                style={{ padding: "14px 32px", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa", fontWeight: 500, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", backdropFilter: "blur(8px)" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "#a1a1aa"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
              >Ver catálogo</button>
            </div>
          </div>
        </div>
      </header>

      {/* STATS BAR */}
      <div style={{
        maxWidth: 1100, margin: "-28px auto 0", padding: "0 clamp(16px, 4vw, 48px)", position: "relative", zIndex: 10,
      }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
          background: "rgba(24,24,27,0.5)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(16,185,129,0.1)",
          borderRadius: 20, padding: "22px 28px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)",
        }}>
          {/* Daily Streak */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(255,140,0,0.12)", border: "1px solid rgba(255,140,0,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Flame size={22} strokeWidth={1.5} color="#FF8C00" /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#FF8C00", letterSpacing: "-0.02em" }}>{streak.count}</div>
              <div style={{ fontSize: 11, color: "#71717a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Streak Diário</div>
            </div>
          </div>

          {/* Lessons Completed */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderLeft: "1px solid rgba(255,255,255,0.06)", paddingLeft: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Trophy size={22} strokeWidth={1.5} color={ACCENT} /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: ACCENT, letterSpacing: "-0.02em" }}>
                {catalog.areas.reduce((sum, a) => sum + a.modulos.filter(m => m.progresso === 100).length, 0)}
              </div>
              <div style={{ fontSize: 11, color: "#71717a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Aulas Concluídas</div>
            </div>
          </div>

          {/* Next Milestone */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderLeft: "1px solid rgba(255,255,255,0.06)", paddingLeft: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Target size={22} strokeWidth={1.5} color="#a78bfa" /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#a78bfa", letterSpacing: "-0.02em" }}>
                {(() => {
                  const next = STREAK_MEDALS.find(m => streak.count < m.days);
                  return next ? `${next.days - streak.count}d` : <Star size={16} color="#FFD700" />;
                })()}
              </div>
              <div style={{ fontSize: 11, color: "#71717a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Próxima Medalha</div>
            </div>
          </div>
        </div>
      </div>

      {/* RANKING CARD */}
      <div style={{ maxWidth: 1100, margin: "24px auto 0", padding: "0 clamp(16px, 4vw, 48px)" }}>
        <RankingCard onOpenRanking={onRanking} session={session} />
      </div>

      {/* INTEGRATION CARDS — Next Mission + Weak Areas */}
      <div className="resp-grid-2" style={{ maxWidth: 1100, margin: "24px auto 0", padding: "0 clamp(16px, 4vw, 48px)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Next Mission */}
        {nextMission && (
          <div style={{
            background: "rgba(24,24,27,0.5)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(16,185,129,0.12)", borderRadius: 16, padding: "20px 22px",
            cursor: "pointer", transition: "all 0.2s",
          }}
            onClick={() => onTreino?.()}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(16,185,129,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.12)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: `${ACCENT}15`, border: `1px solid ${ACCENT}25`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Footprints size={16} color={ACCENT} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.08em" }}>Próxima Missão</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{nextMission.modulo.title}</div>
            <div style={{ fontSize: 12, color: "#71717a" }}>{nextMission.area.title}</div>
            {nextMission.modulo.progresso > 0 && (
              <div style={{ marginTop: 10, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div style={{ width: `${nextMission.modulo.progresso}%`, height: "100%", background: ACCENT, borderRadius: 2 }} />
              </div>
            )}
          </div>
        )}

        {/* Weak Areas from Simulado */}
        {weakRecommendations.length > 0 ? (
          <div style={{
            background: "rgba(24,24,27,0.5)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(239,68,68,0.12)", borderRadius: 16, padding: "20px 22px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <AlertTriangle size={16} color="#ef4444" />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.08em" }}>Reforçar</span>
            </div>
            <p style={{ fontSize: 12, color: "#71717a", marginBottom: 10 }}>Baseado nos seus simulados:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {weakRecommendations.map(({ area, modulo }) => (
                <div key={modulo.slug} onClick={() => setPanel({ area, modulo })} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
                  borderRadius: 8, background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                >
                  {area.icon && <area.icon size={14} color="#ef4444" strokeWidth={1.5} />}
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#ccc", flex: 1 }}>{modulo.title}</span>
                  <ChevronRight size={12} color="#555" />
                </div>
              ))}
            </div>
          </div>
        ) : !nextMission ? null : (
          <div style={{
            background: "rgba(24,24,27,0.5)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(79,124,255,0.12)", borderRadius: 16, padding: "20px 22px",
            cursor: "pointer",
          }} onClick={onSimulado}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(79,124,255,0.12)", border: "1px solid rgba(79,124,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Brain size={16} color="#4F7CFF" />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "#4F7CFF", textTransform: "uppercase", letterSpacing: "0.08em" }}>Simulado IA</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Teste seus conhecimentos</div>
            <div style={{ fontSize: 12, color: "#71717a" }}>Faça um simulado e descubra suas áreas fracas</div>
          </div>
        )}
      </div>

      {/* RAILS */}
      <main id="trilhas" style={{ maxWidth: 1100, margin: "0 auto", padding: "36px clamp(16px, 4vw, 48px) 100px" }}>
        <div id="continuar">
          <TrackRail title="Continue estudando" descricao={inProgress.length ? "Retome de onde você parou." : "Nada em andamento ainda — escolha um módulo para começar."}>
            {(inProgress.length ? inProgress : recommended).map(({ area, modulo }, i) => (
              <ModuleCard key={`cont:${modulo.slug}`} modulo={modulo} area={area} onClick={() => setPanel({ area, modulo })} size={i === 0 ? "large" : i < 3 ? "medium" : undefined} />
            ))}
          </TrackRail>
        </div>
        <TrackRail title="Selecionado para você" descricao="Módulos disponíveis para iniciar agora.">
          {recommended.map(({ area, modulo }, i) => (
            <ModuleCard key={`rec:${modulo.slug}`} modulo={modulo} area={area} onClick={() => setPanel({ area, modulo })} size={i % 5 === 0 ? "large" : i % 3 === 0 ? "medium" : undefined} />
          ))}
        </TrackRail>

        {/* Learning Path Separator */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "8px 0 48px" }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.2), transparent)" }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: "#3f3f46", letterSpacing: "0.12em", textTransform: "uppercase" }}>Trilha de Aprendizado</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.2), transparent)" }} />
        </div>

        {catalog.areas.map((area, areaIdx) => (
          <TrackRail key={area.slug} id={area.slug} title={area.title} descricao={area.descricao} icon={area.icon}>
            {area.modulos.map((modulo, i) => (
              <ModuleCard key={modulo.slug} modulo={modulo} area={area} onClick={() => setPanel({ area, modulo })} size={i === 0 ? "large" : i === 1 ? "medium" : undefined} />
            ))}
          </TrackRail>
        ))}
      </main>

      {panel && <ModulePanel modulo={panel.modulo} area={panel.area} onClose={() => setPanel(null)} onOpenLesson={onOpenLesson} />}
      <AppFooter session={session} />
    </>
  );
}

/* ══════════════════════════════════════════════════
   LESSON PAGE — Interpretação e Análise de Textos
══════════════════════════════════════════════════ */

const quiz = [
  { id: 1, pergunta: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas, assim como ocorre nas línguas faladas.\" O que o autor faz nessa frase?", opcoes: ["Narra um acontecimento passado", "Defende que a linguagem de sinais é inferior à falada", "Informa e compara as linguagens, apresentando um dado", "Descreve a aparência das linguagens"], correta: 2, explicacao: "O trecho é expositivo — informa sobre a linguagem de sinais e a compara com a falada. Apenas um dado é apresentado, sem opinião do autor." },
  { id: 2, pergunta: "Um aluno leu: \"Respirar conscientemente é a chave principal.\" e concluiu: \"O texto diz que respirar cura todas as doenças.\" Que erro cometeu?", opcoes: ["Redução — focou num só aspecto", "Extrapolação — foi além do que o texto afirma", "Contradição — entendeu o oposto", "Nenhum erro — a conclusão está correta"], correta: 1, explicacao: "O texto fala em 'cura e renovação' de modo geral. Concluir que cura TODAS as doenças é extrapolação: o aluno acrescentou algo que o texto não afirma." },
  { id: 3, pergunta: "\"O maior programa brasileiro de notícias completa 40 anos. A história de quatro décadas registra os fatos mais relevantes da história mundial.\" Qual é a IDEIA PRINCIPAL?", opcoes: ["O programa tem 40 anos documentando fatos e evoluções", "O programa faz propaganda de si mesmo", "A tecnologia transformou as comunicações no mundo", "O programa é o maior em número de espectadores"], correta: 0, explicacao: "A ideia principal norteia todas as outras. O trecho celebra os 40 anos do programa destacando sua documentação histórica." },
];

const tipologias = [
  { tipo: "Narrativo", Icon: BookOpen, cor: "#4F7CFF", desc: "Conta uma história com personagens, tempo e espaço.", marcas: ["verbos de ação no passado", "personagens e narrador", "sequência de eventos"], ex: "\"Maria saiu de casa cedo, atravessou o bairro e chegou à escola antes de todos.\"" },
  { tipo: "Descritivo", Icon: Eye, cor: "#22C97A", desc: "Descreve características de pessoas, lugares ou objetos.", marcas: ["adjetivos abundantes", "verbos de estado (ser, estar, parecer)", "sem progressão de ação"], ex: "\"A sala era ampla, iluminada por janelas altas. As paredes brancas contrastavam com o piso escuro.\"" },
  { tipo: "Expositivo", Icon: BarChart3, cor: "#F59E0B", desc: "Informa, explica ou apresenta dados sobre um tema.", marcas: ["linguagem objetiva", "dados e fatos", "sem opinião do autor"], ex: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas.\"" },
  { tipo: "Argumentativo", Icon: Scale, cor: "#EC4899", desc: "Defende um ponto de vista com argumentos.", marcas: ["conectivos: portanto, logo, pois", "opinião explícita do autor", "contra-argumentos"], ex: "\"A educação pública precisa de mais investimentos, pois é o único caminho para reduzir as desigualdades.\"" },
  { tipo: "Injuntivo", Icon: ListChecks, cor: "#8B5CF6", desc: "Instrui, orienta ou manda fazer algo.", marcas: ["verbos no imperativo", "linguagem direta e clara", "sequência de ações"], ex: "\"Abra o documento. Clique em Arquivo. Selecione Salvar Como.\"" },
  { tipo: "Dialogal", Icon: MessageSquare, cor: RED, desc: "Apresenta diálogos diretos entre personagens.", marcas: ["travessão (—) ou aspas", "verbos de fala: disse, respondeu", "turnos de fala alternados"], ex: "\"— Você estudou para a prova?\n— Estudei sim — respondeu Pedro.\"" },
];

const erros = [
  { tipo: "EXTRAPOLAÇÃO", Icon: ArrowRight, cor: "#FF6B4A", def: "Você vai ALÉM do texto, acrescentando ideias que não estão escritas — seja por conhecimento prévio ou imaginação.", texto: "\"Respirar conscientemente é a chave principal.\"", errado: "\"O texto diz que respirar cura todas as doenças físicas e mentais.\"", certo: "\"O texto sugere que a respiração consciente ajuda a tranquilizar a mente.\"", dica: "Pergunte-se: isso está ESCRITO no texto ou estou inventando?" },
  { tipo: "REDUÇÃO", Icon: Minus, cor: "#4F7CFF", def: "Você foca em apenas UM aspecto e ignora o restante, como se o texto falasse só daquilo.", texto: "\"Linguagens de sinais têm gramática, evoluem com o uso e variam entre países.\"", errado: "\"O texto fala apenas sobre a gramática das linguagens de sinais.\"", certo: "\"O texto aborda vários aspectos: gramática, evolução e variação.\"", dica: "Leia o texto completo antes de responder. Um texto é um conjunto de ideias!" },
  { tipo: "CONTRADIÇÃO", Icon: RotateCw, cor: "#22C97A", def: "Você entende o OPOSTO do que está escrito, geralmente porque a ideia do texto contraria sua opinião.", texto: "\"O pensamento correto nos leva à fala e à ação corretas.\"", errado: "\"O texto afirma que a fala e a ação são mais importantes que o pensamento.\"", certo: "\"O texto afirma que o pensamento correto é o ponto de partida para fala e ação.\"", dica: "Na prova, esqueça sua opinião. O que importa é o que o AUTOR disse." },
];

function Callout({ icon, title, children, color }) {
  const c = color || ACCENT;
  return (
    <div style={{
      background: "#FAF8F3",
      border: `2px solid #111827`,
      borderLeft: `5px solid ${c}`,
      borderRadius: 12,
      padding: "16px 20px",
      marginBottom: 20,
      boxShadow: "3px 3px 0px #111827",
    }}>
      <p style={{ fontSize: 12, fontWeight: 900, color: c, margin: "0 0 6px", display: "flex", alignItems: "center", gap: 8, letterSpacing: "0.04em", textTransform: "uppercase" }}>
        <span style={{ fontSize: 16 }}>{icon}</span>{title}
      </p>
      <div style={{ fontSize: 14, color: "#1F2937", lineHeight: 1.7, fontWeight: 600 }}>{children}</div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div style={{ height: 2, margin: "0 0 16px", background: "#111827" }} />
  );
}

function SectionTitle({ number, title, subtitle }) {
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

function SecInferencia() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="1" title="Interpretar × Decodificar" subtitle="Não é a mesma coisa! Entender essa diferença já te coloca à frente na prova." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
        {[
          { label: "INFERÊNCIA", color: "#2563EB", bg: "#EFF6FF", icon: "🧠", def: "Identificar informações IMPLÍCITAS — o que está nas entrelinhas.", acoes: ["Sair do explícito para o implícito", "Concluir ideias a partir do que está escrito", "Ir além das palavras sem inventar"] },
          { label: "DECODIFICAÇÃO", color: "#059669", bg: "#ECFDF5", icon: "🔍", def: "Localizar informações EXPLÍCITAS — o que está literalmente escrito.", acoes: ["Buscar dados concretos no texto", "Verificar palavras-chave", "Confirmar informações diretas"] },
        ].map(item => (
          <div key={item.label} style={{ background: item.bg, border: `2px solid #111827`, borderTop: `4px solid ${item.color}`, borderRadius: 12, padding: "18px 16px", boxShadow: "3px 3px 0px #111827" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 900, color: item.color, letterSpacing: "0.08em" }}>{item.label}</span>
            </div>
            <p style={{ fontSize: 13, color: "#1F2937", marginBottom: 12, lineHeight: 1.6, fontWeight: 600 }}>{item.def}</p>
            {item.acoes.map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 5 }}>
                <span style={{ color: item.color, fontSize: 10, marginTop: 3, flexShrink: 0 }}>▸</span>
                <span style={{ fontSize: 12, color: "#374151", fontWeight: 600 }}>{a}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ background: "#FFFFFF", border: `2.5px solid #111827`, borderRadius: 16, padding: "20px", boxShadow: "4px 4px 0px #111827" }}>
        <p style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.08em", color: "#111827", textTransform: "uppercase", marginBottom: 12 }}>💡 Mesmo texto, duas perguntas diferentes</p>
        <div style={{ background: "#FAF8F3", border: "2px solid #111827", borderLeft: "5px solid #F59E0B", borderRadius: "0 10px 10px 0", padding: "14px 16px", marginBottom: 16, fontSize: 14, fontStyle: "italic", color: "#111827", lineHeight: 1.7 }}>
          "A linguagem de sinais é uma língua real que requer habilidades expressivas, <strong style={{ color: "#111827", fontStyle: "normal", fontWeight: 900, textDecoration: "underline" }}>assim como ocorre nas línguas faladas.</strong>"
        </div>
        <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "🔍 DECODIFICAÇÃO", color: "#2563EB", bg: "#EFF6FF", q: "O texto afirma que a linguagem de sinais é uma língua real?", r: "→ Sim. Está explícito na primeira linha." },
            { label: "🧠 INFERÊNCIA", color: "#059669", bg: "#ECFDF5", q: "O autor considera as linguagens de sinais e faladas equivalentes?", r: "→ Sim. A comparação implica equiparação." },
          ].map(item => (
            <div key={item.label} style={{ background: item.bg, border: `2px solid #111827`, borderRadius: 10, padding: "14px 16px", boxShadow: "2.5px 2.5px 0px #111827" }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: item.color, margin: "0 0 6px" }}>{item.label}</p>
              <p style={{ fontSize: 13, color: "#1F2937", margin: "0 0 8px", lineHeight: 1.5, fontWeight: 600 }}>{item.q}</p>
              <p style={{ fontSize: 13, color: item.color, margin: 0, fontWeight: 800 }}>{item.r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecErros() {
  const [aberto, setAberto] = useState(null);
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="2" title="Os 3 Erros Fatais de Interpretação" subtitle="Esses erros eliminam mais candidatos do que qualquer conteúdo gramatical." />
      <Callout icon="⚠️" title="REGRA DE OURO" color="#D97706">
        Na hora da prova: <strong style={{ color: "#111827", fontWeight: 900 }}>esqueça sua opinião.</strong> O que vale é o que o AUTOR escreveu. Nada mais, nada menos.
      </Callout>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {erros.map((e, i) => (
          <div key={i} style={{ background: CARD_BG, border: `2px solid #111827`, borderRadius: 12, overflow: "hidden", boxShadow: "3px 3px 0px #111827" }}>
            <button onClick={() => setAberto(aberto === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: e.cor + "20", border: `2px solid #111827`, display: "flex", alignItems: "center", justifyContent: "center" }}>{e.Icon ? React.createElement(e.Icon, { size: 18, strokeWidth: 2, color: "#111827" }) : null}</div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{e.tipo}</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: 0, fontWeight: 600 }}>{e.def.slice(0, 55)}...</p>
                </div>
              </div>
              <span style={{ color: "#111827", fontSize: 18, fontWeight: 900, transition: "transform 0.2s", transform: aberto === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </button>
            {aberto === i && (
              <div style={{ padding: "0 16px 18px", borderTop: `2px solid #111827` }}>
                <p style={{ fontSize: 14, color: "#1F2937", lineHeight: 1.65, margin: "14px 0 14px", fontWeight: 600 }}>{e.def}</p>
                <div style={{ background: "#FAF8F3", border: "2px solid #111827", borderLeft: `5px solid ${e.cor}`, borderRadius: "0 8px 8px 0", padding: "12px 14px", fontSize: 13, fontStyle: "italic", color: "#111827", marginBottom: 14, lineHeight: 1.6 }}>{e.texto}</div>
                <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                  <div style={{ background: "#FEE2E2", border: "2px solid #111827", borderRadius: 8, padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, fontWeight: 900, color: "#991B1B", margin: "0 0 5px" }}>INCORRETA</p>
                    <p style={{ fontSize: 12, color: "#1F2937", margin: 0, lineHeight: 1.5, fontWeight: 600 }}>{e.errado}</p>
                  </div>
                  <div style={{ background: "#D1FAE5", border: "2px solid #111827", borderRadius: 8, padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, fontWeight: 900, color: "#065F46", margin: "0 0 5px" }}>CORRETA</p>
                    <p style={{ fontSize: 12, color: "#1F2937", margin: 0, lineHeight: 1.5, fontWeight: 600 }}>{e.certo}</p>
                  </div>
                </div>
                <div style={{ background: "#FEF08A", border: `2px solid #111827`, borderRadius: 8, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 14 }}>💡</span>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, fontWeight: 800 }}>{e.dica}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── DADOS DOS GÊNEROS ─────────────────────────── */
const generosData = [
  {
    g: "Artigo de Opinião", ico: "✍️", cor: "#4F7CFF",
    def: "Texto que defende um ponto de vista sobre um tema atual e relevante. O autor assina o texto e usa argumentos para convencer o leitor.",
    onde: "Jornal, revista, internet",
    marcas: ["Verbos de opinião: acredito, considero, defendo", "Conectivos argumentativos: portanto, logo, pois", "Primeira pessoa ou terceira com posição clara"],
    ex: "\"A educação pública precisa de mais investimentos. Sem isso, a desigualdade social nunca será reduzida de forma efetiva no Brasil.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "O autor DEFENDE algo e usa argumentos. Você sente que ele quer te convencer de alguma coisa.",
  },
  {
    g: "Notícia", ico: "📰", cor: "#22C97A",
    def: "Relata um fato recente de forma objetiva, sem opinião. Responde às perguntas básicas: quem? o quê? quando? onde? como? por quê?",
    onde: "Jornal, telejornal, portal de notícias",
    marcas: ["Linguagem objetiva e impessoal", "Verbos no passado recente ou presente", "Ausência de opinião do autor"],
    ex: "\"O governo anunciou ontem um novo pacote de medidas econômicas. A proposta será votada na Câmara dos Deputados na próxima semana.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Fato concreto, recente, sem julgamento do autor. Linguagem seca e direta.",
  },
  {
    g: "Crônica", ico: "📝", cor: "#F59E0B",
    def: "Texto literário curto sobre um fato do cotidiano. Pode ser reflexiva, humorística ou lírica. Mistura narração com argumentação.",
    onde: "Jornal, revistas, livros",
    marcas: ["Linguagem mais próxima da fala", "Tom pessoal e subjetivo", "Mistura narrativo + argumentativo ou narrativo + descritivo"],
    ex: "\"Toda segunda-feira é igual: a fila do pão, o ônibus lotado, o chefe com cara de poucos amigos. Mas hoje tinha sol, e isso já muda tudo.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Texto curto, assunto do dia a dia, tom pessoal. O autor narra E reflete ao mesmo tempo.",
  },
  {
    g: "Propaganda / Publicidade", ico: "📣", cor: "#EC4899",
    def: "Texto criado para persuadir o leitor a consumir um produto, serviço ou ideia. Usa recursos visuais e linguísticos para seduzir.",
    onde: "TV, internet, outdoor, embalagens",
    marcas: ["Linguagem sedutora e apelativa", "Slogan (frase curta e marcante)", "Figuras de linguagem: metáfora, hipérbole"],
    ex: "\"O maior programa brasileiro de notícias completa 40 anos. Quatro décadas de história, verdade e credibilidade.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Quer te vender algo ou te convencer de uma ideia. Sempre tem uma chamada, um slogan ou uma promessa.",
  },
];

function SecGeneros() {
  const [sel, setSel] = useState(null);
  const [quizResp, setQuizResp] = useState(null);
  const [quizRev, setQuizRev] = useState(false);

  const quizGeneros = [
    { texto: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas, assim como ocorre nas línguas faladas. Os cientistas demonstraram que os circuitos cerebrais são essencialmente os mesmos.\"", resposta: 2, opcoes: ["Artigo de opinião — defende a língua de sinais", "Crônica — conta uma história do cotidiano", "Notícia — relata um fato usando dados científicos", "Propaganda — quer vender algo relacionado à linguagem"], feedback: "Texto expositivo/notícia: apresenta dados objetivos (circuitos cerebrais, cientistas) sem opinião do autor. Nenhuma defesa, nenhum produto — só informação." },
    { texto: "\"O maior programa brasileiro de notícias completa 40 anos. A história de quatro décadas registra os fatos mais relevantes da história mundial, bem como as evoluções tecnológicas que vêm transformando as comunicações.\"", resposta: 3, opcoes: ["Notícia — relata um fato jornalístico recente", "Crônica — reflexão sobre a passagem do tempo", "Artigo de opinião — defende a importância do programa", "Propaganda — celebra e valoriza o programa para atrair audiência"], feedback: "É propaganda comemorativa: o texto NÃO informa com neutralidade — ele exalta o programa (\"maior\", \"mais relevantes\") para atrair e convencer o público." },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="3" title="Gêneros Textuais" subtitle="Todo texto se apresenta por meio de um gênero. Saber identificar qual é ele define como você vai interpretá-lo." />

      {/* ── O QUE É GÊNERO TEXTUAL ── */}
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: RED + "18", border: `1px solid ${RED}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📌</div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", margin: "0 0 8px" }}>O que é gênero textual?</p>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: "0 0 14px" }}>
              Gêneros textuais são <strong style={{ color: "#111827" }}>formas de expressão</strong> que a comunicação humana desenvolveu ao longo do tempo. Todo texto se apresenta por meio de um gênero — e a comunicação humana se baseia neles.
            </p>
            {/* Os 4 fatores do gênero — visual igual ao quadro da apostila */}
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", margin: "0 0 10px" }}>4 fatores que definem o gênero</p>
            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "FORMA", desc: "Estrutura do texto", icon: "📐", cor: "#4F7CFF" },
                { label: "CONTEÚDO / TEMA", desc: "Sobre o que fala", icon: "💬", cor: "#22C97A" },
                { label: "CONTEXTO DE CIRCULAÇÃO", desc: "Onde o texto aparece", icon: "📍", cor: "#F59E0B" },
                { label: "INTENCIONALIDADE DO AUTOR", desc: "O que ele quer com o texto", icon: "🎯", cor: "#EC4899" },
              ].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, background: f.cor + "0d", border: `1px solid ${f.cor}20` }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 900, color: f.cor, margin: 0, letterSpacing: "0.06em" }}>{f.label}</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CARDS DE GÊNEROS — clicáveis ── */}
      <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 12 }}>
        Clique em um gênero para ver detalhes
      </p>
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {generosData.map((item, i) => (
          <div key={i}
            onClick={() => setSel(sel === i ? null : i)}
            style={{
              background: sel === i ? item.cor + "12" : CARD_BG,
              border: `1px solid ${sel === i ? item.cor + "50" : BORDER}`,
              borderTop: `3px solid ${sel === i ? item.cor : "transparent"}`,
              borderRadius: 10, padding: "14px 14px",
              cursor: "pointer", transition: "all 0.18s",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{item.ico}</span>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>{item.g}</p>
              </div>
              <span style={{ fontSize: 14, color: sel === i ? item.cor : "#444", transition: "transform 0.2s", transform: sel === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </div>
            <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 10px", lineHeight: 1.55 }}>{item.def}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <p style={{ fontSize: 11, margin: 0 }}>📍 <span style={{ color: "#4B5563" }}>{item.onde}</span></p>
            </div>

            {/* Expandido */}
            {sel === i && (
              <div style={{ marginTop: 14, borderTop: `1px solid ${item.cor}20`, paddingTop: 14 }}>
                {/* Marcas linguísticas */}
                <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: item.cor, margin: "0 0 8px" }}>🔑 Como reconhecer</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 14 }}>
                  {item.marcas.map((m, mi) => (
                    <div key={mi} style={{ display: "flex", gap: 7, alignItems: "flex-start" }}>
                      <div style={{ width: 16, height: 16, borderRadius: "50%", background: item.cor + "20", border: `1px solid ${item.cor}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: item.cor, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{mi + 1}</div>
                      <span style={{ fontSize: 12, color: "#4B5563" }}>{m}</span>
                    </div>
                  ))}
                </div>
                {/* Exemplo */}
                <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: item.cor, margin: "0 0 6px" }}>📝 Exemplo real</p>
                <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `3px solid ${item.cor}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", fontSize: 12, fontStyle: "italic", color: "#374151", lineHeight: 1.6, marginBottom: 12 }}>
                  {item.ex}
                </div>
                {/* Dica prova */}
                <div style={{ background: item.cor + "0d", border: `1px solid ${item.cor}25`, borderRadius: 8, padding: "10px 12px", display: "flex", gap: 8 }}>
                  <span style={{ fontSize: 14, flexShrink: 0 }}>🎯</span>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: item.cor, margin: "0 0 2px" }}>{item.perguntaProva}</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>{item.respostaProva}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── TEXTO JORNALÍSTICO — REGRA DE OURO ── */}
      <Callout icon="🎯" title="REGRA DE OURO PARA A PROVA DO IFRN" color={RED}>
        Texto jornalístico <strong style={{ color: "#111827" }}>sem imagens</strong>? É quase certo que é um destes três:{" "}
        <strong style={{ color: "#111827" }}>artigo de opinião, notícia ou crônica.</strong>
        <br />
        A diferença está na <strong style={{ color: "#111827" }}>intencionalidade</strong>: o artigo defende, a notícia informa, a crônica reflete.
      </Callout>

      {/* ── COMO IDENTIFICAR: FLUXOGRAMA MENTAL ── */}
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 16 }}>🧭 Fluxograma mental — como identificar o gênero</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { perg: "O texto informa um fato recente com neutralidade?", sim: "→ NOTÍCIA", nao: "Continue..." },
            { perg: "O texto defende uma opinião com argumentos?", sim: "→ ARTIGO DE OPINIÃO", nao: "Continue..." },
            { perg: "O texto conta um fato do cotidiano com tom pessoal?", sim: "→ CRÔNICA", nao: "Continue..." },
            { perg: "O texto quer te vender algo ou te convencer com apelo?", sim: "→ PROPAGANDA", nao: "→ Pode ser outro gênero!" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 0 }}>
              {/* Linha vertical */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 28, flexShrink: 0 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === 0 ? RED : "#E5E7EB", border: "2px solid #111827", flexShrink: 0, marginTop: 14 }} />
                {i < 3 && <div style={{ width: 2, flex: 1, background: "#111827", minHeight: 20 }} />}
              </div>
              <div style={{ flex: 1, paddingBottom: i < 3 ? 12 : 0, paddingTop: 8 }}>
                <p style={{ fontSize: 13, color: "#374151", fontWeight: 600, margin: "0 0 4px" }}>{item.perg}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "#22C97A15", border: "1px solid #22C97A30", color: "#22C97A", fontWeight: 700 }}>SIM {item.sim}</span>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "#F3F4F6", border: `1px solid ${BORDER}`, color: "#4B5563" }}>NÃO {item.nao}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MINI QUIZ DE GÊNEROS ── */}
      <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "20px 20px" }}>
        <p style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 4 }}>⚡ Treino rápido — identifique o gênero</p>
        <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 18 }}>Questões retiradas da apostila. Use o fluxograma!</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {quizGeneros.map((q, qi) => {
            const respAtual = quizResp?.[qi];
            const revelado = quizRev && respAtual !== undefined;
            const acertou = respAtual === q.resposta;
            return (
              <div key={qi} style={{ borderTop: qi > 0 ? `1px solid ${BORDER}` : "none", paddingTop: qi > 0 ? 18 : 0 }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: RED + "20", border: `1px solid ${RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, color: RED, marginTop: 1 }}>{qi + 1}</span>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Leia o trecho e identifique o gênero:</p>
                    <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderLeft: "3px solid #F59E0B", borderRadius: "0 8px 8px 0", padding: "10px 12px", fontSize: 13, fontStyle: "italic", color: "#374151", lineHeight: 1.65 }}>
                      {q.texto}
                    </div>
                  </div>
                </div>
                <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginLeft: 32, marginBottom: 10 }}>
                  {q.opcoes.map((op, oi) => {
                    let bg = "transparent", border = BORDER, cor = "#777";
                    if (revelado) {
                      if (oi === q.resposta) { bg = "#22C97A15"; border = "#22C97A50"; cor = "#22C97A"; }
                      else if (oi === respAtual && oi !== q.resposta) { bg = "#FF6B4A15"; border = "#FF6B4A50"; cor = "#FF6B4A"; }
                    } else if (oi === respAtual) { bg = RED + "15"; border = RED + "50"; cor = "#ddd"; }
                    return (
                      <button key={oi} onClick={() => !quizRev && setQuizResp(r => ({ ...(r || {}), [qi]: oi }))}
                        style={{ padding: "9px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 7, color: cor, fontSize: 12, textAlign: "left", cursor: quizRev ? "default" : "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 7 }}>
                        <span style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, background: "#F3F4F6", border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: cor }}>
                          {revelado && oi === q.resposta ? "✓" : revelado && oi === respAtual && oi !== q.resposta ? "✗" : String.fromCharCode(65 + oi)}
                        </span>
                        {op}
                      </button>
                    );
                  })}
                </div>
                {revelado && (
                  <div style={{ marginLeft: 32, background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px" }}>
                    <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 3px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{q.feedback}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {/* Botão confirmar */}
        {quizResp && Object.keys(quizResp).length === quizGeneros.length && !quizRev && (
          <button onClick={() => setQuizRev(true)}
            style={{ marginTop: 16, padding: "9px 22px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >Ver resultado</button>
        )}
        {quizRev && (
          <div style={{ marginTop: 14, padding: "12px 16px", background: "#22C97A15", border: "1px solid #22C97A30", borderRadius: 8, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>
              {Object.keys(quizResp).filter(k => quizResp[Number(k)] === quizGeneros[Number(k)].resposta).length === quizGeneros.length ? "🏆" : "💪"}
            </span>
            <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>
                {Object.keys(quizResp).filter(k => quizResp[Number(k)] === quizGeneros[Number(k)].resposta).length}/{quizGeneros.length} corretas
              </p>
              <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Continue para a próxima seção!</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SecTipologia() {
  const [sel, setSel] = useState(0);
  const t = tipologias[sel];
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Tipologia Textual" subtitle="Gênero ≠ Tipologia. O gênero é o formato; a tipologia é o modo como o texto progride." />
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {tipologias.map((tip, i) => (
          <button key={i} onClick={() => setSel(i)} style={{ padding: "6px 12px", borderRadius: 20, border: `1px solid ${sel === i ? tip.cor + "60" : BORDER}`, background: sel === i ? tip.cor + "18" : "transparent", color: sel === i ? tip.cor : "#666", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 5 }}>
            {tip.Icon ? React.createElement(tip.Icon, { size: 13, strokeWidth: 1.5 }) : null} {tip.tipo}
          </button>
        ))}
      </div>
      <div style={{ background: CARD_BG, border: `1px solid ${t.cor}30`, borderTop: `3px solid ${t.cor}`, borderRadius: 10, padding: "20px 18px" }}>
        <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 6px" }}>O que é</p>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "0 0 16px" }}>{t.desc}</p>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 8px" }}>Como identificar</p>
            {t.marcas.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", background: t.cor + "20", border: `1px solid ${t.cor}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: t.cor, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                <span style={{ fontSize: 12, color: "#4B5563" }}>{m}</span>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 8px" }}>Exemplo</p>
            <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${t.cor}`, borderRadius: "0 8px 8px 0", padding: "14px 14px", fontSize: 13, fontStyle: "italic", color: "#374151", lineHeight: 1.7, whiteSpace: "pre-line" }}>{t.ex}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecIdeias() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="5" title="Ideia Principal × Ideias Secundárias" subtitle="Saber distinguir o central do acessório é fundamental para questões de interpretação." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        {[
          { label: "IDEIA PRINCIPAL", color: RED, icon: "⭐", desc: "Aquela que norteia todas as outras. É o esqueleto do texto — sem ela, o texto não faz sentido.", como: ["Geralmente aparece no início do parágrafo", "Resume o assunto central", "Sem ela o texto perde o sentido"] },
          { label: "IDEIAS SECUNDÁRIAS", color: "#4F7CFF", icon: "🔗", desc: "Dão progressão à ideia central: exemplos, explicações, comparações e dados que desenvolvem a principal.", como: ["Exemplos e ilustrações", "Dados estatísticos ou científicos", "Comparações e contra-argumentos"] },
        ].map(item => (
          <div key={item.label} style={{ background: CARD_BG, border: `1px solid ${item.color}30`, borderRadius: 10, padding: "16px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 900, color: item.color, letterSpacing: "0.08em", background: item.color + "18", border: `1px solid ${item.color}30`, padding: "2px 8px", borderRadius: 20 }}>{item.label}</span>
            </div>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "0 0 12px" }}>{item.desc}</p>
            {item.como.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 7, marginBottom: 5 }}>
                <span style={{ color: item.color, fontSize: 10, marginTop: 3 }}>▸</span>
                <span style={{ fontSize: 12, color: "#4B5563" }}>{c}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "18px 18px" }}>
        <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 12 }}>🔬 Passe o mouse sobre cada parte para ver o rótulo</p>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 2.2, margin: 0 }}>
          <span title="IDEIA PRINCIPAL" style={{ background: RED + "25", borderBottom: `2px solid ${RED}`, padding: "1px 2px", cursor: "help", borderRadius: 2 }}>A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas.</span>{" "}
          <span title="IDEIA SECUNDÁRIA — comparação" style={{ background: "#4F7CFF25", borderBottom: "2px solid #4F7CFF", padding: "1px 2px", cursor: "help", borderRadius: 2 }}>Os cientistas demonstraram que os circuitos cerebrais que dirigem a construção de orações na linguagem falada e na de sinais são essencialmente os mesmos.</span>{" "}
          <span title="IDEIA SECUNDÁRIA — dado adicional" style={{ background: "#22C97A25", borderBottom: "2px solid #22C97A", padding: "1px 2px", cursor: "help", borderRadius: 2 }}>Apesar da diferença das vias neurais que atuam para sua articulação.</span>
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 12, flexWrap: "wrap" }}>
          {[{ label: "Ideia principal", color: RED }, { label: "Ideia sec. — comparação", color: "#4F7CFF" }, { label: "Ideia sec. — dado", color: "#22C97A" }].map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 10, height: 3, background: l.color, borderRadius: 2 }} />
              <span style={{ fontSize: 10, color: "#4B5563" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const citacoesData = [
  { tipo: "Citação Direta", Icon: Quote, cor: "#4F7CFF", def: "Aquela em que o discurso alheio é citado de forma original, geralmente marcado pelo uso das aspas. Ocorre quando um determinado autor pausa sua fala para dar voz a outro autor.", ex: 'Ex.: Os especialistas em concursos afirmam: "o aluno que estuda a teoria e responde a questões dos assuntos trabalhados passa com facilidade no concurso".' },
  { tipo: "Citação Indireta", Icon: RotateCw, cor: "#22C97A", def: "Ocorre quando um determinado autor parafraseia a frase alheia, ou seja, muda sua forma mantendo o seu conteúdo. Dessa forma, a citação indireta é marcada pela incorporação da frase alheia pelo autor que a cita.", ex: 'Ex.: Os especialistas afirmam que o aluno que se dedica a estudar a teoria e responder a questões passa no concurso.' },
  { tipo: "Ilha Textual", Icon: Hash, cor: "#F59E0B", def: "Trata-se da citação de apenas um pequeno trecho, de forma direta. Ocorre para dar ênfase a uma determinada parte da fala/escrito de um determinado autor. Sua diferença em relação à citação direta é que na ilha textual há a mistura de paráfrase e citação direta.", ex: 'Ex.: Especialistas afirmam que, com estudo e prática, pode-se passar "com facilidade" em concursos.' },
  { tipo: "Modalização em Discurso Segundo", Icon: Clipboard, cor: "#EC4899", def: "Trata-se da citação marcada pelo uso das conjunções de conformidade: segundo, como, para, de acordo com...", ex: 'Ex.: Segundo os especialistas, a dedicação do aluno ao estudo da teoria e à prática de questões o leva à aprovação.' },
];

function SecCitacao() {
  const [aberto, setAberto] = useState(null);
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="6" title="Citação" subtitle="Diferentes formas de utilizar a voz de outro autor dentro do seu próprio texto." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
          A citação se trata da utilização em seu texto de uma fala/escrita que já tinha sido utilizado em outro texto. Na verdade, sempre que se fala em citação, devemos nos lembrar das classificações desse fenômeno.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {citacoesData.map((c, i) => (
          <div key={i} style={{ background: CARD_BG, border: `1px solid ${aberto === i ? c.cor + "40" : BORDER}`, borderRadius: 10, overflow: "hidden", transition: "border-color 0.2s" }}>
            <button onClick={() => setAberto(aberto === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0, background: c.cor + "18", border: `1px solid ${c.cor}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.Icon ? React.createElement(c.Icon, { size: 17, strokeWidth: 1.5, color: c.cor }) : null}</div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>{c.tipo}</p>
                </div>
              </div>
              <span style={{ color: "#4B5563", fontSize: 18, transition: "transform 0.2s", transform: aberto === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </button>
            {aberto === i && (
              <div style={{ padding: "0 16px 18px", borderTop: `1px solid ${BORDER}` }}>
                <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "14px 0 14px" }}>{c.def}</p>
                <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `3px solid ${c.cor}`, borderRadius: "0 8px 8px 0", padding: "12px 14px", fontSize: 13, fontStyle: "italic", color: "#374151", margin: 0, lineHeight: 1.6 }}>{c.ex}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const variacoesData = [
  { tipo: "Diatópica", subtipo: "Variação de lugar", Icon: MapPin, cor: "#4F7CFF", def: "Mudanças na língua a depender da região geográfica do falante (ex: giria de estado, sotaque)." },
  { tipo: "Diafásica", subtipo: "Variação de situação comunicativa", Icon: Layers, cor: "#22C97A", def: "Adequação da linguagem de acordo com o contexto (formalidade x informalidade)." },
  { tipo: "Diacrônica", subtipo: "Variação de tempo", icone: "⏳", cor: "#F59E0B", def: "Mudanças que a língua sofre com a passagem do tempo (ex: vossa mercê -> vosmecê -> você)." },
  { tipo: "Diamésica", subtipo: "Variação de modo (oral x escrito)", icone: "🗣️", cor: "#EC4899", def: "Diferenças entre a língua falada (geralmente mais espontânea) e a língua escrita (mais regrada)." },
  { tipo: "Diastrática", subtipo: "Variação de classes sociais", icone: "👥", cor: "#8B5CF6", def: "Variações ligadas ao grupo social, profissão, idade ou nível de escolaridade do falante (jargões, gírias de grupo)." },
];

function SecVariacao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="7" title="Variação Linguística" subtitle="A língua não apresenta uma forma padrão única. Ela se manifesta de diversas formas em variados contextos." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
          A língua não é estática. Ela apresenta formas diversas em suas múltiplas manifestações nos mais variados contextos. Compreender essas variações é essencial para a interpretação de textos de diferentes origens e épocas.
        </p>
      </div>
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {variacoesData.map((v, i) => (
          <div key={i} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderLeft: `3px solid ${v.cor}`, borderRadius: 10, padding: "16px 16px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0 }}>{v.Icon ? React.createElement(v.Icon, { size: 20, strokeWidth: 1.5, color: v.cor }) : null}</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 2px" }}>{v.tipo}</p>
              <p style={{ fontSize: 11, fontWeight: 700, color: v.cor, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{v.subtipo}</p>
              <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.5 }}>{v.def}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecCoesaoCoerencia() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="8" title="Coesão e Coerência" subtitle="Os pilares da construção de sentido e ligação de ideias no texto." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* COESÃO */}
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderTop: `4px solid #4F7CFF`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ background: "#4F7CFF15", padding: "16px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "center" }}>
            <span style={{ fontSize: 24, display: "block", marginBottom: 6 }}>🔗</span>
            <h3 style={{ fontSize: 16, fontWeight: 900, color: "#4F7CFF", margin: 0, letterSpacing: "0.05em" }}>COESÃO</h3>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "4px 0 0", textTransform: "uppercase" }}>Ligação de Ideias no Texto</p>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ background: "#4F7CFF20", color: "#4F7CFF", fontSize: 10, fontWeight: 900, padding: "3px 8px", borderRadius: 4, letterSpacing: "0.05em" }}>REFERENCIAL</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.6 }}>Insere e retoma referentes no texto (evitando repetições através de pronomes, sinônimos, etc).</p>
            </div>
            <div style={{ height: 1, background: BORDER, margin: "16px 0" }} />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ background: "#4F7CFF20", color: "#4F7CFF", fontSize: 10, fontWeight: 900, padding: "3px 8px", borderRadius: 4, letterSpacing: "0.05em" }}>SEQUENCIAL</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.6 }}>Utiliza conectivos (conjunções, preposições) para estabelecer ligação entre as ideias contidas na progressão textual.</p>
            </div>
          </div>
        </div>

        {/* COERÊNCIA */}
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderTop: `4px solid #22C97A`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ background: "#22C97A15", padding: "16px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "center" }}>
            <span style={{ fontSize: 24, display: "block", marginBottom: 6 }}>🧠</span>
            <h3 style={{ fontSize: 16, fontWeight: 900, color: "#22C97A", margin: 0, letterSpacing: "0.05em" }}>COERÊNCIA</h3>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "4px 0 0", textTransform: "uppercase" }}>Estabelecimento de Sentido</p>
          </div>
          <div style={{ padding: "20px" }}>
            <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.65 }}>
              A coerência é estabelecida quando o leitor detém o conhecimento de mundo necessário para se ler aquele texto, além do conhecimento gramatical e interacional.
              <br /><br />
              A coerência não se encontra apenas no texto explícito, mas na sua <strong style={{ color: "#374151" }}>relação com o leitor</strong> e no sentido lógico global.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecQuiz() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});
  const corretas = Object.keys(revelados).filter(k => respostas[Number(k)] === quiz.find(q => q.id === Number(k))?.correta).length;
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Pratique agora!" subtitle="3 questões no estilo IFRN. Escolha sua resposta e veja a explicação." />
      {Object.keys(revelados).length === quiz.length && (
        <div style={{ background: corretas === quiz.length ? "#22C97A18" : "#F59E0B18", border: `1px solid ${corretas === quiz.length ? "#22C97A40" : "#F59E0B40"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>{corretas === quiz.length ? "🏆" : corretas >= 2 ? "💪" : "📚"}</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{corretas}/{quiz.length} corretas</p>
            <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>{corretas === quiz.length ? "Perfeito! Você dominou o conteúdo." : corretas >= 2 ? "Muito bom! Revise a questão errada." : "Releia o conteúdo e tente novamente."}</p>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {quiz.map((q, qi) => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;
          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1px solid ${rev ? (acertou ? "#22C97A40" : "#FF6B4A40") : BORDER}`, borderRadius: 10, padding: "18px 18px", overflow: "hidden" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rev ? (acertou ? "#22C97A20" : "#FF6B4A20") : RED + "20", border: `1px solid ${rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED }}>{qi + 1}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", lineHeight: 1.55, margin: 0 }}>{q.pergunta}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {q.opcoes.map((op, oi) => {
                  let bg = "transparent", border = BORDER, cor = "#888";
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
                  style={{ padding: "8px 18px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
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

function SecResumo({ onHome, onNextLesson }) {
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
          <div key={i} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "14px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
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
            background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
            border: "none", color: "#111827", fontSize: 12, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit",
            boxShadow: `0 4px 16px rgba(16,185,129,0.25)`,
            transition: "all 0.25s",
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 24px rgba(16,185,129,0.4)`; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 16px rgba(16,185,129,0.25)`; e.currentTarget.style.transform = "translateY(0)"; }}
          >Próxima Aula →</button>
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

function useLessonNavigation(modulo) {
  const [activeSec, setActiveSec] = useState(() => (LESSON_STARTS[modulo.slug] || [0])[0]);
  const [showSidebar, setShowSidebar] = useState(false);
  useEffect(() => {
    const [section, target] = LESSON_STARTS[modulo.slug] || [0, null];
    setActiveSec(section);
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

function LessonMenuToggle({ area, showSidebar, setShowSidebar }) {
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

function LessonFonologia({ modulo, area, onHome, onNextLesson }) {
  const sections = ["Tipos de Fonemas", "Encontros Vocálicos", "Número de Sílabas", "Sílaba Tônica", "Acentuação Gráfica"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-fon-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? RED + "15" : "transparent", border: `1px solid ${activeSec === i ? RED + "30" : "transparent"}`, color: activeSec === i ? "#ddd" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? RED + "30" : "#222", border: `1px solid ${activeSec === i ? RED + "50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? RED : "#444" }}>{i + 1}</span>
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
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine as regras de fonologia e acentuação gráfica de acordo com a norma-padrão.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[`${sections.length} seções`, "Conteúdo oficial IFRN"].map(b => (
                <div key={b} style={{ padding: "3px 10px", borderRadius: 20, background: "#F3F4F6", border: `1px solid ${BORDER}`, fontSize: 10, color: "#4B5563" }}>{b}</div>
              ))}
            </div>
          </div>
        </div>

        <div id="sec-fon-0" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="1" title="Tipos de Fonemas" subtitle="Diferença entre vogais, consoantes e semivogais." />
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #4F7CFF" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Vogais</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>Sons emitidos sem obstrução. Em toda sílaba, há uma vogal, mas apenas uma!</p>
              </div>
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #22C97A" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Consoantes</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>Sons emitidos com obstrução. São apoios para vogais.</p>
              </div>
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", borderLeft: "4px solid #F59E0B" }}>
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
                <p style={{ fontSize: 13, fontWeight: 900, color: "#4F7CFF", margin: "0 0 4px" }}>DITONGO</p>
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
                <p style={{ fontSize: 13, fontWeight: 900, color: "#22C97A", margin: "0 0 4px" }}>TRITONGO</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px" }}>Sequência de SV + V + SV numa só sílaba.</p>
                <p style={{ fontSize: 13, color: "#374151", margin: 0, fontStyle: "italic" }}>Ex: Pa-ra-guai / quão</p>
              </div>
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#F59E0B", margin: "0 0 4px" }}>HIATO</p>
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
                <div key={x.l} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "12px" }}>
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
            <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: RED, margin: "0 0 8px", textTransform: "uppercase" }}>Monossílabos e Oxítonas</p>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 6px" }}>Acentuam-se os terminados em <strong>a(s), e(s), o(s)</strong>.</p>
              <p style={{ fontSize: 13, color: "#4B5563", margin: 0 }}>Oxítonas também acentuam-se terminadas em <strong>em(ens)</strong>.</p>
            </div>
            <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#4F7CFF", margin: "0 0 8px", textTransform: "uppercase" }}>Paroxítonas</p>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 6px" }}>SÃO ACENTUADOS OS QUE TERMINAM EM:</p>
              <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.6 }}>-L, -R, -N, -X, -PS, -OM(ONS), -Ã(S), -ÃO(S), -UM(UNS), -I(S), -U(S), DITONGO ORAL</p>
            </div>
            <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px", marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#22C97A", margin: "0 0 8px", textTransform: "uppercase" }}>Proparoxítonas</p>
              <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>TODAS SÃO ACENTUADAS!</p>
            </div>
            <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#F59E0B", margin: "0 0 8px", textTransform: "uppercase" }}>Regra do Hiato</p>
              <p style={{ fontSize: 13, color: "#374151", margin: 0 }}>Acentuam-se o "I" e "U" tônicos quando formam hiato com a vogal anterior, sozinhos na sílaba ou com "S".</p>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}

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
                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rev ? (acertou ? "#22C97A20" : "#FF6B4A20") : RED + "20", border: `1px solid ${rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED }}>{qi + 1}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", lineHeight: 1.55, margin: 0 }}>{q.pergunta}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {q.opcoes.map((op, oi) => {
                  let bg = "transparent", border = BORDER, cor = "#888";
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
                  style={{ padding: "8px 18px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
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

function LessonFormacao({ modulo, area, onHome, onNextLesson }) {
  const sections = ["Processos de Derivação", "Composição", "Outros Processos", "Pratique Agora"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-form-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? RED + "15" : "transparent", border: `1px solid ${activeSec === i ? RED + "30" : "transparent"}`, color: activeSec === i ? "#ddd" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? RED + "30" : "#222", border: `1px solid ${activeSec === i ? RED + "50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? RED : "#444" }}>{i + 1}</span>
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
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{modulo.title}</h1>
          <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Compreenda como as palavras são criadas e estruturadas em português, através da derivação, composição e outros processos.</p>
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
                  <p style={{ fontSize: 12, color: "#4F7CFF", margin: 0 }}>Ex: crer → <span style={{ color: "#111827" }}>des</span>crer | ler → <span style={{ color: "#111827" }}>re</span>ler</p>
                </div>
                <div style={{ borderLeft: "3px solid #22C97A", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Sufixal</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo de sufixo, podendo mudar a classe gramatical.</p>
                  <p style={{ fontSize: 12, color: "#22C97A", margin: 0 }}>Ex: atual → atual<span style={{ color: "#111827" }}>izar</span> | feliz → feliz<span style={{ color: "#111827" }}>mente</span></p>
                </div>
                <div style={{ borderLeft: "3px solid #F59E0B", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Prefixal e Sufixal</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo não simultâneo (se tirar um, a palavra ainda existe).</p>
                  <p style={{ fontSize: 12, color: "#F59E0B", margin: 0 }}>Ex: <span style={{ color: "#111827" }}>des</span>leal<span style={{ color: "#111827" }}>dade</span> | <span style={{ color: "#111827" }}>in</span>feliz<span style={{ color: "#111827" }}>mente</span></p>
                </div>
                <div style={{ borderLeft: "3px solid #EC4899", paddingLeft: 14 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Parassintética</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Acréscimo SIMULTÂNEO de afixos (não existe só com um).</p>
                  <p style={{ fontSize: 12, color: "#EC4899", margin: 0 }}>Ex: <span style={{ color: "#111827" }}>e</span>mud<span style={{ color: "#111827" }}>ecer</span> (não existe "emudo" nem "mudecer")</p>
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
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 6px" }}>Justaposição</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Não ocorre alteração fonética (perda de som) ao juntar os radicais.</p>
                <div style={{ background: "#22C97A15", borderLeft: "2px solid #22C97A", padding: "8px 10px", borderRadius: "0 6px 6px 0" }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, fontStyle: "italic" }}>couve-flor, passatempo, girassol</p>
                </div>
              </div>
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "16px" }}>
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

      </main>
    </div>
  );
}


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
                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rev ? (acertou ? "#22C97A20" : "#FF6B4A20") : RED + "20", border: `1px solid ${rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED }}>{qi + 1}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", lineHeight: 1.55, margin: 0 }}>{q.pergunta}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {q.opcoes.map((op, oi) => {
                  let bg = "transparent", border = BORDER, cor = "#888";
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
                  style={{ padding: "8px 18px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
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

function LessonClasses({ modulo, area, onHome, onClarityLab, onNextLesson }) {
  const sections = ["Nomes e Determinantes", "Pronomes", "Verbos e Conectivos", "Pratique Agora"];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: `1px solid ${BORDER}`, padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-clas-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? RED + "15" : "transparent", border: `1px solid ${activeSec === i ? RED + "30" : "transparent"}`, color: activeSec === i ? "#ddd" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? RED + "30" : "#222", border: `1px solid ${activeSec === i ? RED + "50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? RED : "#444" }}>{i + 1}</span>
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
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Compreenda as funções de cada classe de palavras na construção do sentido do texto.</p>
          </div>
          <button onClick={onClarityLab} style={{ padding: "10px 20px", background: "#F3F4F6", border: `1px solid ${BORDER}`, borderRadius: 8, color: RED, fontSize: 12, fontWeight: 800, cursor: "pointer", letterSpacing: "0.04em" }}>MODO FEYNMAN</button>
        </div>

        <div id="sec-clas-0" style={{ scrollMarginTop: 68 }}>
          <section style={{ marginBottom: 52 }}>
            <SectionTitle number="1" title="Nomes e Determinantes" subtitle="O núcleo nominal e seus qualificadores." />

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Main table replacement */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#4F7CFF", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>PALAVRA DETERMINADA – NÚCLEO</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>O <b style={{ color: "#4F7CFF" }}>GAROTO</b> INTELIGENTE</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE <b style={{ color: "#4F7CFF" }}>CANTO</b> MATINAL</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 4px", textAlign: "center" }}>O <b style={{ color: "#4F7CFF" }}>CANTAR</b> MATINAL</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 8 }}>("cantar" passa de verbo a substantivo)</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}>OS BONS <b style={{ color: "#4F7CFF" }}>ESTUDANTES</b></p>
                </div>

                <div id="aura-topic-adjetivo" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#22C97A", margin: "0 0 10px", textAlign: "center" }}>ADJETIVO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE – QUALIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>O GAROTO <b style={{ color: "#22C97A" }}>INTELIGENTE</b></p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#22C97A" }}>MATINAL</b></p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}>OS <b style={{ color: "#22C97A" }}>BONS</b> ESTUDANTES</p>
                </div>
              </div>

              {/* Box Locuções */}
              <div style={{ background: "#22C97A15", border: "1px solid #22C97A40", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#22C97A", margin: "0 0 10px" }}>LOCUÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px" }}>Expressões que expressam o sentido de uma palavra.</p>
                <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#22C97A" }}>MATINAL</b> (Adjetivo)</p>
                <p style={{ fontSize: 13, color: "#111827", margin: "0 0 16px", textAlign: "center" }}>AQUELE CANTO <b style={{ color: "#22C97A" }}>DA MANHÃ</b> (Locução adjetiva)</p>
                <p style={{ fontSize: 13, fontWeight: 800, color: "#22C97A", margin: 0, textAlign: "center" }}>LOCUÇÃO ADJETIVA = PREPOSIÇÃO + SUBSTANTIVO</p>
              </div>

              {/* Artigo e Numeral */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div id="aura-topic-artigo" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#F59E0B", margin: "0 0 10px", textAlign: "center" }}>ARTIGO</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE ESPECIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}><b style={{ color: "#F59E0B" }}>O</b> ESTUDANTE</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}><b style={{ color: "#F59E0B" }}>A</b> ESTUDANTE</p>
                </div>

                <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#EC4899", margin: "0 0 10px", textAlign: "center" }}>NUMERAL</p>
                  <p style={{ fontSize: 11, color: "#4B5563", textAlign: "center", marginBottom: 16 }}>DETERMINANTE QUANTIFICADOR</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: "0 0 8px", textAlign: "center" }}><b style={{ color: "#EC4899" }}>DOIS</b> GAROTOS</p>
                  <p style={{ fontSize: 13, color: "#111827", margin: 0, textAlign: "center" }}><b style={{ color: "#EC4899" }}>MEIA</b> PIZZA</p>
                </div>
              </div>

              {/* Substantivo Concreto e Abstrato */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO CONCRETO</p>
                  <p style={{ fontSize: 11, color: "#4F7CFF", textAlign: "center", marginBottom: 16 }}>EXISTÊNCIA INDEPENDENTE</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Caderno</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: "0 0 4px", textAlign: "center" }}>Flor</p>
                  <p style={{ fontSize: 13, color: "#374151", margin: 0, textAlign: "center" }}>Ar</p>
                </div>

                <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px", textAlign: "center" }}>SUBSTANTIVO ABSTRATO</p>
                  <p style={{ fontSize: 11, color: "#EC4899", textAlign: "center", marginBottom: 16 }}>EXISTÊNCIA DEPENDENTE</p>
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
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, overflow: "hidden" }}>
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
                <p style={{ fontSize: 13, fontWeight: 900, color: RED, margin: "0 0 8px" }}>ATENÇÃO, FORMAS ESPECIAIS!</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Verbos terminados em <strong>-z, -s ou -r</strong>: o pronome assume a forma <strong>lo, los, la, las</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: "0 0 4px" }}>fiz + o = fi-lo</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: "0 0 4px" }}>fazeis + o = fazê-lo</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: 0 }}>dizer + a = dizê-la</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>Verbos terminados em <strong>som nasal</strong>: o pronome assume as formas <strong>no, nos, na, nas</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: "0 0 4px" }}>viram + o = viram-no</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: "0 0 4px" }}>repõe + os = repõe-nos</p>
                    <p style={{ fontSize: 12, color: "#4F7CFF", margin: 0 }}>retém + a = retém-na</p>
                  </div>
                </div>
              </div>

              {/* Uniformidade de Tratamento */}
              <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 8px" }}>Uniformidade de Tratamento</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", lineHeight: 1.5 }}>Ao longo do texto, não mude a pessoa do tratamento. Se chamamos alguém de "você", não usamos "te" ou "teu".</p>
                <p style={{ fontSize: 12, color: "#FF6B4A", margin: "0 0 4px" }}>✗ Quando você vier, eu te abraçarei e enrolar-me-ei nos teus cabelos.</p>
                <p style={{ fontSize: 12, color: "#22C97A", margin: "0 0 4px" }}>✓ Quando você vier, eu a abraçarei e enrolar-me-ei nos seus cabelos.</p>
                <p style={{ fontSize: 12, color: "#22C97A", margin: 0 }}>✓ Quando tu vieres, eu te abraçarei e enrolar-me-ei nos teus cabelos.</p>
              </div>

              {/* Grid 2 cols for Possessivos and Demonstrativos */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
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
                  <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                    <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Possessivos</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px" }}>Indicam a pessoa gramatical e posse.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 4px" }}><strong>1ª pessoa:</strong> meu, minha, nosso, nossa.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: "0 0 4px" }}><strong>2ª pessoa:</strong> teu, tua, vosso, vossa.</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: 0 }}><strong>3ª pessoa:</strong> seu, sua.</p>
                  </div>

                  <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                    <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Indefinidos & Interrogativos</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 8px", lineHeight: 1.5 }}><strong>Indefinidos:</strong> algum, nenhum, todo, muito, pouco, tanto, quanto, qualquer, tudo, nada, algo.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}><strong>Interrogativos:</strong> Que, Quem, Qual, Quanto.</p>
                  </div>
                </div>
              </div>

              {/* Pronomes Relativos */}
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 10px" }}>Pronomes Relativos</p>
                <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 16px", lineHeight: 1.5 }}>Representam nomes já mencionados anteriormente e com os quais se relacionam. Introduzem as orações subordinadas adjetivas.</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
                    <div style={{ background: "#F3F4F6", border: "1.5px solid #111827", padding: "8px 12px", borderBottom: `1px solid ${BORDER}` }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: 0 }}>VARIÁVEIS</p></div>
                    <div style={{ padding: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <p style={{ fontSize: 12, color: "#374151", margin: 0 }}>o qual, os quais<br />cujo, cujos<br />quanto, quantos</p>
                      <p style={{ fontSize: 12, color: "#374151", margin: 0 }}>a qual, as quais<br />cuja, cujas<br />quanta, quantas</p>
                    </div>
                  </div>
                  <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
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
                <div key={x.t} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderTop: `3px solid ${x.c}`, borderRadius: 8, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 900, color: "#111827", margin: "0 0 8px" }}>{x.t}</p>
                  <p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>Ex: {x.e}</p>
                </div>
              ))}
            </div>

            {/* MARIO */}
            <div style={{ background: "#F3F4F6", border: `2px solid ${RED}`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 20, marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -20, right: -20, opacity: 0.1, fontSize: 150, fontWeight: 900, color: RED, userSelect: "none" }}>M</div>
              <p style={{ fontSize: 13, fontWeight: 900, color: RED, margin: "0 0 8px" }}>VERBOS IRREGULARES (MARIO)</p>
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
                    <p key={x[0]} style={{ fontSize: 14, fontWeight: 800, color: "#eee", margin: "0 0 4px" }}><span style={{ color: RED }}>{x[0]}</span>{x[1]}</p>
                  ))}
                </div>
                <div style={{ borderLeft: `1px solid ${BORDER}`, paddingLeft: 20 }}>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 6px" }}>Exemplo (Eu): <span style={{ color: RED }}>medeio</span> / <span style={{ color: RED }}>anseio</span> / <span style={{ color: RED }}>remedeio</span></p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Exemplo (Ele): <span style={{ color: RED }}>odeia</span> / <span style={{ color: RED }}>medeia</span> / <span style={{ color: RED }}>intermedeia</span></p>
                </div>
              </div>
            </div>

            {/* Vozes Verbais */}
            <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, overflow: "hidden", marginBottom: 20 }}>
              <div style={{ background: RED, padding: "12px 16px" }}>
                <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0, textAlign: "center" }}>VOZES VERBAIS</p>
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", margin: "0 0 6px", textAlign: "center" }}>VOZ ATIVA: QUANDO O SUJEITO PRATICA A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>LUCAS BANHOU A CRIANÇA.</p>
                </div>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", margin: "0 0 6px", textAlign: "center" }}>VOZ PASSIVA: QUANDO O SUJEITO SOFRE A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>A CRIANÇA FOI BANHADA POR LUCAS.</p>
                </div>
                <div style={{ background: "#FFFBEB", border: "1.5px solid #F59E0B", borderRadius: 6, padding: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", margin: "0 0 6px", textAlign: "center" }}>VOZ REFLEXIVA: QUANDO O SUJEITO PRATICA E SOFRE A AÇÃO</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, textAlign: "center" }}>LUCAS BANHOU-SE NO RIO.</p>
                </div>

                <div style={{ marginTop: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 900, color: "#111827", margin: "0 0 12px", textAlign: "center", background: "#333", padding: "8px", borderRadius: 4 }}>TROCA DAS VOZES VERBAIS</p>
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
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 16px", textAlign: "center" }}>FORMAS NOMINAIS</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  <div style={{ textAlign: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Infinitivo</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Termina em -r</p></div>
                  <div style={{ textAlign: "center", borderLeft: `1px solid ${BORDER}`, borderRight: `1px solid ${BORDER}` }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Gerúndio</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Termin. em -ndo</p></div>
                  <div style={{ textAlign: "center" }}><p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 4px" }}>Particípio</p><p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>-ado, -ido ou irreg.</p></div>
                </div>
              </div>
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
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
                <p style={{ fontSize: 13, fontWeight: 900, color: RED, margin: "0 0 12px", textAlign: "center" }}>PARTICÍPIO ABUNDANTE</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px", textAlign: "center", lineHeight: 1.5 }}>Verbos que possuem duas formas no particípio. Use o verbo auxiliar correto:</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div style={{ border: `1px solid ${BORDER}`, background: CARD_BG, borderRadius: 8, padding: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px", textAlign: "center" }}>FORMA REGULAR (ado/ido)</p>
                    <p style={{ fontSize: 11, color: "#4F7CFF", margin: "0 0 14px", textAlign: "center", fontWeight: 700 }}>VERBOS AUXILIARES: TER ou HAVER</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Ex: Ele já <strong style={{ color: "#111827" }}>tinha aceitado</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Ex: Eu <strong style={{ color: "#111827" }}>havia pagado</strong> a conta.</p>
                  </div>
                  <div style={{ border: `1px solid ${BORDER}`, background: CARD_BG, borderRadius: 8, padding: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 8px", textAlign: "center" }}>FORMA IRREGULAR (curta)</p>
                    <p style={{ fontSize: 11, color: "#F59E0B", margin: "0 0 14px", textAlign: "center", fontWeight: 700 }}>VERBOS AUXILIARES: SER ou ESTAR</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 4px" }}>Ex: O acordo <strong style={{ color: "#111827" }}>foi aceito</strong>.</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>Ex: A conta já <strong style={{ color: "#111827" }}>está paga</strong>.</p>
                  </div>
                </div>
              </div>

              {/* Modos Verbais */}
              <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 12px", textAlign: "center" }}>MODOS VERBAIS & CORRELAÇÃO</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
                  <div style={{ background: "#22C97A15", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#22C97A", margin: "0 0 4px" }}>INDICATIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Certeza ("cheguei")</p>
                  </div>
                  <div style={{ background: "#F59E0B15", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#F59E0B", margin: "0 0 4px" }}>SUBJUNTIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Dúvida / Hipótese ("chegasse")</p>
                  </div>
                  <div style={{ background: "#EC489915", padding: "12px", borderRadius: 8, textAlign: "center" }}>
                    <p style={{ fontSize: 12, fontWeight: 800, color: "#EC4899", margin: "0 0 4px" }}>IMPERATIVO</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Ordem</p>
                  </div>
                </div>

                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", fontWeight: 700 }}>Correlação Verbal (Simultaneidade na oração):</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Pretérito Imperfeito (Sub) ⇆ Futuro do Pretérito (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}>Se eu <span style={{ color: RED }}>tivesse</span> estudado, <span style={{ color: RED }}>teria</span> passado.</span>
                  </div>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Presente (Sub) ⇆ Presente (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}><span style={{ color: RED }}>Quero</span> que todos <span style={{ color: RED }}>aprendam</span>.</span>
                  </div>
                  <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Futuro (Sub) ⇆ Futuro do Presente (Ind)</span>
                    <span style={{ fontSize: 12, color: "#374151" }}>Quando vocês <span style={{ color: RED }}>errarem</span>, <span style={{ color: RED }}>aprenderão</span> também.</span>
                  </div>
                </div>
              </div>

              {/* ADVÉRBIOS */}
              <div id="aura-topic-adverbio" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#4F7CFF", margin: "0 0 10px" }}>ADVÉRBIOS E LOCUÇÕES ADVERBIAIS</p>
                <div style={{ borderLeft: "3px solid #4F7CFF", paddingLeft: 12, marginBottom: 16 }}>
                  <p style={{ fontSize: 12, color: "#374151", margin: "0 0 6px", lineHeight: 1.5 }}>Modificam verbo, adjetivo ou outro advérbio. São palavras <strong style={{ color: "#111827" }}>INVARIÁVEIS</strong>.</p>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0 }}>Neymar joga <strong style={{ color: "#4F7CFF" }}>bem</strong>. / Neymar joga <strong style={{ color: "#4F7CFF" }}>muito</strong> bem. / Neymar é feio <strong style={{ color: "#4F7CFF" }}>demais</strong>.</p>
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
              <div id="aura-topic-preposicao" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#22C97A", margin: "0 0 10px" }}>PREPOSIÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 12px", lineHeight: 1.5 }}>São conectivos solicitados por um nome (substantivo, adjetivo, advérbio) ou verbo.</p>

                <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 6, padding: 12, marginBottom: 16 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#22C97A", margin: "0 0 6px", textAlign: "center" }}>AS PREPOSIÇÕES (Ritmo Escravos de Jó)</p>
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
              <div id="aura-topic-conjuncao" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#F59E0B", margin: "0 0 10px" }}>CONJUNÇÕES</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 16px", lineHeight: 1.5 }}>Conectivos que ligam orações ou termos de mesmo valor sintático.</p>

                <div style={{ border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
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
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 3fr 3fr", borderBottom: i < 11 ? `1px solid ${BORDER}` : "none", background: i % 2 === 0 ? "transparent" : "#1a1a1a" }}>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center" }}><p style={{ fontSize: 11, fontWeight: 700, color: "#F59E0B", margin: 0 }}>{row[0]}</p></div>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center", borderLeft: `1px solid ${BORDER}` }}><p style={{ fontSize: 11, color: "#374151", margin: 0, lineHeight: 1.4 }}>{row[1]}</p></div>
                      <div style={{ padding: "10px", display: "flex", alignItems: "center", borderLeft: `1px solid ${BORDER}` }}><p style={{ fontSize: 11, color: "#4B5563", margin: 0, lineHeight: 1.4, fontStyle: "italic" }}>{row[2]}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERJEIÇÃO */}
              <div id="aura-topic-interjeicao" style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderLeft: "4px solid #EC4899", borderRadius: 10, padding: 16 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#EC4899", margin: "0 0 6px" }}>INTERJEIÇÃO</p>
                <p style={{ fontSize: 12, color: "#374151", margin: "0 0 8px", lineHeight: 1.5 }}>Expressa sentimentos e emoções agudas. Raramente abordada, mas importante.</p>
                <p style={{ fontSize: 12, color: "#374151", margin: 0, fontStyle: "italic", fontWeight: 700 }}>Meu Deus! Droga! Parabéns!</p>
              </div>

            </div>
          </section>
        </div>

        <div id="sec-clas-3" style={{ scrollMarginTop: 68 }}><SecQuizClasses /></div>

      </main >
    </div >
  );
}

/* ══════════════════════════════════════════════════
   LESSON PAGE — Sintaxe — Termos da Oração
══════════════════════════════════════════════════ */

const syntaxSectionsNames = [
  "Frase, Oração e Período",
  "A Estrutura da Oração",
  "Classificação do Verbo",
  "Termos Sintáticos I",
  "Termos Sintáticos II",
  "Adjunto vs Complemento",
  "Estudo do Sujeito",
  "Sujeito Inexistente",
  "Concordância Verbal",
  "Concordância Nominal",
  "O Período Composto",
  "Orações Substantivas",
  "Orações Adjetivas",
  "Orações Adverbiais",
  "Orações Coordenadas",
  "Partículas QUE e SE",
  "Estudo da Crase",
  "Estudo da Pontuação",
  "Quiz de Fixação"
];

function SecFraseOracao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="1" title="Frase, Oração e Período" subtitle="A base da organização das sentenças." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 18 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 16px" }}>
          Na sintaxe, não estudamos a classificação gramatical (morfologia), mas sim as <strong style={{ color: RED }}>funções</strong> que as palavras exercem na frase.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { t: "FRASE", d: "Enunciado com sentido completo.", e: "Bom dia!" },
            { t: "ORAÇÃO", d: "Frase que contém verbo (ou locução).", e: "Tenha um bom dia!" },
            { t: "PERÍODO", d: "Organização de uma ou mais orações.", e: "Período Simples ou Composto." }
          ].map(x => (
            <div key={x.t} style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1px solid ${BORDER}` }}>
              <p style={{ fontSize: 11, fontWeight: 900, color: RED, marginBottom: 4 }}>{x.t}</p>
              <p style={{ fontSize: 12, color: "#111827", marginBottom: 6 }}>{x.d}</p>
              <p style={{ fontSize: 11, color: "#4B5563", fontStyle: "italic" }}>Ex: {x.e}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 12 }}>PERÍODO SIMPLES</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Possui apenas uma oração (chamada de oração absoluta).</p>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 10, borderRadius: 6, fontSize: 13, color: RED }}>
            "Tenha um bom dia!"
          </div>
        </div>
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 12 }}>PERÍODO COMPOSTO</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Possui duas ou mais orações.</p>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 10, borderRadius: 6, fontSize: 13, color: RED }}>
            "Tenha um bom dia e acredite no futuro!"
          </div>
        </div>
      </div>
    </section>
  );
}

function SecEstruturaOracao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="2" title="A Estrutura da Oração" subtitle="A ordem direta dos elementos sintáticos." />
      <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "24px", textAlign: "center" }}>
        <p style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>ORDEM DIRETA</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {[
            { label: "SUJEITO", content: "O ALUNO", color: "#4F7CFF" },
            { label: "VERBO", content: "APRENDEU", color: RED },
            { label: "COMPLEMENTO", content: "LÍNGUA PORTUGUESA", color: "#22C97A" },
            { label: "ADJUNTO ADV.", content: "COM FACILIDADE", color: "#F59E0B" }
          ].map(x => (
            <div key={x.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ background: x.color + "20", border: `1px solid ${x.color}40`, color: x.color, padding: "6px 12px", borderRadius: 4, fontSize: 11, fontWeight: 800 }}>{x.label}</div>
              <div style={{ background: "#fff", color: "#111", padding: "12px 16px", borderRadius: 4, fontSize: 14, fontWeight: 700 }}>{x.content}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecClassificacaoVerbo() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="3" title="Classificação do Verbo" subtitle="Como o verbo se relaciona com seus complementos." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "VERBO INTRANSITIVO", d: "Não possui complemento.", e: "O bebê dormiu." },
          { t: "VERBO TRANSITIVO", d: "Possui complemento (objeto).", e: "Eu comprei um livro." },
          { t: "VERBO DE LIGAÇÃO", d: "Liga o sujeito ao seu atributo.", e: "O professor é poeta." },
          { t: "BITRANSITIVO", d: "Possui dois complementos (Direto e Indireto).", e: "Dei o presente ao João." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 8 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: RED, fontWeight: 600, fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecTermosSintaticos() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Termos Sintáticos I" subtitle="Os complementos verbais e acessórios." />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { t: "OBJETO DIRETO", d: "Complemento sem preposição obrigatória.", e: "O professor ensinou gramática." },
          { t: "OBJETO INDIRETO", d: "Complemento com preposição obrigatória.", e: "O professor gosta de gramática." },
          { t: "PREDICATIVO DO SUJEITO", d: "Atributo dado ao sujeito.", e: "O professor é poeta." },
          { t: "ADJUNTO ADVERBIAL", d: "Circunstância (lugar, tempo, modo...).", e: "O professor ensina com amor." }
        ].map(x => (
          <div key={x.t} style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `4px solid ${RED}`, borderRadius: "0 10px 10px 0", padding: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 4 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 8 }}>{x.d}</p>
            <div style={{ padding: "8px 12px", background: "#FAF8F3", border: "1.5px solid #111827", borderRadius: 6, fontSize: 13, color: "#374151" }}>
              {x.e.split(' ').map((word, i) => (
                <span key={i} style={{ color: (i === x.e.split(' ').length - 1 || (x.t === "OBJETO INDIRETO" && i >= 3)) ? "#fff" : "inherit", fontWeight: (i === x.e.split(' ').length - 1 || (x.t === "OBJETO INDIRETO" && i >= 3)) ? 800 : 400 }}>{word} </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecTermosSintaticos2() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="5" title="Termos Sintáticos II" subtitle="Relações entre nomes e funções acessórias." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "ADJUNTO ADNOMINAL", d: "Acompanha/determina o núcleo substantivo.", e: "O bom professor é admirado." },
          { t: "COMPLEMENTO NOMINAL", d: "Complementa o sentido de nomes.", e: "O professor está orgulhoso do aluno." },
          { t: "APOSTO", d: "Explica outro termo na mesma oração.", e: "O professor, mestre de todos nós, gosta de gramática." },
          { t: "VOCATIVO", d: "Termo que indica chamamento.", e: "Professor, venha aqui." },
          { t: "AGENTE DA PASSIVA", d: "Quem age na voz passiva.", e: "O professor foi homenageado pelos alunos." },
          { t: "PREDICATIVO DO OBJETO", d: "Atributo dado ao objeto.", e: "O professor considera aquele aluno inteligente." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: RED, marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10, lineHeight: 1.5 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: "#111827", fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecAdjuntoVsComplemento() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="6" title="Adjunto Adnominal vs Complemento Nominal" subtitle="O terror dos concursos decodificado." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 12, padding: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(79,124,255,0.05)", border: "1px solid rgba(79,124,255,0.2)", borderRadius: 10, padding: 16 }}>
            <h4 style={{ color: "#4F7CFF", fontSize: 13, marginBottom: 12, fontWeight: 900 }}>ADJUNTO ADNOMINAL</h4>
            <ul style={{ fontSize: 12, color: "#4B5563", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Acompanha substantivo <strong>concreto ou abstrato</strong>.</li>
              <li>Tem valor <strong>ATIVO</strong> (pratica a ação).</li>
              <li>Podem ser: Artigo, Adjetivo, Locução Adjetiva, Numeral, Pronome.</li>
            </ul>
          </div>
          <div style={{ background: "rgba(34,201,122,0.05)", border: "1px solid rgba(34,201,122,0.2)", borderRadius: 10, padding: 16 }}>
            <h4 style={{ color: "#22C97A", fontSize: 13, marginBottom: 12, fontWeight: 900 }}>COMPLEMENTO NOMINAL</h4>
            <ul style={{ fontSize: 12, color: "#4B5563", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Acompanha <strong>adjetivo, advérbio ou substantivo abstrato</strong>.</li>
              <li>Tem valor <strong>PASSIVO</strong> (sofre a ação).</li>
              <li>Sempre vem preposicionado (Termo preposicionado).</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecEstudoSujeito() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="7" title="Estudo do Sujeito" subtitle="Tipos de sujeito e suas particularidades." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "SUJEITO SIMPLES", d: "Apenas 1 núcleo.", e: "Os alunos estudam muito." },
          { t: "SUJEITO COMPOSTO", d: "2 ou mais núcleos.", e: "Os alunos e os professores estudam muito." },
          { t: "SUJEITO OCULTO", d: "Não pronunciado, mas identificado pelo contexto.", e: "(Eu) Estudo muito." },
          { t: "SUJEITO INDETERMINADO", d: "Não se quer ou não se pode identificar.", e: "Quebraram a janela / Precisa-se de trabalhadores." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#111827", marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: RED, fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecSujeitoInexistente() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="8" title="Sujeito Inexistente (Verbos Impessoais)" subtitle="Regras fundamentais para redação e gramática." />
      <div style={{ background: RED + "0a", border: `1px solid ${RED}20`, borderRadius: 12, padding: "24px" }}>
        <p style={{ fontSize: 12, color: "#111827", marginBottom: 16, fontWeight: 700 }}>VERBOS QUE NÃO TÊM SUJEITO (Sempre no Singular!*) :</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: RED, fontWeight: 900, marginBottom: 6 }}>HAVER</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido de EXISTÊNCIA ou TEMPO DECORRIDO.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Houve muitos problemas / Há anos não te vejo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: RED, fontWeight: 900, marginBottom: 6 }}>FAZER</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido de TEMPO DECORRIDO.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Faz dez anos / Fazia meses.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: RED, fontWeight: 900, marginBottom: 6 }}>FENÔMENOS DA NATUREZA</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido denotativo (real).</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Choveu muito em São Paulo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: RED, fontWeight: 900, marginBottom: 6 }}>INDICAÇÃO DE TEMPO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Horas, datas e distâncias.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: São duas horas / É meio-dia.</p>
          </div>
        </div>
        <div style={{ marginTop: 16, padding: 12, background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 8, fontSize: 11, color: "#4B5563" }}>
          *Nota: Verbos impessoais concordam com o número da hora/data (ex: É uma hora / São dez horas).
        </div>
      </div>
    </section>
  );
}

function SecConcordanciaVerbal() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Concordância Verbal" subtitle="A relação de concordância entre o sujeito e o verbo." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 18 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 16px" }}>
          Regra Geral: O verbo deve concordar com o <strong style={{ color: RED }}>núcleo do sujeito</strong> em número e pessoa.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 13, color: "#111827", marginBottom: 6 }}>O menino comeu o bolo.</p>
            <p style={{ fontSize: 11, color: "#4B5563" }}>Singular (menino) → Verbo no Singular</p>
          </div>
          <div style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1px solid ${BORDER}` }}>
            <p style={{ fontSize: 13, color: "#111827", marginBottom: 6 }}>Os meninos comeram o bolo.</p>
            <p style={{ fontSize: 11, color: "#4B5563" }}>Plural (meninos) → Verbo no Plural</p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Callout icon="⚠️" title="Perigo! Verbo Antes do Sujeito" color="#F59E0B">
          <p style={{ fontSize: 13, color: "#111827" }}>Existe muitos problemas. (❌ Errado)</p>
          <p style={{ fontSize: 13, color: "#111827" }}><strong>Existem</strong> muitos problemas. (✅ Correto)</p>
        </Callout>

        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: RED, marginBottom: 12 }}>EXPRESSÕES PARTITIVAS</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>(A maioria de, Grande parte de, etc. + Plural)</p>
          <p style={{ fontSize: 13, color: "#111827" }}>A maioria das pessoas <strong>gosta/gostam</strong> de gramática.</p>
          <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>*Ambas as formas são aceitas.</p>
        </div>

        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: RED, marginBottom: 12 }}>ESTADOS UNIDOS / NOMES NO PLURAL</p>
          <div style={{ fontSize: 13, color: "#111827", display: "flex", flexDirection: "column", gap: 6 }}>
            <p>Estados Unidos <strong>é</strong> uma nação poderosa. (Sem artigo → Singular)</p>
            <p><strong>Os</strong> Estados Unidos <strong>são</strong> uma potência. (Com artigo → Plural)</p>
          </div>
        </div>

        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: RED, marginBottom: 12 }}>UM DOS QUE</p>
          <p style={{ fontSize: 13, color: "#111827" }}>Um dos que <strong>participou/participaram</strong>...</p>
          <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>*Preferencialmente no plural, mas o singular é aceito.</p>
        </div>
      </div>
    </section>
  );
}

function SecConcordanciaNominal() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="10" title="Concordância Nominal" subtitle="A relação entre o substantivo e seus determinantes." />
      <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "24px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          Diz respeito à relação do <strong>substantivo</strong> com seus determinantes (artigo, adjetivo, pronome, numeral).
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: "#111827" }}>O menino lindo <strong>comeu</strong> o bolo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: "#111827" }}>Os meninos lindos <strong>comeram</strong> os bolos.</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 16 }}>PLURAL DOS SUBSTANTIVOS COMPOSTOS</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: RED, marginBottom: 10 }}>CLASSES QUE VARIAM (Vão ao plural)</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Substantivos, Adjetivos, Pronomes, Numerais.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 10, fontStyle: "italic" }}>Ex: Beija-flores, Guardas-civis.</p>
          </div>
          <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#4B5563", marginBottom: 10 }}>CLASSES QUE NÃO VARIAM (Ficam no singular)</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Advérbios, Verbos, Prefixos.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 10, fontStyle: "italic" }}>Ex: Guarda-roupas (Guarda é verbo).</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 16 }}>CASOS ESPECIAIS: É BOM / É PRECISO / É PROIBIDO</p>
        <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 6 }}>Sem determinante (Invariável):</p>
              <p style={{ fontSize: 13, color: "#111827" }}>Maçã é <strong>bom</strong> para a saúde.</p>
              <p style={{ fontSize: 13, color: "#111827" }}>É <strong>proibido</strong> entrada.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 6 }}>Com determinante (Varia):</p>
              <p style={{ fontSize: 13, color: "#111827" }}><strong>A</strong> maçã é <strong>boa</strong> para a saúde.</p>
              <p style={{ fontSize: 13, color: "#111827" }}>É <strong>proibida a</strong> entrada.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecPeriodoComposto() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="11" title="O Período Composto" subtitle="Coordenação vs Subordinação." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "24px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          O período composto é aquele formado por duas ou mais orações.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "rgba(192,57,43,0.05)", border: "1px solid rgba(192,57,43,0.15)", borderRadius: 8, padding: 16 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: RED, marginBottom: 8 }}>COORDENAÇÃO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Orações independentes sintaticamente. Fazem sentido sozinhas.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 8 }}>Ex: Fui à praia <strong>e</strong> tomei sorvete.</p>
          </div>
          <div style={{ background: "#F3F4F6", border: `1px solid ${BORDER}`, borderRadius: 8, padding: 16 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", marginBottom: 8 }}>SUBORDINAÇÃO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Orações dependentes. Uma exerce função sintática em relação à outra.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 8 }}>Ex: Quero <strong>que você seja feliz</strong>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecSubstantivas() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="12" title="Orações Subordinadas Substantivas" subtitle="Exercem função de substantivo." />
      <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "20px" }}>
        <Callout icon="💡" title="Truque de Mestre: O Método ISSO" color="#3B82F6">
          <p style={{ fontSize: 13, color: "#111827" }}>
            As orações substantivas podem ser substituídas pela palavra <strong>"ISSO"</strong>.
          </p>
          <p style={{ fontSize: 13, color: "#111827", marginTop: 8 }}>
            É preciso <strong>que você estude</strong>. → É preciso <strong>ISSO</strong>.
          </p>
        </Callout>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
          {[
            { nome: "Subjetiva", func: "Sujeito", ex: "É necessário que todos venham." },
            { nome: "Objetiva Direta", func: "Objeto Direto", ex: "Desejo que tenhas sorte." },
            { nome: "Objetiva Indireta", func: "Objeto Indireto", ex: "Não me oponho a que você vá." },
            { nome: "Completiva Nominal", func: "Compl. Nominal", ex: "Tenho medo de que ele falhe." },
            { nome: "Apositiva", func: "Aposto", ex: "Só peço uma coisa: que seja honesto." },
            { nome: "Predicativa", func: "Predicativo", ex: "A verdade é que eu te amo." },
          ].map((item, idx) => (
            <div key={idx} style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
              <p style={{ fontSize: 11, fontWeight: 800, color: RED, textTransform: "uppercase", marginBottom: 4 }}>{item.nome}</p>
              <p style={{ fontSize: 10, color: "#4B5563", marginBottom: 8 }}>Função: {item.func}</p>
              <p style={{ fontSize: 12, color: "#111827" }}>{item.ex}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecAdjetivas() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="13" title="Orações Subordinadas Adjetivas" subtitle="Exercem função de adjetivo." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          Sempre iniciadas por <strong>Pronome Relativo</strong> (Que, o qual, no qual).
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `4px solid ${RED}`, padding: 18, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>RESTRITIVA (Sem vírgula)</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Restringe o sentido a uma parte específica do grupo.</p>
            <p style={{ fontSize: 13, color: "#111827" }}>Os alunos <strong>que estudam muito</strong> passarão.</p>
          </div>

          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #444", padding: 18, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>EXPLICATIVA (Com vírgula)</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Refere-se a todo o grupo, adicionando uma informação extra.</p>
            <p style={{ fontSize: 13, color: "#111827" }}>O homem, <strong>que é mortal</strong>, deve aproveitar a vida.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecAdverbiais() {
  const adverbiais = [
    { tipo: "Causal", ex: "Já que não veio, comemos tudo.", conj: "porque, já que, visto que" },
    { tipo: "Concessiva", ex: "Embora chovesse, fomos à praia.", conj: "embora, conquanto, mesmo que" },
    { tipo: "Condicional", ex: "Se você for, eu também vou.", conj: "se, caso, desde que" },
    { tipo: "Conformativa", ex: "Fiz como você pediu.", conj: "como, conforme, segundo" },
    { tipo: "Comparativa", ex: "Ele é mais forte do que parece.", conj: "como, tal qual, do que" },
    { tipo: "Consecutiva", ex: "Bebeu tanto que passou mal.", conj: "que (precedido de tal, tão, tanto)" },
    { tipo: "Final", ex: "Estude para que passe.", conj: "para que, a fim de que" },
    { tipo: "Temporal", ex: "Quando saí, começou a chover.", conj: "quando, logo que, assim que" },
    { tipo: "Proporcional", ex: "À medida que estudo, aprendo.", conj: "à medida que, ao passo que" },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="14" title="Orações Subordinadas Adverbiais" subtitle="Exercem função de advérbio (circunstância)." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {adverbiais.map((a, idx) => (
          <div key={idx} style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: RED }}>{a.tipo.toUpperCase()}</p>
              <span style={{ fontSize: 9, color: "#4B5563" }}>#{idx + 1}</span>
            </div>
            <p style={{ fontSize: 12, color: "#111827", marginBottom: 8, lineHeight: 1.4 }}>{a.ex}</p>
            <p style={{ fontSize: 10, color: "#4B5563" }}>Conectivos: {a.conj}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecCoordenadas() {
  const coordenadas = [
    { t: "Aditivas", ex: "e, nem, não só... mas também", frases: ["Mãe foi ao shopping e comprou roupas.", "Pai não só foi ao bar como bebeu todas."] },
    { t: "Adversativas", ex: "mas, porém, contudo, todavia", frases: ["Foi ao shopping, mas não comprou nada.", "Estudou muito, contudo não passou."] },
    { t: "Alternativas", ex: "ou... ou, ora... ora, quer... quer", frases: ["Ou vou à praia, ou ao shopping.", "Ora quer estudar, ora quer dormir."] },
    { t: "Conclusivas", ex: "logo, portanto, por isso, pois (deslocado)", frases: ["Estudei muito, portanto passei.", "Fui ao shopping, logo comprei roupa."] },
    { t: "Explicativas", ex: "porque, que, pois (no início)", frases: ["Vá ao shopping, que quero te ver lá.", "Chorava muito, pois estava doente."] },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="15" title="Orações Coordenadas" subtitle="Independência sintática e conectivos." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {coordenadas.map((c, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", padding: 16, borderRadius: 8, border: `1px solid ${BORDER}` }}>
              <p style={{ fontSize: 13, fontWeight: 800, color: RED, marginBottom: 8 }}>{c.t.toUpperCase()}</p>
              <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 12 }}>Conectivos: {c.ex}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {c.frases.map((f, j) => <p key={j} style={{ fontSize: 13, color: "#111827" }}>• {f}</p>)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          <Callout icon="⚠️" title="Uso do POIS" color="#F59E0B">
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Conclusivo:</strong> Depois do verbo e deslocado. (Ex: Estudei; passei, <strong>pois</strong>.)</p>
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Explicativo:</strong> No começo da oração. (Ex: Estude, <strong>pois</strong> a prova é amanhã.)</p>
          </Callout>
          <Callout icon="⚠️" title="Uso do E" color="#F59E0B">
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Aditivo:</strong> Sentido de soma. (Ex: Estudava <strong>e</strong> trabalhava.)</p>
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Adversativo:</strong> Sentido de MAS. (Ex: Estudou muito <strong>e</strong> não passou.)</p>
          </Callout>
        </div>
      </div>
    </section>
  );
}

function SecParticulasQueSe() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="16" title="As Partículas QUE e SE" subtitle="Funções morfos sintáticas essenciais." />

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: RED, marginBottom: 16 }}>FUNÇÕES DO "QUE"</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Pronome Relativo</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Substituível por "o qual". Inicia Oração Adjetiva.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>O aluno <strong>que</strong> estuda passa.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Conjunção Integrante</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Substituível por "ISSO". Inicia Oração Substantiva.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Disse <strong>que</strong> viria.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Partícula Expletiva</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Pode ser retirada sem prejuízo gramatical.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Quase <strong>que</strong> caí.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Consecutiva</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Ideia de consequência (tão... que).</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Gritou tanto <strong>que</strong> ficou rouco.</p>
          </div>
        </div>
      </div>

      <div>
        <p style={{ fontSize: 14, fontWeight: 800, color: RED, marginBottom: 16 }}>FUNÇÕES DO "SE"</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `4px solid ${RED}`, padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Partícula Apassivadora (PA)</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 6 }}>Acompanha VTD/VTDI. O objeto vira sujeito.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Alugam-<strong>se</strong> casas. (Casas são alugadas)</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #444", padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Índice de Indeterminação do Sujeito (IIS)</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 6 }}>Acompanha VTI/VI/VL. Verbo sempre no singular.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Precisa-<strong>se</strong> de funcionários.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #222", padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Conjunção Condicional</p>
            <p style={{ fontSize: 12, color: "#374151" }}><strong>Se</strong> você for, eu também vou.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecCrase() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="17" title="Estudo da Crase" subtitle="A fusão da preposição A com o artigo A." />

      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "24px", textAlign: "center", marginBottom: 24 }}>
        <p style={{ fontSize: 32, fontWeight: 900, color: RED, marginBottom: 8 }}>a + a = à</p>
        <p style={{ fontSize: 12, color: "#4B5563" }}>Preposição (Pedida pelo verbo) + Artigo (Aceito pelo substantivo)</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 12, fontWeight: 900, color: RED, marginBottom: 10 }}>CRASES OBRIGATÓRIAS</p>
          <ul style={{ fontSize: 12, color: "#374151", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>Locuções femininas (À noite, À medida que).</li>
            <li>Horas determinadas (Às 15h).</li>
            <li>Expressão "À moda de" (mesmo implícita).</li>
          </ul>
        </div>
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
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
            <p style={{ fontSize: 12, color: RED, fontWeight: 700 }}>Se vou A e volto DA...</p>
            <p style={{ fontSize: 14, color: "#111827", marginTop: 4 }}>CRASE HÁ!</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Vou à Bahia (Volto da Bahia)</p>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", padding: 14, borderRadius: 8 }}>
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

function SecPontuacao() {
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
        <p style={{ fontSize: 14, fontWeight: 800, color: RED, marginBottom: 16 }}>CASOS DE USO DA VÍRGULA</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {commaRules.map((r, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 8, border: `1px solid ${BORDER}` }}>
              <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>{i + 1}. {r.t}</p>
              <p style={{ fontSize: 12, color: "#374151" }}>{r.ex}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: RED, marginBottom: 12 }}>OUTROS SINAIS</p>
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
        <div style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: RED, marginBottom: 12 }}>CASOS ESPECIAIS</p>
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

const syntaxQuiz = [
  { id: 1, pergunta: "Na frase 'Bom dia!', temos qual estrutura sintática?", opcoes: ["Oração absoluta", "Período simples", "Frase sem verbo", "Período composto"], correta: 2, explicacao: "Uma frase sem verbo é apenas um enunciado com sentido. Para ser oração, precisa de um verbo." },
  { id: 2, pergunta: "Qual é a função sintática de 'gramática' em 'O professor gosta de gramática'?", opcoes: ["Objeto Direto", "Objeto Indireto", "Complemento Nominal", "Adjunto Adnominal"], correta: 1, explicacao: "O verbo 'gostar' exige a preposição 'de'. Portanto, seu complemento é um Objeto Indireto." },
  { id: 3, pergunta: "Na frase 'Os Estados Unidos ___ a maior potência mundial', qual a forma correta?", opcoes: ["é", "são", "foi", "será"], correta: 1, explicacao: "Nomes no plural acompanhados de artigo (Os) exigem o verbo no plural." },
  { id: 4, pergunta: "Qual oração pode ser substituída pela palavra 'ISSO'?", opcoes: ["Subordinada Adjetiva", "Subordinada Adverbial", "Subordinada Substantiva", "Coordenada Sindética"], correta: 2, explicacao: "O 'macete' do ISSO funciona para identificar Orações Subordinadas Substantivas." },
  { id: 5, pergunta: "Qual a diferença sintática entre 'Alunos que estudam passam' e 'Alunos, que estudam, passam'?", opcoes: ["Nenhuma", "A primeira restringe o grupo; a segunda explica uma característica de todos", "A primeira é explicativa; a segunda é restritiva", "A primeira tem vírgula escondida"], correta: 1, explicacao: "A ausência de vírgulas indica que apenas 'os alunos que estudam' passam (restrição). Com vírgulas, diz-se que 'todos estudam e por isso passam' (explicação)." },
  { id: 6, pergunta: "Em 'Fui eu quem ___', qual a concordância correta?", opcoes: ["fez", "fiz", "Ambas estão corretas", "fizeram"], correta: 2, explicacao: "Com o pronome 'quem', o verbo pode concordar com o antecedente (eu fiz) ou ficar na 3ª pessoa do singular (fez)." },
  { id: 7, pergunta: "Em 'Vou ___ cidade de Natal', o uso da crase é:", opcoes: ["Obrigatório", "Proibido", "Facultativo", "Depende do contexto"], correta: 1, explicacao: "Se vou A e volto DE (Natal), crase pra quê? Não se usa crase antes de nomes de cidades que não admitem artigo." },
  { id: 8, pergunta: "Na frase 'Alugam-se casas', a partícula SE exerce função de:", opcoes: ["Índice de Indeterminação do Sujeito", "Partícula Apassivadora", "Conjunção Condicional", "Pronome Reflexivo"], correta: 1, explicacao: "Quem aluga, aluga algo (VTD). Com o SE, o objeto (casas) vira sujeito paciente (casas são alugadas). É uma PA." },
  { id: 9, pergunta: "FUNCERN 2019: No trecho 'poderemos assistir à queda de um deles', a crase ocorre por:", opcoes: ["Exigência de artigo do termo regente e preposição do termo regido", "Exigência de preposição do termo regente (assistir) e artigo do termo regido (queda)", "Uso facultativo antes de substantivo feminino", "Trata-se de uma locução adverbial de tempo"], correta: 1, explicacao: "O verbo 'assistir' (no sentido de ver/presenciar) exige a preposição 'A', e o substantivo 'queda' admite o artigo feminino 'A'. A + A = À." },
  { id: 10, pergunta: "Na frase 'Os alunos do IF, estão focados', a vírgula está incorreta porque:", opcoes: ["Separa o sujeito do verbo", "Separa o verbo do complemento", "Separa o adjunto adnominal do núcleo", "Não há erro na frase"], correta: 0, explicacao: "A regra de ouro da pontuação proíbe separar o Sujeito do Verbo (Ordem S-V-C) por vírgula." },
];

function SecSyntaxQuiz() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Quiz de Fixação" subtitle="Teste seus conhecimentos sobre sintaxe." />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {syntaxQuiz.map(q => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;

          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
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
                  style={{ padding: "8px 18px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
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

function LessonSintaxe({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);
  const [completedSections, setCompletedSections] = useState(new Set([0]));


  const handleSectionClick = (i) => {
    setActiveSec(i);
    setShowSidebar(false);
    document.getElementById(`sec-syn-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

    // Update progress tracking
    if (onUpdateProgress && !completedSections.has(i)) {
      const nextSet = new Set(completedSections).add(i);
      setCompletedSections(nextSet);
      const total = syntaxSectionsNames.length; // Including Quiz
      const progress = Math.round((nextSet.size / total) * 100);
      onUpdateProgress(modulo.slug, progress);
    }
  };

  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: "1px solid rgba(255,255,255,0.06)", padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {syntaxSectionsNames.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => handleSectionClick(i)}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? "#C0392B15" : "transparent", border: `1px solid ${activeSec === i ? "#C0392B30" : "transparent"}`, color: activeSec === i ? "#ddd" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? "#C0392B30" : "#222", border: `1px solid ${activeSec === i ? "#C0392B50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? "#C0392B" : "#444" }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" }} />
        <button onClick={onHome} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: "#FAF8F3", border: "2px solid #111827", boxShadow: "2px 2px 0px #111827", color: "#4B5563", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Voltar à home
        </button>
      </aside>

      <main style={{ flex: 1, padding: "36px 44px 80px", overflowX: "hidden", maxWidth: 840 }}>
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine a organização das frases e as funções sintáticas fundamentais.</p>
          </div>
        </div>

        <div id="sec-syn-0" style={{ scrollMarginTop: 68 }}><SecFraseOracao /></div>
        <div id="sec-syn-1" style={{ scrollMarginTop: 68 }}><SecEstruturaOracao /></div>
        <div id="sec-syn-2" style={{ scrollMarginTop: 68 }}><SecClassificacaoVerbo /></div>
        <div id="sec-syn-3" style={{ scrollMarginTop: 68 }}><SecTermosSintaticos /></div>
        <div id="sec-syn-4" style={{ scrollMarginTop: 68 }}><SecTermosSintaticos2 /></div>
        <div id="sec-syn-5" style={{ scrollMarginTop: 68 }}><SecAdjuntoVsComplemento /></div>
        <div id="sec-syn-6" style={{ scrollMarginTop: 68 }}><SecEstudoSujeito /></div>
        <div id="sec-syn-7" style={{ scrollMarginTop: 68 }}><SecSujeitoInexistente /></div>
        <div id="sec-syn-8" style={{ scrollMarginTop: 68 }}><SecConcordanciaVerbal /></div>
        <div id="sec-syn-9" style={{ scrollMarginTop: 68 }}><SecConcordanciaNominal /></div>
        <div id="sec-syn-10" style={{ scrollMarginTop: 68 }}><SecPeriodoComposto /></div>
        <div id="sec-syn-11" style={{ scrollMarginTop: 68 }}><SecSubstantivas /></div>
        <div id="sec-syn-12" style={{ scrollMarginTop: 68 }}><SecAdjetivas /></div>
        <div id="sec-syn-13" style={{ scrollMarginTop: 68 }}><SecAdverbiais /></div>
        <div id="sec-syn-14" style={{ scrollMarginTop: 68 }}><SecCoordenadas /></div>
        <div id="sec-syn-15" style={{ scrollMarginTop: 68 }}><SecParticulasQueSe /></div>
        <div id="sec-syn-16" style={{ scrollMarginTop: 68 }}><SecCrase /></div>
        <div id="sec-syn-17" style={{ scrollMarginTop: 68 }}><SecPontuacao /></div>
        <div id="sec-syn-18" style={{ scrollMarginTop: 68 }}><SecSyntaxQuiz /></div>
        <div id="sec-summary" style={{ scrollMarginTop: 68 }}><SecResumo onHome={onHome} onNextLesson={onNextLesson} /></div>
      </main>
    </div>
  );
}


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
            <div key={q.id} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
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
                  style={{ padding: "8px 18px", borderRadius: 7, background: RED, border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#22C97A" : "#F59E0B", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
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

function LessonOrtografia({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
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
      const progress = Math.round(((i + 1) / sections.length) * 100);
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
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? "#C0392B15" : "transparent", border: `1px solid ${activeSec === i ? "#C0392B30" : "transparent"}`, color: activeSec === i ? "#ddd" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? "#C0392B30" : "#222", border: `1px solid ${activeSec === i ? "#C0392B50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? "#C0392B" : "#444" }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" }} />
        <button onClick={onHome} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: "#FAF8F3", border: "2px solid #111827", boxShadow: "2px 2px 0px #111827", color: "#4B5563", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Voltar à home
        </button>
      </aside>

      <main style={{ flex: 1, padding: "36px 44px 80px", overflowX: "hidden", maxWidth: 840 }}>
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine o uso da crase e as regras de pontuação para o IFRN.</p>
          </div>
        </div>

        <div id="sec-orto-0" style={{ scrollMarginTop: 68 }}><SecCrase /></div>
        <div id="sec-orto-1" style={{ scrollMarginTop: 68 }}><SecPontuacao /></div>
        <div id="sec-orto-2" style={{ scrollMarginTop: 68 }}><SecOrtografiaQuiz /></div>
      </main>
    </div>
  );
}

function LessonInterpretacao({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
  const sections = [
    "Interpretação × Decodificar",
    "Erros de Interpretação",
    "Gêneros Textuais",
    "Tipologia Textual",
    "Ideias Principal e Secundárias",
    "Citação",
    "Variação Linguística",
    "Coesão e Coerência",
    "Quiz de Fixação",
    "Resumo e Mapa Mental"
  ];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{
        width: 220, flexShrink: 0,
        borderRight: `1px solid rgba(16,185,129,0.08)`,
        padding: "24px 16px",
        position: "sticky", top: 60, height: "calc(100vh - 60px)", overflowY: "auto",
        background: "linear-gradient(180deg, rgba(16,185,129,0.02) 0%, transparent 100%)",
      }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", color: ACCENT, marginBottom: 14 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-int-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{
                width: "100%", padding: "8px 10px", borderRadius: 8,
                background: activeSec === i ? `${ACCENT}12` : "transparent",
                border: `1px solid ${activeSec === i ? `${ACCENT}25` : "transparent"}`,
                color: activeSec === i ? "#e4e4e7" : "#52525b",
                fontSize: 11, fontWeight: activeSec === i ? 700 : 500,
                textAlign: "left", cursor: "pointer", fontFamily: "inherit",
                display: "flex", alignItems: "center", gap: 8,
                transition: "all 0.2s",
              }}>
              <span style={{
                width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                background: activeSec === i ? `${ACCENT}20` : "#1a1a1e",
                border: `1px solid ${activeSec === i ? `${ACCENT}40` : "#27272a"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 800, color: activeSec === i ? ACCENT : "#52525b",
              }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.12), transparent)", margin: "20px 0" }} />
        <button onClick={onHome} style={{
          width: "100%", padding: "10px 12px", borderRadius: 8,
          background: "rgba(255,255,255,0.02)",
          border: "1.5px solid #111827",
          color: "#52525b", fontSize: 11, fontWeight: 600,
          cursor: "pointer", fontFamily: "inherit",
          display: "flex", alignItems: "center", gap: 6,
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = `${ACCENT}30`; e.currentTarget.style.color = "#a1a1aa"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#52525b"; }}
        >
          ← Voltar à home
        </button>
      </aside>

      {/* MAIN */}
      <main style={{
        flex: 1, padding: "48px 52px 100px", overflowX: "hidden", maxWidth: 860,
        position: "relative",
      }}>
        {/* Subtle brand watermark */}
        <div style={{
          position: "fixed", right: 40, bottom: 40,
          width: 200, height: 200, opacity: 0.015,
          backgroundImage: `url(${logoTopadoNew})`,
          backgroundSize: "contain", backgroundRepeat: "no-repeat",
          backgroundPosition: "center", pointerEvents: "none", zIndex: 0,
        }} />




        {/* Module header */}
        <div style={{ marginBottom: 52, paddingBottom: 32, borderBottom: "1px solid rgba(16,185,129,0.1)", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
          <h1 style={{
            fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px",
            letterSpacing: "-0.04em", lineHeight: 1.1,
            background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>{modulo.title}</h1>
          <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, maxWidth: 520, margin: "0 0 20px" }}>Domine a leitura e análise crítica para as provas do IFRN.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[`${sections.length} seções`, "Conteúdo oficial IFRN"].map(b => (
              <div key={b} style={{ padding: "4px 12px", borderRadius: 20, background: "#F3F4F6", border: "1.5px solid #111827", fontSize: 10, color: "#52525b", fontWeight: 600, letterSpacing: "0.04em" }}>{b}</div>
            ))}
          </div>
        </div>

        <div id="sec-int-0" style={{ scrollMarginTop: 72 }}><SecInferencia /></div>
        <div id="sec-int-1" style={{ scrollMarginTop: 72 }}><SecErros /></div>
        <div id="sec-int-2" style={{ scrollMarginTop: 72 }}><SecGeneros /></div>
        <div id="sec-int-3" style={{ scrollMarginTop: 72 }}><SecTipologia /></div>
        <div id="sec-int-4" style={{ scrollMarginTop: 72 }}><SecIdeias /></div>
        <div id="sec-int-5" style={{ scrollMarginTop: 72 }}><SecCitacao /></div>
        <div id="sec-int-6" style={{ scrollMarginTop: 72 }}><SecVariacao /></div>
        <div id="sec-int-7" style={{ scrollMarginTop: 72 }}><SecCoesaoCoerencia /></div>
        <div id="sec-int-8" style={{ scrollMarginTop: 72 }}><SecQuiz /></div>
        <div id="sec-int-9" style={{ scrollMarginTop: 72 }}><SecResumo onHome={onHome} onNextLesson={onNextLesson} /></div>
      </main>
    </div>
  );
}

function LessonPage({ modulo, area, onHome, onClarityLab, onUpdateProgress, catalog, onOpenLesson }) {
  // Find next lesson in the catalog
  const goToNextLesson = () => {
    if (!catalog) { onHome(); return; }
    const allModulos = catalog.areas.flatMap(a => a.modulos.map(m => ({ area: a, modulo: m })));
    const currentIdx = allModulos.findIndex(x => x.modulo.slug === modulo.slug);
    if (currentIdx >= 0 && currentIdx < allModulos.length - 1) {
      const next = allModulos[currentIdx + 1];
      onOpenLesson({ area: next.area, modulo: next.modulo });
    } else {
      onHome(); // Last lesson, go home
    }
  };

  const sharedProps = { modulo, area, onHome, onClarityLab, onUpdateProgress, onNextLesson: goToNextLesson };

  if (area.slug === "fonologia") return <LessonFonologia {...sharedProps} />;
  if (area.slug === "formacao") return <LessonFormacao {...sharedProps} />;
  if (area.slug === "classes") return <LessonClasses {...sharedProps} />;
  if (area.slug === "interpretacao") return <LessonInterpretacao {...sharedProps} />;
  if (area.slug === "sintaxe") return <LessonSintaxe {...sharedProps} />;
  if (area.slug === "ortografia") return <LessonOrtografia {...sharedProps} />;

  return (
    <div style={{ padding: 100, textAlign: "center", color: "#4B5563" }}>
      <h2 style={{ color: "#111827", marginBottom: 12 }}>Aula em desenvolvimento...</h2>
      <p>O conteúdo interativo para <strong>{area.title}</strong> está sendo preparado.</p>
      <button onClick={onHome} style={{ marginTop: 24, padding: "10px 24px", background: "#C0392B", border: "none", color: "#111827", cursor: "pointer", borderRadius: 6, fontWeight: 700 }}>Voltar à Home</button>
    </div>
  );
}


/* ══════════════════════════════════════════════════
   STUDY TOOLS
══════════════════════════════════════════════════ */
function PomodoroTool({ session, focoState }) {
  const FOCUS_DURATION = 25 * 60;
  const BREAK_DURATION = 5 * 60;
  const LONG_BREAK = 15 * 60;
  const SUBJECTS = ["Interpretação de Texto", "Coesão e Coerência", "Fonologia", "Classes de Palavras", "Sintaxe", "Crase e Pontuação", "Banco de Questões", "Revisão Geral"];

  // Use global state from App
  const { phase, setPhase, timeLeft, setTimeLeft, isRunning, setIsRunning, cycles, setCycles,
    subject, setSubject, todaySessions, setTodaySessions, totalMinutes, setTotalMinutes,
    achievementToast, setAchievementToast, showToastClose, setShowToastClose,
    unlockedBadges, setUnlockedBadges,
    startSession: globalStartSession, startBreak, reset, togglePause, fmt
  } = focoState;

  const phaseDuration = phase === "break" ? (cycles % 4 === 0 ? LONG_BREAK : BREAK_DURATION) : FOCUS_DURATION;
  const progress = 1 - timeLeft / phaseDuration;

  /* ── Achievements ── */
  const ACHIEVEMENTS = [
    { id: "pe_na_estrada", icon: Footprints, title: "Pé na Estrada", desc: "10 min de foco total", target: 10, color: "#5eead4", glowColor: "rgba(94,234,212,0.5)" },
    { id: "mestre_pomodoro", icon: Timer, title: "Mestre Pomodoro", desc: "25 min de foco total", target: 25, color: "#10B981", glowColor: "rgba(16,185,129,0.5)" },
    { id: "blindado", icon: ShieldCheck, title: "Blindado", desc: "50 min de foco total", target: 50, color: "#94a3b8", glowColor: "rgba(148,163,184,0.5)" },
    { id: "elite_topado", icon: Crown, title: "Elite AURA", desc: "100 min de foco total", target: 100, color: "#10B981", glowColor: "rgba(16,185,129,0.6)" },
  ];

  const startSession = () => globalStartSession(subject);

  /* ── Focus Level ── */
  const LEVELS = [
    { level: 1, min: 0, max: 100, title: "Iniciante", color: "#71717a" },
    { level: 2, min: 101, max: 400, title: "Focado", color: "#10b981" },
    { level: 3, min: 401, max: 1000, title: "Hiperfocado", color: "#06b6d4" },
    { level: 4, min: 1001, max: Infinity, title: "Mestre AURA", color: "#10B981" },
  ];
  const currentLevel = LEVELS.find(l => totalMinutes >= l.min && totalMinutes <= l.max) || LEVELS[0];
  const levelProgress = currentLevel.max === Infinity ? 1 : Math.min(1, (totalMinutes - currentLevel.min) / (currentLevel.max - currentLevel.min));

  /* ── Daily Challenges ── */
  const CHALLENGES = [
    { id: "inabalavel", icon: Shield, title: "Foco Inabalável", desc: "3 sessões sem pausar", target: 3, getCurrent: () => todaySessions },
    { id: "maratonista", icon: Trophy, title: "Maratonista", desc: "75 min de foco hoje", target: 75, getCurrent: () => Math.min(75, todaySessions * 25) },
    { id: "estrela", icon: Star, title: "Estrela do Dia", desc: "5 ciclos completos", target: 5, getCurrent: () => cycles },
  ];

  /* SVG ring */
  const R = 110, C = 2 * Math.PI * R;
  const pulseFilter = isRunning && phase === "active"
    ? "drop-shadow(0 0 10px rgba(16,185,129,0.5)) drop-shadow(0 0 20px rgba(16,185,129,0.2))"
    : "drop-shadow(0 0 6px rgba(16,185,129,0.5))";
  const ring = (
    <svg width="280" height="280" style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
      <circle cx="140" cy="140" r={R} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
      <circle cx="140" cy="140" r={R} fill="none" stroke={ACCENT} strokeWidth="1.5"
        strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s ease", filter: pulseFilter }}
      />
    </svg>
  );

  /* ── CSS Animations ── */
  const focoStyles = `
    @keyframes challengeGlow {
      0% { box-shadow: 0 0 0px rgba(16,185,129,0); }
      50% { box-shadow: 0 0 20px rgba(16,185,129,0.5), 0 0 40px rgba(16,185,129,0.2); }
      100% { box-shadow: 0 0 0px rgba(16,185,129,0); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes hexPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes particleFloat {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      20% { opacity: 1; }
      100% { transform: translateY(-60px) translateX(20px); opacity: 0; }
    }
    @keyframes toastSlide {
      from { opacity: 0; transform: translateY(20px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes ringPulse {
      0%, 100% { filter: drop-shadow(0 0 10px rgba(16,185,129,0.5)); }
      50% { filter: drop-shadow(0 0 20px rgba(16,185,129,0.7)) drop-shadow(0 0 30px rgba(16,185,129,0.3)); }
    }
    @keyframes breathe { 0%,100%{opacity:0.15} 50%{opacity:0.28} }
    @keyframes fadeInUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  `;

  /* ── Hexagon Badge Component ── */
  const HexBadge = ({ achievement, unlocked }) => {
    const AIcon = achievement.icon;
    return (
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        opacity: unlocked ? 1 : 0.2,
        filter: unlocked ? "none" : "blur(1px)",
        transition: "all 0.5s ease",
      }}>
        <div style={{
          width: 64, height: 72, position: "relative",
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: unlocked ? "hexPulse 3s ease-in-out infinite" : "none",
        }}>
          {/* Hexagon SVG */}
          <svg width="64" height="72" viewBox="0 0 64 72" style={{ position: "absolute", top: 0, left: 0 }}>
            <defs>
              <linearGradient id={`hex-grad-${achievement.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={unlocked ? achievement.color : "#333"} stopOpacity={unlocked ? 0.3 : 0.1} />
                <stop offset="100%" stopColor={unlocked ? achievement.color : "#222"} stopOpacity={unlocked ? 0.1 : 0.05} />
              </linearGradient>
              {unlocked && (
                <linearGradient id={`hex-border-${achievement.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={achievement.color} />
                  <stop offset="50%" stopColor={ACCENT} />
                  <stop offset="100%" stopColor={achievement.color} />
                </linearGradient>
              )}
            </defs>
            <polygon
              points="32,2 60,18 60,54 32,70 4,54 4,18"
              fill={`url(#hex-grad-${achievement.id})`}
              stroke={unlocked ? `url(#hex-border-${achievement.id})` : "#333"}
              strokeWidth={unlocked ? "2" : "1"}
              style={{
                filter: unlocked ? `drop-shadow(0 0 8px ${achievement.glowColor})` : "none",
                transition: "all 0.5s ease",
              }}
            />
          </svg>
          <AIcon size={22} color={unlocked ? achievement.color : "#444"} strokeWidth={1.5} style={{ position: "relative", zIndex: 1 }} />
        </div>
        <p style={{
          fontSize: 10, fontWeight: 700, textAlign: "center", margin: 0,
          color: unlocked ? "#fff" : "#333",
          letterSpacing: "0.03em",
        }}>{achievement.title}</p>
        <p style={{ fontSize: 9, color: unlocked ? "#555" : "#222", margin: 0, textAlign: "center" }}>{achievement.desc}</p>
      </div>
    );
  };

  /* ── Achievement Toast ── */
  const AchievementToast = () => {
    if (!achievementToast) return null;
    const AIcon = achievementToast.icon;
    const particles = Array.from({ length: 12 }, (_, i) => i);
    return (
      <div style={{
        position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)", zIndex: 9999,
        animation: "toastSlide 0.5s ease-out",
      }}>
        <div style={{
          padding: "20px 28px", borderRadius: 14, minWidth: 300,
          background: "rgba(9,9,11,0.95)", backdropFilter: "blur(20px)",
          border: `1px solid ${achievementToast.color}40`,
          boxShadow: `0 0 30px ${achievementToast.glowColor}, 0 20px 60px rgba(0,0,0,0.5)`,
          position: "relative", overflow: "hidden",
        }}>
          {/* Particle background */}
          {particles.map(i => (
            <div key={i} style={{
              position: "absolute",
              width: 3, height: 3, borderRadius: "50%",
              background: achievementToast.color,
              opacity: 0.6,
              left: `${Math.random() * 100}%`,
              bottom: 0,
              animation: `particleFloat ${1.5 + Math.random() * 2}s ease-out ${Math.random() * 1}s infinite`,
            }} />
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative", zIndex: 1 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: `${achievementToast.color}20`,
              border: `1px solid ${achievementToast.color}40`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 15px ${achievementToast.glowColor}`,
            }}>
              <AIcon size={22} color={achievementToast.color} strokeWidth={1.5} />
            </div>
            <div>
              <p style={{ fontSize: 9, color: "#666", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>Conquista Desbloqueada!</p>
              <p style={{ fontSize: 15, fontWeight: 800, color: achievementToast.color, margin: 0 }}>{achievementToast.title}</p>
              <p style={{ fontSize: 11, color: "#555", margin: "2px 0 0" }}>{achievementToast.desc}</p>
            </div>
          </div>
          {showToastClose && (
            <button onClick={() => setAchievementToast(null)} style={{
              position: "absolute", top: 8, right: 8, background: "none", border: "none",
              color: "#555", cursor: "pointer", padding: 4,
              animation: "fadeInUp 0.3s ease-out",
            }}>
              <X size={14} />
            </button>
          )}
        </div>
      </div>
    );
  };

  /* ── SETUP SCREEN ──────────────────────────── */
  if (phase === "setup") return (
    <div className="focus-setup-container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 24px", fontFamily: "inherit" }}>
      <style>{focoStyles}</style>
      <AchievementToast />
      <div style={{ maxWidth: 520, width: "100%" }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Protocolo de Foco</p>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: 10, textTransform: "uppercase", background: "linear-gradient(135deg, #10B981 0%, #ffffff 60%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Sessão de Estudo</h1>
        <p style={{ fontSize: 14, color: "#444", marginBottom: 44, lineHeight: 1.6 }}>
          Defina o foco antes de iniciar. Sessões com intenção definida produzem maior retenção.
        </p>

        {/* Subject selector */}
        <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Foco da sessão</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 44 }}>
          {SUBJECTS.map(s => (
            <button key={s} onClick={() => setSubject(s)} style={{
              padding: "10px 14px", background: subject === s ? `${ACCENT}18` : "transparent",
              border: `1px solid ${subject === s ? ACCENT : BORDER}`, borderRadius: 6,
              color: subject === s ? "#fff" : "#555", fontSize: 12, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", textAlign: "left",
              letterSpacing: "0.01em", transition: "all 0.15s",
            }}>{s}</button>
          ))}
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 40 }}>
          {[
            { label: "Sessões Hoje", val: todaySessions },
            { label: "Minutos de Foco", val: totalMinutes },
            { label: "Ciclos Totais", val: cycles },
          ].map(m => (
            <div key={m.label} style={{ padding: "14px 16px", background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER}`, borderRadius: 7 }}>
              <p style={{ fontSize: 10, color: "#444", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", margin: "0 0 6px" }}>{m.label}</p>
              <p style={{ fontSize: 22, fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1 }}>{m.val}</p>
            </div>
          ))}
        </div>

        <button onClick={startSession} style={{
          width: "100%", padding: "16px 0", background: ACCENT, border: "none", borderRadius: 6,
          color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          letterSpacing: "0.04em", transition: "opacity 0.15s",
          boxShadow: "0 0 20px rgba(16,185,129,0.3)",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >COMEÇAR SESSÃO</button>

        {/* ── Achievements (Hexagon Badges) ── */}
        <div style={{ marginTop: 48 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Conquistas</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {ACHIEVEMENTS.map(ach => (
              <HexBadge key={ach.id} achievement={ach} unlocked={unlockedBadges.includes(ach.id)} />
            ))}
          </div>
        </div>

        {/* ── Daily Challenges ── */}
        <div style={{ marginTop: 40 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Desafios Diários</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {CHALLENGES.map(ch => {
              const current = ch.getCurrent();
              const prog = Math.min(1, current / ch.target);
              const completed = prog >= 1;
              const CIcon = ch.icon;
              return (
                <div key={ch.id} style={{
                  padding: "16px 14px", borderRadius: 10,
                  background: completed ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${completed ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)"}`,
                  backdropFilter: "blur(12px)",
                  transition: "all 0.3s ease",
                  animation: completed ? "challengeGlow 2s ease-out" : "none",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 6,
                      background: completed ? "rgba(16,185,129,0.15)" : "rgba(113,113,122,0.15)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <CIcon size={14} color={completed ? "#10B981" : "#71717a"} strokeWidth={2} />
                    </div>
                  </div>
                  <p style={{ fontSize: 12, fontWeight: 700, color: completed ? "#10B981" : "#fff", margin: "0 0 4px", lineHeight: 1.2 }}>{ch.title}</p>
                  <p style={{ fontSize: 10, color: "#555", margin: "0 0 10px" }}>{ch.desc}</p>
                  <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                    <div style={{
                      height: "100%", borderRadius: 2, width: `${prog * 100}%`,
                      background: completed ? "#10B981" : "rgba(113,113,122,0.5)",
                      transition: "width 0.5s ease",
                    }} />
                  </div>
                  <p style={{ fontSize: 9, color: "#444", marginTop: 6, textAlign: "right" }}>{current}/{ch.target}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Focus Levels (Shimmer Rank) ── */}
        <div style={{ marginTop: 40 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Nível de Foco</p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: `${currentLevel.color}20`,
              border: `1px solid ${currentLevel.color}40`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 12px ${currentLevel.color}30`,
            }}>
              <GraduationCap size={18} color={currentLevel.color} strokeWidth={1.5} />
            </div>
            <div>
              <p style={{
                fontSize: 16, fontWeight: 800, margin: 0,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                background: `linear-gradient(90deg, ${currentLevel.color}, #fff, ${currentLevel.color})`,
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 3s linear infinite",
              }}>{currentLevel.title}</p>
              <p style={{ fontSize: 10, color: "#555", margin: 0 }}>Nível {currentLevel.level} • {totalMinutes} min acumulados</p>
            </div>
          </div>
          {currentLevel.max !== Infinity && (
            <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.04)", overflow: "hidden", marginBottom: 20 }}>
              <div style={{ height: "100%", borderRadius: 2, width: `${levelProgress * 100}%`, background: `linear-gradient(90deg, ${currentLevel.color}, ${ACCENT})`, transition: "width 0.5s ease" }} />
            </div>
          )}
          <div style={{ borderRadius: 8, overflow: "hidden", border: `1px solid ${BORDER}` }}>
            {LEVELS.map((l, i) => {
              const isCurrent = l.level === currentLevel.level;
              return (
                <div key={l.level} style={{
                  display: "grid", gridTemplateColumns: "40px 1fr auto", alignItems: "center",
                  padding: "10px 14px",
                  background: isCurrent ? `${l.color}10` : "transparent",
                  borderBottom: i < LEVELS.length - 1 ? `1px solid ${BORDER}` : "none",
                }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: l.color }}>{l.level}</span>
                  <span style={{ fontSize: 12, fontWeight: isCurrent ? 700 : 500, color: isCurrent ? "#fff" : "#555" }}>{l.title}</span>
                  <span style={{ fontSize: 10, color: "#444" }}>{l.max === Infinity ? "1000+" : `${l.min}–${l.max}`} min</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  /* ── SESSION COMPLETE ──────────────────────── */
  if (phase === "done") return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit", padding: 40 }}>
      <style>{focoStyles}</style>
      <AchievementToast />
      <div style={{ maxWidth: 440, width: "100%", textAlign: "center" }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Sessão concluída</p>
        <p style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>{subject}</p>
        <div style={{ fontSize: "clamp(52px, 8vw, 72px)", fontWeight: 900, color: "#fff", lineHeight: 1, marginBottom: 8 }}>25<span style={{ fontSize: "45%", color: "#444" }}>min</span></div>
        <p style={{ fontSize: 13, color: "#555", marginBottom: 44 }}>de foco ininterrupto</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={startBreak} style={{ padding: "13px 28px", background: "rgba(255,255,255,0.05)", border: `1px solid ${BORDER}`, borderRadius: 6, color: "#aaa", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}>
            PAUSA ({cycles % 4 === 0 ? "15" : "5"} MIN)
          </button>
          <button onClick={startSession} style={{ padding: "13px 28px", background: ACCENT, border: "none", borderRadius: 6, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em", boxShadow: "0 0 15px rgba(16,185,129,0.3)" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >NOVA SESSÃO</button>
        </div>
        <button onClick={reset} style={{ background: "none", border: "none", color: "#333", fontSize: 12, cursor: "pointer", marginTop: 24, fontFamily: "inherit", letterSpacing: "0.04em" }}>
          ENCERRAR
        </button>
      </div>
    </div>
  );

  /* ── ACTIVE / BREAK TIMER (IMMERSIVE) ──────── */
  const isFocus = phase === "active";
  const breatheAnim = isRunning && isFocus ? "breathe 4s ease-in-out infinite" : "none";

  return (
    <div className="focus-active-container" style={{ flex: 1, minHeight: "80vh", background: BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "inherit", position: "relative" }}>
      <style>{focoStyles}</style>
      <AchievementToast />

      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 40% 40% at 50% 50%, ${ACCENT}08 0%, transparent 70%)`, animation: breatheAnim, pointerEvents: "none" }} />

      <div style={{ position: "absolute", top: 28, left: 0, right: 0, textAlign: "center" }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "#333", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>
          {isFocus ? "Protocolo de Foco" : "Intervalo"}
        </p>
        <p style={{ fontSize: 12, color: "#3a3a3a", margin: 0 }}>{subject}</p>
      </div>

      <div className="focus-timer-container" style={{
        position: "relative", width: 280, height: 280, marginBottom: 48,
        animation: isRunning && isFocus ? "ringPulse 2s ease-in-out infinite" : "none",
      }}>
        {ring}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 56, fontWeight: 900, color: "#fff", letterSpacing: "-2px", fontVariantNumeric: "tabular-nums" }}>
            {fmt(timeLeft)}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={togglePause}
          style={{ padding: "14px 44px", background: isFocus ? ACCENT : "rgba(255,255,255,0.06)", border: `1px solid ${isFocus ? ACCENT : BORDER}`, borderRadius: 6, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.06em", transition: "opacity 0.15s", boxShadow: isFocus ? "0 0 15px rgba(16,185,129,0.3)" : "none" }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          {isRunning ? "PAUSAR" : "CONTINUAR"}
        </button>
        <button onClick={reset} title="Encerrar"
          style={{ width: 44, height: 44, background: "none", border: `1px solid ${BORDER}`, borderRadius: 6, color: "#444", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = BORDER}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.85" /></svg>
        </button>
      </div>

      <p style={{ position: "absolute", bottom: 32, fontSize: 11, color: "#2a2a2a", letterSpacing: "0.06em" }}>
        CICLO {cycles + 1}
      </p>
    </div>
  );
}



function FlashcardsTool({ catalog }) {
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

  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem("ifrn_memory_cards");
    return saved ? JSON.parse(saved) : SEED_CARDS;
  });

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

  useEffect(() => {
    localStorage.setItem("ifrn_memory_cards", JSON.stringify(cards));
  }, [cards]);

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

  const evaluate = (result) => {
    const card = sessionCards[sessionIdx];
    setCards(prev => prev.map(c => c.id === card.id ? { ...c, difficulty: result } : c));
    setSessionResults(prev => ({ ...prev, [result]: prev[result] + 1 }));
    const next = sessionIdx + 1;
    if (next >= sessionCards.length) {
      setMode("complete");
    } else {
      setRevealed(false);
      setTimeout(() => setSessionIdx(next), 180);
    }
  };

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    setCards(prev => [...prev, { id: Date.now(), topic: newTopic, front: newFront.trim(), back: newBack.trim(), difficulty: null }]);
    setNewFront(""); setNewBack(""); setShowAdd(false);
  };

  /* ── IMMERSIVE TRAINING MODE ───────────────────── */
  if (mode === "training") {
    const card = sessionCards[sessionIdx];
    const progress = sessionIdx / sessionCards.length;
    return (
      <div className="flashcard-immersive" style={{ position: "fixed", inset: 0, background: BG, zIndex: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
        {/* Top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
          <div style={{ height: 2, background: `rgba(255,255,255,0.05)` }}>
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
          <div style={{
            minHeight: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            padding: "48px 40px", textAlign: "center",
          }}>
            {!revealed ? (
              <p style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700, color: "#fff", lineHeight: 1.45, letterSpacing: "-0.01em", margin: 0 }}>
                {card.front}
              </p>
            ) : (
              <div style={{ animation: "fadeInUp 0.2s ease" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Resposta</p>
                <p style={{ fontSize: "clamp(16px, 2.5vw, 22px)", fontWeight: 500, color: "#e0e0e0", lineHeight: 1.6, margin: 0 }}>
                  {card.back}
                </p>
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0 0 32px" }} />

          {/* Actions */}
          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              style={{ width: "100%", padding: "16px 0", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: "#aaa", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em", transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#aaa"; }}
            >
              MOSTRAR RESPOSTA
            </button>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { key: "errei", label: "ERREI", bg: "rgba(192,57,43,0.12)", border: "rgba(192,57,43,0.3)", color: "#C0392B" },
                { key: "dificil", label: "DIFÍCIL", bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.1)", color: "#888" },
                { key: "acertei", label: "ACERTEI", bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.15)", color: "#ccc" },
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
          <div style={{ fontSize: "clamp(56px, 8vw, 80px)", fontWeight: 900, color: "#fff", lineHeight: 1, marginBottom: 8 }}>{pct}<span style={{ fontSize: "40%", color: "#555" }}>%</span></div>
          <p style={{ fontSize: 13, color: "#555", marginBottom: 40 }}>taxa de acerto nesta sessão</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 40 }}>
            {[
              { label: "ACERTEI", val: sessionResults.acertei, color: "#fff" },
              { label: "DIFÍCIL", val: sessionResults.dificil, color: "#555" },
              { label: "ERREI", val: sessionResults.errei, color: RED },
            ].map(s => (
              <div key={s.label} style={{ padding: "16px 12px", background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: 8 }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: s.color, marginBottom: 4 }}>{s.val}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.08em" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              onClick={startTraining}
              style={{ padding: "13px 32px", background: RED, border: "none", borderRadius: 6, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >REPETIR ERROS</button>
            <button
              onClick={() => setMode("dashboard")}
              style={{ padding: "13px 32px", background: "transparent", border: `1px solid ${BORDER}`, borderRadius: 6, color: "#666", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
            >VER PAINEL</button>
          </div>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ─────────────────────────────────── */
  return (
    <div style={{ flex: 1, maxWidth: 900, margin: "0 auto", padding: "52px 40px 100px", width: "100%" }}>

      {/* Header */}
      <div style={{ marginBottom: 52 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Laboratório de Revisão</p>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", marginBottom: 8, textTransform: "uppercase" }}>Treino de Hoje</h1>
        <p style={{ fontSize: 14, color: "#444", marginBottom: 36 }}>
          {dueToday.length} itens para revisar &middot; estimativa {estMinutes} min
        </p>
        <button
          onClick={dueToday.length > 0 ? startTraining : undefined}
          disabled={dueToday.length === 0}
          style={{ padding: "14px 36px", background: dueToday.length > 0 ? RED : "rgba(255,255,255,0.05)", border: "none", borderRadius: 6, color: dueToday.length > 0 ? "#fff" : "#333", fontSize: 14, fontWeight: 700, cursor: dueToday.length > 0 ? "pointer" : "default", fontFamily: "inherit", letterSpacing: "0.04em", transition: "opacity 0.15s" }}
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
          <div key={s.label} style={{ padding: "20px 20px 18px", background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER}`, borderRadius: 8 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 10px" }}>{s.label}</p>
            <p style={{ fontSize: s.small ? 16 : 28, fontWeight: 900, color: "#fff", margin: "0 0 4px", lineHeight: 1.2 }}>{s.val}</p>
            <p style={{ fontSize: 11, color: "#444", margin: 0 }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: `rgba(255,255,255,0.04)`, marginBottom: 40 }} />

      {/* Topic breakdown */}
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Desempenho por Tema</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {topicStats.map(ts => (
            <div key={ts.topic} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 12, color: "#555", width: 120, flexShrink: 0 }}>{ts.topic}</span>
              <div style={{ flex: 1, height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 99 }}>
                <div style={{ height: "100%", width: `${ts.rate}%`, background: ts.rate > 60 ? "#fff" : RED, borderRadius: 99, opacity: ts.rate > 60 ? 0.6 : 0.9, transition: "width 0.4s ease" }} />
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
            style={{ background: "none", border: `1px solid ${BORDER}`, borderRadius: 4, color: "#555", fontSize: 11, fontWeight: 600, padding: "5px 14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
          >{showAdd ? "CANCELAR" : "NOVO ITEM"}</button>
        </div>

        {showAdd && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "fadeInUp 0.2s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input value={newFront} onChange={e => setNewFront(e.target.value)} placeholder="Pergunta"
                style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#fff", fontSize: 13, outline: "none", fontFamily: "inherit" }} />
              <select value={newTopic} onChange={e => setNewTopic(e.target.value)}
                style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#fff", fontSize: 13, outline: "none", fontFamily: "inherit" }}>
                {["Interpretação", "Coesão", "Fonologia", "Classes", "Acentuação", "Ortografia"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <textarea value={newBack} onChange={e => setNewBack(e.target.value)} placeholder="Resposta" rows={3}
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}`, borderRadius: 6, padding: "12px 14px", color: "#fff", fontSize: 13, outline: "none", fontFamily: "inherit", resize: "none" }} />
            <button onClick={addCard}
              style={{ alignSelf: "flex-end", padding: "11px 28px", background: RED, border: "none", borderRadius: 6, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}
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

function CorretorTopadoPage() {
  const [texto, setTexto] = useState("");
  const [modalidade, setModalidade] = useState("dissertativo-argumentativo");
  const [correcao, setCorrecao] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagemBase64, setImagemBase64] = useState(null);
  const [imagemPreview, setImagemPreview] = useState(null);
  const [inputMode, setInputMode] = useState("texto"); // "texto" or "foto"
  const resultRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Selecione um arquivo de imagem (JPG, PNG, etc.).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("A imagem deve ter no máximo 10MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagemBase64(ev.target.result);
      setImagemPreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagemBase64(null);
    setImagemPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const modalidades = [
    { value: "dissertativo-argumentativo", label: "Dissertativo-Argumentativo", desc: "Modelo ENEM / IFRN", icon: FileText },
    { value: "carta-argumentativa", label: "Carta Argumentativa", desc: "Com interlocutor definido", icon: PenLine },
    { value: "artigo-opiniao", label: "Artigo de Opinião", desc: "Defesa de ponto de vista", icon: Quote },
    { value: "texto-livre", label: "Texto Livre", desc: "Correção geral", icon: Layers },
  ];

  // Mini cosmic background for corretor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let w, h;
    const particles = [];
    const COUNT = 50;
    const SYMS = ["✍", "📝", "A", "B", "C", "?", "!", ".", "→", "✓"];
    function resize() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
    function init() {
      resize(); particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.1 - 0.02,
          size: Math.random() * 1.5 + 0.5, opacity: Math.random() * 0.06 + 0.01,
          type: Math.random() > 0.6 ? "symbol" : "dot",
          symbol: SYMS[Math.floor(Math.random() * SYMS.length)],
        });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        ctx.globalAlpha = p.opacity;
        if (p.type === "dot") {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(16,185,129,0.5)"; ctx.fill();
        } else {
          ctx.fillStyle = "rgba(16,185,129,0.4)";
          ctx.font = `${p.size * 6}px 'Plus Jakarta Sans', monospace`;
          ctx.fillText(p.symbol, p.x, p.y);
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }
    init(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  const corrigir = async () => {
    const hasText = texto.trim().length >= 20;
    const hasImage = !!imagemBase64;

    if (!hasText && !hasImage) {
      setError(inputMode === "foto" ? "Envie uma foto da redação para corrigir." : "Escreva pelo menos 20 caracteres para corrigir.");
      return;
    }
    setError("");
    setCorrecao("");
    setLoading(true);

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/corrigir-texto`;
      const payload = {};
      if (hasText) payload.texto = texto;
      if (hasImage) payload.imagem = imagemBase64;
      payload.modalidade = modalidade;

      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Erro ao corrigir texto.");
      }

      if (!resp.body) throw new Error("Sem resposta do servidor.");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIdx;
        while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIdx);
          buffer = buffer.slice(newlineIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              setCorrecao(fullText);
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      // flush remaining
      if (buffer.trim()) {
        for (let raw of buffer.split("\n")) {
          if (!raw) continue;
          if (raw.endsWith("\r")) raw = raw.slice(0, -1);
          if (!raw.startsWith("data: ")) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === "[DONE]") continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              setCorrecao(fullText);
            }
          } catch {}
        }
      }

      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
    } catch (e) {
      setError(e.message || "Erro desconhecido.");
    } finally {
      setLoading(false);
    }
  };

  const charCount = texto.length;
  const wordCount = texto.trim() ? texto.trim().split(/\s+/).length : 0;
  const lineCount = texto ? texto.split("\n").length : 0;

  const criterios = [
    { label: "Estrutura", icon: Layers, desc: "Introdução, desenvolvimento e conclusão" },
    { label: "Organização Linguística", icon: Type, desc: "Ortografia, pontuação, concordância" },
    { label: "Coesão", icon: Link2, desc: "Conectivos e encadeamento textual" },
    { label: "Coerência", icon: Compass, desc: "Consistência lógica das ideias" },
    { label: "Argumentação", icon: Target, desc: "Tese, argumentos e justificativas" },
  ];

  return (
    <div style={{ flex: 1, position: "relative", minHeight: "100vh" }}>
      {/* Animated background canvas */}
      <canvas ref={canvasRef} style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, padding: "clamp(16px, 4vw, 48px)", maxWidth: 960, margin: "0 auto", width: "100%" }}>

        {/* ── Hero Header with Glassmorphism ── */}
        <div className="corretor-hero" style={{
          padding: "clamp(24px, 4vw, 40px)", borderRadius: 20, marginBottom: 32,
          background: "rgba(24,24,27,0.4)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(16,185,129,0.15)",
          boxShadow: "0 0 60px rgba(16,185,129,0.06), 0 8px 32px rgba(0,0,0,0.3)",
          position: "relative", overflow: "hidden",
        }}>
          {/* Emerald glow orb */}
          <div style={{
            position: "absolute", top: -60, right: -60, width: 200, height: 200,
            background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12, position: "relative" }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "linear-gradient(135deg, #10B981, #0D9488)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(16,185,129,0.3)",
              filter: "drop-shadow(0 0 8px rgba(16,185,129,0.4))",
            }}>
              <PenTool size={24} color="#fff" />
            </div>
            <div>
              <h1 style={{
                fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 900, margin: 0,
                background: "linear-gradient(135deg, #10B981, #fff 80%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                letterSpacing: "-0.03em",
              }}>
                Corretor AURA IA
              </h1>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", margin: 0, fontWeight: 500 }}>
                IA corretora especialista no padrão IFRN • 5 critérios oficiais • Nota de 0 a 100
              </p>
            </div>
          </div>

          {/* Criteria chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {criterios.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "6px 12px", borderRadius: 20,
                  background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)",
                  fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 600,
                }}>
                  <Icon size={12} style={{ color: "#10B981", filter: "drop-shadow(0 0 4px #10B981)" }} />
                  {c.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Modalidade selector — Glass cards ── */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.4)", marginBottom: 10, display: "block", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Modalidade textual
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
            {modalidades.map(m => {
              const active = modalidade === m.value;
              const Icon = m.icon;
              return (
                <button key={m.value} onClick={() => setModalidade(m.value)} style={{
                  padding: "14px 16px", borderRadius: 14, cursor: "pointer", textAlign: "left",
                  transition: "all 0.2s ease",
                  background: active ? "rgba(16,185,129,0.1)" : "rgba(24,24,27,0.4)",
                  backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                  border: active ? "1.5px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: active ? "0 0 20px rgba(16,185,129,0.1)" : "none",
                  borderBottom: `2px solid ${active ? "#10B981" : "transparent"}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <Icon size={14} style={{ color: active ? "#10B981" : "#666", filter: active ? "drop-shadow(0 0 6px #10B981)" : "none" }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: active ? "#fff" : "#aaa" }}>{m.label}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#666", paddingLeft: 22 }}>{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Input Mode Toggle ── */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {[
            { key: "texto", label: "Digitar texto", icon: PenLine },
            { key: "foto", label: "Enviar foto", icon: Camera },
          ].map(m => {
            const active = inputMode === m.key;
            const Icon = m.icon;
            return (
              <button key={m.key} onClick={() => setInputMode(m.key)} style={{
                padding: "10px 20px", borderRadius: 12, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8,
                background: active ? "rgba(16,185,129,0.12)" : "rgba(24,24,27,0.4)",
                border: active ? "1.5px solid rgba(16,185,129,0.35)" : "1px solid rgba(255,255,255,0.06)",
                color: active ? "#fff" : "#888", fontSize: 13, fontWeight: 600,
                transition: "all 0.2s",
              }}>
                <Icon size={15} style={{ color: active ? "#10B981" : "#666" }} />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* ── Textarea — Glass container (text mode) ── */}
        {inputMode === "texto" && (
          <div style={{
            position: "relative", marginBottom: 8, borderRadius: 16, overflow: "hidden",
            background: "rgba(24,24,27,0.5)", backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
          }}>
            <textarea
              value={texto}
              onChange={e => setTexto(e.target.value)}
              placeholder="Cole ou escreva seu texto aqui para correção..."
              style={{
                width: "100%", minHeight: 280, padding: "20px 20px 40px", borderRadius: 0,
                background: "transparent", border: "none", color: "#fff",
                fontSize: 15, lineHeight: 1.75, fontFamily: "'Plus Jakarta Sans', sans-serif",
                resize: "vertical", outline: "none",
              }}
            />
            <div style={{
              position: "absolute", bottom: 0, left: "10%", right: "10%", height: 2,
              background: "linear-gradient(90deg, transparent, #10B981, transparent)",
              opacity: texto.length > 0 ? 0.6 : 0.15, transition: "opacity 0.3s",
            }} />
          </div>
        )}

        {/* ── Image Upload (foto mode) ── */}
        {inputMode === "foto" && (
          <div style={{ marginBottom: 12 }}>
            {/* Aviso de legibilidade */}
            <div style={{
              padding: "12px 16px", borderRadius: 12, marginBottom: 14,
              background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)",
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <AlertTriangle size={16} style={{ color: "#F59E0B", flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                <strong style={{ color: "#F59E0B" }}>Dica importante:</strong> Certifique-se de que a letra está legível para garantir uma melhor correção da IA. De todo modo, <strong style={{ color: "#fff" }}>digitando o texto no modo "Digitar texto"</strong> você garantirá uma correção mais precisa.
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />

            {!imagemPreview ? (
              <button onClick={() => fileInputRef.current?.click()} style={{
                width: "100%", minHeight: 260, borderRadius: 16,
                background: "rgba(24,24,27,0.5)", backdropFilter: "blur(16px)",
                border: "2px dashed rgba(16,185,129,0.25)", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 12, transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(16,185,129,0.25)"}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: 16,
                  background: "rgba(16,185,129,0.08)", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Camera size={28} style={{ color: "#10B981", filter: "drop-shadow(0 0 8px #10B981)" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: 0 }}>
                    Tire uma foto ou selecione uma imagem
                  </p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: "6px 0 0" }}>
                    JPG, PNG • Máximo 10MB
                  </p>
                </div>
              </button>
            ) : (
              <div style={{
                borderRadius: 16, overflow: "hidden", position: "relative",
                background: "rgba(24,24,27,0.5)", border: "1px solid rgba(16,185,129,0.2)",
              }}>
                <img src={imagemPreview} alt="Redação" style={{
                  width: "100%", maxHeight: 400, objectFit: "contain",
                  display: "block", margin: "0 auto", padding: 12,
                }} />
                <div style={{
                  position: "absolute", top: 12, right: 12, display: "flex", gap: 8,
                }}>
                  <button onClick={() => fileInputRef.current?.click()} style={{
                    padding: "8px 14px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", color: "#fff",
                    fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <Upload size={13} /> Trocar
                  </button>
                  <button onClick={removeImage} style={{
                    padding: "8px 10px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "rgba(192,57,43,0.7)", backdropFilter: "blur(8px)", color: "#fff",
                    display: "flex", alignItems: "center",
                  }}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div style={{
                  padding: "10px 16px", background: "rgba(16,185,129,0.06)",
                  borderTop: "1px solid rgba(16,185,129,0.1)",
                  fontSize: 12, color: "rgba(255,255,255,0.5)", display: "flex", alignItems: "center", gap: 6,
                }}>
                  <CheckCircle size={13} color="#10B981" /> Imagem carregada — a IA vai transcrever e corrigir o texto
                </div>
              </div>
            )}

            {/* Optional: also type text to help AI */}
            <div style={{ marginTop: 12 }}>
              <textarea
                value={texto}
                onChange={e => setTexto(e.target.value)}
                placeholder="(Opcional) Cole aqui a transcrição do texto caso a letra esteja difícil de ler..."
                style={{
                  width: "100%", minHeight: 80, padding: 14, borderRadius: 12,
                  background: "rgba(24,24,27,0.4)", border: "1px solid rgba(255,255,255,0.06)",
                  color: "#fff", fontSize: 13, lineHeight: 1.6,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  resize: "vertical", outline: "none",
                }}
              />
            </div>
          </div>
        )}

        {/* ── Stats + Button ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
            {inputMode === "texto" && <>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Hash size={11} /> {charCount} caracteres
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Type size={11} /> {wordCount} palavras
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Minus size={11} /> {lineCount} linhas
              </span>
            </>}
            {inputMode === "foto" && imagemPreview && (
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#10B981" }}>
                <CheckCircle size={11} /> Foto pronta para análise
              </span>
            )}
          </div>
          <button
            onClick={corrigir}
            disabled={loading || (inputMode === "texto" && texto.trim().length < 20 && !imagemBase64) || (inputMode === "foto" && !imagemBase64 && texto.trim().length < 20)}
            className="corretor-shimmer-btn"
            style={{
              padding: "13px 32px", borderRadius: 12, border: "none",
              background: loading ? "#333" : "linear-gradient(135deg, #10B981, #0D9488)",
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: loading ? "wait" : "pointer",
              display: "flex", alignItems: "center", gap: 8,
              opacity: texto.trim().length < 20 ? 0.4 : 1,
              transition: "all 0.25s ease",
              boxShadow: loading ? "none" : "0 0 24px rgba(16,185,129,0.25)",
              position: "relative", overflow: "hidden",
            }}
          >
            {loading ? (
              <>
                <div style={{
                  width: 16, height: 16, border: "2px solid rgba(255,255,255,0.2)", borderTop: "2px solid #fff",
                  borderRadius: "50%", animation: "spin 0.8s linear infinite",
                }} />
                Corrigindo...
              </>
            ) : (
              <>
                <Sparkles size={16} style={{ filter: "drop-shadow(0 0 4px rgba(255,255,255,0.5))" }} />
                Corrigir com IA
              </>
            )}
          </button>
        </div>

        {error && (
          <div style={{
            padding: "14px 18px", borderRadius: 12, marginBottom: 20,
            background: "rgba(192,57,43,0.08)", border: "1px solid rgba(192,57,43,0.2)", color: "#ff6b6b",
            fontSize: 13, display: "flex", alignItems: "center", gap: 10,
            backdropFilter: "blur(8px)",
          }}>
            <AlertTriangle size={16} style={{ flexShrink: 0 }} /> {error}
          </div>
        )}

        {/* ── Correction result — Glass panel ── */}
        {correcao && (
          <div ref={resultRef} style={{
            padding: "clamp(20px, 3vw, 32px)", borderRadius: 18, marginBottom: 40,
            background: "rgba(24,24,27,0.5)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(16,185,129,0.12)",
            boxShadow: "0 0 40px rgba(16,185,129,0.04), 0 8px 32px rgba(0,0,0,0.2)",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 14,
              borderBottom: "1px solid rgba(16,185,129,0.1)",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <FileCheck size={16} color="#10B981" style={{ filter: "drop-shadow(0 0 6px #10B981)" }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Resultado da Correção</span>
              {loading && <div style={{
                width: 8, height: 8, borderRadius: "50%", background: "#10B981",
                animation: "pulse-dot 1.5s ease-in-out infinite", marginLeft: "auto",
              }} />}
            </div>
            <div className="corretor-result-markdown" style={{
              fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.8)",
              overflowWrap: "break-word", wordBreak: "break-word",
            }}>
              <MarkdownRenderer content={correcao} />
            </div>
          </div>
        )}

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.7); } }
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .corretor-shimmer-btn::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
            animation: shimmer 5s ease-in-out infinite;
            pointer-events: none;
          }
          .corretor-shimmer-btn:disabled::after { display: none; }
          .corretor-result-markdown h2 { font-size: 18px; font-weight: 900; color: #fff; margin: 24px 0 12px; background: linear-gradient(135deg, #10B981, #fff 80%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
          .corretor-result-markdown h3 { font-size: 15px; font-weight: 700; color: rgba(255,255,255,0.7); margin: 18px 0 8px; }
          .corretor-result-markdown strong { color: #fff; }
          .corretor-result-markdown ul, .corretor-result-markdown ol { padding-left: 20px; margin: 10px 0; }
          .corretor-result-markdown li { margin-bottom: 6px; color: rgba(255,255,255,0.75); }
          .corretor-result-markdown li::marker { color: #10B981; }
          .corretor-result-markdown hr { border: none; height: 1px; background: linear-gradient(90deg, transparent, rgba(16,185,129,0.2), transparent); margin: 20px 0; }
          .corretor-result-markdown blockquote { border-left: 3px solid #10B981; padding-left: 14px; margin: 14px 0; color: rgba(255,255,255,0.5); font-style: italic; background: rgba(16,185,129,0.04); padding: 12px 14px; border-radius: 0 8px 8px 0; }
          .corretor-result-markdown code { background: rgba(16,185,129,0.08); padding: 2px 7px; border-radius: 5px; font-size: 13px; color: #10B981; }
          .corretor-result-markdown p { margin: 10px 0; }
          .corretor-result-markdown table { width: 100%; border-collapse: collapse; margin: 16px 0; }
          .corretor-result-markdown th { background: rgba(16,185,129,0.1); color: #10B981; font-weight: 700; padding: 10px 14px; text-align: left; border-bottom: 2px solid rgba(16,185,129,0.2); font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; }
          .corretor-result-markdown td { padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 13px; }
          .corretor-result-markdown tr:hover td { background: rgba(16,185,129,0.03); }
          .corretor-hero { animation: fade-in 0.5s ease-out; }
          @keyframes fade-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </div>
    </div>
  );
}

/* Simple markdown renderer without external dep */
function MarkdownRenderer({ content }) {
  const lines = content.split("\n");
  const elements = [];
  let inList = false;
  let listItems = [];
  let listType = "ul";
  let tableRows = [];
  let inTable = false;

  const flushList = () => {
    if (listItems.length > 0) {
      const Tag = listType;
      elements.push(<Tag key={`list-${elements.length}`}>{listItems.map((li, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inlineFormat(li) }} />)}</Tag>);
      listItems = [];
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      const headerCells = tableRows[0];
      const bodyRows = tableRows.slice(2); // skip separator row
      elements.push(
        <table key={`table-${elements.length}`}>
          <thead><tr>{headerCells.map((c, j) => <th key={j} dangerouslySetInnerHTML={{ __html: inlineFormat(c.trim()) }} />)}</tr></thead>
          <tbody>{bodyRows.map((row, ri) => <tr key={ri}>{row.map((c, j) => <td key={j} dangerouslySetInnerHTML={{ __html: inlineFormat(c.trim()) }} />)}</tr>)}</tbody>
        </table>
      );
      tableRows = [];
      inTable = false;
    }
  };

  const inlineFormat = (text) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/"(.+?)"/g, '"<span style="color:#10B981">$1</span>"')
      .replace(/→/g, '<span style="color:#10B981">→</span>');
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Table detection
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushList();
      const cells = trimmed.slice(1, -1).split("|");
      if (/^[\s|:-]+$/.test(trimmed.replace(/\|/g, "").trim())) {
        // separator row
        tableRows.push(cells);
      } else {
        tableRows.push(cells);
      }
      inTable = true;
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (trimmed === "---" || trimmed === "***") {
      flushList();
      elements.push(<hr key={`hr-${i}`} />);
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      elements.push(<h2 key={`h2-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(3)) }} />);
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushList();
      elements.push(<h3 key={`h3-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(4)) }} />);
      continue;
    }
    if (trimmed.startsWith("# ")) {
      flushList();
      elements.push(<h2 key={`h1-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(2)) }} />);
      continue;
    }
    if (/^[-*]\s/.test(trimmed)) {
      inList = true;
      listType = "ul";
      listItems.push(trimmed.slice(2));
      continue;
    }
    if (/^\d+\.\s/.test(trimmed)) {
      inList = true;
      listType = "ol";
      listItems.push(trimmed.replace(/^\d+\.\s/, ""));
      continue;
    }
    if (trimmed.startsWith("> ")) {
      flushList();
      elements.push(<blockquote key={`bq-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(2)) }} />);
      continue;
    }
    if (trimmed === "") {
      flushList();
      continue;
    }

    flushList();
    elements.push(<p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed) }} />);
  }
  flushList();
  flushTable();

  return <>{elements}</>;
}

/* ══════════════════════════════════════════════════
   EDITAL MAPEADO PAGE
══════════════════════════════════════════════════ */
function EditalMapeado({ onHome, catalog }) {
  const TAG = RED;
  const GOLD = "#F59E0B";
  const GREEN = "#22C97A";
  const BLUE = "#4F7CFF";
  const PURPLE = "#8B5CF6";

  // Map edital topics to catalog module coverage
  const topicCoverage = {};
  if (catalog) {
    const topicMap = {
      "Interpretação de texto": ["interpretacao"],
      "Gêneros textuais": ["interpretacao"],
      "Ortografia": ["ortografia"],
      "Pontuação": ["ortografia"],
      "Concordância": ["sintaxe"],
      "Regência": ["sintaxe"],
      "Figuras de linguagem": [],
      "Sintaxe": ["sintaxe"],
      "Coesão e coerência": ["interpretacao"],
    };
    Object.entries(topicMap).forEach(([topic, areaSlugs]) => {
      if (areaSlugs.length === 0) { topicCoverage[topic] = false; return; }
      const covered = areaSlugs.some(slug => {
        const area = catalog.areas.find(a => a.slug === slug);
        return area && area.modulos.some(m => m.progresso >= 50);
      });
      topicCoverage[topic] = covered;
    });
  }

  const Block = ({ emoji, num, title, page: pg, color = TAG, children }) => (
    <div style={{ background: CARD_BG, border: `1px solid ${color}25`, borderTop: `3px solid ${color}`, borderRadius: 12, padding: "28px 32px", marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <span style={{ fontSize: 24 }}>{emoji}</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>Bloco {num}</div>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: "#111827", margin: 0, letterSpacing: "-0.02em" }}>{title}</h2>
        </div>
        {pg && <span style={{ marginLeft: "auto", fontSize: 11, color: "#4B5563", background: "#FAF8F3", border: "1.5px solid #111827", padding: "3px 10px", borderRadius: 20, flexShrink: 0, fontFamily: "monospace" }}>{pg}</span>}
      </div>
      {children}
    </div>
  );

  const Item = ({ children, icon = "▸", color = "#aaa" }) => (
    <div style={{ display: "flex", gap: 9, alignItems: "flex-start", marginBottom: 8 }}>
      <span style={{ color: TAG, fontSize: 11, marginTop: 3, flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 13, color, lineHeight: 1.6 }}>{children}</span>
    </div>
  );

  const Tag = ({ label, color }) => (
    <span style={{ display: "inline-block", background: (color || TAG) + "18", border: `1px solid ${color || TAG}35`, color: color || TAG, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, marginRight: 6, marginBottom: 6 }}>{label}</span>
  );

  const Row = ({ label, value, accent }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
      <span style={{ fontSize: 12, color: "#4B5563" }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: accent || "#ddd" }}>{value}</span>
    </div>
  );

  const CronoItem = ({ icon, date, label, color }) => (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
      <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: color || GOLD, marginBottom: 2 }}>{date}</div>
        <div style={{ fontSize: 13, color: "#374151" }}>{label}</div>
      </div>
    </div>
  );

  const cotasData = [
    { sigla: "AC", nome: "Ampla Concorrência", desc: "Aberta a todos os candidatos, sem restrição.", color: BLUE },
    { sigla: "LB", nome: "EP + Baixa Renda", desc: "Todo o Fundamental em escola pública E renda familiar até 1 salário mínimo per capita.", color: GREEN },
    { sigla: "LI", nome: "EP Independente de Renda", desc: "Todo o Fundamental em escola pública, independentemente da renda familiar.", color: PURPLE },
    { sigla: "PPI", nome: "Pretos, Pardos e Indígenas", desc: "Candidatos que se autodeclaram PPI, sujeitos à heteroidentificação presencial.", color: "#EC4899" },
    { sigla: "Q", nome: "Quilombola", desc: "Candidatos quilombolas mediante comprovação documental.", color: GOLD },
    { sigla: "PCD", nome: "Pessoa com Deficiência", desc: "Candidatos com deficiência, mediante apresentação de laudo médico atualizado.", color: "#22C97A" },
  ];

  const portuguesConteudos = ["Interpretação de texto", "Gêneros textuais", "Ortografia", "Pontuação", "Concordância", "Regência", "Figuras de linguagem", "Sintaxe", "Coesão e coerência"];
  const matemConteudos = ["Operações", "Frações", "Porcentagem", "Razão e proporção", "Regra de três", "Equações do 1º grau", "Geometria básica", "Área e perímetro", "Problemas interpretativos"];

  const eliminacoes = [
    "Chegar após o fechamento dos portões (12h45)",
    "Não pagar a taxa de inscrição dentro do prazo",
    "Fraude ou falsificação de documentos",
    "Uso ou porte de celular durante a prova",
    "Redação com menos de 8 linhas",
  ];

  const resumoItems = [
    { icon: "📋", label: "Faça sua inscrição dentro do prazo" },
    { icon: "🏷️", label: "Escolha corretamente sua lista de cotas" },
    { icon: "📁", label: "Organize seus documentos com antecedência" },
    { icon: "📚", label: "Estude Português, Matemática e Redação" },
    { icon: "⏰", label: "Chegue cedo: portões fecham às 12h45" },
    { icon: "📡", label: "Acompanhe todos os resultados no site" },
  ];

  return (
    <div className="edital-page" style={{ maxWidth: 900, margin: "0 auto", padding: "48px 32px 100px" }}>
      {/* Hero */}
      <div style={{ marginBottom: 48, paddingBottom: 36, borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: TAG + "18", border: `1px solid ${TAG}30`, color: TAG, padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>📘 Edital Mapeado</div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#111827", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 16 }}>IFRN 2026<br /><span style={{ color: TAG }}>Guia Completo e Definitivo</span></h1>
        <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.8, maxWidth: 560 }}>Todas as informações do Edital nº 48/2025 organizadas em linguagem simples, direta e juridicamente correta. As referências de página estão indicadas entre parênteses.</p>
      </div>

      {/* Bloco 1 */}
      <Block emoji="📘" num="1" title="O que é o Curso Técnico Integrado?" page="(p.1)" color={BLUE}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 16 }}>
          {[
            { icon: "🎓", label: "Ensino Médio", sub: "+ Curso Técnico juntos" },
            { icon: "📅", label: "Duração", sub: "4 anos" },
            { icon: "📜", label: "Diploma", sub: "Só ao concluir o curso completo" },
          ].map(c => (
            <div key={c.label} style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: BLUE, marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 12, color: "#4B5563" }}>{c.sub}</div>
            </div>
          ))}
        </div>
        <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "12px 16px" }}>
          <Item icon="⚠️" color="#ddd">Não é possível concluir apenas o Ensino Médio ou apenas o Curso Técnico separadamente.</Item>
        </div>
      </Block>

      {/* Bloco 2 */}
      <Block emoji="👥" num="2" title="Quem Pode Participar?" page="(p.1–2)" color={GREEN}>
        <Item icon="✅" color="#bbb">Quem está concluindo o <strong style={{ color: "#111827" }}>9º ano em 2025</strong></Item>
        <Item icon="✅" color="#bbb">Quem já concluiu o <strong style={{ color: "#111827" }}>Ensino Fundamental</strong></Item>
      </Block>

      {/* Bloco 3 */}
      <Block emoji="📊" num="3" title="Como Funcionam as Vagas e Cotas?" page="(p.2–9)" color={PURPLE}>
        <div style={{ background: PURPLE + "12", border: `1px solid ${PURPLE}30`, borderRadius: 8, padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: PURPLE, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>Regra geral (p.8)</div>
          <span style={{ fontSize: 13, color: "#374151" }}>50% das vagas são reservadas a candidatos que cursaram <strong style={{ color: "#111827" }}>todo o Ensino Fundamental em escola pública</strong> (do 1º ao 9º ano).</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginBottom: 20 }}>
          {cotasData.map(c => (
            <div key={c.sigla} style={{ background: "#FFFFFF", border: `2px solid ${c.color}`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ background: c.color + "20", border: `1px solid ${c.color}40`, color: c.color, fontSize: 11, fontWeight: 900, padding: "3px 9px", borderRadius: 6 }}>{c.sigla}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{c.nome}</span>
              </div>
              <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Regras das listas (p.9)</div>
        <Item icon="✔" color="#bbb">Escola pública integral — do 1º ao 9º ano, sem exceção</Item>
        <Item icon="✔" color="#bbb">Renda LB — até <strong style={{ color: "#111827" }}>1 salário mínimo por pessoa</strong> na família</Item>
        <Item icon="✔" color="#bbb">Heteroidentificação — banca presencial para candidatos PPI</Item>
        <Item icon="✔" color="#bbb">Laudo médico — obrigatório e atualizado para candidatos PCD</Item>
      </Block>

      {/* Bloco 4 */}
      <Block emoji="📝" num="4" title="Inscrição" page="(p.11–14)" color={GOLD}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 20 }}>
          <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Site</div>
            <a href="https://inscricoes.funcern.org" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: "#4F7CFF", fontWeight: 700 }}>inscricoes.funcern.org</a>
          </div>
          <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Taxa</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#111827" }}>R$ 50</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Inscrições</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>05/09 a 06/10/2025</div>
            <div style={{ fontSize: 11, color: "#4B5563" }}>Início: 14h do dia 05/09</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Pagamento</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>Até 07/10/2025</div>
          </div>
        </div>
        <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "12px 16px", marginBottom: 20 }}>
          <Item icon="⚠️" color="#ddd">Cada candidato pode realizar apenas <strong style={{ color: "#111827" }}>UMA inscrição</strong>. Inscrições duplicadas serão canceladas.</Item>
        </div>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Isenção da Taxa</div>
        <Row label="📩 Solicitação" value="05/09 a 18/09/2025" />
        <Row label="📋 Resultado preliminar" value="22/09/2025" />
        <Row label="✍️ Prazo para recurso" value="23/09/2025" />
        <Row label="✅ Resultado final" value="26/09/2025" />
      </Block>

      {/* Bloco 5 */}
      <Block emoji="📚" num="5" title="Provas e Conteúdos" page="(p.17 e Anexo IV)" color={BLUE}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
          {[
            { icon: "📖", label: "Língua Portuguesa", qtd: "20 questões", note: "Nota 0–100" },
            { icon: "➗", label: "Matemática", qtd: "20 questões", note: "Nota 0–100" },
            { icon: "✍️", label: "Redação", qtd: "Dissertativo-arg.", note: "Mínimo 8 linhas" },
          ].map(c => (
            <div key={c.label} style={{ background: BLUE + "10", border: `1px solid ${BLUE}25`, borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: BLUE, marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 2 }}>{c.qtd}</div>
              <div style={{ fontSize: 11, color: "#4B5563" }}>{c.note}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: BLUE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>📖 Português</div>
            {portuguesConteudos.map(c => {
              const covered = topicCoverage[c];
              return (
                <Item key={c} icon={covered ? "✓" : "▸"} color={covered ? ACCENT : "#aaa"}>
                  <span style={{ textDecoration: covered ? "none" : "none" }}>{c}</span>
                  {covered && <span style={{ fontSize: 10, color: ACCENT, fontWeight: 700, marginLeft: 6 }}>estudado</span>}
                </Item>
              );
            })}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: GREEN, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>➗ Matemática</div>
            {matemConteudos.map(c => <Item key={c}>{c}</Item>)}
          </div>
        </div>
        <div style={{ background: GOLD + "10", border: `1px solid ${GOLD}25`, borderRadius: 8, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 8 }}>✍️ Redação</div>
          <Item color="#bbb">Texto dissertativo-argumentativo ou gênero indicado no edital</Item>
          <Item color="#bbb">Mínimo de <strong style={{ color: "#111827" }}>8 linhas</strong></Item>
          <Item color="#bbb">Avalia norma culta, organização e argumentação</Item>
        </div>
      </Block>

      {/* Bloco 6 */}
      <Block emoji="📅" num="6" title="Dia da Prova" page="(p.18)" color={TAG}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Data", value: "26/10/2025", color: TAG },
            { label: "Duração", value: "13h às 17h", color: GOLD },
            { label: "Portões fecham", value: "12h45", color: "#EC4899" },
          ].map(c => (
            <div key={c.label} style={{ background: `${c.color}12`, border: `1px solid ${c.color}25`, borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: c.color, textTransform: "uppercase", marginBottom: 6 }}>{c.label}</div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#111827" }}>{c.value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: GREEN + "10", border: `1px solid ${GREEN}25`, borderRadius: 8, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: GREEN, marginBottom: 8 }}>✅ LEVAR</div>
            <Item icon="✔" color="#bbb">Documento oficial com foto</Item>
            <Item icon="✔" color="#bbb">Caneta preta ou azul transparente</Item>
          </div>
          <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: TAG, marginBottom: 8 }}>❌ PROIBIDO</div>
            <Item icon="✘" color="#bbb">Celular ligado</Item>
            <Item icon="✘" color="#bbb">Relógio digital</Item>
            <Item icon="✘" color="#bbb">Material impresso</Item>
          </div>
        </div>
      </Block>

      {/* Cronograma */}
      <div style={{ background: CARD_BG, border: `1px solid rgba(255,255,255,0.06)`, borderTop: `3px solid ${GOLD}`, borderRadius: 12, padding: "28px 32px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 24 }}>📅</span>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: GOLD, textTransform: "uppercase", letterSpacing: "0.08em" }}>Cronograma</div>
            <h2 style={{ fontSize: 18, fontWeight: 900, color: "#111827", margin: 0 }}>Calendário Completo</h2>
          </div>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "#4B5563", background: "#FAF8F3", border: "1.5px solid #111827", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace" }}>(Anexo II)</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>📌 Publicação &amp; Inscrição</div>
            <CronoItem icon="📌" date="02/09/2025" label="Publicação do edital" />
            <CronoItem icon="✍️" date="05/09 a 06/10/2025" label="Período de inscrições (a partir das 14h no dia 05/09)" />
            <CronoItem icon="💳" date="07/10/2025" label="Último dia para pagamento da taxa" />
            <CronoItem icon="🎟️" date="20/10/2025" label="Divulgação do cartão de confirmação" />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>🧠 Prova e Gabarito</div>
            <CronoItem icon="🧠" date="26/10/2025" label="Aplicação das provas" color={TAG} />
            <CronoItem icon="📋" date="26/10/2025" label="Gabarito preliminar" />
            <CronoItem icon="✍️" date="27/10/2025" label="Prazo para recurso do gabarito" />
            <CronoItem icon="✅" date="04/11/2025" label="Gabarito definitivo" />
            <CronoItem icon="📊" date="06/11/2025" label="Resultado das questões objetivas" />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>📑 Redação e Renda</div>
            <CronoItem icon="📑" date="26/11/2025" label="Lista de candidatos para correção da redação" color={BLUE} />
            <CronoItem icon="📊" date="09/12/2025" label="Resultado preliminar (redação e renda)" />
            <CronoItem icon="✍️" date="10/12/2025" label="Recurso (redação e renda)" />
            <CronoItem icon="🏁" date="18/12/2025" label="Resultado final" color={GREEN} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>🧑🏾‍⚖️ Heteroident. e PCD</div>
            <CronoItem icon="🧑🏾‍⚖️" date="27/11 a 08/12/2025" label="Avaliação presencial de heteroidentificação" color={PURPLE} />
            <CronoItem icon="♿" date="27/11 a 08/12/2025" label="Aferição de laudos PCD" color={PURPLE} />
            <CronoItem icon="🏁" date="18/12/2025" label="Resultado final (heter. e PCD)" color={GREEN} />
          </div>
        </div>
      </div>

      {/* Bloco 7 — Eliminações */}
      <Block emoji="🚫" num="7" title="Motivos de Eliminação" page="(p.18–21)" color={TAG}>
        {eliminacoes.map((e, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", background: TAG + "08", border: `1px solid ${TAG}18`, borderRadius: 8, marginBottom: 8 }}>
            <span style={{ color: TAG, fontSize: 16, flexShrink: 0 }}>❌</span>
            <span style={{ fontSize: 13, color: "#374151" }}>{e}</span>
          </div>
        ))}
      </Block>

      {/* Resumo final */}
      <div style={{ background: "linear-gradient(135deg, #1a0808, #0f0B0F)", border: `1px solid ${TAG}30`, borderRadius: 16, padding: "32px", marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: TAG, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>🎯 Resumo Final</div>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#111827", marginBottom: 24, letterSpacing: "-0.02em" }}>Se você quer entrar no IFRN 2026:</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {resumoItems.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", background: "#F3F4F6", border: "1.5px solid #111827", borderRadius: 10, padding: "14px 16px" }}>
              <span style={{ fontSize: 20 }}>{r.icon}</span>
              <span style={{ fontSize: 13, color: "#374151", lineHeight: 1.5 }}>{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Link do Edital */}
      <div style={{ background: CARD_BG, border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 12, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#555", textTransform: "uppercase", marginBottom: 4 }}>📄 Edital Completo</div>
          <div style={{ fontSize: 13, color: "#888" }}>Edital nº 48/2025 — Cursos Técnicos Integrados 2026</div>
        </div>
        <a
          href="https://nyc3.digitaloceanspaces.com/repo/funcern.br/media/documents/Edital_48_2025_Cursos_Tecnicos_Integrados_2026_-_Retificado_01_e_02.pdf"
          target="_blank" rel="noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", background: TAG, border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", textDecoration: "none", transition: "opacity 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >👉 Acessar Edital Oficial</a>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   LOCKED FEATURE VIEW
══════════════════════════════════════════════════ */
function LockedFeatureView({ featureName, onUpgrade }) {
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 40, textAlign: "center", minHeight: "60vh"
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 24, background: "rgba(16,185,129,0.1)",
        border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center",
        justifyContent: "center", marginBottom: 24, animation: "hexPulse 2s infinite ease-in-out"
      }}>
        <ShieldCheck size={40} color={ACCENT} />
      </div>
      <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 16 }}>{featureName} Bloqueado</h2>
      <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 400, marginBottom: 32, lineHeight: 1.6 }}>
        O recurso de {featureName.toLowerCase()} está disponível apenas no Plano Completo. 
        Desbloqueie agora para ter acesso total à plataforma.
      </p>
      <button 
        onClick={onUpgrade}
        className="cosmic-shimmer-btn"
        style={{
          padding: "16px 32px", borderRadius: 12, color: "#000", fontWeight: 800,
          border: "none", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", gap: 10
        }}
      >
        Desbloquear Tudo <Crown size={18} />
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   ROOT APP — roteamento por estado
══════════════════════════════════════════════════ */
export default function App() {
  // ── Auth State ──
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [userPlan, setUserPlan] = useState(null);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        setAuthLoading(false);
        setIsAdmin(false);
        setIsActive(false);
      }
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) setAuthLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Check role and active status when session changes
  useEffect(() => {
    if (!session?.user) return;
    const userId = session.user.id;

    Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase.from("profiles").select("is_active, plan, must_change_password").eq("user_id", userId).maybeSingle(),
    ]).then(([rolesRes, profileRes]) => {
      const admin = rolesRes.data?.some(r => r.role === "admin") || false;
      setIsAdmin(admin);
      setIsActive(admin || profileRes.data?.is_active || false);
      setUserPlan(profileRes.data?.plan || null);
      setMustChangePassword(profileRes.data?.must_change_password || false);
      setAuthLoading(false);
    });
  }, [session]);

  // ── Catalog State (with DB sync) ──
  const [catalog, setCatalog] = useState(() => {
    const cat = { areas: INITIAL_CATALOG.areas.map(a => ({
      ...a,
      modulos: a.modulos.map(m => ({ ...m })),
    })) };
    cat.areas.forEach(a => a.modulos.forEach(m => {
      m.temAula = true;
      m.bloqueado = false;
    }));
    return cat;
  });

  const [page, setPage] = useState("home");
  const [lessonCtx, setLessonCtx] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState({
    name: "Estudante",
    avatar: userProfile,
  });
  const [streak, setStreak] = useState(() => checkStreakAlive());

  /* ── Global Foco Timer (persists across pages) ── */
  const FOCUS_DURATION_GLOBAL = 25 * 60;
  const BREAK_DURATION_GLOBAL = 5 * 60;
  const LONG_BREAK_GLOBAL = 15 * 60;
  const [focoPhase, setFocoPhase] = useState("setup"); // setup | active | break | done
  const [focoTimeLeft, setFocoTimeLeft] = useState(FOCUS_DURATION_GLOBAL);
  const [focoIsRunning, setFocoIsRunning] = useState(false);
  const [focoCycles, setFocoCycles] = useState(0);
  const [focoSubject, setFocoSubject] = useState("Interpretação de Texto");
  const [focoTodaySessions, setFocoTodaySessions] = useState(() => Number(localStorage.getItem("foco_sessions_today") || 0));
  const [focoTotalMinutes, setFocoTotalMinutes] = useState(() => Number(localStorage.getItem("foco_total_mins") || 0));
  const [focoUnlockedBadges, setFocoUnlockedBadges] = useState(() => {
    try { return JSON.parse(localStorage.getItem("foco_badges") || "[]"); } catch { return []; }
  });
  const [focoAchievementToast, setFocoAchievementToast] = useState(null);
  const [focoShowToastClose, setFocoShowToastClose] = useState(false);
  const focoAlertAudioRef = useRef(null);

  // Global timer interval
  useEffect(() => {
    if (!focoIsRunning) return;
    const id = setInterval(() => {
      setFocoTimeLeft(t => {
        if (t <= 1) {
          clearInterval(id);
          setFocoIsRunning(false);
          if (focoPhase === "active") {
            const next = focoCycles + 1;
            setFocoCycles(next);
            const mins = Math.round((FOCUS_DURATION_GLOBAL - 1) / 60);
            const newTotal = focoTotalMinutes + mins;
            const newSessions = focoTodaySessions + 1;
            setFocoTotalMinutes(newTotal);
            setFocoTodaySessions(newSessions);
            localStorage.setItem("foco_total_mins", newTotal);
            localStorage.setItem("foco_sessions_today", newSessions);
            // Check achievements
            const FOCO_ACHIEVEMENTS = [
              { id: "pe_na_estrada", target: 10 },
              { id: "mestre_pomodoro", target: 25 },
              { id: "blindado", target: 50 },
              { id: "elite_topado", target: 100 },
            ];
            const newUnlocked = [...focoUnlockedBadges];
            for (const ach of FOCO_ACHIEVEMENTS) {
              if (newTotal >= ach.target && !newUnlocked.includes(ach.id)) {
                newUnlocked.push(ach.id);
              }
            }
            if (newUnlocked.length > focoUnlockedBadges.length) {
              setFocoUnlockedBadges(newUnlocked);
              localStorage.setItem("foco_badges", JSON.stringify(newUnlocked));
            }
            setFocoPhase("done");
            // Award XP
            if (session?.user) {
              awardXp(session.user.id, 30, "study");
            }
            // Play alert sound
            try {
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const playTone = (freq, start, dur) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.frequency.value = freq;
                osc.type = "sine";
                gain.gain.setValueAtTime(0.3, ctx.currentTime + start);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + start + dur);
                osc.start(ctx.currentTime + start);
                osc.stop(ctx.currentTime + start + dur);
              };
              playTone(880, 0, 0.3);
              playTone(1100, 0.35, 0.3);
              playTone(1320, 0.7, 0.5);
            } catch (e) {}
          } else {
            setFocoPhase("active");
            return FOCUS_DURATION_GLOBAL;
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [focoIsRunning, focoPhase, focoCycles]);

  const focoFmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const focoStartSession = (subj) => { if (subj) setFocoSubject(subj); setFocoPhase("active"); setFocoTimeLeft(FOCUS_DURATION_GLOBAL); setFocoIsRunning(true); };
  const focoStartBreak = () => { setFocoPhase("break"); setFocoTimeLeft(focoCycles % 4 === 0 ? LONG_BREAK_GLOBAL : BREAK_DURATION_GLOBAL); setFocoIsRunning(true); };
  const focoReset = () => { setFocoIsRunning(false); setFocoPhase("setup"); setFocoTimeLeft(FOCUS_DURATION_GLOBAL); };
  const focoTogglePause = () => setFocoIsRunning(v => !v);

  const focoGlobalState = {
    phase: focoPhase, setPhase: setFocoPhase,
    timeLeft: focoTimeLeft, setTimeLeft: setFocoTimeLeft,
    isRunning: focoIsRunning, setIsRunning: setFocoIsRunning,
    cycles: focoCycles, setCycles: setFocoCycles,
    subject: focoSubject, setSubject: setFocoSubject,
    todaySessions: focoTodaySessions, setTodaySessions: setFocoTodaySessions,
    totalMinutes: focoTotalMinutes, setTotalMinutes: setFocoTotalMinutes,
    unlockedBadges: focoUnlockedBadges, setUnlockedBadges: setFocoUnlockedBadges,
    achievementToast: focoAchievementToast, setAchievementToast: setFocoAchievementToast,
    showToastClose: focoShowToastClose, setShowToastClose: setFocoShowToastClose,
    startSession: focoStartSession, startBreak: focoStartBreak, reset: focoReset, togglePause: focoTogglePause,
    fmt: focoFmt,
  };

  // ── Load profile & progress from DB when logged in ──
  useEffect(() => {
    if (!session?.user) return;
    const userId = session.user.id;

    supabase.from("profiles").select("*").eq("user_id", userId).single().then(({ data }) => {
      if (data) {
        setUser(prev => ({
          ...prev,
          name: data.display_name || "Estudante",
          avatar: data.avatar_url || userProfile,
        }));
        setUserPlan(data.plan || null);
        setIsActive(isAdmin || data.is_active || false);
      }
    });

    supabase.from("lesson_progress").select("*").eq("user_id", userId).then(({ data }) => {
      if (data && data.length > 0) {
        setCatalog(prev => {
          const cat = { areas: prev.areas.map(a => ({
            ...a,
            modulos: a.modulos.map(m => {
              const saved = data.find(d => d.modulo_slug === m.slug);
              return saved ? { ...m, progresso: saved.progresso } : m;
            }),
          })) };
          return cat;
        });
      }
    });

    supabase.from("user_streaks").select("*").eq("user_id", userId).single().then(({ data }) => {
      if (data) {
        setStreak({ count: data.streak_count, lastDate: data.last_date });
      }
    });
  }, [session]);

  const updateProgress = useCallback((moduloSlug, value) => {
    setCatalog(prev => {
      const newAreas = prev.areas.map(area => ({
        ...area,
        modulos: area.modulos.map(mod =>
          mod.slug === moduloSlug ? { ...mod, progresso: value } : mod
        )
      }));
      return { ...prev, areas: newAreas };
    });

    if (value > 0) setStreak(updateStreak());

    if (session?.user) {
      supabase.from("lesson_progress").upsert({
        user_id: session.user.id,
        modulo_slug: moduloSlug,
        progresso: value,
      }, { onConflict: "user_id,modulo_slug" }).then(() => {});

      if (value > 0) {
        const s = getStreak();
        supabase.from("user_streaks").upsert({
          user_id: session.user.id,
          streak_count: s.count,
          last_date: s.lastDate,
        }, { onConflict: "user_id" }).then(() => {});

        // Award XP for progress
        if (value === 100) {
          // Lesson completed: +100 XP
          awardXp(session.user.id, 100, "lesson");
        } else {
          // Section progress: +15 XP
          awardXp(session.user.id, 15, "study");
        }
      }
    }
  }, [session]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setIsActive(false);
    setUser({ name: "Estudante", avatar: userProfile });
  };

  const onHome = () => { setSearchQuery(""); setPage("home"); window.scrollTo(0, 0); };
  const openLesson = (ctx) => { setSearchQuery(""); setLessonCtx(ctx); setPage("aula"); window.scrollTo(0, 0); };
  const onProfile = () => { setPage("profile"); window.scrollTo(0, 0); };
  const onCorretorTopado = () => { setPage("corretor"); window.scrollTo(0, 0); };
  const onEdital = () => { setPage("edital"); window.scrollTo(0, 0); };
  const onTreino = () => { setPage("treino"); window.scrollTo(0, 0); };
  const onAdmin = () => { setPage("admin"); window.scrollTo(0, 0); };
  const onRanking = () => { setPage("ranking"); window.scrollTo(0, 0); };
  const onSimulado = () => { setPage("simulado"); window.scrollTo(0, 0); };
  const onRotina = () => { setPage("rotina"); window.scrollTo(0, 0); };

  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#555", fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Carregando...</div>
      </div>
    );
  }

  if (!session) {
    if (showAuth) {
      return (
        <AuthPage 
          onAuthSuccess={() => setShowAuth(false)} 
          onBack={() => setShowAuth(false)} 
        />
      );
    }
    return <SalesPage onLoginClick={() => setShowAuth(true)} session={session} userPlan={userPlan} isActive={isActive} />;
  }

  // User is logged in but not active and not admin → show sales page with payment option
  if (!isActive && !isAdmin) {
    return (
      <SalesPage 
        session={session} 
        userPlan={userPlan}
        isActive={isActive} 
        onAccessDashboard={() => {
          // If they somehow get here but are active, refresh status
          window.location.reload();
        }}
      />
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: ${BG}; color: #111827; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #FAF8F3; }
        ::-webkit-scrollbar-thumb { background: #111827; border-radius: 99px; }
        @keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translate(-50%, -48%); } to { opacity: 1; transform: translate(-50%, -50%); } }
        @keyframes hexPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes toastSlide { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }

        /* Sidebar responsive */
        .app-sidebar { display: flex; }
        .app-sidebar-mobile { display: none !important; }
        .sidebar-mobile-header { display: none !important; }
        .main-content-area { margin-left: 56px; transition: margin-left 0.25s cubic-bezier(0.16, 1, 0.3, 1); }

        @media (max-width: 900px) {
          .app-sidebar { display: none !important; }
          .app-sidebar-mobile { display: flex !important; }
          .sidebar-mobile-header { display: flex !important; }
          .main-content-area { margin-left: 0 !important; }
        }
      `}</style>

      <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif", background: BG, minHeight: "100vh", color: "#111827", position: "relative" }}>
        {(page === "home" || page === "treino" || page === "pomodoro" || page === "profile" || page === "edital" || page === "admin" || page === "ranking" || page === "simulado" || page === "rotina") && <CosmicBackground />}
        <GlobalNav
          page={page}
          onHome={onHome}
          onPomodoro={() => { setPage("pomodoro"); window.scrollTo(0, 0); }}
          onFlashcards={() => { setPage("flashcards"); window.scrollTo(0, 0); }}
          onCorretorTopado={onCorretorTopado}
          onEdital={onEdital}
          onTreino={onTreino}
          onProfile={onProfile}
          onAdmin={isAdmin ? onAdmin : undefined}
          onRanking={onRanking}
          onSimulado={onSimulado}
          onRotina={onRotina}
          areaTitle={page === "aula" ? lessonCtx?.area?.title : null}
          moduloTitle={page === "aula" ? lessonCtx?.modulo?.title : null}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          streak={streak}
          userAvatar={user.avatar}
          onLogout={handleLogout}
          isAdmin={isAdmin}
          userPlan={userPlan}
        />

        <div className="main-content-area" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          {mustChangePassword ? (
            <AlterarSenha session={session} onPasswordChanged={() => setMustChangePassword(false)} />
          ) : (
            <>
              {/* Top tab bar — Aulas, Treino, Corretor */}
              <div className="top-tab-bar nav-top-bar" style={{
                position: "sticky", top: 0, zIndex: 190,
                display: "flex", alignItems: "center", gap: 8,
                padding: "0 16px",
                height: 52,
                background: "#FFFFFF",
                borderBottom: "2.5px solid #111827",
                boxShadow: "0 2px 0 #111827",
              }}>
                <img src={logoTopadoNew} alt="Plataforma AURA" onClick={onHome} style={{ height: 36, objectFit: "contain", marginLeft: 4, marginRight: 16, cursor: "pointer" }} />
                <div style={{ display: "flex", alignItems: "center", flex: 1, justifyContent: "center", gap: 6 }}>
                {[
                  { label: "Aulas", icon: BookOpen, key: "aula", onClick: () => { onHome(); setTimeout(() => document.getElementById("trilhas")?.scrollIntoView({ behavior: "smooth" }), 100); } },
                  { label: "Trilha da Aprovação", icon: Target, key: "treino", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Simulado IA", icon: Brain, key: "simulado", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Corretor AURA IA", icon: PenTool, key: "corretor", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Rotina IA", icon: Calendar, key: "rotina", isLocked: userPlan === 'basico' && !isAdmin },
                ].map(item => {
                  const active = page === item.key || (item.key === "aula" && page === "home");
                  const onClick = item.onClick || (() => { setPage(item.key); window.scrollTo(0, 0); });
                  
                  return (
                    <button type="button" key={item.key} aria-current={active ? "page" : undefined} aria-label={item.isLocked ? `${item.label} — Plano Completo` : item.label} onClick={onClick} style={{
                      display: "flex", alignItems: "center", gap: 7,
                      padding: "6px 14px", height: 38,
                      borderRadius: 10,
                      background: active ? "#00E599" : "transparent",
                      border: active ? "2px solid #111827" : "2px solid transparent",
                      boxShadow: active ? "2px 2px 0px #111827" : "none",
                      cursor: "pointer",
                      fontFamily: "inherit", fontSize: 13, fontWeight: active ? 900 : 700,
                      color: "#111827",
                      transition: "all 0.15s ease",
                      position: "relative"
                    }}>
                      <item.icon size={16} strokeWidth={active ? 2.5 : 2} color="#111827" />
                      {item.label}
                      {item.isLocked && (
                        <div style={{ position: "absolute", top: 2, right: 2, width: 14, height: 14, borderRadius: "50%", background: "#FEF08A", border: "1.5px solid #111827", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <ShieldCheck size={9} color="#111827" strokeWidth={2.5} />
                        </div>
                      )}
                    </button>
                  );
                })}
                </div>
              </div>
              {page === "home" && <HomePage onOpenLesson={openLesson} searchQuery={searchQuery} onSearch={setSearchQuery} catalog={catalog} streak={streak} session={session} onRanking={onRanking} onTreino={onTreino} onSimulado={onSimulado} userPlan={userPlan} isAdmin={isAdmin} onUpgrade={() => setPage("plans")} />}
              {page === "aula" && lessonCtx && (
                <LessonPage
                  key={lessonCtx.modulo.slug}
                  modulo={catalog.areas.flatMap(a => a.modulos).find(m => m.slug === lessonCtx.modulo.slug)}
                  area={lessonCtx.area}
                  onHome={onHome}
                  onUpdateProgress={updateProgress}
                  catalog={catalog}
                  onOpenLesson={openLesson}
                />
              )}
              {page === "pomodoro" && <PomodoroTool session={session} focoState={focoGlobalState} />}
              {page === "flashcards" && <FlashcardsTool catalog={catalog} />}
              {page === "corretor" && (userPlan === 'completo' || isAdmin ? <CorretorTopadoPage /> : <LockedFeatureView featureName="IA Corretora" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "profile" && <ProfilePage user={user} onUpdateUser={setUser} onHome={onHome} onUpgrade={() => setPage("plans")} session={session} userPlan={userPlan} />}
              {page === "edital" && <EditalMapeado onHome={onHome} catalog={catalog} />}
              {page === "plans" && <SalesPage session={session} userPlan={userPlan} isActive={isActive} onAccessDashboard={() => setPage("home")} />}
              {page === "treino" && (userPlan === 'completo' || isAdmin ? <TreinoDiario catalog={catalog} onHome={onHome} streak={streak} onUpdateStreak={() => setStreak(updateStreak())} session={session} /> : <LockedFeatureView featureName="Banco de Questões" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "admin" && isAdmin && <AdminPanel session={session} onHome={onHome} />}
              {page === "ranking" && <RankingPage session={session} onHome={onHome} />}
              {page === "simulado" && (userPlan === 'completo' || isAdmin ? <SimuladoIAPage session={session} onOpenLesson={openLesson} catalog={catalog} /> : <LockedFeatureView featureName="Simulados" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "rotina" && (userPlan === 'completo' || isAdmin ? <RotinaDiaria session={session} /> : <LockedFeatureView featureName="Rotina IA" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
            </>
          )}
        </div>

        {/* Floating Mini Timer — visible on all pages when foco is active/break */}
        {page !== "pomodoro" && (focoPhase === "active" || focoPhase === "break") && (
          <div
            onClick={() => setPage("pomodoro")}
            style={{
              position: "fixed", bottom: 24, right: 24, zIndex: 9990,
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 16px 10px 12px",
              background: "rgba(9,9,11,0.92)", backdropFilter: "blur(16px)",
              border: `1px solid ${focoPhase === "active" ? "rgba(16,185,129,0.3)" : "rgba(192,57,43,0.3)"}`,
              borderRadius: 12, cursor: "pointer",
              boxShadow: `0 0 20px ${focoPhase === "active" ? "rgba(16,185,129,0.15)" : "rgba(192,57,43,0.15)"}, 0 8px 32px rgba(0,0,0,0.4)`,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 0 30px ${focoPhase === "active" ? "rgba(16,185,129,0.3)" : "rgba(192,57,43,0.3)"}, 0 12px 40px rgba(0,0,0,0.5)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = `0 0 20px ${focoPhase === "active" ? "rgba(16,185,129,0.15)" : "rgba(192,57,43,0.15)"}, 0 8px 32px rgba(0,0,0,0.4)`; }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: focoPhase === "active" ? "rgba(16,185,129,0.12)" : "rgba(192,57,43,0.12)",
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: focoIsRunning ? "hexPulse 2s ease-in-out infinite" : "none",
            }}>
              <Timer size={16} color={focoPhase === "active" ? ACCENT : RED} />
            </div>
            <div>
              <p style={{ fontSize: 9, fontWeight: 700, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", margin: 0, lineHeight: 1 }}>
                {focoPhase === "active" ? "FOCO ATIVO" : "INTERVALO"}
              </p>
              <p style={{
                fontSize: 20, fontWeight: 900, margin: 0, lineHeight: 1.2,
                color: focoPhase === "active" ? ACCENT : RED,
                fontVariantNumeric: "tabular-nums",
              }}>
                {focoFmt(focoTimeLeft)}
              </p>
            </div>
            {focoIsRunning && (
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: focoPhase === "active" ? ACCENT : RED,
                animation: "hexPulse 1.5s ease-in-out infinite",
                marginLeft: 4,
              }} />
            )}
          </div>
        )}

        {/* Floating alert when session is done and user is on another page */}
        {page !== "pomodoro" && focoPhase === "done" && (
          <div
            onClick={() => setPage("pomodoro")}
            style={{
              position: "fixed", bottom: 24, right: 24, zIndex: 9990,
              display: "flex", alignItems: "center", gap: 12,
              padding: "14px 20px",
              background: "rgba(9,9,11,0.95)", backdropFilter: "blur(16px)",
              border: "1px solid rgba(16,185,129,0.4)",
              borderRadius: 14, cursor: "pointer",
              boxShadow: "0 0 30px rgba(16,185,129,0.2), 0 12px 40px rgba(0,0,0,0.5)",
              animation: "toastSlide 0.5s ease-out",
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: "rgba(16,185,129,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <CheckCircle size={18} color={ACCENT} />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 800, color: ACCENT, margin: 0 }}>Sessão Concluída!</p>
              <p style={{ fontSize: 11, color: "#666", margin: 0 }}>Clique para ver seus resultados</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
