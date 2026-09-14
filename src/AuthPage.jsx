import React, { useState } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import logoTopadoNew from "./assets/logo_main.png";
import {
  FileText, Volume2, Puzzle, BookMarked, Network, PenLine,
  Sparkles, Target, Brain, ShieldCheck, Zap, ArrowLeft, ArrowRight,
  CheckCircle, AlertTriangle, Clock, KeyRound, User, Mail, Lock
} from "lucide-react";

/* ══════════════════════════════════════════════════
   NEOBRUTALISM STYLES FOR AUTH
   ══════════════════════════════════════════════════ */
const authNeoCSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap');

.neo-auth-card {
  background: #FFFFFF;
  border: 2.5px solid #111827;
  border-radius: 18px;
  box-shadow: 6px 6px 0px #111827;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.neo-auth-input {
  width: 100%;
  background: #FFFFFF;
  border: 2px solid #111827;
  border-radius: 10px;
  padding: 12px 14px;
  color: #111827;
  font-size: 14px;
  font-weight: 600;
  font-family: 'Plus Jakarta Sans', sans-serif;
  outline: none;
  box-shadow: 2.5px 2.5px 0px #111827;
  transition: all 0.15s ease;
  box-sizing: border-box;
}
.neo-auth-input:focus {
  border-color: #059669;
  box-shadow: 3.5px 3.5px 0px #111827;
  background: #FAF8F3;
}
.neo-auth-input::placeholder {
  color: #9CA3AF;
  font-weight: 500;
}

.neo-auth-btn-primary {
  width: 100%;
  background: #00E599;
  color: #111827;
  border: 2.5px solid #111827;
  border-radius: 12px;
  box-shadow: 4px 4px 0px #111827;
  font-weight: 900;
  font-size: 15px;
  padding: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.15s ease;
  font-family: inherit;
}
.neo-auth-btn-primary:hover:not(:disabled) {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #111827;
  background: #00F5A0;
}
.neo-auth-btn-primary:active:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0px #111827;
}

.neo-auth-btn-back {
  background: #FFFFFF;
  color: #111827;
  border: 2px solid #111827;
  border-radius: 10px;
  box-shadow: 3px 3px 0px #111827;
  font-weight: 800;
  font-size: 13px;
  padding: 8px 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
  font-family: inherit;
}
.neo-auth-btn-back:hover {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0px #111827;
  background: #F3F4F6;
}

.neo-auth-sticker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 2px solid #111827;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 900;
  box-shadow: 2px 2px 0px #111827;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.neo-auth-dots {
  background-image: radial-gradient(#111827 1.2px, transparent 1.2px);
  background-size: 26px 26px;
  opacity: 0.045;
  position: absolute;
  inset: 0;
  pointer-events: none;
}
`;

if (typeof document !== "undefined" && !document.getElementById("auth-neobrutalism-css")) {
  const style = document.createElement("style");
  style.id = "auth-neobrutalism-css";
  style.textContent = authNeoCSS;
  document.head.appendChild(style);
}

const MODULES = [
  { icon: FileText, title: "Interpretação", desc: "Análise e tipologia de textos", color: "#D1FAE5" },
  { icon: Volume2, title: "Fonologia", desc: "Sons, sílabas e acentuação", color: "#FEF08A" },
  { icon: Puzzle, title: "Formação", desc: "Estrutura e formação de palavras", color: "#BAE6FD" },
  { icon: BookMarked, title: "Classes", desc: "Classes gramaticais essenciais", color: "#E9D5FF" },
  { icon: Network, title: "Sintaxe", desc: "Período simples e composto", color: "#FED7AA" },
  { icon: PenLine, title: "Redação", desc: "Norma culta e proposta IFRN", color: "#FECACA" },
];

const FEATURES = [
  { icon: Brain, title: "IA Corretora IFRN", desc: "Correção nota a nota por competência", color: "#D1FAE5" },
  { icon: Target, title: "Simulados Preditivos", desc: "Padrão de 10 anos da banca", color: "#FEF08A" },
  { icon: Zap, title: "AURA Vision OCR", desc: "Tire fotos de redações manuscritas", color: "#BAE6FD" },
  { icon: ShieldCheck, title: "Edital Mapeado", desc: "Conteúdo 100% focado no IFRN", color: "#E9D5FF" },
];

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
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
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

  const switchMode = (newMode) => {
    setMode(newMode);
    setError("");
    setMessage("");
  };

  const labelStyle = {
    display: "block",
    fontSize: 12,
    fontWeight: 900,
    color: "#111827",
    textTransform: "uppercase",
    marginBottom: 6,
    letterSpacing: "0.05em",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAF8F3",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: "#111827",
      position: "relative",
      overflowX: "hidden"
    }}>
      {/* Background Dots */}
      <div className="neo-auth-dots" />

      {/* Top Navbar */}
      <nav style={{
        position: "relative", zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 28px",
        background: "#FAF8F3",
        borderBottom: "2.5px solid #111827"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {onBack && (
            <button onClick={onBack} className="neo-auth-btn-back">
              <ArrowLeft size={16} /> Voltar
            </button>
          )}
          <img
            src={logoTopadoNew}
            alt="Plataforma AURA — Português para o IFRN"
            style={{ height: 44, objectFit: "contain", cursor: "pointer" }}
            onClick={onBack}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="neo-auth-sticker" style={{ background: "#00E599" }}>
            PORTAL OFICIAL
          </span>
        </div>
      </nav>

      {/* Split Main Hero Container */}
      <div style={{
        position: "relative", zIndex: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 80px)",
        padding: "48px 24px",
        gap: 56,
        flexWrap: "wrap",
        maxWidth: 1200,
        margin: "0 auto"
      }}>
        {/* Left Side: Brand & Feature Value Stack */}
        <div style={{ flex: "1 1 400px", maxWidth: 520, textAlign: "left" }}>
          <div style={{ marginBottom: 18 }}>
            <span className="neo-auth-sticker" style={{ background: "#FEF08A" }}>
              ✦ ÁREA DO ALUNO • IFRN 2025
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(32px, 4.8vw, 48px)",
            fontWeight: 900,
            lineHeight: 1.1,
            color: "#111827",
            letterSpacing: "-0.035em",
            marginBottom: 18
          }}>
            Seu futuro começa aqui. Acesse a{" "}
            <span style={{
              background: "#00E599",
              border: "2px solid #111827",
              padding: "1px 6px",
              borderRadius: 6,
              boxShadow: "2px 2px 0px #111827",
              display: "inline-block"
            }}>
              Plataforma AURA.
            </span>
          </h1>

          <p style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.65, marginBottom: 28, fontWeight: 500 }}>
            Entre na sua conta para continuar seus treinos de redação com IA, simulados adaptativos e trilha oficial para o Exame de Seleção do IFRN.
          </p>

          {/* Feature Badges Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {FEATURES.map((f) => (
              <div key={f.title} className="neo-auth-card" style={{
                padding: "14px 16px",
                background: "#FFFFFF",
                boxShadow: "3px 3px 0px #111827",
                display: "flex", alignItems: "center", gap: 10
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: f.color, border: "2px solid #111827",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "1.5px 1.5px 0px #111827", flexShrink: 0
                }}>
                  <f.icon size={18} color="#111827" />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 900, color: "#111827" }}>{f.title}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Retro OS NeoBrutalist Form Card */}
        <div style={{ flex: "1 1 380px", maxWidth: 460, width: "100%" }}>
          <div className="neo-auth-card" style={{
            padding: 0,
            overflow: "hidden",
            boxShadow: "7px 7px 0px #111827"
          }}>
            {/* Retro Window Title Bar */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 18px",
              background: "#FEF08A",
              borderBottom: "2.5px solid #111827"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#EF4444", border: "1.5px solid #111827", display: "inline-block" }} />
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FBBF24", border: "1.5px solid #111827", display: "inline-block" }} />
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#10B981", border: "1.5px solid #111827", display: "inline-block" }} />
                <span style={{ fontSize: 12, fontWeight: 900, color: "#111827", marginLeft: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
                  AURA_AUTH_PORTAL.exe
                </span>
              </div>

              <span style={{
                fontSize: 11, fontWeight: 900, color: "#111827",
                background: "#FFFFFF", padding: "2px 8px", borderRadius: 6, border: "1.5px solid #111827"
              }}>
                {mode === "login" ? "LOGIN" : mode === "signup" ? "CADASTRO" : "RECUPERAÇÃO"}
              </span>
            </div>

            <div style={{ padding: "32px 28px" }}>
              {/* Header inside form */}
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <h2 style={{ fontSize: 22, fontWeight: 900, color: "#111827", margin: 0 }}>
                  {mode === "login" ? "Bem-vindo de volta!" : mode === "signup" ? "Criar sua conta" : "Recuperar Acesso"}
                </h2>
                <p style={{ fontSize: 13.5, color: "#6B7280", marginTop: 6, fontWeight: 500 }}>
                  {mode === "login" ? "Informe seus dados para acessar seus estudos" :
                   mode === "signup" ? "Preencha os campos para iniciar sua jornada" :
                   "Informe seu email e CPF para restabelecer a senha"}
                </p>
              </div>

              {error && (
                <div style={{
                  background: "#FEE2E2", border: "2px solid #111827",
                  borderRadius: 10, padding: "10px 14px", marginBottom: 18,
                  fontSize: 13, color: "#B91C1C", fontWeight: 700,
                  boxShadow: "2.5px 2.5px 0px #111827"
                }}>
                  ⚠️ {error}
                </div>
              )}

              {message && (
                <div style={{
                  background: "#D1FAE5", border: "2px solid #111827",
                  borderRadius: 10, padding: "10px 14px", marginBottom: 18,
                  fontSize: 13, color: "#065F46", fontWeight: 700,
                  boxShadow: "2.5px 2.5px 0px #111827"
                }}>
                  ✓ {message}
                </div>
              )}

              {/* MODE: LOGIN */}
              {mode === "login" && (
                <form onSubmit={handleLogin}>
                  <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>E-mail</label>
                    <input
                      className="neo-auth-input"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div style={{ marginBottom: 22 }}>
                    <label style={labelStyle}>Senha</label>
                    <input
                      className="neo-auth-input"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="neo-auth-btn-primary"
                  >
                    {loading ? "Entrando no Painel..." : "Entrar na Plataforma"} <ArrowRight size={18} />
                  </button>

                  <div style={{ textAlign: "center", marginTop: 16 }}>
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      style={{
                        background: "none", border: "none",
                        color: "#4B5563", fontSize: 13, fontWeight: 700,
                        cursor: "pointer", fontFamily: "inherit", textDecoration: "underline"
                      }}
                    >
                      Esqueci minha senha
                    </button>
                  </div>

                  <div style={{
                    textAlign: "center", marginTop: 22, paddingTop: 18,
                    borderTop: "2px solid #111827", fontSize: 13.5
                  }}>
                    <span style={{ color: "#6B7280", fontWeight: 600 }}>Ainda não tem conta? </span>
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      style={{
                        background: "none", border: "none",
                        color: "#059669", fontSize: 13.5, fontWeight: 900,
                        cursor: "pointer", fontFamily: "inherit", textDecoration: "underline"
                      }}
                    >
                      Criar conta
                    </button>
                  </div>
                </form>
              )}

              {/* MODE: SIGNUP */}
              {mode === "signup" && (
                <form onSubmit={handleSignup}>
                  <div style={{ marginBottom: 14 }}>
                    <label style={labelStyle}>Nome Completo</label>
                    <input
                      className="neo-auth-input"
                      type="text"
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      placeholder="Seu nome"
                      required
                    />
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <label style={labelStyle}>E-mail</label>
                    <input
                      className="neo-auth-input"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <label style={labelStyle}>Criar Senha</label>
                    <input
                      className="neo-auth-input"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
                    />
                  </div>

                  <div style={{ marginBottom: 22 }}>
                    <label style={labelStyle}>
                      Código de Acesso
                      <span style={{ fontWeight: 600, color: "#6B7280", marginLeft: 4 }}>(opcional)</span>
                    </label>
                    <input
                      className="neo-auth-input"
                      type="text"
                      value={accessCode}
                      onChange={e => setAccessCode(e.target.value.toUpperCase())}
                      placeholder="XXXX-XXXX"
                      style={{ fontFamily: "monospace", letterSpacing: "0.08em" }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="neo-auth-btn-primary"
                  >
                    {loading ? "Criando Conta..." : "Cadastrar e Entrar"} <ArrowRight size={18} />
                  </button>

                  <div style={{
                    textAlign: "center", marginTop: 22, paddingTop: 18,
                    borderTop: "2px solid #111827", fontSize: 13.5
                  }}>
                    <span style={{ color: "#6B7280", fontWeight: 600 }}>Já possui uma conta? </span>
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      style={{
                        background: "none", border: "none",
                        color: "#059669", fontSize: 13.5, fontWeight: 900,
                        cursor: "pointer", fontFamily: "inherit", textDecoration: "underline"
                      }}
                    >
                      Fazer login
                    </button>
                  </div>
                </form>
              )}

              {/* MODE: FORGOT */}
              {mode === "forgot" && (
                recoveredCreds ? (
                  <div>
                    <div style={{
                      padding: "16px", borderRadius: 12,
                      background: "#D1FAE5", border: "2px solid #111827",
                      boxShadow: "3px 3px 0px #111827", marginBottom: 20
                    }}>
                      <div style={{ color: "#065F46", fontSize: 12, fontWeight: 900, textTransform: "uppercase", marginBottom: 8, textAlign: "center" }}>
                        ✓ Acesso Recuperado com Sucesso!
                      </div>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 11, color: "#064E3B", fontWeight: 800, textTransform: "uppercase", marginBottom: 3 }}>Login / E-mail</div>
                        <div style={{ fontSize: 13.5, color: "#111827", background: "#FFFFFF", border: "1.5px solid #111827", padding: "8px 10px", borderRadius: 8, fontFamily: "monospace" }}>
                          {recoveredCreds.email}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: "#064E3B", fontWeight: 800, textTransform: "uppercase", marginBottom: 3 }}>Nova Senha Provisória</div>
                        <div style={{ fontSize: 20, color: "#059669", background: "#FFFFFF", border: "1.5px solid #111827", padding: "10px", borderRadius: 8, fontFamily: "monospace", letterSpacing: 4, fontWeight: 900, textAlign: "center" }}>
                          {recoveredCreds.password}
                        </div>
                      </div>
                      <p style={{ fontSize: 11.5, color: "#064E3B", margin: "10px 0 0", textAlign: "center", fontWeight: 600 }}>
                        ⚠️ Você poderá alterar esta senha provisória dentro do seu perfil.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => { setRecoveredCreds(null); setForgotCpf(""); switchMode("login"); }}
                      className="neo-auth-btn-primary"
                    >
                      Ir para Tela de Login <ArrowRight size={18} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgot}>
                    <p style={{ color: "#4B5563", fontSize: 13, marginBottom: 18, lineHeight: 1.5, fontWeight: 500 }}>
                      Informe o e-mail e o CPF cadastrados na aquisição da plataforma para gerarmos uma nova senha provisória imediatamente.
                    </p>

                    <div style={{ marginBottom: 14 }}>
                      <label style={labelStyle}>E-mail</label>
                      <input
                        className="neo-auth-input"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        required
                      />
                    </div>

                    <div style={{ marginBottom: 22 }}>
                      <label style={labelStyle}>CPF</label>
                      <input
                        className="neo-auth-input"
                        type="text"
                        value={forgotCpf}
                        onChange={e => setForgotCpf(e.target.value)}
                        placeholder="000.000.000-00"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="neo-auth-btn-primary"
                    >
                      {loading ? "Verificando Dados..." : "Recuperar Acesso"} <ArrowRight size={18} />
                    </button>

                    <div style={{ textAlign: "center", marginTop: 18 }}>
                      <button
                        type="button"
                        onClick={() => switchMode("login")}
                        style={{
                          background: "none", border: "none",
                          color: "#111827", fontSize: 13, fontWeight: 800,
                          cursor: "pointer", fontFamily: "inherit", textDecoration: "underline"
                        }}
                      >
                        ← Voltar para login
                      </button>
                    </div>
                  </form>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Module Highlights in NeoBrutalism */}
      <div style={{ padding: "0 24px 80px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 5 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <span className="neo-auth-sticker" style={{ background: "#FEF08A" }}>
            CONTEÚDO PROGRAMÁTICO
          </span>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "#111827", margin: "12px 0 6px" }}>
            Tudo o que você vai treinar na plataforma
          </h2>
          <p style={{ fontSize: 14, color: "#6B7280", margin: 0, fontWeight: 500 }}>
            6 áreas centrais do edital do IFRN com exercícios, mapas e correção por IA
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 16
        }}>
          {MODULES.map(mod => (
            <div key={mod.title} className="neo-auth-card" style={{
              padding: "20px 16px", textAlign: "center",
              boxShadow: "3px 3px 0px #111827",
              background: "#FFFFFF"
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: mod.color, border: "2px solid #111827",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 12px", boxShadow: "2px 2px 0px #111827"
              }}>
                <mod.icon size={20} color="#111827" />
              </div>
              <div style={{ fontSize: 14, fontWeight: 900, color: "#111827", marginBottom: 4 }}>
                {mod.title}
              </div>
              <div style={{ fontSize: 11.5, color: "#6B7280", lineHeight: 1.4, fontWeight: 500 }}>
                {mod.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        padding: "36px 24px",
        background: "#111827",
        color: "#FFFFFF",
        borderTop: "3px solid #111827",
        textAlign: "center"
      }}>
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0, fontWeight: 600 }}>
          PLATAFORMA AURA — PORTUGUÊS PARA O IFRN • TODOS OS DIREITOS RESERVADOS
        </p>
      </footer>
    </div>
  );
}
