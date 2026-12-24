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
function LeaderboardRow({ student, index, currentUserId, detailed = false }) {
  const level = getLevelInfo(student.level);
  const isMe = currentUserId === student.user_id;
  const position = index + 1;
  return (
    <li className={"aura-rank-row" + (isMe ? " aura-rank-row--me" : "")} data-position={position}>
      <span className="aura-rank-position" aria-label={position + "º lugar"}>{position}º</span>
      <img className="aura-rank-avatar" src={student.avatar_url || userProfile} alt="" loading="lazy" />
      <div className="aura-rank-info">
        <div className="aura-rank-name">{student.display_name || "Estudante"}{isMe && <span className="aura-rank-you">Você</span>}</div>
        <div className="aura-rank-level">
          <span className="aura-rank-level-dot" style={{ background: level.color }} aria-hidden="true" />
          {detailed && "Nv. " + student.level + " · "}{level.name}
          {detailed && <span className="aura-rank-lessons"> · {student.lessons_completed || 0} aulas</span>}
        </div>
      </div>
      <div className="aura-rank-points">
        <strong>{(student.total_xp || 0).toLocaleString("pt-BR")}</strong>
        <span>XP</span>
      </div>
    </li>
  );
}

export function RankingCard({ onOpenRanking, session }) {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.rpc("get_leaderboard", { _limit: 5 }).then(({ data }) => {
      if (data) setLeaders(data);
      setLoading(false);
    });
  }, []);

  return (
    <section className="aura-panel aura-ranking-card" aria-labelledby="aura-ranking-heading">
      <header className="aura-ranking-header">
        <div className="aura-ranking-heading">
          <span className="aura-icon-tile aura-icon-tile--yellow"><Crown size={24} strokeWidth={2.5} aria-hidden="true" /></span>
          <div>
            <h3 id="aura-ranking-heading">Ranking</h3>
            <p>Top 5 da plataforma</p>
          </div>
        </div>
        <button type="button" className="aura-action aura-action--compact aura-action--mint" onClick={onOpenRanking}>
          Ver tudo <ArrowRight size={15} aria-hidden="true" strokeWidth={2.5} />
        </button>
      </header>
      {loading ? (
        <p className="aura-ranking-empty" role="status">Carregando ranking...</p>
      ) : leaders.length === 0 ? (
        <p className="aura-ranking-empty">Nenhum estudante no ranking ainda. Comece a estudar para aparecer aqui!</p>
      ) : (
        <ol className="aura-rank-list">
          {leaders.map((student, index) => <LeaderboardRow key={student.user_id} student={student} index={index} currentUserId={session?.user?.id} />)}
        </ol>
      )}
    </section>
  );
}

/* ── Full Ranking Page ── */
export function RankingPage({ session, onHome }) {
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

  const myRank = leaders.findIndex(l => l.user_id === session?.user?.id) + 1;
  const lvl = myXp ? getLevelInfo(myXp.level) : XP_LEVELS[0];
  const nextXp = myXp ? getNextLevelXp(myXp.level) : 100;
  const currentLevelXp = lvl.minXp;
  const progress = myXp && nextXp ? Math.min(100, Math.max(0, ((myXp.total_xp - currentLevelXp) / (nextXp - currentLevelXp)) * 100)) : 0;

  return (
    <main className="aura-ranking-page">
      <button type="button" className="aura-action aura-action--compact" onClick={onHome}><ChevronLeft size={16} aria-hidden="true" /> Voltar ao início</button>
      <header className="aura-ranking-page-header">
        <span className="aura-icon-tile aura-icon-tile--yellow"><Trophy size={28} strokeWidth={2.5} aria-hidden="true" /></span>
        <div><h1>Ranking AURA</h1><p>Os alunos mais engajados da plataforma</p></div>
      </header>
      {myXp && (
        <section className="aura-panel aura-ranking-summary">
          <div className="aura-ranking-summary-head">
            <span className="aura-icon-tile" style={{ background: "#D1FAE5" }} aria-hidden="true">{lvl.icon}</span>
            <div className="aura-ranking-summary-name"><span>Nível {myXp.level} · {lvl.name}</span><strong>{(myXp.total_xp || 0).toLocaleString("pt-BR")} XP</strong></div>
            {myRank > 0 && <div className="aura-ranking-position"><strong>#{myRank}</strong><span>Posição</span></div>}
          </div>
          {nextXp && (
            <div className="aura-ranking-progress">
              <div><span>Nível {myXp.level}</span><span>{myXp.total_xp}/{nextXp} XP</span><span>Nível {myXp.level + 1}</span></div>
              <div className="aura-meter" role="progressbar" aria-label="Progresso para o próximo nível" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div style={{ width: progress + "%" }} /></div>
            </div>
          )}
          <div className="aura-ranking-stats">
            {[
              { label: "Aulas", value: myXp.lessons_completed, icon: BookOpen, tone: "mint" },
              { label: "Treinos", value: myXp.training_sessions, icon: Target, tone: "yellow" },
              { label: "Sessões", value: myXp.study_sessions, icon: Timer, tone: "violet" },
            ].map(s => <div key={s.label} className={"aura-ranking-stat aura-tone--" + s.tone}><s.icon size={19} strokeWidth={2.5} aria-hidden="true" /><strong>{s.value || 0}</strong><span>{s.label}</span></div>)}
          </div>
        </section>
      )}
      <section className="aura-panel aura-ranking-guide">
        <h3><Zap size={18} aria-hidden="true" /> Como ganhar XP</h3>
        <div className="aura-ranking-guide-grid">
          {[["Completar uma aula", "+100 XP"], ["Avançar seção da aula", "+15 XP"], ["Sessão de treino", "+50 XP"], ["Sessão de estudo (Pomodoro)", "+30 XP"]].map(([action, xp]) => <div key={action}><span>{action}</span><strong>{xp}</strong></div>)}
        </div>
      </section>
      <section className="aura-panel aura-ranking-card">
        <h3>Classificação geral</h3>
        {loading ? <p className="aura-ranking-empty" role="status">Carregando ranking...</p> : leaders.length === 0 ? <p className="aura-ranking-empty">Nenhum estudante no ranking ainda. Complete aulas e treinos para ser o primeiro!</p> : (
          <ol className="aura-rank-list">{leaders.map((student, index) => <LeaderboardRow key={student.user_id} student={student} index={index} currentUserId={session?.user?.id} detailed />)}</ol>
        )}
      </section>
    </main>
  );
}

