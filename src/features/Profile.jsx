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
export function ProfilePage({ user, onUpdateUser, onHome, onUpgrade, session, userPlan }) {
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

      <h1 style={{ fontSize: 32, fontWeight: 900, color: "#111827", marginBottom: 40 }}>Editar Perfil</h1>

      <div className="profile-grid aura-panel" style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, alignItems: "start", background: CARD_BG, padding: 32, borderRadius: 12, border: `1.5px solid ${BORDER}` }}>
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
            style={{ position: "absolute", bottom: -10, right: -10, width: 36, height: 36, borderRadius: "50%", background: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "4px 4px 0 #111827", transition: "transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >✏️</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 800, color: "#555", textTransform: "uppercase", marginBottom: 8 }}>Plano Atual</label>
            <div style={{ 
              padding: "12px 16px", 
              background: userPlan === 'completo' ? "rgba(16,185,129,0.1)" : "#F3F4F6", 
              borderRadius: 6, 
              border: userPlan === 'completo' ? `1px solid ${ACCENT}40` : "1.5px solid #CBD5E1", 
              fontSize: 14, 
              color: userPlan === 'completo' ? ACCENT_DARK : "#4B5563",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <span>{userPlan === 'completo' ? "🏆 Plano Completo" : (userPlan === 'basico' ? "📘 Plano Básico" : "Nenhum")}</span>
              {userPlan === 'basico' && (
                <button 
                  onClick={onUpgrade}
                  style={{ background: ACCENT, color: "#111827", border: "2px solid #111827", borderRadius: 4, padding: "4px 12px", fontSize: 11, fontWeight: 800, cursor: "pointer" }}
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
            <div key={stat.label} style={{ background: "#F3F4F6", padding: 20, borderRadius: 6, border: `1.5px solid ${BORDER}` }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#111827", marginBottom: 4 }}>{stat.val}</div>
              <div style={{ fontSize: 11, color: "#555", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

