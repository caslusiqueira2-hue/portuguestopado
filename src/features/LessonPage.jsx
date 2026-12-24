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
const LessonFonologia = React.lazy(() => import("./LessonFonologia.jsx").then(m => ({default:m.LessonFonologia})));
const LessonFormacao = React.lazy(() => import("./LessonFormacao.jsx").then(m => ({default:m.LessonFormacao})));
const LessonClasses = React.lazy(() => import("./LessonClasses.jsx").then(m => ({default:m.LessonClasses})));
const LessonInterpretacao = React.lazy(() => import("./LessonInterpretacao.jsx").then(m => ({default:m.LessonInterpretacao})));
const LessonSintaxe = React.lazy(() => import("./LessonSintaxe.jsx").then(m => ({default:m.LessonSintaxe})));
const LessonOrtografia = React.lazy(() => import("./LessonOrtografia.jsx").then(m => ({default:m.LessonOrtografia})));
export function LessonPage({ modulo, area, onHome, onClarityLab, onUpdateProgress, catalog, onOpenLesson }) {
  // Find next lesson in the catalog
  const completing=useRef(false);
  const goToNextLesson = async () => {
    if(completing.current)return;
    completing.current=true;
    try { if(onUpdateProgress && !await onUpdateProgress(modulo.slug,100))return; } finally {completing.current=false;}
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
