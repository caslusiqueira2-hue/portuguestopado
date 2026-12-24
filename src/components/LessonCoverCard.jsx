import React from "react";
import {
  ArrowRight, FileText, Search, AlertTriangle, Layers, ListChecks, Quote,
  MessageSquare, Link2, Volume2, Type, Puzzle, Hash, Globe, BookMarked,
  PenTool, Timer, MapPin, Target, Network, Scale, CheckCircle, PenLine,
  CircleDot, ChevronRight,
} from "lucide-react";
import "./lesson-cover.css";

/* AURA's editorial palette. All text stays on a light surface and uses ink. */
const AREA_STYLES = {
  interpretacao: { name: "Interpretação textual", paper: "#D1FAE5", accent: "#00E599", icon: FileText },
  fonologia: { name: "Fonologia e acentuação", paper: "#BAE6FD", accent: "#60A5FA", icon: Volume2 },
  formacao: { name: "Formação de palavras", paper: "#FEF08A", accent: "#FACC15", icon: Puzzle },
  classes: { name: "Classes de palavras", paper: "#E9D5FF", accent: "#C4B5FD", icon: BookMarked },
  sintaxe: { name: "Sintaxe", paper: "#FED7AA", accent: "#FDBA74", icon: Network },
  ortografia: { name: "Crase e pontuação", paper: "#FECACA", accent: "#FCA5A5", icon: PenLine },
};

/*
 * Each lesson has its own small editorial illustration. Its words, symbols,
 * composition and icon describe the actual subject. This replaces the repeated
 * area-level images while remaining crisp at any resolution, without downloads.
 */
const LESSON_ART = {
  "interp-x-decod": { icon: Search, layout: "flow", marks: ["ler", "entender"] },
  "erros-interp": { icon: AlertTriangle, layout: "stamp", marks: ["≠", "sentido"] },
  generos: { icon: Layers, layout: "stack", marks: ["notícia", "crônica", "opinião"] },
  tipologia: { icon: ListChecks, layout: "stack", marks: ["narrar", "descrever", "instruir"] },
  citacao: { icon: Quote, layout: "stamp", marks: ["“  ”", "autor"] },
  variacao: { icon: MessageSquare, layout: "pair", marks: ["tu", "você"] },
  coesao: { icon: Link2, layout: "flow", marks: ["ideia", "por isso"] },

  fonemas: { icon: Volume2, layout: "tiles", marks: ["A", "B", "S"] },
  encontros: { icon: Network, layout: "pair", marks: ["ai", "sa-í-da"] },
  silabas: { icon: Type, layout: "tiles", marks: ["ca", "fé"] },
  acentuacao: { icon: PenLine, layout: "tiles", marks: ["á", "ê", "ô"] },

  derivacao: { icon: Puzzle, layout: "flow", marks: ["feliz", "infeliz"] },
  "tipos-deriv": { icon: Layers, layout: "sum", marks: ["re", "ler"] },
  composicao: { icon: Link2, layout: "sum", marks: ["guarda", "chuva"] },
  abreviacao: { icon: Hash, layout: "pair", marks: ["IFRN", "prof."] },
  hibridismo: { icon: Globe, layout: "sum", marks: ["auto", "móvel"] },
  onomatopeia: { icon: Volume2, layout: "stamp", marks: ["TIC TAC!", "som"] },
  estrangeirismo: { icon: Globe, layout: "pair", marks: ["show", "online"] },

  substantivo: { icon: BookMarked, layout: "pair", marks: ["cidade", "amor"] },
  artigo: { icon: FileText, layout: "tiles", marks: ["o", "uma"] },
  adjetivo: { icon: PenTool, layout: "pair", marks: ["leve", "rápido"] },
  pronome: { icon: MessageSquare, layout: "tiles", marks: ["eu", "tu", "nós"] },
  verbo: { icon: Timer, layout: "flow", marks: ["estudo", "estudei"] },
  adverbio: { icon: Timer, layout: "stack", marks: ["hoje", "aqui", "bem"] },
  preposicao: { icon: MapPin, layout: "flow", marks: ["de", "para"] },
  conjuncao: { icon: Link2, layout: "stack", marks: ["e", "mas", "porque"] },
  interjeicao: { icon: MessageSquare, layout: "stamp", marks: ["UFA!", "emoção"] },

  termos: { icon: Network, layout: "pair", marks: ["sujeito", "predicado"] },
  sujeito: { icon: Target, layout: "stamp", marks: ["QUEM?", "sujeito"] },
  "conc-verbal": { icon: Scale, layout: "flow", marks: ["eles", "estudam"] },
  "conc-nominal": { icon: CheckCircle, layout: "pair", marks: ["ideias", "claras"] },
  "sub-sub": { icon: Layers, layout: "stack", marks: ["é preciso", "que você", "estude"] },
  "sub-adj": { icon: Search, layout: "stack", marks: ["o aluno", "que", "estuda"] },

  crase: { icon: PenLine, layout: "sum", marks: ["a", "a"], result: "à" },
  pontuacao: { icon: CircleDot, layout: "tiles", marks: [",", ";", "?"] },
};

const FALLBACK_AREA = { name: "Língua portuguesa", paper: "#D1FAE5", accent: "#00E599", icon: FileText };

function getFallbackArt(modulo, theme) {
  // A new module still receives a readable, subject-specific cover.
  const words = String(modulo.title || "").match(/[\p{L}\p{N}]{2,}/gu) || [];
  const meaningful = words.filter(word => word.length > 3);
  const mark = (meaningful[0] || words[0] || "Aula").slice(0, 10);
  return { icon: theme.icon, layout: "stamp", marks: [mark] };
}

function LessonArtwork({ illustration }) {
  const { icon: Icon, layout, marks, result } = illustration;
  return (
    <span className="aura-cover__art" aria-hidden="true">
      <span className={"aura-cover__marks aura-cover__marks--" + layout}>
        {marks.map((mark, index) => (
          <React.Fragment key={index}>
            {index > 0 && layout === "flow" && <ArrowRight className="aura-cover__operator" size={15} strokeWidth={3} />}
            {index > 0 && layout === "sum" && <span className="aura-cover__operator">+</span>}
            <span className="aura-cover__mark">{mark}</span>
          </React.Fragment>
        ))}
        {result && <><span className="aura-cover__operator">=</span><span className="aura-cover__mark aura-cover__result">{result}</span></>}
      </span>
      <span className="aura-cover__symbol">
        <Icon size={28} strokeWidth={2.25} />
      </span>
    </span>
  );
}

export default function LessonCoverCard({ modulo, area, onClick, size }) {
  const theme = AREA_STYLES[area.slug] || FALLBACK_AREA;
  const illustration = LESSON_ART[modulo.slug] || getFallbackArt(modulo, theme);
  const numericProgress = Number(modulo.progresso);
  const progress = Number.isFinite(numericProgress)
    ? Math.max(0, Math.min(100, numericProgress))
    : 0;
  const topics = modulo.subtopicos?.length || 0;
  const topicLabel = topics + (topics === 1 ? " tópico" : " tópicos");
  const label = progress === 0 ? "Explorar" : progress === 100 ? "Revisar" : "Continuar";
  const ariaLabel = label + ": " + modulo.title + ", " + topicLabel + (progress ? ", " + progress + "% concluído" : "");

  return (
    <button
      type="button"
      className="aura-cover"
      data-size={size || "small"}
      onClick={onClick}
      aria-label={ariaLabel}
      style={{ "--cover-paper": theme.paper, "--cover-accent": theme.accent }}
    >
      <span className="aura-cover__poster">
        <span className="aura-cover__header">
          <span className="aura-cover__area">{AREA_STYLES[area.slug]?.name || area.title || theme.name}</span>
          {progress > 0 && <span className="aura-cover__progress-badge">{Math.round(progress)}%</span>}
        </span>
        <LessonArtwork illustration={illustration} />
      </span>
      <span className="aura-cover__body">
        <span className="aura-cover__title">{modulo.title}</span>
        <span className="aura-cover__footer">
          <span className="aura-cover__topics">{topicLabel}</span>
          <span className="aura-cover__action">{label}<ChevronRight size={14} strokeWidth={3} aria-hidden="true" /></span>
        </span>
      </span>
      <span className="aura-cover__progress" aria-hidden="true">
        <span className="aura-cover__progress-fill" style={{ width: progress + "%" }} />
      </span>
    </button>
  );
}

/* Area headers reuse the same color and symbol as their individual lessons. */
export function LessonAreaMark({ slug }) {
  const theme = AREA_STYLES[slug] || FALLBACK_AREA;
  const Icon = theme.icon;
  return <span className="aura-area-mark" aria-hidden="true" style={{ background: theme.paper }}><span style={{ background: theme.accent }}><Icon size={24} strokeWidth={2.5} /></span></span>;
}
