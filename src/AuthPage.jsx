import React, { useState, useEffect, useRef } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import logoTopadoNew from "./assets/logo_main.png";
import iconTopado from "./assets/icon_topado.png";
import { FileText, Volume2, Puzzle, BookMarked, Network, PenLine, Sparkles, Target, Brain, ShieldCheck, Zap } from "lucide-react";

/* ══════════════════════════════════════════════════
   STARFIELD BACKGROUND — Cosmic particles + grammar symbols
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
    const PARTICLE_COUNT = 100;
    const SYMBOLS = ["?", "!", ".", ",", ";", ":", "á", "é", "ã", "ç", "ê", "ô", "à", "•", "°", "—"];
    const shootingStars = [];

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.4,
        len: 60 + Math.random() * 80,
        speed: 4 + Math.random() * 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 0.6 + Math.random() * 0.3,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
      });
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function init() {
      resize();
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.15 - 0.05,
          size: Math.random() * 2 + 0.8,
          opacity: Math.random() * 0.12 + 0.02,
          type: Math.random() > 0.5 ? "symbol" : "dot",
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          green: Math.random(),
        });
      }
    }

    let lastSpawn = 0;
    function draw(ts) {
      ctx.clearRect(0, 0, w, h);

      // Spawn shooting stars periodically
      if (ts - lastSpawn > 2000 + Math.random() * 3000) {
        spawnShootingStar();
        lastSpawn = ts;
      }

      // Draw particles
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        ctx.globalAlpha = p.opacity;
        if (p.type === "dot") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          const g = Math.floor(80 + p.green * 105);
          ctx.fillStyle = `rgba(16,${g},129,0.6)`;
          ctx.fill();
        } else {
          const g = Math.floor(100 + p.green * 85);
          ctx.fillStyle = `rgba(16,${g},129,0.5)`;
          ctx.font = `${p.size * 7}px 'Plus Jakarta Sans', monospace`;
          ctx.fillText(p.symbol, p.x, p.y);
        }
      }

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life -= s.decay;
        if (s.life <= 0) { shootingStars.splice(i, 1); continue; }

        const tailX = s.x - Math.cos(s.angle) * s.len;
        const tailY = s.y - Math.sin(s.angle) * s.len;
        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, "rgba(16,185,129,0)");
        grad.addColorStop(0.7, `rgba(16,185,129,${s.opacity * s.life * 0.4})`);
        grad.addColorStop(1, `rgba(255,255,255,${s.opacity * s.life})`);

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.life * 0.8})`;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    init();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        willChange: "transform",
      }}
    />
  );
}

/* ══════════════════════════════════════════════════
   SHIMMER CSS
══════════════════════════════════════════════════ */
const shimmerCSS = `
@keyframes cosmicShimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes floatIn {
  0% { opacity: 0; transform: translateY(24px) scale(0.97); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes floatInDelay {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
.cosmic-shimmer-btn {
  background: linear-gradient(
    110deg,
    #10B981 0%, #10B981 30%,
    #34d399 50%,
    #10B981 70%, #10B981 100%
  ) !important;
  background-size: 200% 100% !important;
  animation: cosmicShimmer 3s ease-in-out infinite !important;
}
.cosmic-shimmer-btn:hover {
  box-shadow: 0 6px 24px rgba(16,185,129,0.35) !important;
}
.cosmic-float-in {
  animation: floatIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.cosmic-float-delay {
  animation: floatInDelay 0.7s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.cosmic-input:focus {
  border-color: rgba(16,185,129,0.4) !important;
  box-shadow: 0 0 0 3px rgba(16,185,129,0.08) !important;
}
.cosmic-input::placeholder { color: rgba(255,255,255,0.3); }
.cosmic-input:-webkit-autofill,
.cosmic-input:-webkit-autofill:hover,
.cosmic-input:-webkit-autofill:focus,
.cosmic-input:-webkit-autofill:active {
  -webkit-text-fill-color: #fff !important;
  -webkit-box-shadow: 0 0 0px 1000px rgba(9,9,11,0.95) inset !important;
  box-shadow: 0 0 0px 1000px rgba(9,9,11,0.95) inset !important;
  caret-color: #fff !important;
  transition: background-color 9999s ease-in-out 0s;
}
.module-card-cosmic {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.module-card-cosmic:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(16,185,129,0.12) !important;
  border-color: rgba(16,185,129,0.3) !important;
}
`;

if (typeof document !== "undefined" && !document.getElementById("cosmic-auth-styles")) {
  const style = document.createElement("style");
  style.id = "cosmic-auth-styles";
  style.textContent = shimmerCSS;
  document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════
   MODULE DATA for cards
══════════════════════════════════════════════════ */
const MODULES = [
  { icon: FileText, title: "Interpretação", desc: "Análise e compreensão de textos", color: "#10B981" },
  { icon: Volume2, title: "Fonologia", desc: "Sons, sílabas e acentuação", color: "#06B6D4" },
  { icon: Puzzle, title: "Formação", desc: "Estrutura e formação de palavras", color: "#8B5CF6" },
  { icon: BookMarked, title: "Classes", desc: "Classes gramaticais essenciais", color: "#EC4899" },
  { icon: Network, title: "Sintaxe", desc: "Análise sintática e períodos", color: "#F59E0B" },
  { icon: PenLine, title: "Ortografia", desc: "Escrita correta e regras", color: "#EF4444" },
];

const FEATURES = [
  { icon: Brain, title: "IA Corretora", desc: "Correção inteligente de redações" },
  { icon: Target, title: "Treino Gamificado", desc: "Exercícios estilo Duolingo" },
  { icon: Zap, title: "Foco Total", desc: "Pomodoro integrado para estudos" },
  { icon: ShieldCheck, title: "Edital Mapeado", desc: "Conteúdo 100% alinhado ao IFRN" },
  { icon: Sparkles, title: "Banco de Questões com IA", desc: "Questões geradas por IA no padrão FUNCERN" },
];

/* ══════════════════════════════════════════════════
   AUTH PAGE
══════════════════════════════════════════════════ */
export default function AuthPage({ onAuthSuccess, onBack }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [forgotCpf, setForgotCpf] = useState("");
  const [recoveredCreds, setRecoveredCreds] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    // Login success, App.jsx will handle redirection based on isActive status
    setLoading(false);
    if (onAuthSuccess) onAuthSuccess();
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { display_name: displayName || "Estudante" }, emailRedirectTo: window.location.origin },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    if (data?.user && accessCode.trim()) {
      const { data: redeemed } = await supabase.rpc("redeem_access_code", { _code: accessCode.trim().toUpperCase(), _user_id: data.user.id });
      if (!redeemed) {
        setError("Código de acesso inválido ou já utilizado. Sua conta foi criada, mas está inativa.");
        setLoading(false);
        return;
      }
      setMessage("Conta criada e ativada com sucesso! Faça login para começar.");
    } else if (data?.user && !accessCode.trim()) {
      setMessage("Conta criada com sucesso! Como você não usou um código de acesso, sua conta está aguardando ativação (pagamento).");
    }
    setMode("login");
    setLoading(false);
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setRecoveredCreds(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/recover-access`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ email, cpf: forgotCpf }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Não foi possível recuperar o acesso.");
      else setRecoveredCreds({ email: data.email, password: data.password });
    } catch (err) {
      setError("Erro de conexão. Tente novamente.");
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(9,9,11,0.7)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: "13px 16px",
    color: "#fff",
    fontSize: 14,
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    backdropFilter: "blur(4px)",
  };

  const labelStyle = {
    display: "block",
    fontSize: 11,
    fontWeight: 800,
    color: "rgba(255,255,255,0.35)",
    textTransform: "uppercase",
    marginBottom: 8,
    letterSpacing: "0.08em",
  };

  const switchMode = (newMode) => { setMode(newMode); setError(""); setMessage(""); };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#09090b",
      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <StarfieldBackground />

      {/* Radial glow */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(16,185,129,0.07) 0%, transparent 70%)",
      }} />

      {/* Header */}
      <nav className="nav-top-bar" style={{
        position: "relative", zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 32px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {onBack && (
            <button 
              onClick={onBack}
              style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff", padding: "6px 12px", borderRadius: 8, cursor: "pointer",
                fontSize: 12, fontWeight: 600, fontFamily: "inherit"
              }}
            >
              ← Voltar
            </button>
          )}
          <img src={logoTopadoNew} alt="Plataforma AURA — Português para o IFRN" style={{ height: 44, objectFit: "contain" }} />
        </div>
        <button
          onClick={() => switchMode("login")}
          style={{
            padding: "8px 20px", borderRadius: 8,
            background: "transparent",
            border: "1px solid rgba(16,185,129,0.3)",
            color: "#fff", fontSize: 13, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(16,185,129,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          Entrar
        </button>
      </nav>

      {/* Split-Screen Hero */}
      <div className="cosmic-float-in" style={{
        position: "relative", zIndex: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 77px)",
        padding: "40px 24px",
        gap: 64,
        flexWrap: "wrap",
      }}>
        {/* LEFT — Headline */}
        <div style={{
          flex: "1 1 380px",
          maxWidth: 520,
          textAlign: "left",
        }}>
          <img src={logoTopadoNew} alt="Plataforma AURA" style={{ height: 72, objectFit: "contain", marginBottom: 24, display: "block" }} />
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 900,
            lineHeight: 1.15,
            color: "#fff",
            margin: 0,
            letterSpacing: "-0.02em",
          }}>
            Seu futuro começa aqui.{" "}
            <br />
            Preparação completa para o
          </h1>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 900,
            lineHeight: 1.15,
            margin: "4px 0 0 0",
            letterSpacing: "-0.02em",
            color: "#10B981",
            textShadow: "0 0 40px rgba(16,185,129,0.4), 0 0 80px rgba(16,185,129,0.15)",
          }}>
            Exame do IFRN.
          </h1>
          <p style={{
            fontSize: 16, color: "rgba(255,255,255,0.45)",
            marginTop: 20, lineHeight: 1.7, maxWidth: 420,
          }}>
            Domine a língua portuguesa com aulas focadas no edital do IFRN, exercícios interativos e inteligência artificial ao seu lado.
          </p>

          {/* Feature pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "7px 14px", borderRadius: 20,
                background: "rgba(16,185,129,0.06)",
                border: "1px solid rgba(16,185,129,0.12)",
              }}>
                <f.icon size={14} strokeWidth={1.5} color="#10B981" />
                <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>{f.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Glassmorphism Login Form */}
        <div style={{
          flex: "1 1 380px",
          maxWidth: 440,
          width: "100%",
        }}>
          <div style={{
            background: "rgba(9,9,11,0.4)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(16,185,129,0.15)",
            borderRadius: 20,
            padding: "36px 32px",
            boxShadow: "0 0 60px rgba(16,185,129,0.08), 0 20px 60px rgba(0,0,0,0.3)",
            position: "relative",
          }}>
            {/* Neon glow behind */}
            <div style={{
              position: "absolute", inset: -2, borderRadius: 22, zIndex: -1,
              background: "transparent",
              boxShadow: "0 0 25px rgba(16,185,129,0.15), 0 0 50px rgba(16,185,129,0.05)",
              pointerEvents: "none",
            }} />

            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#fff", margin: 0 }}>
                {mode === "login" ? "Bem-vindo de volta" : mode === "signup" ? "Crie sua conta" : "Recuperar senha"}
              </h2>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 6 }}>
                {mode === "login" ? "Entre para continuar seus estudos" :
                 mode === "signup" ? "Comece sua jornada de aprovação" :
                 "Enviaremos um link de recuperação"}
              </p>
            </div>

            {error && (
              <div style={{
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#f87171",
              }}>{error}</div>
            )}
            {message && (
              <div style={{
                background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#34d399",
              }}>{message}</div>
            )}

            {/* LOGIN */}
            {mode === "login" && (
              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>Email</label>
                  <input className="cosmic-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required style={inputStyle} />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>Senha</label>
                  <input className="cosmic-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required minLength={6} style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} className="cosmic-shimmer-btn" style={{
                  width: "100%", padding: "14px", borderRadius: 12,
                  border: "none", color: "#fff", fontWeight: 700, fontSize: 14,
                  cursor: loading ? "wait" : "pointer", fontFamily: "inherit",
                  opacity: loading ? 0.7 : 1, transition: "all 0.2s",
                  boxShadow: "0 4px 20px rgba(16,185,129,0.25)",
                }}>
                  {loading ? "Entrando..." : "Entrar"}
                </button>
                <div style={{ textAlign: "center", marginTop: 14 }}>
                  <button type="button" onClick={() => switchMode("forgot")}
                    style={{ background: "none", border: "none", color: "rgba(255,255,255,0.3)", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#10B981"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <div style={{ textAlign: "center", marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>Não tem conta? </span>
                  <button type="button" onClick={() => switchMode("signup")}
                    style={{ background: "none", border: "none", color: "#10B981", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    Criar conta
                  </button>
                </div>
              </form>
            )}

            {/* SIGNUP */}
            {mode === "signup" && (
              <form onSubmit={handleSignup}>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Nome</label>
                  <input className="cosmic-input" type="text" value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Seu nome" required style={inputStyle} />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Email</label>
                  <input className="cosmic-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required style={inputStyle} />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Senha</label>
                  <input className="cosmic-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required minLength={6} style={inputStyle} />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>
                    Código de Acesso
                    <span style={{ fontWeight: 400, textTransform: "none", color: "rgba(255,255,255,0.2)", marginLeft: 6 }}>(fornecido pelo professor)</span>
                  </label>
                  <input className="cosmic-input" type="text" value={accessCode} onChange={e => setAccessCode(e.target.value.toUpperCase())} placeholder="XXXX-XXXX"
                    style={{ ...inputStyle, fontFamily: "monospace", letterSpacing: "0.1em", textTransform: "uppercase" }} />
                </div>
                <button type="submit" disabled={loading} className="cosmic-shimmer-btn" style={{
                  width: "100%", padding: "14px", borderRadius: 12,
                  border: "none", color: "#fff", fontWeight: 700, fontSize: 14,
                  cursor: loading ? "wait" : "pointer", fontFamily: "inherit",
                  opacity: loading ? 0.7 : 1,
                  boxShadow: "0 4px 20px rgba(16,185,129,0.25)",
                }}>
                  {loading ? "Criando conta..." : "Criar conta"}
                </button>
                <div style={{ textAlign: "center", marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>Já tem conta? </span>
                  <button type="button" onClick={() => switchMode("login")}
                    style={{ background: "none", border: "none", color: "#10B981", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    Entrar
                  </button>
                </div>
              </form>
            )}

            {/* FORGOT */}
            {mode === "forgot" && (
              recoveredCreds ? (
                <div>
                  <div style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.35)", marginBottom: 16 }}>
                    <div style={{ color: "#10B981", fontSize: 11, fontWeight: 800, letterSpacing: 0.6, textTransform: "uppercase", marginBottom: 10, textAlign: "center" }}>✓ Acesso restaurado</div>
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>E-mail / Login</div>
                      <div style={{ fontSize: 13, color: "#fff", background: "rgba(0,0,0,0.4)", padding: "10px 12px", borderRadius: 8, fontFamily: "ui-monospace, monospace", wordBreak: "break-all" }}>{recoveredCreds.email}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>Nova senha provisória</div>
                      <div style={{ fontSize: 20, color: "#10B981", background: "rgba(0,0,0,0.4)", padding: "10px 12px", borderRadius: 8, fontFamily: "ui-monospace, monospace", letterSpacing: 6, fontWeight: 800, textAlign: "center" }}>{recoveredCreds.password}</div>
                    </div>
                    <p style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", margin: "12px 0 0", textAlign: "center", lineHeight: 1.5 }}>⚠️ Você será forçado a trocar a senha no primeiro acesso.</p>
                  </div>
                  <button type="button" onClick={() => { setRecoveredCreds(null); setForgotCpf(""); switchMode("login"); }}
                    className="cosmic-shimmer-btn" style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 20px rgba(16,185,129,0.25)" }}>
                    Ir para login
                  </button>
                </div>
              ) : (
              <form onSubmit={handleForgot}>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 12, marginBottom: 16, lineHeight: 1.5 }}>
                  Informe o e-mail e o CPF usados na compra. Geramos uma nova senha provisória na hora — sem precisar de e-mail.
                </p>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Email</label>
                  <input className="cosmic-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required style={inputStyle} />
                </div>
                <div style={{ marginBottom: 22 }}>
                  <label style={labelStyle}>CPF</label>
                  <input className="cosmic-input" type="text" value={forgotCpf} onChange={e => setForgotCpf(e.target.value)} placeholder="000.000.000-00" required style={inputStyle} />
                </div>
                <button type="submit" disabled={loading} className="cosmic-shimmer-btn" style={{
                  width: "100%", padding: "14px", borderRadius: 12,
                  border: "none", color: "#fff", fontWeight: 700, fontSize: 14,
                  cursor: loading ? "wait" : "pointer", fontFamily: "inherit",
                  opacity: loading ? 0.7 : 1,
                  boxShadow: "0 4px 20px rgba(16,185,129,0.25)",
                }}>
                  {loading ? "Verificando..." : "Recuperar acesso"}
                </button>
                <div style={{ textAlign: "center", marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <button type="button" onClick={() => switchMode("login")}
                    style={{ background: "none", border: "none", color: "#10B981", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    ← Voltar para login
                  </button>
                </div>
              </form>
              )
            )}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
         MODULE CARDS SECTION
      ══════════════════════════════════════════════ */}
      <div className="cosmic-float-delay" style={{
        position: "relative", zIndex: 5,
        padding: "0 24px 60px",
        maxWidth: 1100,
        margin: "0 auto",
      }}>
        {/* Section title */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            fontSize: 10, fontWeight: 800, color: "#10B981",
            textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8,
          }}>
            Conteúdo Completo
          </div>
          <h2 style={{
            fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, color: "#fff",
            margin: 0,
          }}>
            Tudo que você precisa para o IFRN
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", marginTop: 8 }}>
            6 áreas de estudo com aulas, exercícios e correção por IA
          </p>
        </div>

        {/* Module grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16,
        }}>
          {MODULES.map(mod => (
            <div key={mod.title} className="module-card-cosmic" style={{
              background: "rgba(24,24,27,0.3)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.04)",
              borderBottom: `2px solid ${mod.color}40`,
              borderRadius: 14,
              padding: "24px 18px",
              textAlign: "center",
              cursor: "default",
              boxShadow: `0 4px 20px ${mod.color}08`,
            }}>
              {/* Crystal icon */}
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `linear-gradient(135deg, ${mod.color}15, ${mod.color}08)`,
                border: `1px solid ${mod.color}25`,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 14px",
                boxShadow: `0 0 16px ${mod.color}15`,
              }}>
                <mod.icon size={20} strokeWidth={1.5} color={mod.color} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
                {mod.title}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", lineHeight: 1.5 }}>
                {mod.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: "relative", zIndex: 5,
        textAlign: "center", padding: "32px 24px",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.15)", margin: 0 }}>
          PREPARATÓRIO IFRN — 9º ANO — PROFESSOR CHRISTIAN SIQUEIRA
        </p>
      </div>
    </div>
  );
}
