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
export function LockedFeatureView({ featureName, onUpgrade }) {
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 40, textAlign: "center", minHeight: "60vh"
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 24, background: "rgba(16,185,129,0.1)",
        border: "1.5px solid #111827", display: "flex", alignItems: "center",
        justifyContent: "center", marginBottom: 24, animation: "hexPulse 2s infinite ease-in-out"
      }}>
        <ShieldCheck size={40} color={ACCENT_DARK} />
      </div>
      <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 16 }}>{featureName} Bloqueado</h2>
      <p style={{ color: "#4B5563", maxWidth: 400, marginBottom: 32, lineHeight: 1.6 }}>
        O recurso de {featureName.toLowerCase()} está disponível apenas no Plano Completo. 
        Desbloqueie agora para ter acesso total à plataforma.
      </p>
      <button 
        onClick={onUpgrade}
        className="aura-action aura-action--mint"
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
