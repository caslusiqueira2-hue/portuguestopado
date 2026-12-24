import React, { useState, useRef, useEffect, useCallback } from "react";
import { supabase } from "../integrations/supabase/client.ts";
import { Home, BookOpen, Timer, RotateCcw, FileText, PenTool, Search, ChevronDown, User, Flame, Trophy, Target, Award, Medal, Star, Brain, Eye, AlertTriangle, Info, HelpCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Settings, Puzzle, Layers, Link2, PenLine, Volume2, Type, Shapes, BookMarked, ListChecks, Quote, Globe, Network, Zap, Lightbulb, ArrowRight, MapPin, Calendar, Clock, Ban, Shield, FileCheck, Clipboard, CreditCard, GraduationCap, ScrollText, Scale, Compass, MessageSquare, Hash, Minus, BarChart3, CircleDot, Play, Pause, RotateCw, Sparkles, Footprints, ShieldCheck, Crown, X, LogOut, Camera, Upload, Trash2, ImageIcon } from "lucide-react";
import userProfile from "../assets/user_profile.png";
import logoBrand from "../assets/logo_main.png";
import logoTopado from "../assets/logo_main.png";
import logoTopadoNew from "../assets/logo_main.png";
import iconTopado from "../assets/icon_topado.png";
import ModuleCard from "../components/LessonCoverCard.jsx";
export const ACCENT = "#00E599"; // Neon Mint
export const ACCENT_DARK = "#047857"; // Emerald
export const RED = "#EF4444";
export const BG = "#FAF8F3"; // Warm cream canvas
export const CARD_BG = "#FFFFFF"; // Clean white card
export const CARD_BG_HOVER = "#F9FAFB"; // Soft gray hover
export const BORDER = "#111827"; // Ink black border
export const BORDER_GLOW = "#111827";

/* ── NeoBrutalist Dynamic Grid Canvas ── */
export function CosmicBackground() {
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
export const AREA_ICONS = {
  interpretacao: FileText,
  fonologia: Volume2,
  formacao: Puzzle,
  classes: BookMarked,
  sintaxe: Network,
  ortografia: PenLine,
};

export function IconBadge({ icon: Icon, size = 16, color, bg, style: extraStyle }) {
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
export function AreaIcon({ area, size = 14, color }) {
  const Icon = area?.icon || AREA_ICONS[area?.slug] || AREA_ICONS[area?.emoji];
  if (!Icon) return null;
  return <Icon size={size} strokeWidth={1.5} color={color || ACCENT} style={{ flexShrink: 0 }} />;
}

/* ══════════════════════════════════════════════════
   CATALOG DATA
══════════════════════════════════════════════════ */
export const INITIAL_CATALOG = {
  areas: [
    {
      slug: "interpretacao", emoji: "interpretacao", icon: FileText,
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
      slug: "fonologia", emoji: "fonologia", icon: Volume2,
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
      slug: "formacao", emoji: "formacao", icon: Puzzle,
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
      slug: "classes", emoji: "classes", icon: BookMarked,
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
      slug: "sintaxe", emoji: "sintaxe", icon: Network,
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
      slug: "ortografia", emoji: "ortografia", icon: PenLine,
      title: "Crase e Pontuação",
      descricao: "Uso correto da crase e dos sinais de pontuação.",
      modulos: [
        { slug: "crase", title: "Crase", subtopicos: ["O que é crase?", "Casos obrigatórios", "Casos proibidos", "Casos facultativos", "Crase antes de pronomes", "Crase antes de nomes próprios", "Dicas para a prova"], progresso: 0, bloqueado: false, temAula: true },
        { slug: "pontuacao", title: "Pontuação", subtopicos: ["Vírgula — uso correto", "Vírgula — uso incorreto", "Ponto final", "Ponto e vírgula", "Dois-pontos", "Travessão", "Reticências", "Aspas", "Parênteses"], progresso: 0, bloqueado: false, temAula: true },
      ],
    },
  ],
};

export function getAllModulos(cat) {
  if (!cat || !cat.areas) return [];
  return cat.areas.flatMap(a => (a.modulos || []).map(m => ({ area: a, modulo: m })));
}

/* ══════════════════════════════════════════════════
   STREAK SYSTEM
══════════════════════════════════════════════════ */
export const STREAK_MEDALS = [
  { days: 7, icon: Award, label: "1 Semana", color: "#CD7F32" },
  { days: 15, icon: Medal, label: "Quinzena", color: "#C0C0C0" },
  { days: 30, icon: Trophy, label: "1 Mês", color: "#854D0E" },
];

/* ── XP & Level System ── */
export const XP_LEVELS = [
  { level: 1, name: "Iniciante", minXp: 0, color: "#4B5563", icon: "📘" },
  { level: 2, name: "Aprendiz", minXp: 100, color: "#047857", icon: "📗" },
  { level: 3, name: "Estudante", minXp: 250, color: "#1D4ED8", icon: "📙" },
  { level: 4, name: "Dedicado", minXp: 500, color: "#6D28D9", icon: "⭐" },
  { level: 5, name: "Avançado", minXp: 1000, color: "#92400E", icon: "🔥" },
  { level: 6, name: "Expert", minXp: 2000, color: "#9D174D", icon: "💎" },
  { level: 7, name: "Mestre", minXp: 3500, color: "#B91C1C", icon: "🏆" },
  { level: 8, name: "Grão-Mestre", minXp: 5500, color: "#854D0E", icon: "👑" },
  { level: 9, name: "Lenda", minXp: 8000, color: "#FF4500", icon: "🌟" },
  { level: 10, name: "AURA Máxima", minXp: 12000, color: "#047857", icon: "⭐" },
];

export function getLevelInfo(level) {
  return XP_LEVELS.find(l => l.level === level) || XP_LEVELS[0];
}

export function getNextLevelXp(level) {
  const next = XP_LEVELS.find(l => l.level === level + 1);
  return next ? next.minXp : null;
}

/* ── Award XP helper ── */
