import React, { useState, useEffect, useRef } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import logoTopadoNew from "./assets/logo_main.png";
import {
  FileText, Volume2, Puzzle, BookMarked, Network, PenLine,
  Sparkles, Target, Brain, ShieldCheck, ChevronRight,
  CheckCircle, ArrowRight, Star, Trophy, Users,
  XCircle, AlertTriangle, Cpu, LineChart, Compass, Flame,
  Lock, HeartHandshake, Zap, BookOpen, MessageSquare, Award,
} from "lucide-react";
import PixCheckoutModal from "./components/PixCheckoutModal";

/* ══════════════════════════════════════════════════
   STARFIELD BACKGROUND
   ══════════════════════════════════════════════════ */
function StarfieldBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let w, h;
    const particles = [];
    const PARTICLE_COUNT = 120;
    const SYMBOLS = ["?", "!", ".", ",", ";", ":", "á", "é", "ã", "ç", "ê", "ô", "à", "•", "°", "—"];
    const shootingStars = [];
    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * w * 0.8, y: Math.random() * h * 0.4,
        len: 60 + Math.random() * 80, speed: 4 + Math.random() * 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 0.6 + Math.random() * 0.3, life: 1,
        decay: 0.008 + Math.random() * 0.008,
      });
    }
    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    function init() {
      resize(); particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.12 - 0.03,
          size: Math.random() * 1.8 + 0.6, opacity: Math.random() * 0.12 + 0.02,
          type: Math.random() > 0.5 ? "symbol" : "dot",
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], green: Math.random(),
        });
      }
    }
    let lastSpawn = 0;
    function draw(ts) {
      ctx.clearRect(0, 0, w, h);
      if (ts - lastSpawn > 2500 + Math.random() * 3500) { spawnShootingStar(); lastSpawn = ts; }
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        ctx.globalAlpha = p.opacity;
        if (p.type === "dot") {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(16,${80 + Math.floor(p.green * 105)},129,0.6)`; ctx.fill();
        } else {
          ctx.fillStyle = `rgba(16,${100 + Math.floor(p.green * 85)},129,0.5)`;
          ctx.font = `${p.size * 7}px 'Plus Jakarta Sans', monospace`;
          ctx.fillText(p.symbol, p.x, p.y);
        }
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += Math.cos(s.angle) * s.speed; s.y += Math.sin(s.angle) * s.speed;
        s.life -= s.decay;
        if (s.life <= 0) { shootingStars.splice(i, 1); continue; }
        const tX = s.x - Math.cos(s.angle) * s.len, tY = s.y - Math.sin(s.angle) * s.len;
        const grad = ctx.createLinearGradient(tX, tY, s.x, s.y);
        grad.addColorStop(0, "rgba(16,185,129,0)");
        grad.addColorStop(0.7, `rgba(16,185,129,${s.opacity * s.life * 0.4})`);
        grad.addColorStop(1, `rgba(255,255,255,${s.opacity * s.life})`);
        ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(tX, tY); ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.life * 0.8})`; ctx.fill();
      }
      ctx.globalAlpha = 1; animId = requestAnimationFrame(draw);
    }
    init(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", willChange: "transform" }} />;
}

/* ══════════════════════════════════════════════════
   STYLES & TOKENS
   ══════════════════════════════════════════════════ */
const ACCENT = "#10B981";
const ACCENT_SOFT = "#34d399";
const BG = "#09090b";
const CARD_BG = "rgba(24, 24, 27, 0.6)";

const pageCSS = `
@keyframes cosmicShimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
@keyframes floatIn { 0% { opacity: 0; transform: translateY(28px); } 100% { opacity: 1; transform: translateY(0); } }
@keyframes neonPulse { 0%,100% { box-shadow: 0 0 24px rgba(16,185,129,0.25); } 50% { box-shadow: 0 0 48px rgba(16,185,129,0.5); } }
@keyframes orbGlow { 0%,100% { opacity: 0.45; transform: translate(-50%,-50%) scale(1); } 50% { opacity: 0.75; transform: translate(-50%,-50%) scale(1.08); } }
@keyframes typingDots { 0%,20% { opacity: 0.2; } 50% { opacity: 1; } 80%,100% { opacity: 0.2; } }
@keyframes progressFill { 0% { width: 0%; } 100% { width: var(--p,72%); } }
@keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); } 100% { box-shadow: 0 0 0 16px rgba(16,185,129,0); } }
@keyframes sweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
@keyframes streakFlicker { 0%,100% { filter: drop-shadow(0 0 6px rgba(251,146,60,0.6)); } 50% { filter: drop-shadow(0 0 14px rgba(251,146,60,0.9)); } }

.cosmic-shimmer-btn {
  background: linear-gradient(110deg, #10B981 0%, #10B981 30%, #34d399 50%, #10B981 70%, #10B981 100%) !important;
  background-size: 200% 100% !important;
  animation: cosmicShimmer 3s ease-in-out infinite !important;
}
.neon-btn { border: 1px solid rgba(16,185,129,0.4) !important; animation: neonPulse 4s infinite ease-in-out; }

.reveal { opacity: 0; transform: translateY(28px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
.reveal.in { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: .08s; }
.reveal-delay-2 { transition-delay: .16s; }
.reveal-delay-3 { transition-delay: .24s; }
.reveal-delay-4 { transition-delay: .32s; }

.feature-card { transition: all .35s cubic-bezier(.16,1,.3,1); position: relative; overflow: hidden; }
.feature-card::before {
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(16,185,129,0.08), transparent 40%);
  opacity: 0; transition: opacity .3s;
}
.feature-card:hover::before { opacity: 1; }
.feature-card:hover {
  border-color: rgba(16,185,129,0.4) !important;
  transform: translateY(-6px);
  background: rgba(16,185,129,0.04) !important;
}

.journey-step { transition: all .35s ease; }
.journey-step:hover { transform: translateY(-4px); border-color: rgba(16,185,129,0.45) !important; }

.glow-orb {
  position: absolute; width: 600px; height: 600px; border-radius: 50%;
  background: radial-gradient(circle, rgba(16,185,129,0.18) 0%, rgba(16,185,129,0) 70%);
  filter: blur(40px); pointer-events: none; animation: orbGlow 8s ease-in-out infinite;
}

.typing-dot { display:inline-block; width:6px; height:6px; border-radius:50%; background:#10B981; margin: 0 2px; animation: typingDots 1.4s infinite; }
.typing-dot:nth-child(2){ animation-delay: .2s; }
.typing-dot:nth-child(3){ animation-delay: .4s; }

.mockup-card {
  background: linear-gradient(180deg, rgba(24,24,27,0.95), rgba(9,9,11,0.95));
  border: 1px solid rgba(16,185,129,0.18);
  border-radius: 18px; padding: 18px; backdrop-filter: blur(12px);
  box-shadow: 0 30px 60px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.02), 0 0 40px rgba(16,185,129,0.12);
  position: relative; overflow: hidden;
}
.mockup-card::after {
  content: ""; position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(16,185,129,0.6), transparent);
  animation: sweep 3.5s linear infinite;
}

.bar { height: 6px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden; }
.bar > i { display:block; height:100%; background: linear-gradient(90deg, #10B981, #34d399); border-radius:999px; animation: progressFill 1.6s cubic-bezier(.16,1,.3,1) forwards; }

.pill { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:11px; font-weight:700; }

.map-node {
  position: relative; padding: 18px 20px; border-radius: 16px;
  background: rgba(24,24,27,0.7); border: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center; gap: 14px; transition: all .35s ease;
}
.map-node:hover { border-color: rgba(16,185,129,0.45); transform: translateX(4px); }
.map-connector { width: 2px; height: 28px; background: linear-gradient(180deg, rgba(16,185,129,0.6), rgba(16,185,129,0.1)); margin-left: 32px; }

.cosmic-input:-webkit-autofill,
.cosmic-input:-webkit-autofill:hover,
.cosmic-input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0px 1000px rgba(9,9,11,0.95) inset !important;
  -webkit-text-fill-color: #fff !important;
}

@media (max-width: 768px) {
  .hero-grid { grid-template-columns: 1fr !important; }
  .hero-mockup-wrap { order: 2; }
  .pricing-grid { grid-template-columns: 1fr !important; }
  .pricing-grid > .plan-featured { transform: none !important; }
}
`;

if (typeof document !== "undefined" && !document.getElementById("sales-page-styles")) {
  const style = document.createElement("style");
  style.id = "sales-page-styles";
  style.textContent = pageCSS;
  document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════
   HOOKS
   ══════════════════════════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ══════════════════════════════════════════════════
   COMPONENTS
   ══════════════════════════════════════════════════ */

const SectionTitle = ({ children, subtitle, eyebrow }) => (
  <div className="reveal" style={{ textAlign: "center", marginBottom: 56, maxWidth: 720, marginLeft: "auto", marginRight: "auto" }}>
    {eyebrow && (
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 100, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", marginBottom: 16 }}>
        <Sparkles size={12} color={ACCENT} />
        <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.08em" }}>{eyebrow}</span>
      </div>
    )}
    <h2 style={{ fontSize: "clamp(28px, 4.5vw, 42px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.15 }}>{children}</h2>
    {subtitle && <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginTop: 14, lineHeight: 1.6 }}>{subtitle}</p>}
    <div style={{ width: 60, height: 3, background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_SOFT})`, margin: "20px auto 0", borderRadius: 10, boxShadow: `0 0 20px ${ACCENT}` }}></div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const ref = useRef(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`feature-card reveal reveal-delay-${delay}`}
      style={{
        background: CARD_BG, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 18,
        padding: 26, display: "flex", flexDirection: "column", gap: 14, backdropFilter: "blur(12px)",
      }}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={24} color={ACCENT} />
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{title}</h3>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{description}</p>
    </div>
  );
};

/* Mockup elements that suggest a real product */
const HeroMockup = () => (
  <div className="hero-mockup-wrap reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
    {/* AI correcting essay */}
    <div className="mockup-card">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(16,185,129,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Brain size={14} color={ACCENT} />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>Corretor AURA IA</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Analisando sua redação<span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" /></div>
          </div>
        </div>
        <span className="pill" style={{ background: "rgba(16,185,129,0.12)", color: ACCENT }}><CheckCircle size={10} /> 920/1000</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        {[
          { l: "Coesão", v: 88 },
          { l: "Argumentação", v: 92 },
          { l: "Gramática", v: 95 },
          { l: "Proposta", v: 90 },
        ].map((c, i) => (
          <div key={c.l}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "rgba(255,255,255,0.55)", marginBottom: 4 }}>
              <span>{c.l}</span><span style={{ color: ACCENT, fontWeight: 700 }}>{c.v}%</span>
            </div>
            <div className="bar"><i style={{ "--p": `${c.v}%` }} /></div>
          </div>
        ))}
      </div>
    </div>

    {/* Question */}
    <div className="mockup-card">
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <span className="pill" style={{ background: "rgba(16,185,129,0.12)", color: ACCENT }}>Questão 14 / 30</span>
        <span className="pill" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.6)" }}>Sintaxe</span>
      </div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", lineHeight: 1.5, marginBottom: 10 }}>
        Assinale a alternativa em que a oração subordinada exerce função de <span style={{ color: ACCENT, fontWeight: 700 }}>objeto direto</span>:
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {["a) Espero que ele venha.", "b) Saiu quando amanheceu.", "c) Estudo porque quero."].map((t, i) => (
          <div key={t} style={{
            padding: "8px 10px", borderRadius: 10, fontSize: 11,
            background: i === 0 ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.03)",
            border: i === 0 ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.05)",
            color: i === 0 ? ACCENT_SOFT : "rgba(255,255,255,0.6)",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <span>{t}</span>
            {i === 0 && <CheckCircle size={12} />}
          </div>
        ))}
      </div>
    </div>

    {/* Streak */}
    <div className="mockup-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Flame size={26} color="#fb923c" style={{ animation: "streakFlicker 2s infinite" }} />
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>14 dias seguidos</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Sequência ativa · +120 XP hoje</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {[1, 1, 1, 1, 1, 1, 0].map((d, i) => (
          <div key={i} style={{
            width: 14, height: 14, borderRadius: 4,
            background: d ? "linear-gradient(135deg, #10B981, #34d399)" : "rgba(255,255,255,0.06)",
            boxShadow: d ? "0 0 8px rgba(16,185,129,0.5)" : "none"
          }} />
        ))}
      </div>
    </div>
  </div>
);

export default function SalesPage({ onLoginClick, onAccessDashboard, session, userPlan, isActive }) {
  const [loading] = useState(null);
  const [showPixModal, setShowPixModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useReveal();

  const handleBuy = (planType) => {
    setSelectedPlan(planType);
    setShowPixModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPixModal(false);
    onAccessDashboard();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const scrollPlanos = () => document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ background: BG, color: "#fff", minHeight: "100vh", position: "relative", fontFamily: "'Plus Jakarta Sans', sans-serif", overflowX: "hidden" }}>
      <StarfieldBackground />

      {/* Ambient glow orbs */}
      <div className="glow-orb" style={{ top: "10%", left: "10%" }} />
      <div className="glow-orb" style={{ top: "60%", right: "5%", animationDelay: "2s" }} />

      {/* Navbar */}
      <nav className="nav-sales nav-top-bar" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(6,8,12,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)", height: 74, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src={logoTopadoNew} alt="Plataforma AURA — Português para o IFRN" style={{ height: 48, objectFit: "contain", cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {session ? (
            <>
              {isActive ? (
                <button onClick={onAccessDashboard} style={{ padding: "10px 22px", borderRadius: 10, background: ACCENT, color: "#000", fontWeight: 800, border: "none", cursor: "pointer", fontSize: 14 }}>Meu Painel</button>
              ) : (
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Aguardando ativação...</span>
              )}
              <button onClick={handleLogout} style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600, background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>Sair</button>
            </>
          ) : (
            <button onClick={onLoginClick} style={{ color: "rgba(255,255,255,0.8)", fontWeight: 700, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", padding: "8px 18px", borderRadius: 10, cursor: "pointer", fontSize: 14, transition: "all .2s" }}>Já tenho acesso</button>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ paddingTop: 130, paddingBottom: 80, padding: "130px 24px 80px", position: "relative", zIndex: 1 }}>
        <div className="hero-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 56, alignItems: "center" }}>
          <div className="reveal">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 100, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", marginBottom: 24 }}>
              <Cpu size={14} color={ACCENT} />
              <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.08em" }}>IA + Treino + Evolução</span>
            </div>
            <h1 style={{ fontSize: "clamp(34px, 5.8vw, 60px)", fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 18 }}>
              Passe no IFRN com uma{" "}
              <span style={{
                background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_SOFT})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                textShadow: "0 0 40px rgba(16,185,129,0.4)"
              }}>preparação inteligente.</span>
            </h1>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", marginBottom: 20, fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
              <Sparkles size={14} color={ACCENT} /> IA + treino personalizado + método de evolução
            </div>
            <p style={{ fontSize: "clamp(15px, 1.6vw, 17px)", color: "rgba(255,255,255,0.6)", lineHeight: 1.65, marginBottom: 32, maxWidth: 560 }}>
              Uma plataforma criada para transformar seus estudos em uma jornada guiada: pratique questões, evolua sua redação, acompanhe seu progresso e treine exatamente o que você precisa dominar.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              {(!session || !isActive) ? (
                <button onClick={scrollPlanos} className="cosmic-shimmer-btn neon-btn" style={{ padding: "16px 30px", borderRadius: 14, color: "#000", fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10 }}>
                  Quero começar minha preparação <ArrowRight size={18} />
                </button>
              ) : (
                <button onClick={onAccessDashboard} style={{ padding: "16px 30px", borderRadius: 14, background: ACCENT, color: "#000", fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10 }}>
                  Acessar Plataforma <ArrowRight size={18} />
                </button>
              )}
              {!session && (
                <button onClick={onLoginClick} style={{ padding: "16px 30px", borderRadius: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                  Já tenho acesso
                </button>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, maxWidth: 540 }}>
              {[
                "Preparação focada no IFRN",
                "Questões geradas por IA",
                "Correção inteligente de redação",
                "Método de evolução diária",
              ].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "rgba(255,255,255,0.7)" }}>
                  <CheckCircle size={14} color={ACCENT} /> {t}
                </div>
              ))}
            </div>
          </div>

          <HeroMockup />
        </div>
      </section>

      {/* DOR / EMOCIONAL */}
      <section style={{ padding: "90px 24px", background: "rgba(255,255,255,0.012)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle eyebrow="O problema real" subtitle="Antes de mostrar a solução, precisamos olhar para o que trava a maioria dos alunos.">
            Você não precisa estudar <span style={{ color: "#f87171" }}>mais.</span><br />
            Precisa estudar <span style={{ color: ACCENT }}>certo.</span>
          </SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { q: "Estuda muito e sente que não evolui?", d: "Horas decorando sem ver nota subir.", i: AlertTriangle },
              { q: "Decora regras mas trava na prova?", d: "Sabe a teoria, mas perde nas alternativas.", i: XCircle },
              { q: "Não sabe o que estudar primeiro?", d: "Sem direção, o tempo passa e a ansiedade cresce.", i: Compass },
            ].map((c, i) => (
              <div key={c.q} className={`feature-card reveal reveal-delay-${i + 1}`} style={{
                padding: 26, background: "rgba(239,68,68,0.03)", border: "1px solid rgba(239,68,68,0.12)", borderRadius: 18,
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <c.i size={20} color="#f87171" />
                </div>
                <h4 style={{ color: "#fff", fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{c.q}</h4>
                <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{c.d}</p>
              </div>
            ))}
          </div>
          <div className="reveal reveal-delay-4" style={{ marginTop: 40, textAlign: "center", padding: 28, background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 20, maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
            <p style={{ fontSize: 17, fontWeight: 700, color: "#fff", lineHeight: 1.5 }}>
              A <span style={{ color: ACCENT }}>Plataforma AURA</span> transforma sua preparação em um caminho claro e vitorioso para o IFRN.
            </p>
          </div>
        </div>
      </section>

      {/* JORNADA */}
      <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <SectionTitle eyebrow="Sua jornada" subtitle="Uma trilha guiada do primeiro diagnóstico até o dia da prova.">
            Sua jornada até a aprovação no IFRN
          </SectionTitle>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640, margin: "0 auto" }}>
            {[
              { n: "01", t: "Diagnóstico inicial", d: "Descubra seus pontos fracos com uma avaliação personalizada.", i: Compass },
              { n: "02", t: "Treino personalizado", d: "Receba atividades adaptadas ao seu nível e necessidades.", i: Target },
              { n: "03", t: "Evolução diária", d: "Mantenha sua sequência de estudos e veja seu progresso.", i: LineChart },
              { n: "04", t: "Preparação final", d: "Chegue na prova pronto, treinado e com confiança.", i: Trophy },
            ].map((s, i, arr) => (
              <React.Fragment key={s.n}>
                <div className={`map-node reveal reveal-delay-${(i % 4) + 1}`}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                    background: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))",
                    border: "1px solid rgba(16,185,129,0.35)",
                    display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                  }}>
                    <s.i size={22} color={ACCENT} />
                    <div style={{ position: "absolute", top: -8, right: -8, fontSize: 10, fontWeight: 800, color: ACCENT, background: BG, border: "1px solid rgba(16,185,129,0.4)", padding: "2px 6px", borderRadius: 8 }}>{s.n}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{s.t}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>{s.d}</div>
                  </div>
                  <ChevronRight size={18} color={ACCENT} style={{ opacity: 0.6 }} />
                </div>
                {i < arr.length - 1 && <div className="map-connector" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* IA SECTION */}
      <section style={{ padding: "100px 24px", background: "rgba(16,185,129,0.025)", position: "relative", zIndex: 1, borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle eyebrow="Inteligência artificial" subtitle="A IA da Plataforma AURA trabalha com você todos os dias.">
            Seu professor particular,<br />disponível todos os dias.
          </SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            <FeatureCard delay={1} icon={Brain} title="IA Corretora" description="Envie sua redação e receba uma análise detalhada baseada nos critérios do IFRN." />
            <FeatureCard delay={2} icon={Sparkles} title="IA Questões" description="Milhares de exercícios adaptados para o seu nível, gerados em tempo real." />
            <FeatureCard delay={3} icon={Compass} title="IA Estudos" description="Organize sua rotina e saiba sempre qual é o próximo passo da sua jornada." />
          </div>
        </div>
      </section>

      {/* MAPA DE APRENDIZADO */}
      <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle eyebrow="Mapa do conteúdo" subtitle="Todo o edital organizado em uma trilha lógica até a aprovação.">
            Conteúdo completo do edital
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginBottom: 40 }}>
            {[
              { i: FileText, t: "Interpretação", topics: ["Gêneros", "Tipologia", "Coesão"] },
              { i: Volume2, t: "Fonologia", topics: ["Acentuação", "Sílaba tônica"] },
              { i: Puzzle, t: "Formação", topics: ["Derivação", "Composição"] },
              { i: BookMarked, t: "Classes de Palavras", topics: ["Verbos", "Pronomes", "Conjunções"] },
              { i: Network, t: "Sintaxe", topics: ["Concordância", "Subordinadas"] },
              { i: PenLine, t: "Ortografia & Redação", topics: ["Crase", "Pontuação", "Redação"] },
            ].map((m, i) => (
              <div key={m.t} className={`feature-card reveal reveal-delay-${(i % 4) + 1}`} style={{
                background: CARD_BG, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16,
                padding: 22, display: "flex", flexDirection: "column", gap: 12,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <m.i size={18} color={ACCENT} />
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{m.t}</h4>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {m.topics.map(t => (
                    <span key={t} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 6, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.5)" }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Caminho visual */}
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 12, padding: 24, background: "rgba(16,185,129,0.04)", border: "1px dashed rgba(16,185,129,0.3)", borderRadius: 18 }}>
            {["Interpretação", "Gramática", "Sintaxe", "Redação", "Aprovação"].map((t, i, arr) => (
              <React.Fragment key={t}>
                <span style={{
                  padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 700,
                  background: i === arr.length - 1 ? `linear-gradient(135deg, ${ACCENT}, ${ACCENT_SOFT})` : "rgba(255,255,255,0.05)",
                  color: i === arr.length - 1 ? "#000" : "#fff",
                  border: i === arr.length - 1 ? "none" : "1px solid rgba(255,255,255,0.1)",
                  boxShadow: i === arr.length - 1 ? `0 0 24px ${ACCENT}` : "none"
                }}>{t}</span>
                {i < arr.length - 1 && <ChevronRight size={16} color={ACCENT} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section style={{ padding: "100px 24px", background: "rgba(255,255,255,0.012)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle eyebrow="Comunidade" subtitle="Alunos reais construindo a aprovação dia após dia.">
            Alunos que estão construindo<br />sua aprovação
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {[
              { n: "Mariana S.", c: "Natal · RN", q: "Em duas semanas eu já sentia evolução. A IA corrigindo minha redação foi um divisor de águas.", r: 5 },
              { n: "João P.", c: "Mossoró · RN", q: "Eu não sabia por onde começar. A trilha me deu direção e nunca mais parei de estudar.", r: 5 },
              { n: "Ana L.", c: "Parnamirim · RN", q: "O simulado me fez sentir que já tinha feito a prova antes. Cheguei muito mais confiante.", r: 5 },
            ].map((d, i) => (
              <div key={d.n} className={`feature-card reveal reveal-delay-${i + 1}`} style={{
                background: CARD_BG, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 18,
                padding: 26, display: "flex", flexDirection: "column", gap: 14, backdropFilter: "blur(12px)",
              }}>
                <div style={{ display: "flex", gap: 2 }}>
                  {Array.from({ length: d.r }).map((_, j) => <Star key={j} size={14} color="#fbbf24" fill="#fbbf24" />)}
                </div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, fontStyle: "italic" }}>"{d.q}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_SOFT})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800, fontSize: 13 }}>
                    {d.n.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{d.n}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{d.c}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap", marginTop: 40, opacity: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Users size={16} color={ACCENT} /><span style={{ fontSize: 13 }}>Validado por alunos do RN</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Star size={16} color="#fbbf24" fill="#fbbf24" /><span style={{ fontSize: 13 }}>4.9/5 avaliação média</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Trophy size={16} color={ACCENT} /><span style={{ fontSize: 13 }}>Método validado por ciência</span></div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <SectionTitle eyebrow="Comece hoje" subtitle="Garanta sua vaga antes do próximo reajuste.">
            Escolha sua preparação
          </SectionTitle>

          <div className="pricing-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: 28,
            maxWidth: 820, margin: "0 auto", alignItems: "stretch",
          }}>
            {/* Básico */}
            <div className="reveal reveal-delay-1" style={{
              background: CARD_BG, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 22,
              padding: 34, display: "flex", flexDirection: "column", backdropFilter: "blur(12px)",
            }}>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Plano Básico</h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13.5, marginBottom: 22 }}>Para quem quer começar a estudar com método.</p>
              <div style={{ marginBottom: 26 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: ACCENT }}>R$</span>
                  <span style={{ fontSize: 44, fontWeight: 900, color: "#fff" }}>29,90</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, flex: 1 }}>
                {[
                  { ok: true, t: "Acesso aos módulos do edital" },
                  { ok: false, t: "IA Corretora ilimitada" },
                  { ok: false, t: "Simulados completos" },
                  { ok: false, t: "Banco de questões com IA" },
                  { ok: false, t: "Rotina de estudos IA" },
                ].map(f => (
                  <div key={f.t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: f.ok ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.3)" }}>
                    {f.ok ? <CheckCircle size={16} color={ACCENT} /> : <XCircle size={16} color="rgba(255,255,255,0.2)" />}
                    <span style={{ textDecoration: f.ok ? "none" : "line-through" }}>{f.t}</span>
                  </div>
                ))}
              </div>
              {isActive && (userPlan === 'basico' || userPlan === 'completo') ? (
                <button onClick={onAccessDashboard} style={{ width: "100%", padding: "15px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                  Já adquirido
                </button>
              ) : (
                <button onClick={() => handleBuy('basico')} disabled={loading !== null} style={{ width: "100%", padding: "15px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, cursor: "pointer", transition: "all .2s" }}>
                  Começar básico
                </button>
              )}
            </div>

            {/* Completo */}
            <div className="reveal reveal-delay-2 plan-featured" style={{
              background: "linear-gradient(180deg, rgba(16,185,129,0.18) 0%, rgba(9,9,11,0.4) 100%)",
              border: "1px solid rgba(16,185,129,0.45)", borderRadius: 22, padding: 34,
              display: "flex", flexDirection: "column", backdropFilter: "blur(12px)",
              position: "relative", transform: "scale(1.04)",
              boxShadow: "0 30px 60px rgba(0,0,0,0.5), 0 0 50px rgba(16,185,129,0.18)",
            }}>
              <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_SOFT})`, color: "#000", padding: "5px 14px", borderRadius: 100, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap", boxShadow: `0 0 24px ${ACCENT}` }}>
                Mais escolhido pelos aprovados
              </div>

              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6, marginTop: 4 }}>Plano Completo</h3>
              <p style={{ color: ACCENT, fontSize: 13, fontWeight: 700, marginBottom: 22 }}>Tudo o que você precisa para passar.</p>

              <div style={{ marginBottom: 26 }}>
                <span style={{ fontSize: 16, color: "rgba(255,255,255,0.35)", textDecoration: "line-through", display: "block", marginBottom: 2 }}>R$ 197</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: ACCENT }}>R$</span>
                  <span style={{ fontSize: 48, fontWeight: 900, color: "#fff" }}>59,90</span>
                </div>
                <span className="pill" style={{ marginTop: 8, background: "rgba(16,185,129,0.15)", color: ACCENT }}>
                  <Zap size={11} /> Oferta de lançamento
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, flex: 1 }}>
                {[
                  "Acesso completo ao edital",
                  "IA Corretora ilimitada",
                  "Simulados completos",
                  "Banco de questões com IA",
                  "Trilha personalizada",
                  "Correção de redação",
                ].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "rgba(255,255,255,0.85)" }}>
                    <CheckCircle size={16} color={ACCENT} /> <span>{t}</span>
                  </div>
                ))}
              </div>

              {isActive && userPlan === 'completo' ? (
                <button onClick={onAccessDashboard} style={{ width: "100%", padding: "15px", borderRadius: 12, background: ACCENT, color: "#000", fontWeight: 800, border: "none", cursor: "pointer" }}>
                  Plano Ativo
                </button>
              ) : (
                <button onClick={() => handleBuy('completo')} disabled={loading !== null} className="cosmic-shimmer-btn" style={{ width: "100%", padding: "15px", borderRadius: 12, color: "#000", fontWeight: 800, border: "none", cursor: "pointer", fontSize: 15 }}>
                  {userPlan === 'basico' ? "Fazer Upgrade" : "Quero começar agora"}
                </button>
              )}
            </div>
          </div>

          <div className="reveal" style={{ marginTop: 56, textAlign: "center" }}>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13.5, marginBottom: 8 }}>Valor promocional por tempo limitado</p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#f87171", fontSize: 12.5, fontWeight: 600 }}>
              <AlertTriangle size={14} /> O preço será reajustado nas próximas turmas
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section style={{ padding: "60px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
          {[
            { i: Lock, t: "Pagamento seguro", d: "Processamento criptografado via Asaas." },
            { i: Zap, t: "Acesso imediato", d: "Liberação automática após confirmação." },
            { i: HeartHandshake, t: "Suporte humano", d: "Tire dúvidas direto com a equipe." },
            { i: Award, t: "Método validado", d: "Construído para o estilo do IFRN." },
          ].map((b, i) => (
            <div key={b.t} className={`reveal reveal-delay-${(i % 4) + 1}`} style={{
              padding: 20, background: CARD_BG, border: "1px solid rgba(255,255,255,0.05)", borderRadius: 14,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <b.i size={18} color={ACCENT} />
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#fff" }}>{b.t}</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{b.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "64px 24px", borderTop: "1px solid rgba(255,255,255,0.06)", textAlign: "center", position: "relative", zIndex: 1 }}>
        <img src={logoTopadoNew} alt="Plataforma AURA" style={{ height: 42, opacity: 0.9, marginBottom: 20, objectFit: "contain" }} />
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, maxWidth: 600, margin: "0 auto" }}>
          <strong style={{ color: "#fff" }}>Plataforma AURA — Português para o IFRN</strong><br />
          Seu futuro começa aqui. Preparação completa para o Exame de Seleção do IFRN.<br />
          © {new Date().getFullYear()} Plataforma AURA. Todos os direitos reservados.
        </p>
      </footer>

      {showPixModal && (
        <PixCheckoutModal
          isOpen={showPixModal}
          onClose={() => setShowPixModal(false)}
          planType={selectedPlan}
          session={session}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
