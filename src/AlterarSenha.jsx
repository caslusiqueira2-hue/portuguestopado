import React, { useState, useEffect } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import { ShieldCheck, Lock, Eye, EyeOff, AlertTriangle, ArrowRight } from "lucide-react";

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
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("As senhas não coincidem.");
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
      background: "#09090b", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      padding: 20,
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      <div style={{ 
        width: "100%", 
        maxWidth: 400, 
        background: "#18181b", 
        borderRadius: 24, 
        border: "1px solid rgba(255,255,255,0.06)", 
        padding: 40,
        boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ 
            width: 64, 
            height: 64, 
            borderRadius: 20, 
            background: "rgba(16,185,129,0.1)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            margin: "0 auto 20px" 
          }}>
            <ShieldCheck size={32} color="#10B981" />
          </div>
          <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Troca de Senha Obrigatória</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
            Este é seu primeiro acesso. Por segurança, você precisa definir uma nova senha.
          </p>
        </div>

        <form onSubmit={handleUpdatePassword} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>Nova Senha</label>
            <div style={{ position: "relative" }}>
              <input 
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                required
                style={{ 
                  width: "100%", 
                  padding: "12px 16px", 
                  paddingRight: 45,
                  borderRadius: 12, 
                  background: "rgba(255,255,255,0.05)", 
                  border: "1px solid rgba(255,255,255,0.1)", 
                  color: "#fff",
                  fontSize: 15,
                  outline: "none"
                }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer" }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>Confirmar Nova Senha</label>
            <input 
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a nova senha"
              required
              style={{ 
                width: "100%", 
                padding: "12px 16px", 
                borderRadius: 12, 
                background: "rgba(255,255,255,0.05)", 
                border: "1px solid rgba(255,255,255,0.1)", 
                color: "#fff",
                fontSize: 15,
                outline: "none"
              }}
            />
          </div>

          {error && (
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: 10, 
              padding: "12px 16px", 
              background: "rgba(239,68,68,0.1)", 
              border: "1px solid rgba(239,68,68,0.2)", 
              borderRadius: 10,
              color: "#f87171",
              fontSize: 13
            }}>
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            style={{ 
              marginTop: 10,
              padding: "16px", 
              borderRadius: 12, 
              background: "#10B981", 
              color: "#000", 
              fontWeight: 800, 
              fontSize: 16, 
              border: "none", 
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Atualizando..." : "Definir Nova Senha"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>
      </div>
    </div>
  );
}
