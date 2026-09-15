import React, { useState } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import { ShieldCheck, Lock, Eye, EyeOff, AlertTriangle, ArrowRight, KeyRound } from "lucide-react";

export default function AlterarSenha({ session, onPasswordChanged }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 6) {
      setError("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("As senhas digitadas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (authError) throw authError;

      // Update must_change_password in profile
      const { error: profileError } = await supabase
        .from("profiles")
        .update({ must_change_password: false })
        .eq("user_id", session.user.id);

      if (profileError) throw profileError;

      onPasswordChanged();
    } catch (err) {
      console.error("Erro ao atualizar senha:", err);
      setError(err.message || "Ocorreu um erro ao atualizar sua senha.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "#FAF8F3", 
      backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)",
      backgroundSize: "26px 26px",
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      padding: 20,
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      <style>{`
        .neo-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          background: #FAF8F3;
          border: 2px solid #111827;
          box-shadow: 2px 2px 0px #111827;
          color: #111827;
          font-size: 15px;
          font-weight: 600;
          outline: none;
          box-sizing: border-box;
          transition: all 0.15s ease;
          font-family: inherit;
        }
        .neo-input:focus {
          background: #FFFFFF;
          box-shadow: 3px 3px 0px #00E599;
        }
        .neo-btn {
          width: 100%;
          padding: 16px;
          border-radius: 12px;
          background: #00E599;
          color: #111827;
          font-weight: 900;
          font-size: 16px;
          border: 2.5px solid #111827;
          box-shadow: 4px 4px 0px #111827;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.15s ease;
          font-family: inherit;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .neo-btn:hover:not(:disabled) {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0px #111827;
        }
        .neo-btn:active:not(:disabled) {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px #111827;
        }
      `}</style>

      <div style={{ 
        width: "100%", 
        maxWidth: 440, 
        background: "#FFFFFF", 
        borderRadius: 20, 
        border: "3px solid #111827", 
        boxShadow: "8px 8px 0px #111827",
        overflow: "hidden"
      }}>
        {/* Retro Header Bar */}
        <div style={{
          background: "#FEF08A",
          borderBottom: "2.5px solid #111827",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444", border: "1px solid #111827" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B", border: "1px solid #111827" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10B981", border: "1px solid #111827" }} />
            </div>
            <span style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: 11,
              fontWeight: 800,
              color: "#111827",
              letterSpacing: 0.5
            }}>
              SEGURANCA_PRIMEIRO_ACESSO.exe
            </span>
          </div>
          <span style={{
            background: "#D1FAE5",
            border: "1.5px solid #111827",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: 10,
            fontWeight: 800,
            color: "#065F46"
          }}>
            AURA SECURE
          </span>
        </div>

        <div style={{ padding: "32px 28px" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ 
              width: 68, 
              height: 68, 
              borderRadius: 18, 
              background: "#D1FAE5", 
              border: "2.5px solid #111827",
              boxShadow: "4px 4px 0px #111827",
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              margin: "0 auto 16px" 
            }}>
              <KeyRound size={34} color="#059669" strokeWidth={2.5} />
            </div>
            <h1 style={{ color: "#111827", fontSize: 22, fontWeight: 900, marginBottom: 8, letterSpacing: "-0.02em" }}>
              Troca de Senha Obrigatória
            </h1>
            <p style={{ color: "#4B5563", fontSize: 13, lineHeight: 1.5, margin: 0, fontWeight: 600 }}>
              Detectamos que este é seu primeiro acesso à <strong style={{ color: "#111827" }}>Plataforma AURA</strong>. Defina uma senha definitiva e segura.
            </p>
          </div>

          <form onSubmit={handleUpdatePassword} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", color: "#111827", fontSize: 12, fontWeight: 800, textTransform: "uppercase", marginBottom: 6, letterSpacing: 0.4 }}>
                Nova Senha Pessoal
              </label>
              <div style={{ position: "relative" }}>
                <input 
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  required
                  className="neo-input"
                  style={{ paddingRight: 45 }}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ 
                    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", 
                    background: "none", border: "none", color: "#6B7280", cursor: "pointer",
                    display: "flex", alignItems: "center"
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label style={{ display: "block", color: "#111827", fontSize: 12, fontWeight: 800, textTransform: "uppercase", marginBottom: 6, letterSpacing: 0.4 }}>
                Confirmar Nova Senha
              </label>
              <input 
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a mesma senha"
                required
                className="neo-input"
              />
            </div>

            {error && (
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 10, 
                padding: "12px 14px", 
                background: "#FEE2E2", 
                border: "2px solid #111827", 
                boxShadow: "2px 2px 0px #111827",
                borderRadius: 10,
                color: "#991B1B",
                fontSize: 13,
                fontWeight: 700
              }}>
                <AlertTriangle size={18} strokeWidth={2.5} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="neo-btn"
              style={{ marginTop: 8 }}
            >
              {loading ? "Salvando..." : "Salvar e Entrar"}
              {!loading && <ArrowRight size={18} strokeWidth={2.5} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
