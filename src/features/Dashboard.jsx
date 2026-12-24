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
import { RankingCard } from "./Ranking.jsx";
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
        border: "1.5px solid #111827",
        cursor: "default",
        transition: "all 0.2s",
      }}
    >
      <Flame size={14} strokeWidth={2} color="#FF8C00" />
      <span style={{ fontSize: 13, fontWeight: 800, color: "#92400E" }}>{count}</span>
    </div>
  );
}

function StreakSection({ streak }) {
  const medals = STREAK_MEDALS;
  return (
    <div style={{
      background: "#FFF7ED", boxShadow: "4px 4px 0 #111827",
      border: "1.5px solid #111827",
      borderRadius: 12, padding: "20px 24px", marginBottom: 32,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <IconBadge icon={Flame} size={20} color="#FF8C00" bg="rgba(255,140,0,0.15)" />
        <div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#92400E" }}>
            {streak.count} {streak.count === 1 ? "dia" : "dias"}
          </div>
          <div style={{ fontSize: 13, color: "#4B5563", fontWeight: 500 }}>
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
              background: earned ? `${m.color}18` : "#F3F4F6",
              border: `1px solid ${earned ? m.color + "40" : "rgba(255,255,255,0.06)"}`,
              opacity: 1,
              transition: "all 0.3s",
            }}>
              {m.icon ? React.createElement(m.icon, { size: 14, strokeWidth: 1.5, color: earned ? "#111827" : "#4B5563" }) : null}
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

export function GlobalNav({ page, onHome, onPomodoro, onFlashcards, onCorretorTopado, onProfile, onEdital, onTreino, onAdmin, onRanking, onSimulado, onRotina, areaTitle, moduloTitle, searchQuery, onSearch, streak, userAvatar, onLogout, isAdmin, userPlan }) {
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
          boxShadow: sidebarOpen ? "4px 4px 0 #111827" : "none",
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
            border: "1.5px solid #111827",
          }}>
            <Flame size={16} strokeWidth={2} color="#FF8C00" />
            {!collapsed && <>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#92400E" }}>{streak.count}</span>
              <span style={{ fontSize: 11, color: "#92400E" }}>dias</span>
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
            background: "#F3F4F6",
            border: "1.5px solid #CBD5E1",
            cursor: "pointer", fontFamily: "inherit",
            marginBottom: 6,
          }}
        >
          <User size={16} strokeWidth={1.5} color="#888" />
          {!collapsed && <span style={{ fontSize: 12, fontWeight: 600, color: "#4B5563" }}>Meu Perfil</span>}
        </button>

        <button
          onClick={() => { onLogout?.(); setMobileOpen(false); }}
          title={collapsed ? "Sair" : undefined}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "8px 0", borderRadius: 8,
            background: "rgba(239,68,68,0.06)",
            border: "1.5px solid #111827",
            color: "#B91C1C", fontSize: 12, fontWeight: 600,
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
        background: "#FFFFFF",
        backdropFilter: "none", WebkitBackdropFilter: "none",
        borderBottom: "1px solid rgba(16,185,129,0.1)",
      }}>
        <button ref={mobileToggleRef} type="button" aria-label={mobileOpen ? "Fechar menu principal" : "Abrir menu principal"} aria-expanded={mobileOpen} aria-controls="aura-main-menu" onClick={() => setMobileOpen(!mobileOpen)} style={{
          background: "none", border: "none", cursor: "pointer", padding: 4, color: "#111827",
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
            <IconBadge icon={Icon} size={18} color={ACCENT_DARK} />
          ) : (
            <div style={{ width: 3, height: 28, borderRadius: 2, background: `linear-gradient(180deg, ${ACCENT}, transparent)` }} />
          )}
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111827", margin: "0 0 2px", letterSpacing: "-0.03em" }}>{title}</h2>
            {descricao && <p style={{ fontSize: 12, color: "#52525b", margin: 0, letterSpacing: "0.01em" }}>{descricao}</p>}
          </div>
        </div>
        {/* Setas integradas no header */}
        <div className="track-rail-arrows" style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {[{ dir: "l", active: canLeft }, { dir: "r", active: canRight }].map(({ dir, active }) => (
            <button type="button" key={dir} disabled={!active} aria-label={dir === "l" ? `Voltar em ${title}` : `Avançar em ${title}`} onClick={() => scroll(dir)} style={{
              width: 34, height: 34, borderRadius: 10,
              background: active ? "rgba(16,185,129,0.08)" : "#F3F4F6",
              border: `1px solid ${active ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)"}`,
              color: active ? ACCENT_DARK : "#4B5563",
              fontSize: 16, cursor: active ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "inherit", transition: "all 0.2s",
            }}
              onMouseEnter={e => { if (active) { e.currentTarget.style.background = "rgba(16,185,129,0.15)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; } }}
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
        background: "#FFFFFF",
        border: "1.5px solid #111827",
        borderRadius: 28, padding: "48px 60px", zIndex: 1001, display: "flex", gap: 60,
        boxShadow: "4px 4px 0 #111827",
        animation: "fadeInUp 0.3s ease-out"
      }}>
        <button type="button" className="aura-dialog-close" aria-label="Fechar detalhes da aula" onClick={onClose} style={{ position: "absolute", top: 24, right: 24, background: "#F3F4F6", border: "1.5px solid #CBD5E1", borderRadius: "50%", width: 40, height: 40, color: "#111827", cursor: "pointer", fontSize: 24, transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.1)"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)"; }} onMouseLeave={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.borderColor = "#111827"; }}>&times;</button>

        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", background: RED + "15", color: "#B91C1C", padding: "4px 12px", borderRadius: 4, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>{area.title}</div>
          <h2 id="aura-module-title" style={{ fontSize: 36, fontWeight: 900, color: "#111827", marginBottom: 16, letterSpacing: "-0.02em", textTransform: "uppercase" }}>{modulo.title}</h2>
          <p style={{ fontSize: 15, color: "#555", marginBottom: 40, lineHeight: 1.6 }}>{area.descricao}</p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              type="button" className="aura-dialog-cta" onClick={() => { onClose(); onOpenLesson({ area, modulo }); }}
              style={{ padding: "14px 32px", background: "#00E599", border: "2px solid #111827", borderRadius: 10, color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", boxShadow: "4px 4px 0 #111827", letterSpacing: "0.02em" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; }}
            >EXPLORAR CONTEÚDO</button>
          </div>
        </div>

        <div className="module-modal-side" style={{ width: 240, borderLeft: "1px solid rgba(255,255,255,0.05)", paddingLeft: 40 }}>
          <h4 style={{ fontSize: 10, color: "#444", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Tópicos</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(modulo.subtopicos || []).map((st, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: RED, opacity: 0.3 }} />
                <span style={{ fontSize: 13, color: "#4B5563" }}>{st}</span>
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
          background: "rgba(16,185,129,0.06)", border: "1.5px solid #111827",
          color: "#047857", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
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
          background: "#FFFFFF", backdropFilter: "none",
          border: "1.5px solid #111827", borderRadius: 14,
          padding: "24px", maxWidth: 500, margin: "0 auto",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, color: "#111827", margin: 0 }}>Envie uma mensagem</h3>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", padding: 4 }}>
              <X size={16} />
            </button>
          </div>
          {sent ? (
            <div style={{ textAlign: "center", padding: "20px 0", color: "#047857", fontSize: 14, fontWeight: 600 }}>
              ✓ Mensagem enviada com sucesso!
            </div>
          ) : (
            <>
              <textarea
                value={msg} onChange={e => setMsg(e.target.value.slice(0, 1000))}
                placeholder="Escreva sua dúvida, sugestão ou feedback..."
                rows={4}
                style={{
                  width: "100%", background: "#FFFFFF", border: "1.5px solid #CBD5E1",
                  borderRadius: 10, padding: "12px 14px", color: "#111827", fontSize: 13,
                  fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", resize: "vertical",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(16,185,129,0.3)"}
                onBlur={e => e.target.style.borderColor = "#111827"}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <span style={{ fontSize: 11, color: "#555" }}>{msg.length}/1000</span>
                <button onClick={handleSend} disabled={sending || !msg.trim()} style={{
                  padding: "9px 20px", borderRadius: 8,
                  background: msg.trim() ? "#10B981" : "#E5E7EB", border: "none",
                  color: "#111827", fontSize: 13, fontWeight: 700, cursor: msg.trim() ? "pointer" : "not-allowed",
                  fontFamily: "inherit", opacity: sending ? 0.7 : 1,
                  boxShadow: msg.trim() ? "4px 4px 0 #111827" : "none",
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
function AppFooter({ session }) {
  return (
    <footer style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px 60px" }}>
      <ContactSection session={session} />
      <div style={{ height: 1, margin: "32px 0", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
      <p style={{ textAlign: "center", fontSize: 12, color: "#4B5563", margin: 0, letterSpacing: "0.02em" }}>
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

export function HomePage({ onOpenLesson, onClarityLab, searchQuery, onSearch, catalog, streak, session, onRanking, onTreino, onSimulado, userPlan, isAdmin, onUpgrade }) {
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
        <h2 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 8 }}>Resultados para "{searchQuery}"</h2>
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
            <p style={{ color: "#4B5563" }}>Nenhum módulo encontrado com esse nome.</p>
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
            <Crown size={16} color={ACCENT_DARK} />
            <span style={{ fontSize: 13, color: ACCENT_DARK, fontWeight: 700 }}>
              Você está no Plano Básico. Desbloqueie a IA Corretora e Simulados agora!
            </span>
          </div>
          <button 
            onClick={onUpgrade}
            style={{ 
              background: ACCENT, color: "#111827", border: "2px solid #111827", borderRadius: 6, 
              padding: "6px 16px", fontSize: 12, fontWeight: 800, cursor: "pointer",
              boxShadow: `4px 4px 0 #111827`
            }}
          >
            FAZER UPGRADE
          </button>
        </div>
      )}
      {/* HERO */}
      <header className="hero-section" style={{
        position: "relative", overflow: "hidden", padding: "72px 32px 56px",
        background: BG,
      }}>
        <div className="hero-content-wrapper" style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "1.5px solid #CBD5E1", borderRadius: 4, padding: "4px 12px", fontSize: 11, color: "#4B5563", marginBottom: 28, background: "#F3F4F6", letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: 600 }}>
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
            <p style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.7, maxWidth: 480, marginBottom: 36, fontWeight: 500, margin: "0 auto 36px" }}>
              Seu futuro começa aqui. Preparação completa para o IFRN.
            </p>
            <div className="hero-buttons" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <button type="button" className="aura-action aura-action--mint" onClick={() => { const t = (inProgress.length ? inProgress : recommended)[0]; if (t) setPanel(t); }}
                style={{ padding: "14px 32px", borderRadius: 10, background: "#00E599", border: "2px solid #111827", color: "#111827", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.25s", letterSpacing: "-0.01em", boxShadow: "4px 4px 0 #111827" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; }}
              >▶ Continuar estudando</button>
              <button type="button" className="aura-action" onClick={() => document.getElementById("trilhas")?.scrollIntoView({ behavior: "smooth" })}
                style={{ padding: "14px 32px", borderRadius: 10, background: "#F3F4F6", border: "1.5px solid #CBD5E1", color: "#4B5563", fontWeight: 500, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", backdropFilter: "none" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.color = "#111827"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.color = "#111827"; e.currentTarget.style.borderColor = "#111827"; }}
              >Ver catálogo</button>
            </div>
          </div>
        </div>
      </header>

      {/* STATS BAR */}
      <div style={{
        maxWidth: 1100, margin: "-28px auto 0", padding: "0 clamp(16px, 4vw, 48px)", position: "relative", zIndex: 10,
      }}>
        <div className="aura-panel aura-stats-bar" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
          background: "#FFFFFF",
          backdropFilter: "none", WebkitBackdropFilter: "none",
          border: "1.5px solid #111827",
          borderRadius: 20, padding: "22px 28px",
          boxShadow: "4px 4px 0 #111827",
        }}>
          {/* Daily Streak */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(255,140,0,0.12)", border: "1.5px solid #111827",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Flame size={22} strokeWidth={1.5} color="#FF8C00" /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#92400E", letterSpacing: "-0.02em" }}>{streak.count}</div>
              <div style={{ fontSize: 11, color: "#4B5563", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Streak Diário</div>
            </div>
          </div>

          {/* Lessons Completed */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderLeft: "1px solid #D1D5DB", paddingLeft: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Trophy size={22} strokeWidth={1.5} color={ACCENT_DARK} /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: ACCENT_DARK, letterSpacing: "-0.02em" }}>
                {catalog.areas.reduce((sum, a) => sum + a.modulos.filter(m => m.progresso === 100).length, 0)}
              </div>
              <div style={{ fontSize: 11, color: "#4B5563", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Aulas Concluídas</div>
            </div>
          </div>

          {/* Next Milestone */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, borderLeft: "1px solid #D1D5DB", paddingLeft: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
            }}><Target size={22} strokeWidth={1.5} color="#a78bfa" /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#6D28D9", letterSpacing: "-0.02em" }}>
                {(() => {
                  const next = STREAK_MEDALS.find(m => streak.count < m.days);
                  return next ? `${next.days - streak.count}d` : <Star size={16} color="#FFD700" />;
                })()}
              </div>
              <div style={{ fontSize: 11, color: "#4B5563", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Próxima Medalha</div>
            </div>
          </div>
        </div>
      </div>

      {/* RANKING CARD */}
      <div style={{ maxWidth: 1100, margin: "24px auto 0", padding: "0 clamp(16px, 4vw, 48px)" }}>
        <RankingCard onOpenRanking={onRanking} session={session} />
      </div>

      {/* INTEGRATION CARDS — Next Mission + Weak Areas */}
      <div className="resp-grid-2 aura-home-features" style={{ maxWidth: 1100, margin: "24px auto 0", padding: "0 clamp(16px, 4vw, 48px)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Next Mission */}
        {nextMission && (
          <div style={{
            background: "#FFFFFF", backdropFilter: "none",
            border: "1.5px solid #111827", borderRadius: 16, padding: "20px 22px",
            cursor: "pointer", transition: "all 0.2s",
          }}
            onClick={() => onTreino?.()}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.3)"; e.currentTarget.style.boxShadow = "5px 5px 0 #111827"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.12)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: `${ACCENT}15`, border: `1px solid ${ACCENT}25`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Footprints size={16} color={ACCENT_DARK} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: ACCENT_DARK, textTransform: "uppercase", letterSpacing: "0.08em" }}>Próxima Missão</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 4 }}>{nextMission.modulo.title}</div>
            <div style={{ fontSize: 12, color: "#4B5563" }}>{nextMission.area.title}</div>
            {nextMission.modulo.progresso > 0 && (
              <div style={{ marginTop: 10, height: 4, borderRadius: 2, background: "#E5E7EB", overflow: "hidden" }}>
                <div style={{ width: `${nextMission.modulo.progresso}%`, height: "100%", background: ACCENT, borderRadius: 2 }} />
              </div>
            )}
          </div>
        )}

        {/* Weak Areas from Simulado */}
        {weakRecommendations.length > 0 ? (
          <div style={{
            background: "#FFFFFF", backdropFilter: "none",
            border: "1.5px solid #111827", borderRadius: 16, padding: "20px 22px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(239,68,68,0.12)", border: "1.5px solid #111827",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <AlertTriangle size={16} color="#ef4444" />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "#B91C1C", textTransform: "uppercase", letterSpacing: "0.08em" }}>Reforçar</span>
            </div>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Baseado nos seus simulados:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {weakRecommendations.map(({ area, modulo }) => (
                <div key={modulo.slug} onClick={() => setPanel({ area, modulo })} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
                  borderRadius: 8, background: "#F3F4F6", border: `1.5px solid ${BORDER}`,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.background = "#F3F4F6"}
                >
                  {area.icon && <area.icon size={14} color="#ef4444" strokeWidth={1.5} />}
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#374151", flex: 1 }}>{modulo.title}</span>
                  <ChevronRight size={12} color="#555" />
                </div>
              ))}
            </div>
          </div>
        ) : !nextMission ? null : (
          <div style={{
            background: "#FFFFFF", backdropFilter: "none",
            border: "1.5px solid #111827", borderRadius: 16, padding: "20px 22px",
            cursor: "pointer",
          }} onClick={onSimulado}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(79,124,255,0.12)", border: "1.5px solid #111827",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Brain size={16} color="#4F7CFF" />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "#1D4ED8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Simulado IA</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 4 }}>Teste seus conhecimentos</div>
            <div style={{ fontSize: 12, color: "#4B5563" }}>Faça um simulado e descubra suas áreas fracas</div>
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

