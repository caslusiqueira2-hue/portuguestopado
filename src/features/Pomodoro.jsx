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
export function PomodoroTool({ session, focoState }) {
  const FOCUS_DURATION = 25 * 60;
  const BREAK_DURATION = 5 * 60;
  const LONG_BREAK = 15 * 60;
  const SUBJECTS = ["Interpretação de Texto", "Coesão e Coerência", "Fonologia", "Classes de Palavras", "Sintaxe", "Crase e Pontuação", "Banco de Questões", "Revisão Geral"];

  // Use global state from App
  const { phase, setPhase, timeLeft, setTimeLeft, isRunning, setIsRunning, cycles, setCycles,
    subject, setSubject, todaySessions, setTodaySessions, totalMinutes, setTotalMinutes,
    achievementToast, setAchievementToast, showToastClose, setShowToastClose,
    unlockedBadges, setUnlockedBadges,
    legacyFocus, importFocusHistory, startSession: globalStartSession, startBreak, reset, togglePause, fmt
  } = focoState;

  const phaseDuration = phase === "break" ? (cycles % 4 === 0 ? LONG_BREAK : BREAK_DURATION) : FOCUS_DURATION;
  const progress = 1 - timeLeft / phaseDuration;

  /* ── Achievements ── */
  const ACHIEVEMENTS = [
    { id: "pe_na_estrada", icon: Footprints, title: "Pé na Estrada", desc: "10 min de foco total", target: 10, color: "#0F766E", glowColor: "rgba(94,234,212,0.5)" },
    { id: "mestre_pomodoro", icon: Timer, title: "Mestre Pomodoro", desc: "25 min de foco total", target: 25, color: "#047857", glowColor: "rgba(16,185,129,0.5)" },
    { id: "blindado", icon: ShieldCheck, title: "Blindado", desc: "50 min de foco total", target: 50, color: "#475569", glowColor: "rgba(148,163,184,0.5)" },
    { id: "elite_topado", icon: Crown, title: "Elite AURA", desc: "100 min de foco total", target: 100, color: "#047857", glowColor: "rgba(16,185,129,0.6)" },
  ];

  const startSession = () => globalStartSession(subject);

  /* ── Focus Level ── */
  const LEVELS = [
    { level: 1, min: 0, max: 100, title: "Iniciante", color: "#4B5563" },
    { level: 2, min: 101, max: 400, title: "Focado", color: "#047857" },
    { level: 3, min: 401, max: 1000, title: "Hiperfocado", color: "#0E7490" },
    { level: 4, min: 1001, max: Infinity, title: "Mestre AURA", color: "#047857" },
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
      <circle cx="140" cy="140" r={R} fill="none" stroke="#D1D5DB" strokeWidth="2" />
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
                filter: unlocked ? `none` : "none",
                transition: "all 0.5s ease",
              }}
            />
          </svg>
          <AIcon size={22} color={unlocked ? achievement.color : "#444"} strokeWidth={1.5} style={{ position: "relative", zIndex: 1 }} />
        </div>
        <p style={{
          fontSize: 10, fontWeight: 700, textAlign: "center", margin: 0,
          color: unlocked ? "#111827" : "#333",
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
          background: "#FFFFFF", backdropFilter: "none",
          border: `1px solid ${achievementToast.color}40`,
          boxShadow: `4px 4px 0 #111827`,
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
              boxShadow: `4px 4px 0 #111827`,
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
      <div className="aura-panel aura-focus-setup" style={{ maxWidth: 560, width: "100%" }}>
        {legacyFocus>0 && <div style={{padding:12,background:"#D1FAE5",marginBottom:16,borderRadius:10}}><p style={{fontSize:13,marginBottom:8}}>Há {legacyFocus} minutos de foco antigos neste navegador. Importe somente se pertencem à sua conta.</p><button type="button" className="aura-action aura-action--compact" onClick={importFocusHistory}>Importar meu histórico</button></div>}
        <p style={{ fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Protocolo de Foco</p>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: 10, textTransform: "uppercase", color: "#111827",  }}>Sessão de Estudo</h1>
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
              color: subject === s ? "#111827" : "#555", fontSize: 12, fontWeight: 600,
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
            <div key={m.label} style={{ padding: "14px 16px", background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 7 }}>
              <p style={{ fontSize: 10, color: "#444", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", margin: "0 0 6px" }}>{m.label}</p>
              <p style={{ fontSize: 22, fontWeight: 900, color: "#111827", margin: 0, lineHeight: 1 }}>{m.val}</p>
            </div>
          ))}
        </div>

        <button onClick={startSession} style={{
          width: "100%", padding: "16px 0", background: ACCENT, border: "2px solid #111827", boxShadow: "3px 3px 0 #111827", borderRadius: 6,
          color: "#111827", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          letterSpacing: "0.04em", transition: "opacity 0.15s",
          boxShadow: "4px 4px 0 #111827",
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
                  background: completed ? "rgba(16,185,129,0.06)" : "#F3F4F6",
                  border: `1px solid ${completed ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)"}`,
                  backdropFilter: "none",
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
                  <p style={{ fontSize: 12, fontWeight: 700, color: completed ? "#047857" : "#111827", margin: "0 0 4px", lineHeight: 1.2 }}>{ch.title}</p>
                  <p style={{ fontSize: 10, color: "#555", margin: "0 0 10px" }}>{ch.desc}</p>
                  <div style={{ height: 3, borderRadius: 2, background: "#E5E7EB", overflow: "hidden" }}>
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
              boxShadow: `4px 4px 0 #111827`,
            }}>
              <GraduationCap size={18} color={currentLevel.color} strokeWidth={1.5} />
            </div>
            <div>
              <p style={{
                fontSize: 16, fontWeight: 800, margin: 0,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#111827",
              }}>{currentLevel.title}</p>
              <p style={{ fontSize: 10, color: "#555", margin: 0 }}>Nível {currentLevel.level} • {totalMinutes} min acumulados</p>
            </div>
          </div>
          {currentLevel.max !== Infinity && (
            <div style={{ height: 4, borderRadius: 2, background: "#F3F4F6", overflow: "hidden", marginBottom: 20 }}>
              <div style={{ height: "100%", borderRadius: 2, width: `${levelProgress * 100}%`, background: `linear-gradient(90deg, ${currentLevel.color}, ${ACCENT})`, transition: "width 0.5s ease" }} />
            </div>
          )}
          <div style={{ borderRadius: 8, overflow: "hidden", border: `1.5px solid ${BORDER}` }}>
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
                  <span style={{ fontSize: 12, fontWeight: isCurrent ? 700 : 500, color: isCurrent ? "#111827" : "#555" }}>{l.title}</span>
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
        <div style={{ fontSize: "clamp(52px, 8vw, 72px)", fontWeight: 900, color: "#111827", lineHeight: 1, marginBottom: 8 }}>25<span style={{ fontSize: "45%", color: "#444" }}>min</span></div>
        <p style={{ fontSize: 13, color: "#555", marginBottom: 44 }}>de foco ininterrupto</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={startBreak} style={{ padding: "13px 28px", background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 6, color: "#4B5563", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em" }}>
            PAUSA ({cycles % 4 === 0 ? "15" : "5"} MIN)
          </button>
          <button onClick={startSession} style={{ padding: "13px 28px", background: ACCENT, border: "2px solid #111827", boxShadow: "3px 3px 0 #111827", borderRadius: 6, color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em", boxShadow: "4px 4px 0 #111827" }}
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

      <div className="focus-timer-container aura-focus-timer" style={{
        position: "relative", width: 280, height: 280, marginBottom: 48,
        animation: isRunning && isFocus ? "ringPulse 2s ease-in-out infinite" : "none",
      }}>
        {ring}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 56, fontWeight: 900, color: "#111827", letterSpacing: "-2px", fontVariantNumeric: "tabular-nums" }}>
            {fmt(timeLeft)}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={togglePause}
          style={{ padding: "14px 44px", background: isFocus ? ACCENT : "#E5E7EB", border: `1px solid ${isFocus ? ACCENT : BORDER}`, borderRadius: 6, color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.06em", transition: "opacity 0.15s", boxShadow: isFocus ? "4px 4px 0 #111827" : "none" }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.8"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          {isRunning ? "PAUSAR" : "CONTINUAR"}
        </button>
        <button onClick={reset} title="Encerrar"
          style={{ width: 44, height: 44, background: "none", border: `1.5px solid ${BORDER}`, borderRadius: 6, color: "#444", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#111827"}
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



