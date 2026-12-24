import { callAI } from "../shared/aiClient.js";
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
export function CorretorTopadoPage() {
  const [texto, setTexto] = useState("");
  const [modalidade, setModalidade] = useState("dissertativo-argumentativo");
  const [correcao, setCorrecao] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagemBase64, setImagemBase64] = useState(null);
  const [imagemPreview, setImagemPreview] = useState(null);
  const [inputMode, setInputMode] = useState("texto"); // "texto" or "foto"
  const resultRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Selecione um arquivo de imagem (JPG, PNG, etc.).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("A imagem deve ter no máximo 10MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagemBase64(ev.target.result);
      setImagemPreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagemBase64(null);
    setImagemPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const modalidades = [
    { value: "dissertativo-argumentativo", label: "Dissertativo-Argumentativo", desc: "Modelo ENEM / IFRN", icon: FileText },
    { value: "carta-argumentativa", label: "Carta Argumentativa", desc: "Com interlocutor definido", icon: PenLine },
    { value: "artigo-opiniao", label: "Artigo de Opinião", desc: "Defesa de ponto de vista", icon: Quote },
    { value: "texto-livre", label: "Texto Livre", desc: "Correção geral", icon: Layers },
  ];

  const corrigir = async () => {
    const hasText = texto.trim().length >= 20;
    const hasImage = !!imagemBase64;

    if (!hasText && !hasImage) {
      setError(inputMode === "foto" ? "Envie uma foto da redação para corrigir." : "Escreva pelo menos 20 caracteres para corrigir.");
      return;
    }
    setError("");
    setCorrecao("");
    setLoading(true);

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/corrigir-texto`;
      const payload = {};
      if (hasText) payload.texto = texto;
      if (hasImage) payload.imagem = imagemBase64;
      payload.modalidade = modalidade;

      const resp = await callAI("corrigir-texto", payload);

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || "Erro ao corrigir texto.");
      }

      if (!resp.body) throw new Error("Sem resposta do servidor.");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIdx;
        while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIdx);
          buffer = buffer.slice(newlineIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              setCorrecao(fullText);
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      // flush remaining
      if (buffer.trim()) {
        for (let raw of buffer.split("\n")) {
          if (!raw) continue;
          if (raw.endsWith("\r")) raw = raw.slice(0, -1);
          if (!raw.startsWith("data: ")) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === "[DONE]") continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              setCorrecao(fullText);
            }
          } catch {}
        }
      }

      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
    } catch (e) {
      setError(e.message || "Erro desconhecido.");
    } finally {
      setLoading(false);
    }
  };

  const charCount = texto.length;
  const wordCount = texto.trim() ? texto.trim().split(/\s+/).length : 0;
  const lineCount = texto ? texto.split("\n").length : 0;

  const criterios = [
    { label: "Estrutura", icon: Layers, desc: "Introdução, desenvolvimento e conclusão" },
    { label: "Organização Linguística", icon: Type, desc: "Ortografia, pontuação, concordância" },
    { label: "Coesão", icon: Link2, desc: "Conectivos e encadeamento textual" },
    { label: "Coerência", icon: Compass, desc: "Consistência lógica das ideias" },
    { label: "Argumentação", icon: Target, desc: "Tese, argumentos e justificativas" },
  ];

  return (
    <div className="aura-writing-tool" style={{ flex: 1, position: "relative", minHeight: "100vh" }}>

      <div style={{ position: "relative", zIndex: 1, padding: "clamp(16px, 4vw, 48px)", maxWidth: 960, margin: "0 auto", width: "100%" }}>

        {/* ── Editorial header ── */}
        <div className="corretor-hero aura-panel" style={{
          padding: "clamp(24px, 4vw, 40px)", borderRadius: 20, marginBottom: 32,
          background: "#FFFFFF", backdropFilter: "none", WebkitBackdropFilter: "none",
          border: "1.5px solid #111827",
          boxShadow: "4px 4px 0 #111827",
          position: "relative", overflow: "hidden",
        }}>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12, position: "relative" }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "#00E599",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "4px 4px 0 #111827",
              filter: "none",
            }}>
              <PenTool size={24} color="#111827" />
            </div>
            <div>
              <h1 style={{
                fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 900, margin: 0,
                color: "#111827", letterSpacing: "-0.03em",
              }}>
                Corretor AURA IA
              </h1>
              <p style={{ fontSize: 14, color: "#4B5563", margin: 0, fontWeight: 500 }}>
                IA corretora especialista no padrão IFRN • 5 critérios oficiais • Nota de 0 a 100
              </p>
            </div>
          </div>

          {/* Criteria chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {criterios.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "6px 12px", borderRadius: 20,
                  background: "rgba(16,185,129,0.08)", border: "1.5px solid #111827",
                  fontSize: 11, color: "#4B5563", fontWeight: 600,
                }}>
                  <Icon size={12} style={{ color: "#047857", filter: "none" }} />
                  {c.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Modalidade selector — Glass cards ── */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 10, display: "block", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Modalidade textual
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
            {modalidades.map(m => {
              const active = modalidade === m.value;
              const Icon = m.icon;
              return (
                <button key={m.value} onClick={() => setModalidade(m.value)} style={{
                  padding: "14px 16px", borderRadius: 14, cursor: "pointer", textAlign: "left",
                  transition: "all 0.2s ease",
                  background: active ? "rgba(16,185,129,0.1)" : "#FFFFFF",
                  backdropFilter: "none", WebkitBackdropFilter: "none",
                  border: active ? "1.5px solid rgba(16,185,129,0.4)" : "1.5px solid #CBD5E1",
                  boxShadow: active ? "4px 4px 0 #111827" : "none",
                  borderBottom: `2px solid ${active ? "#10B981" : "transparent"}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <Icon size={14} style={{ color: active ? "#047857" : "#666", filter: active ? "none" : "none" }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: active ? "#111827" : "#4B5563" }}>{m.label}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#666", paddingLeft: 22 }}>{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Input Mode Toggle ── */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {[
            { key: "texto", label: "Digitar texto", icon: PenLine },
            { key: "foto", label: "Enviar foto", icon: Camera },
          ].map(m => {
            const active = inputMode === m.key;
            const Icon = m.icon;
            return (
              <button key={m.key} onClick={() => setInputMode(m.key)} style={{
                padding: "10px 20px", borderRadius: 12, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8,
                background: active ? "rgba(16,185,129,0.12)" : "#FFFFFF",
                border: active ? "1.5px solid rgba(16,185,129,0.35)" : "1.5px solid #CBD5E1",
                color: active ? "#111827" : "#4B5563", fontSize: 13, fontWeight: 600,
                transition: "all 0.2s",
              }}>
                <Icon size={15} style={{ color: active ? "#047857" : "#666" }} />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* ── Textarea — Glass container (text mode) ── */}
        {inputMode === "texto" && (
          <div style={{
            position: "relative", marginBottom: 8, borderRadius: 16, overflow: "hidden",
            background: "#FFFFFF", backdropFilter: "none",
            border: "1.5px solid #CBD5E1",
            boxShadow: "4px 4px 0 #111827",
          }}>
            <textarea
              value={texto}
              onChange={e => setTexto(e.target.value)}
              placeholder="Cole ou escreva seu texto aqui para correção..."
              style={{
                width: "100%", minHeight: 280, padding: "20px 20px 40px", borderRadius: 0,
                background: "transparent", border: "none", color: "#111827",
                fontSize: 15, lineHeight: 1.75, fontFamily: "'Plus Jakarta Sans', sans-serif",
                resize: "vertical", outline: "none",
              }}
            />
            <div style={{
              position: "absolute", bottom: 0, left: "10%", right: "10%", height: 2,
              background: "linear-gradient(90deg, transparent, #10B981, transparent)",
              opacity: texto.length > 0 ? 0.6 : 0.15, transition: "opacity 0.3s",
            }} />
          </div>
        )}

        {/* ── Image Upload (foto mode) ── */}
        {inputMode === "foto" && (
          <div style={{ marginBottom: 12 }}>
            {/* Aviso de legibilidade */}
            <div style={{
              padding: "12px 16px", borderRadius: 12, marginBottom: 14,
              background: "rgba(245,158,11,0.08)", border: "1.5px solid #111827",
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <AlertTriangle size={16} style={{ color: "#92400E", flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.6 }}>
                <strong style={{ color: "#92400E" }}>Dica importante:</strong> Certifique-se de que a letra está legível para garantir uma melhor correção da IA. De todo modo, <strong style={{ color: "#111827" }}>digitando o texto no modo "Digitar texto"</strong> você garantirá uma correção mais precisa.
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />

            {!imagemPreview ? (
              <button onClick={() => fileInputRef.current?.click()} style={{
                width: "100%", minHeight: 260, borderRadius: 16,
                background: "#FFFFFF", backdropFilter: "none",
                border: "2px dashed rgba(16,185,129,0.25)", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 12, transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(16,185,129,0.25)"}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: 16,
                  background: "rgba(16,185,129,0.08)", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Camera size={28} style={{ color: "#047857", filter: "none" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>
                    Tire uma foto ou selecione uma imagem
                  </p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: "6px 0 0" }}>
                    JPG, PNG • Máximo 10MB
                  </p>
                </div>
              </button>
            ) : (
              <div style={{
                borderRadius: 16, overflow: "hidden", position: "relative",
                background: "#FFFFFF", border: "1.5px solid #111827",
              }}>
                <img src={imagemPreview} alt="Redação" style={{
                  width: "100%", maxHeight: 400, objectFit: "contain",
                  display: "block", margin: "0 auto", padding: 12,
                }} />
                <div style={{
                  position: "absolute", top: 12, right: 12, display: "flex", gap: 8,
                }}>
                  <button onClick={() => fileInputRef.current?.click()} style={{
                    padding: "8px 14px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "#FFFFFF", backdropFilter: "none", color: "#111827", boxShadow: "2px 2px 0 #111827",
                    fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <Upload size={13} /> Trocar
                  </button>
                  <button onClick={removeImage} style={{
                    padding: "8px 10px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "#FECACA", backdropFilter: "none", color: "#111827",
                    display: "flex", alignItems: "center",
                  }}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div style={{
                  padding: "10px 16px", background: "rgba(16,185,129,0.06)",
                  borderTop: "1px solid rgba(16,185,129,0.1)",
                  fontSize: 12, color: "#4B5563", display: "flex", alignItems: "center", gap: 6,
                }}>
                  <CheckCircle size={13} color="#10B981" /> Imagem carregada — a IA vai transcrever e corrigir o texto
                </div>
              </div>
            )}

            {/* Optional: also type text to help AI */}
            <div style={{ marginTop: 12 }}>
              <textarea
                value={texto}
                onChange={e => setTexto(e.target.value)}
                placeholder="(Opcional) Cole aqui a transcrição do texto caso a letra esteja difícil de ler..."
                style={{
                  width: "100%", minHeight: 80, padding: 14, borderRadius: 12,
                  background: "#FFFFFF", border: "1.5px solid #CBD5E1",
                  color: "#111827", fontSize: 13, lineHeight: 1.6,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  resize: "vertical", outline: "none",
                }}
              />
            </div>
          </div>
        )}

        {/* ── Stats + Button ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#4B5563" }}>
            {inputMode === "texto" && <>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Hash size={11} /> {charCount} caracteres
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Type size={11} /> {wordCount} palavras
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Minus size={11} /> {lineCount} linhas
              </span>
            </>}
            {inputMode === "foto" && imagemPreview && (
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#047857" }}>
                <CheckCircle size={11} /> Foto pronta para análise
              </span>
            )}
          </div>
          <button
            onClick={corrigir}
            disabled={loading || (inputMode === "texto" && texto.trim().length < 20 && !imagemBase64) || (inputMode === "foto" && !imagemBase64 && texto.trim().length < 20)}
            className="aura-action aura-action--mint"
            style={{
              padding: "13px 32px", borderRadius: 12, border: "none",
              background: loading ? "#E5E7EB" : "#00E599",
              color: "#111827", fontSize: 15, fontWeight: 700, cursor: loading ? "wait" : "pointer",
              display: "flex", alignItems: "center", gap: 8,
              opacity: texto.trim().length < 20 ? 0.4 : 1,
              transition: "all 0.25s ease",
              boxShadow: loading ? "none" : "4px 4px 0 #111827",
              position: "relative", overflow: "hidden",
            }}
          >
            {loading ? (
              <>
                <div style={{
                  width: 16, height: 16, border: "2px solid #D1D5DB", borderTop: "2px solid #047857",
                  borderRadius: "50%", animation: "spin 0.8s linear infinite",
                }} />
                Corrigindo...
              </>
            ) : (
              <>
                <Sparkles size={16} style={{ filter: "none" }} />
                Corrigir com IA
              </>
            )}
          </button>
        </div>

        {error && (
          <div style={{
            padding: "14px 18px", borderRadius: 12, marginBottom: 20,
            background: "rgba(192,57,43,0.08)", border: "1px solid rgba(192,57,43,0.2)", color: "#B91C1C",
            fontSize: 13, display: "flex", alignItems: "center", gap: 10,
            backdropFilter: "none",
          }}>
            <AlertTriangle size={16} style={{ flexShrink: 0 }} /> {error}
          </div>
        )}

        {/* ── Correction result — Glass panel ── */}
        {correcao && (
          <div ref={resultRef} className="aura-panel" style={{
            padding: "clamp(20px, 3vw, 32px)", borderRadius: 18, marginBottom: 40,
            background: "#FFFFFF", backdropFilter: "none", WebkitBackdropFilter: "none",
            border: "1.5px solid #111827",
            boxShadow: "4px 4px 0 #111827",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 14,
              borderBottom: "1px solid rgba(16,185,129,0.1)",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <FileCheck size={16} color="#10B981" style={{ filter: "none" }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#111827", letterSpacing: "-0.02em" }}>Resultado da Correção</span>
              {loading && <div style={{
                width: 8, height: 8, borderRadius: "50%", background: "#10B981",
                animation: "pulse-dot 1.5s ease-in-out infinite", marginLeft: "auto",
              }} />}
            </div>
            <div className="corretor-result-markdown" style={{
              fontSize: 14, lineHeight: 1.85, color: "#4B5563",
              overflowWrap: "break-word", wordBreak: "break-word",
            }}>
              <MarkdownRenderer content={correcao} />
            </div>
          </div>
        )}

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.7); } }
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .corretor-shimmer-btn::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
            animation: shimmer 5s ease-in-out infinite;
            pointer-events: none;
          }
          .corretor-shimmer-btn:disabled::after { display: none; }
          .corretor-result-markdown h2 { font-size: 18px; font-weight: 900; color: #111827; margin: 24px 0 12px; }
          .corretor-result-markdown h3 { font-size: 15px; font-weight: 700; color: #374151; margin: 18px 0 8px; }
          .corretor-result-markdown strong { color: #111827; }
          .corretor-result-markdown ul, .corretor-result-markdown ol { padding-left: 20px; margin: 10px 0; }
          .corretor-result-markdown li { margin-bottom: 6px; color: #374151; }
          .corretor-result-markdown li::marker { color: #047857; }
          .corretor-result-markdown hr { border: none; height: 1px; background: linear-gradient(90deg, transparent, rgba(16,185,129,0.2), transparent); margin: 20px 0; }
          .corretor-result-markdown blockquote { border-left: 3px solid #10B981; padding-left: 14px; margin: 14px 0; color: #374151; font-style: italic; background: rgba(16,185,129,0.04); padding: 12px 14px; border-radius: 0 8px 8px 0; }
          .corretor-result-markdown code { background: rgba(16,185,129,0.08); padding: 2px 7px; border-radius: 5px; font-size: 13px; color: #047857; }
          .corretor-result-markdown p { margin: 10px 0; }
          .corretor-result-markdown table { width: 100%; border-collapse: collapse; margin: 16px 0; }
          .corretor-result-markdown th { background: rgba(16,185,129,0.1); color: #047857; font-weight: 700; padding: 10px 14px; text-align: left; border-bottom: 2px solid rgba(16,185,129,0.2); font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; }
          .corretor-result-markdown td { padding: 10px 14px; border-bottom: 1px solid #D1D5DB; font-size: 13px; }
          .corretor-result-markdown tr:hover td { background: rgba(16,185,129,0.03); }
          .corretor-hero { animation: fade-in 0.5s ease-out; }
          @keyframes fade-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </div>
    </div>
  );
}

/* Simple markdown renderer without external dep */
function MarkdownRenderer({ content }) {
  const lines = content.split("\n");
  const elements = [];
  let inList = false;
  let listItems = [];
  let listType = "ul";
  let tableRows = [];
  let inTable = false;

  const flushList = () => {
    if (listItems.length > 0) {
      const Tag = listType;
      elements.push(<Tag key={`list-${elements.length}`}>{listItems.map((li, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inlineFormat(li) }} />)}</Tag>);
      listItems = [];
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      const headerCells = tableRows[0];
      const bodyRows = tableRows.slice(2); // skip separator row
      elements.push(
        <table key={`table-${elements.length}`}>
          <thead><tr>{headerCells.map((c, j) => <th key={j} dangerouslySetInnerHTML={{ __html: inlineFormat(c.trim()) }} />)}</tr></thead>
          <tbody>{bodyRows.map((row, ri) => <tr key={ri}>{row.map((c, j) => <td key={j} dangerouslySetInnerHTML={{ __html: inlineFormat(c.trim()) }} />)}</tr>)}</tbody>
        </table>
      );
      tableRows = [];
      inTable = false;
    }
  };

  const inlineFormat = (text) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/"(.+?)"/g, '"<span style="color:#10B981">$1</span>"')
      .replace(/→/g, '<span style="color:#10B981">→</span>');
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Table detection
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushList();
      const cells = trimmed.slice(1, -1).split("|");
      if (/^[\s|:-]+$/.test(trimmed.replace(/\|/g, "").trim())) {
        // separator row
        tableRows.push(cells);
      } else {
        tableRows.push(cells);
      }
      inTable = true;
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (trimmed === "---" || trimmed === "***") {
      flushList();
      elements.push(<hr key={`hr-${i}`} />);
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      elements.push(<h2 key={`h2-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(3)) }} />);
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushList();
      elements.push(<h3 key={`h3-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(4)) }} />);
      continue;
    }
    if (trimmed.startsWith("# ")) {
      flushList();
      elements.push(<h2 key={`h1-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(2)) }} />);
      continue;
    }
    if (/^[-*]\s/.test(trimmed)) {
      inList = true;
      listType = "ul";
      listItems.push(trimmed.slice(2));
      continue;
    }
    if (/^\d+\.\s/.test(trimmed)) {
      inList = true;
      listType = "ol";
      listItems.push(trimmed.replace(/^\d+\.\s/, ""));
      continue;
    }
    if (trimmed.startsWith("> ")) {
      flushList();
      elements.push(<blockquote key={`bq-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed.slice(2)) }} />);
      continue;
    }
    if (trimmed === "") {
      flushList();
      continue;
    }

    flushList();
    elements.push(<p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed) }} />);
  }
  flushList();
  flushTable();

  return <>{elements}</>;
}

/* ══════════════════════════════════════════════════
   EDITAL MAPEADO PAGE
══════════════════════════════════════════════════ */
