import React, { useState } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import logoTopadoNew from "./assets/logo_main.png";
import {
  FileText, Volume2, Puzzle, BookMarked, Network, PenLine,
  Sparkles, Target, Brain, ShieldCheck, ChevronRight,
  CheckCircle, ArrowRight, Star, Trophy, Users,
  XCircle, AlertTriangle, Cpu, LineChart, Compass, Flame,
  Lock, HeartHandshake, Zap, Award, ChevronDown, Clock,
  Smartphone, Eye
} from "lucide-react";
import PixCheckoutModal from "./components/PixCheckoutModal";

/* ══════════════════════════════════════════════════
   NEOBRUTALISM DESIGN TOKENS & CSS
   ══════════════════════════════════════════════════ */
const neoCSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap');

:root {
  --neo-bg: #FAF8F3;
  --neo-ink: #111827;
  --neo-emerald: #059669;
  --neo-mint: #00E599;
  --neo-mint-soft: #D1FAE5;
  --neo-yellow: #FEF08A;
  --neo-yellow-dark: #EAB308;
  --neo-coral: #FECACA;
  --neo-blue: #BAE6FD;
  --neo-purple: #E9D5FF;
}

.neo-card {
  background: #FFFFFF;
  border: 2.5px solid #111827;
  border-radius: 18px;
  box-shadow: 5px 5px 0px #111827;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.neo-card-interactive:hover {
  transform: translate(-3px, -3px);
  box-shadow: 8px 8px 0px #111827;
}

.neo-btn-cta {
  background: #00E599;
  color: #111827;
  border: 2.5px solid #111827;
  border-radius: 14px;
  box-shadow: 4px 4px 0px #111827;
  font-weight: 900;
  font-size: 15.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.15s ease;
  text-decoration: none;
}
.neo-btn-cta:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #111827;
  background: #00F5A0;
}
.neo-btn-cta:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0px #111827;
}

.neo-btn-outline {
  background: #FFFFFF;
  color: #111827;
  border: 2.5px solid #111827;
  border-radius: 14px;
  box-shadow: 4px 4px 0px #111827;
  font-weight: 800;
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.15s ease;
}
.neo-btn-outline:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #111827;
  background: #F3F4F6;
}
.neo-btn-outline:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0px #111827;
}

.neo-sticker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 2px solid #111827;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 900;
  box-shadow: 2.5px 2.5px 0px #111827;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.neo-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1.5px solid #111827;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  background: #FFFFFF;
}

.neo-highlight {
  background: #FEF08A;
  border: 2px solid #111827;
  padding: 1px 6px;
  border-radius: 6px;
  box-shadow: 2px 2px 0px #111827;
  display: inline-block;
}

@keyframes neoMarquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

.neo-ticker-track {
  display: flex;
  width: max-content;
  animation: neoMarquee 28s linear infinite;
}
.neo-ticker-track:hover {
  animation-play-state: paused;
}

.neo-grid-dots {
  background-image: radial-gradient(#111827 1.2px, transparent 1.2px);
  background-size: 26px 26px;
  opacity: 0.045;
  position: absolute;
  inset: 0;
  pointer-events: none;
}

@media (max-width: 860px) {
  .hero-neo-grid { grid-template-columns: 1fr !important; }
  .table-neo-grid { grid-template-columns: 1fr !important; }
  .pricing-neo-grid { grid-template-columns: 1fr !important; }
}
`;

if (typeof document !== "undefined" && !document.getElementById("sales-neobrutalism-css")) {
  const style = document.createElement("style");
  style.id = "sales-neobrutalism-css";
  style.textContent = neoCSS;
  document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════
   SECTION TITLE (NEOBRUTALIST STYLE)
   ══════════════════════════════════════════════════ */
const SectionTitle = ({ eyebrow, children, subtitle, stickerColor = "#FEF08A" }) => (
  <div style={{ textAlign: "center", marginBottom: 54, maxWidth: 780, marginLeft: "auto", marginRight: "auto" }}>
    {eyebrow && (
      <div style={{ marginBottom: 16 }}>
        <span className="neo-sticker" style={{ background: stickerColor, color: "#111827" }}>
          ✦ {eyebrow}
        </span>
      </div>
    )}
    <h2 style={{
      fontSize: "clamp(28px, 4.4vw, 44px)",
      fontWeight: 900,
      color: "#111827",
      letterSpacing: "-0.03em",
      lineHeight: 1.15
    }}>
      {children}
    </h2>
    {subtitle && (
      <p style={{
        fontSize: "clamp(15px, 1.7vw, 17px)",
        color: "#4B5563",
        marginTop: 14,
        lineHeight: 1.6,
        fontWeight: 500
      }}>
        {subtitle}
      </p>
    )}
  </div>
);

/* ══════════════════════════════════════════════════
   INTERACTIVE ENGINE PREVIEW (RETRO MOCKUP)
   ══════════════════════════════════════════════════ */
function AuraEnginePreview() {
  const [activeTab, setActiveTab] = useState("redacao");
  const [selectedOption, setSelectedOption] = useState(2);
  const [showExplanation, setShowExplanation] = useState(true);

  return (
    <div style={{ position: "relative" }}>
      {/* Retro Window Container */}
      <div className="neo-card" style={{
        background: "#FFFFFF",
        padding: 0,
        overflow: "hidden",
        boxShadow: "7px 7px 0px #111827"
      }}>
        {/* Retro Window Title Bar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 18px",
          background: "#FEF08A",
          borderBottom: "2.5px solid #111827"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#EF4444", border: "1.5px solid #111827", display: "inline-block" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FBBF24", border: "1.5px solid #111827", display: "inline-block" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#10B981", border: "1.5px solid #111827", display: "inline-block" }} />
            <span style={{ fontSize: 12, fontWeight: 900, color: "#111827", marginLeft: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
              AURA_OS_v2.5_IFRN.exe
            </span>
          </div>

          <span className="neo-tag-pill" style={{ background: "#00E599", color: "#111827", fontWeight: 800 }}>
            ● IA ATIVA
          </span>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          gap: 6,
          padding: "10px 14px",
          background: "#F4F4EE",
          borderBottom: "2.5px solid #111827"
        }}>
          {[
            { id: "redacao", label: "✍️ Redação OCR", color: "#D1FAE5" },
            { id: "questoes", label: "🎯 Simulado IFRN", color: "#FEF08A" },
            { id: "mentor", label: "🧠 Mentor IA", color: "#BAE6FD" }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1,
                  padding: "9px 12px",
                  borderRadius: 10,
                  fontSize: 12.5,
                  fontWeight: 800,
                  cursor: "pointer",
                  border: "2px solid #111827",
                  background: isActive ? tab.color : "#FFFFFF",
                  color: "#111827",
                  boxShadow: isActive ? "3px 3px 0px #111827" : "none",
                  transform: isActive ? "translate(-1px, -1px)" : "none",
                  transition: "all 0.15s ease"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div style={{ padding: "20px" }}>
          {activeTab === "redacao" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 900, color: "#111827" }}>
                    Redação #04 — Desafios da Cidadania no RN
                  </div>
                  <div style={{ fontSize: 11.5, color: "#6B7280", display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                    <Clock size={12} color="#059669" /> Transcrito da folha manuscrita em 6.8s
                  </div>
                </div>
                <div style={{
                  padding: "6px 14px", borderRadius: 10,
                  background: "#00E599", border: "2px solid #111827",
                  boxShadow: "3px 3px 0px #111827",
                  display: "flex", alignItems: "baseline", gap: 4
                }}>
                  <span style={{ fontSize: 19, fontWeight: 900, color: "#111827" }}>940</span>
                  <span style={{ fontSize: 11, color: "#111827", fontWeight: 800 }}>/ 1000 pts</span>
                </div>
              </div>

              <div style={{
                background: "#FAF8F3", borderRadius: 12, padding: "12px 14px",
                border: "2px solid #111827", fontSize: 13, lineHeight: 1.6, color: "#1F2937"
              }}>
                <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: "#059669", fontWeight: 900, marginBottom: 4 }}>
                  Trecho Analisado (§ 2):
                </div>
                "É imperioso destacar que a educação técnica constitui um veículo primordial para a inclusão produtiva.{" "}
                <span style={{
                  background: "#FEF08A", color: "#111827",
                  padding: "2px 6px", borderRadius: 4, border: "1.5px solid #111827", fontWeight: 700
                }}>
                  Outrossim, no contexto potiguar,
                </span>{" "}
                a interiorização dos Institutos Federais fomenta a igualdade de oportunidades."
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "Tema & Tipologia (C1)", score: "280/300", pct: 93 },
                  { label: "Coesão & Coerência (C2)", score: "280/300", pct: 93 },
                  { label: "Norma Padrão (C3)", score: "380/400", pct: 95 },
                  { label: "Assertividade Argumentativa", score: "96/100", pct: 96 }
                ].map(c => (
                  <div key={c.label} style={{
                    background: "#FFFFFF", padding: "10px", borderRadius: 10,
                    border: "2px solid #111827", boxShadow: "2px 2px 0px #111827"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                      <span style={{ color: "#4B5563" }}>{c.label}</span>
                      <span style={{ color: "#059669", fontWeight: 900 }}>{c.score}</span>
                    </div>
                    <div style={{ height: 7, background: "#E5E7EB", borderRadius: 4, overflow: "hidden", border: "1px solid #111827" }}>
                      <div style={{ height: "100%", width: `${c.pct}%`, background: "#00E599" }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                display: "flex", gap: 10, alignItems: "flex-start",
                padding: "12px 14px", borderRadius: 12,
                background: "#D1FAE5", border: "2px solid #111827",
                boxShadow: "3px 3px 0px #111827"
              }}>
                <Sparkles size={18} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 12.5, color: "#064E3B", lineHeight: 1.5 }}>
                  <strong style={{ color: "#111827" }}>Feedback AURA IA:</strong> Excelente repertório conectando o IFRN ao desenvolvimento regional. Seu conectivo interparágrafo garantiu pontuação máxima no Critério 2.
                </div>
              </div>
            </div>
          )}

          {activeTab === "questoes" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                <span className="neo-sticker" style={{ background: "#D1FAE5", fontSize: 11 }}>
                  IFRN OFICIAL • QUESTÃO 16
                </span>
                <span style={{ fontSize: 11.5, color: "#6B7280", fontWeight: 600 }}>Sintaxe e Conjunções</span>
              </div>

              <div style={{ fontSize: 13.5, color: "#111827", lineHeight: 1.55, fontWeight: 600 }}>
                No período: <em style={{ background: "#FEF08A", padding: "1px 4px", border: "1px solid #111827" }}>"Ainda que o cronograma seja exigente, a dedicação diária consolida a aprovação"</em>, a oração destacada possui valor circunstancial de:
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { text: "a) Proporção temporal em relação à oração principal.", id: 0 },
                  { text: "b) Causa determinante para o alcance do resultado.", id: 1 },
                  { text: "c) Concessão, indicando fato que não impede o efeito principal.", id: 2, correct: true },
                  { text: "d) Finalidade pretendida pelo sujeito da ação.", id: 3 },
                ].map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setSelectedOption(opt.id)}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 10,
                        fontSize: 12.5,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: isSelected
                          ? (opt.correct ? "#D1FAE5" : "#FECACA")
                          : "#FFFFFF",
                        border: "2px solid #111827",
                        boxShadow: isSelected ? "3px 3px 0px #111827" : "1.5px 1.5px 0px #111827",
                        color: "#111827",
                        fontWeight: isSelected ? 800 : 500,
                        transition: "all 0.15s"
                      }}
                    >
                      <span>{opt.text}</span>
                      {isSelected && opt.correct && (
                        <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#059669", fontSize: 11.5, fontWeight: 900 }}>
                          <CheckCircle size={14} /> Correto
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {showExplanation && (
                <div style={{
                  padding: "10px 14px", borderRadius: 10,
                  background: "#BAE6FD", border: "2px solid #111827",
                  fontSize: 12, color: "#0C4A6E", lineHeight: 1.5,
                  boxShadow: "2.5px 2.5px 0px #111827"
                }}>
                  <strong style={{ color: "#111827" }}>⚡ Explicação do Gabarito:</strong> A locução <em>"Ainda que"</em> introduz oração subordinada adverbial concessiva. Padrão direto da banca IFRN.
                </div>
              )}
            </div>
          )}

          {activeTab === "mentor" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 10, borderBottom: "2px solid #111827" }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: "#00E599", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "2px 2px 0px #111827" }}>
                  <Brain size={20} color="#111827" />
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: "#111827" }}>AURA Mentor Virtual</div>
                  <div style={{ fontSize: 11, color: "#059669", fontWeight: 700 }}>Personalizado para o Edital IFRN</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{
                  alignSelf: "flex-end", maxWidth: "85%",
                  padding: "10px 14px", borderRadius: "14px 14px 2px 14px",
                  background: "#FEF08A", border: "2px solid #111827",
                  fontSize: 12.5, color: "#111827", fontWeight: 600,
                  boxShadow: "2.5px 2.5px 0px #111827"
                }}>
                  "AURA, fiz o simulado e errei 3 questões de crase. O que devo priorizar hoje?"
                </div>

                <div style={{
                  alignSelf: "flex-start", maxWidth: "90%",
                  padding: "12px 16px", borderRadius: "14px 14px 14px 2px",
                  background: "#D1FAE5", border: "2px solid #111827",
                  fontSize: 12.5, color: "#064E3B", lineHeight: 1.5,
                  boxShadow: "2.5px 2.5px 0px #111827"
                }}>
                  Identifiquei que sua dúvida ocorre em <strong>regência antes de pronomes demonstrativos</strong>. Preparei uma lista rápida de 10 exercícios da banca IFRN com resolução comentada.
                </div>
              </div>

              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 14px", background: "#FAF8F3", borderRadius: 12,
                border: "2px solid #111827", boxShadow: "3px 3px 0px #111827"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Flame size={22} color="#EA580C" />
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 900, color: "#111827" }}>Sequência de 14 Dias</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>Nível 4 • Aluno Top (+1.250 XP)</div>
                  </div>
                </div>
                <span className="neo-sticker" style={{ background: "#FEF08A", fontSize: 11 }}>
                  +15% RETENÇÃO
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Window Footer Status */}
        <div style={{
          padding: "9px 18px",
          background: "#F4F4EE",
          borderTop: "2.5px solid #111827",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 11.5,
          fontWeight: 700,
          color: "#4B5563"
        }}>
          <span>✦ 100% Alinhado ao Edital IFRN</span>
          <span style={{ color: "#059669" }}>✓ Mobile, Tablet e PC</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   COMPARISON MATRIX (NEOBRUTALIST STYLE)
   ══════════════════════════════════════════════════ */
const ComparisonSection = () => (
  <section style={{ padding: "90px 24px", position: "relative" }}>
    <div style={{ maxWidth: 1060, margin: "0 auto" }}>
      <SectionTitle
        eyebrow="Comparativo Real"
        stickerColor="#FEF08A"
        subtitle="Por que os métodos antigos cansam e como a Plataforma AURA encurta sua rota até a aprovação."
      >
        Método Tradicional vs. <span className="neo-highlight">Plataforma AURA</span>
      </SectionTitle>

      <div className="neo-card" style={{
        overflow: "hidden",
        boxShadow: "6px 6px 0px #111827",
        background: "#FFFFFF"
      }}>
        <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 640 }}>
            {/* Table Header */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1fr 1.2fr",
              padding: "16px 22px",
              background: "#111827",
              color: "#FFFFFF",
              fontWeight: 900,
              fontSize: 13.5
            }}>
              <div>Critério de Preparação</div>
              <div style={{ color: "#FCA5A5", display: "flex", alignItems: "center", gap: 6 }}>
                ✕ Cursinhos e PDFs Antigos
              </div>
              <div style={{ color: "#00E599", display: "flex", alignItems: "center", gap: 6 }}>
                ✓ Plataforma AURA (IFRN)
              </div>
            </div>

            {/* Rows */}
            {[
              {
                crit: "Correção de Redação",
                bad: "De 7 a 15 dias de espera por uma nota genérica e sem explicação dos erros.",
                good: "Correção instantânea em menos de 10s com nota detalhada pelos 4 critérios oficiais do IFRN."
              },
              {
                crit: "Envio de Redações",
                bad: "Obriga digitação no computador, que não treina o formato real manuscrito da prova.",
                good: "AURA Vision OCR: tire foto da sua folha escrita à mão. A IA lê sua caligrafia perfeitamente."
              },
              {
                crit: "Foco no Edital Potiguar",
                bad: "Conteúdo genérico feito para o ENEM ou vestibulares do sul, fora da matriz do IFRN.",
                good: "100% desenhada para a banca do Exame de Seleção do IFRN com questões reais comentadas."
              },
              {
                crit: "Diagnóstico de Fraquezas",
                bad: "Você estuda sem rumo e só descobre suas falhas no dia do exame oficial.",
                good: "Radar de competências que aponta onde você perde pontos e gera treinos focados."
              },
              {
                crit: "Custo & Acesso",
                bad: "Mensalidades caras de R$ 250 a R$ 400 cobradas todos os meses.",
                good: "Acesso total por parcela única sem mensalidade a partir de R$ 29,90 via Pix."
              }
            ].map((row, idx) => (
              <div
                key={row.crit}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.1fr 1fr 1.2fr",
                  padding: "18px 22px",
                  borderBottom: idx < 4 ? "2px solid #111827" : "none",
                  background: idx % 2 === 0 ? "#FFFFFF" : "#FAF8F3",
                  fontSize: 13,
                  lineHeight: 1.5,
                  alignItems: "center"
                }}
              >
                <div style={{ fontWeight: 800, color: "#111827" }}>{row.crit}</div>
                <div style={{ color: "#4B5563", paddingRight: 14, display: "flex", gap: 6, alignItems: "flex-start" }}>
                  <span style={{ color: "#DC2626", fontWeight: 900 }}>✕</span>
                  <span>{row.bad}</span>
                </div>
                <div style={{
                  background: "#D1FAE5", border: "1.5px solid #111827",
                  borderRadius: 10, padding: "8px 12px",
                  display: "flex", gap: 6, alignItems: "flex-start",
                  boxShadow: "2px 2px 0px #111827"
                }}>
                  <CheckCircle size={15} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "#064E3B", fontWeight: 700 }}>{row.good}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════
   BENTO GRID FEATURES (NEOBRUTALIST STYLE)
   ══════════════════════════════════════════════════ */
const BentoGridSection = () => (
  <section style={{ padding: "90px 24px", position: "relative", background: "#FAF8F3" }}>
    <div style={{ maxWidth: 1140, margin: "0 auto" }}>
      <SectionTitle
        eyebrow="Arquitetura AURA"
        stickerColor="#D1FAE5"
        subtitle="Quatro pilares tecnológicos de alta conversão criados para colocar seu nome na lista do IFRN."
      >
        A ciência por trás da sua aprovação
      </SectionTitle>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 24
      }}>
        {/* Card 1: Vision OCR */}
        <div className="neo-card neo-card-interactive" style={{
          padding: 30, background: "#FFFFFF",
          display: "flex", flexDirection: "column", justifyContent: "space-between"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "#00E599", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 3px 0px #111827" }}>
                <Eye size={24} color="#111827" />
              </div>
              <span className="neo-sticker" style={{ background: "#FEF08A" }}>NOVIDADE</span>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: "#111827", marginBottom: 10 }}>
              AURA Vision OCR: Redação no Papel
            </h3>
            <p style={{ fontSize: 14.5, color: "#4B5563", lineHeight: 1.6 }}>
              No dia do IFRN você vai escrever a caneta. Na Plataforma AURA você também treina no papel: tire uma foto da folha e nossa IA reconhece sua caligrafia, transcreve e pontua pelos critérios da banca.
            </p>
          </div>

          <div style={{
            marginTop: 24, padding: "10px 14px", borderRadius: 10,
            background: "#D1FAE5", border: "2px solid #111827",
            boxShadow: "2.5px 2.5px 0px #111827",
            display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, fontWeight: 800, color: "#064E3B"
          }}>
            <span>✓ Leitura de caligrafia real</span>
            <span>⚡ Resultado em 8 segundos</span>
          </div>
        </div>

        {/* Card 2: Simulados Preditivos */}
        <div className="neo-card neo-card-interactive" style={{
          padding: 30, background: "#FFFFFF",
          display: "flex", flexDirection: "column", justifyContent: "space-between"
        }}>
          <div>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "#FEF08A", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 3px 0px #111827", marginBottom: 18 }}>
              <Target size={24} color="#111827" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: "#111827", marginBottom: 10 }}>
              Simulados Preditivos IFRN
            </h3>
            <p style={{ fontSize: 14.5, color: "#4B5563", lineHeight: 1.6 }}>
              Exercícios adaptados ao histórico de provas anteriores. Algoritmo preditivo que calibra a dificuldade conforme seu índice de acertos por assunto do edital.
            </p>
          </div>

          <div style={{
            marginTop: 24, padding: "10px 14px", borderRadius: 10,
            background: "#FEF08A", border: "2px solid #111827",
            boxShadow: "2.5px 2.5px 0px #111827",
            fontSize: 12, fontWeight: 800, color: "#111827"
          }}>
            ✦ +10 anos de provas com resolução comentada
          </div>
        </div>

        {/* Card 3: Radar de Fraquezas */}
        <div className="neo-card neo-card-interactive" style={{
          padding: 30, background: "#FFFFFF",
          display: "flex", flexDirection: "column", justifyContent: "space-between"
        }}>
          <div>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "#BAE6FD", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 3px 0px #111827", marginBottom: 18 }}>
              <LineChart size={24} color="#111827" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: "#111827", marginBottom: 10 }}>
              Radar Contínuo de Erros
            </h3>
            <p style={{ fontSize: 14.5, color: "#4B5563", lineHeight: 1.6 }}>
              Descubra se seus erros decorrem de crase, concordância ou tipologia antes que isso custe pontos na prova oficial. A plataforma ajusta seus exercícios automaticamente.
            </p>
          </div>

          <div style={{
            marginTop: 24, padding: "10px 14px", borderRadius: 10,
            background: "#BAE6FD", border: "2px solid #111827",
            boxShadow: "2.5px 2.5px 0px #111827",
            fontSize: 12, fontWeight: 800, color: "#0C4A6E"
          }}>
            🎯 Foco cirúrgico onde você realmente precisa
          </div>
        </div>

        {/* Card 4: Mobile First */}
        <div className="neo-card neo-card-interactive" style={{
          padding: 30, background: "#FFFFFF",
          display: "flex", flexDirection: "column", justifyContent: "space-between"
        }}>
          <div>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "#E9D5FF", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 3px 0px #111827", marginBottom: 18 }}>
              <Smartphone size={24} color="#111827" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: "#111827", marginBottom: 10 }}>
              100% Mobile First
            </h3>
            <p style={{ fontSize: 14.5, color: "#4B5563", lineHeight: 1.6 }}>
              Estude no celular, tablet ou notebook. Sem necessidade de instalar aplicativos pesados: tudo abre instantaneamente no navegador com sincronização automática do progresso.
            </p>
          </div>

          <div style={{
            marginTop: 24, padding: "10px 14px", borderRadius: 10,
            background: "#E9D5FF", border: "2px solid #111827",
            boxShadow: "2.5px 2.5px 0px #111827",
            fontSize: 12, fontWeight: 800, color: "#581C87"
          }}>
            ⚡ Carregamento ultrarrápido em qualquer aparelho
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════
   GUARANTEE SECTION (NEOBRUTALIST STYLE)
   ══════════════════════════════════════════════════ */
const GuaranteeSection = () => (
  <section style={{ padding: "40px 24px 60px", position: "relative" }}>
    <div className="neo-card" style={{
      maxWidth: 860, margin: "0 auto",
      background: "#FEF08A",
      padding: "36px 40px",
      boxShadow: "7px 7px 0px #111827",
      display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap"
    }}>
      <div style={{
        width: 76, height: 76, borderRadius: "50%",
        background: "#00E599", border: "2.5px solid #111827",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "4px 4px 0px #111827", flexShrink: 0
      }}>
        <ShieldCheck size={42} color="#111827" />
      </div>
      <div style={{ flex: 1, minWidth: 260 }}>
        <div style={{ marginBottom: 6 }}>
          <span className="neo-sticker" style={{ background: "#FFFFFF", fontSize: 11 }}>
            RISCO ZERO PARA VOCÊ
          </span>
        </div>
        <h3 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 8 }}>
          Garantia Blindada de 7 Dias
        </h3>
        <p style={{ fontSize: 14.5, color: "#1F2937", lineHeight: 1.6, fontWeight: 600 }}>
          Experimente a Plataforma AURA por uma semana inteira. Envie redações manuscritas, faça simulados e teste o mentor. Se você não sentir uma evolução evidente nos seus estudos para o IFRN, devolvemos 100% do seu investimento. Sem burocracia.
        </p>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════
   FAQ SECTION (NEOBRUTALIST ACCORDION)
   ══════════════════════════════════════════════════ */
const FaqSection = ({ openFaq, setOpenFaq }) => {
  const faqs = [
    {
      q: "Como funciona a correção de redação por inteligência artificial?",
      a: "Nossa IA foi calibrada especificamente com a grade e os 4 critérios oficiais do Exame de Seleção do IFRN. Você pode digitar seu texto ou simplesmente tirar uma foto da folha manuscrita. Em segundos, o sistema gera sua nota com detalhamento por competência, aponta desvios de norma padrão e sugere reescritas aprimoradas."
    },
    {
      q: "A plataforma cobre todo o edital oficial de Língua Portuguesa do IFRN?",
      a: "Sim, 100% do edital! Todos os tópicos de Interpretação e Gêneros Textuais, Fonologia, Classes de Palavras, Sintaxe do Período Simples e Composto, Pontuação, Regência, Crase e Produção Textual nos modelos cobrados pela banca."
    },
    {
      q: "O pagamento é uma mensalidade ou taxa única?",
      a: "Taxa única! Você não paga nenhuma mensalidade recorrente nem taxas extras. Você faz o pagamento via Pix com aprovação imediata e tem acesso liberado para sua preparação rumo ao IFRN."
    },
    {
      q: "Posso estudar pelo celular ou tablet?",
      a: "Com certeza! Toda a interface foi projetada no padrão mobile-first. Você resolve questões, tira dúvidas com o mentor e envia fotos das suas redações direto da câmera do seu smartphone."
    },
    {
      q: "Como recebo o acesso após a confirmação do Pix?",
      a: "A ativação é 100% automatizada e imediata. Assim que o pagamento via Pix é registrado pelo sistema do Asaas, seu painel é liberado na hora e você já pode começar seus estudos."
    },
    {
      q: "E se eu tiver dúvidas durante a utilização?",
      a: "Você conta com suporte direto da nossa equipe e com o AURA Mentor Virtual dentro da plataforma para tirar dúvidas teóricas 24 horas por dia."
    }
  ];

  return (
    <section style={{ padding: "80px 24px 100px", position: "relative" }}>
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <SectionTitle
          eyebrow="Tire Suas Dúvidas"
          stickerColor="#BAE6FD"
          subtitle="Tudo o que você precisa saber antes de iniciar sua preparação rumo ao IFRN."
        >
          Perguntas Frequentes
        </SectionTitle>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {faqs.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={f.q}
                onClick={() => setOpenFaq(isOpen ? null : i)}
                className="neo-card"
                style={{
                  background: isOpen ? "#FAF8F3" : "#FFFFFF",
                  padding: "20px 24px",
                  cursor: "pointer",
                  boxShadow: isOpen ? "6px 6px 0px #111827" : "3.5px 3.5px 0px #111827"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <span style={{ fontSize: 16, fontWeight: 900, color: "#111827" }}>
                    {f.q}
                  </span>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: isOpen ? "#00E599" : "#F3F4F6",
                    border: "2px solid #111827",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "2px 2px 0px #111827",
                    transform: isOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease"
                  }}>
                    <ChevronDown size={18} color="#111827" />
                  </div>
                </div>
                {isOpen && (
                  <p style={{
                    fontSize: 14.5, color: "#374151", lineHeight: 1.65,
                    marginTop: 14, paddingTop: 14, borderTop: "2px solid #111827",
                    fontWeight: 500
                  }}>
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════
   MAIN SALES PAGE COMPONENT
   ══════════════════════════════════════════════════ */
export default function SalesPage({ onLoginClick, onAccessDashboard, session, userPlan, isActive }) {
  const [loading] = useState(null);
  const [showPixModal, setShowPixModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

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
    <div style={{
      background: "#FAF8F3",
      color: "#111827",
      minHeight: "100vh",
      position: "relative",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      overflowX: "hidden"
    }}>
      {/* Background Dots Texture */}
      <div className="neo-grid-dots" />

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "#FAF8F3",
        borderBottom: "2.5px solid #111827",
        height: 74, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px",
        boxShadow: "0 4px 0px rgba(17,24,39,0.06)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={logoTopadoNew}
            alt="Plataforma AURA — Português para o IFRN"
            style={{ height: 46, objectFit: "contain", cursor: "pointer" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {session ? (
            <>
              {isActive ? (
                <button onClick={onAccessDashboard} className="neo-btn-cta" style={{ padding: "9px 20px", fontSize: 13.5 }}>
                  Meu Painel
                </button>
              ) : (
                <span style={{ fontSize: 13, color: "#6B7280", fontWeight: 700 }}>Aguardando ativação...</span>
              )}
              <button onClick={handleLogout} style={{ color: "#6B7280", fontWeight: 700, background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>
                Sair
              </button>
            </>
          ) : (
            <button onClick={onLoginClick} className="neo-btn-outline" style={{ padding: "8px 18px", fontSize: 13.5 }}>
              Já tenho acesso
            </button>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={{ paddingTop: 130, paddingBottom: 70, padding: "130px 24px 70px", position: "relative", zIndex: 1 }}>
        <div className="hero-neo-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 52, alignItems: "center" }}>
          <div>
            {/* Sticker Pill */}
            <div style={{ marginBottom: 20 }}>
              <span className="neo-sticker" style={{ background: "#00E599" }}>
                ⚡ NOVO: INTELIGÊNCIA ARTIFICIAL ADAPTATIVA IFRN 2025
              </span>
            </div>

            <h1 style={{
              fontSize: "clamp(34px, 5.2vw, 58px)",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#111827",
              marginBottom: 20
            }}>
              Passe no IFRN com a preparação mais{" "}
              <span className="neo-highlight" style={{ background: "#FEF08A" }}>
                inteligente do RN.
              </span>
            </h1>

            <p style={{
              fontSize: "clamp(15px, 1.65vw, 17.5px)",
              color: "#4B5563",
              lineHeight: 1.68,
              marginBottom: 32,
              maxWidth: 580,
              fontWeight: 500
            }}>
              A primeira plataforma potiguar que combina <strong>correção de redação manuscrita por OCR</strong>, simulados com estilo da banca oficial e mentoria diária para você dominar Língua Portuguesa.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 32 }}>
              {(!session || !isActive) ? (
                <button onClick={scrollPlanos} className="neo-btn-cta" style={{ padding: "16px 32px" }}>
                  Garantir Minha Vaga com Desconto <ArrowRight size={18} />
                </button>
              ) : (
                <button onClick={onAccessDashboard} className="neo-btn-cta" style={{ padding: "16px 32px" }}>
                  Acessar Plataforma <ArrowRight size={18} />
                </button>
              )}
              {!session && (
                <button onClick={onLoginClick} className="neo-btn-outline" style={{ padding: "16px 26px" }}>
                  Já sou aluno
                </button>
              )}
            </div>

            {/* Micro Social Proof Bar */}
            <div style={{
              display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14,
              paddingTop: 18, borderTop: "2px solid #111827"
            }}>
              <span className="neo-tag-pill" style={{ background: "#FEF08A" }}>
                ★ 4.9/5 estrelas (alunos RN)
              </span>
              <span className="neo-tag-pill" style={{ background: "#D1FAE5" }}>
                ✓ +1.400 redações corrigidas
              </span>
              <span className="neo-tag-pill" style={{ background: "#BAE6FD" }}>
                ⚡ 100% Edital IFRN
              </span>
            </div>
          </div>

          {/* Retro Window Mockup */}
          <AuraEnginePreview />
        </div>
      </section>

      {/* TICKER MARQUEE */}
      <div className="neo-ticker" style={{
        background: "#111827",
        color: "#00E599",
        borderTop: "2.5px solid #111827",
        borderBottom: "2.5px solid #111827",
        padding: "14px 0",
        overflow: "hidden",
        whiteSpace: "nowrap"
      }}>
        <div className="neo-ticker-track">
          {[
            "✦ EXAME DE SELEÇÃO IFRN",
            "⚡ REDAÇÃO NOTA MÁXIMA",
            "✦ AURA VISION OCR CALIGRÁFICO",
            "⚡ QUESTÕES OFICIAIS COMENTADAS",
            "✦ SINTAXE, MORFOLOGIA E INTERPRETAÇÃO",
            "⚡ SIMULADOS PREDITIVOS",
            "✦ EXAME DE SELEÇÃO IFRN",
            "⚡ REDAÇÃO NOTA MÁXIMA",
            "✦ AURA VISION OCR CALIGRÁFICO",
            "⚡ QUESTÕES OFICIAIS COMENTADAS",
          ].map((item, idx) => (
            <span key={idx} style={{ margin: "0 22px", fontSize: 13.5, fontWeight: 900, letterSpacing: "0.06em" }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* DOR / O PROBLEMA REAL */}
      <section style={{ padding: "90px 24px", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle
            eyebrow="O problema real"
            stickerColor="#FECACA"
            subtitle="Antes de apresentar a solução, precisamos encarar o que trava 90% dos candidatos."
          >
            Você não precisa estudar <span className="neo-highlight" style={{ background: "#FECACA" }}>mais horas.</span><br />
            Precisa estudar com o <span className="neo-highlight" style={{ background: "#00E599" }}>método certo.</span>
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22 }}>
            {[
              { q: "Estuda muito e não vê a nota subir?", d: "Passa semanas decorando regras soltas sem entender a lógica de cobrança da banca IFRN.", c: "#FECACA" },
              { q: "Trava na hora de fazer a redação?", d: "Não sabe como estruturar a proposta de intervenção e perde preciosos pontos na norma padrão.", c: "#FEF08A" },
              { q: "Fica perdido sem saber o que priorizar?", d: "Sem direcionamento, o tempo até o exame passa rápido e a ansiedade só aumenta.", c: "#BAE6FD" },
            ].map((card, i) => (
              <div key={card.q} className="neo-card neo-card-interactive" style={{
                padding: 26, background: "#FFFFFF",
                display: "flex", flexDirection: "column", gap: 12
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: card.c, border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "2.5px 2.5px 0px #111827" }}>
                  <AlertTriangle size={22} color="#111827" />
                </div>
                <h4 style={{ color: "#111827", fontSize: 18, fontWeight: 900 }}>{card.q}</h4>
                <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.6 }}>{card.d}</p>
              </div>
            ))}
          </div>

          <div className="neo-card" style={{
            marginTop: 40, textAlign: "center", padding: 26,
            background: "#D1FAE5", boxShadow: "5px 5px 0px #111827",
            maxWidth: 780, marginLeft: "auto", marginRight: "auto"
          }}>
            <p style={{ fontSize: 17, fontWeight: 900, color: "#064E3B", lineHeight: 1.5 }}>
              A <span style={{ color: "#111827", textDecoration: "underline" }}>Plataforma AURA</span> foi desenhada para eliminar o estresse e transformar sua rotina em uma trilha previsível até a vaga.
            </p>
          </div>
        </div>
      </section>

      {/* COMPARATIVO REAL */}
      <ComparisonSection />

      {/* BENTO GRID: IA & PILARES */}
      <BentoGridSection />

      {/* JORNADA ATÉ A APROVAÇÃO */}
      <section style={{ padding: "90px 24px", position: "relative", background: "#FAF8F3" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <SectionTitle
            eyebrow="Sua Trilha"
            stickerColor="#FEF08A"
            subtitle="Um roteiro claro do primeiro diagnóstico até a comemoração do seu nome na lista do IFRN."
          >
            Sua jornada até a aprovação no IFRN
          </SectionTitle>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 680, margin: "0 auto" }}>
            {[
              { n: "01", t: "Diagnóstico Inicial", d: "Mapeie seus pontos fracos com simulado nivelador focado no IFRN.", c: "#FEF08A", i: Compass },
              { n: "02", t: "Treino Personalizado", d: "Receba exercícios calibrados exatamente onde você precisa evoluir.", c: "#BAE6FD", i: Target },
              { n: "03", t: "Evolução Diária & Redação", d: "Escreva na folha, envie foto e receba feedback em segundos.", c: "#00E599", i: LineChart },
              { n: "04", t: "Preparação Final & Posse da Vaga", d: "Chegue no dia da prova com tranquilidade, velocidade e confiança.", c: "#E9D5FF", i: Trophy },
            ].map((step, idx, arr) => (
              <React.Fragment key={step.n}>
                <div className="neo-card neo-card-interactive" style={{
                  padding: "18px 22px",
                  display: "flex", alignItems: "center", gap: 16,
                  background: "#FFFFFF",
                  boxShadow: "4px 4px 0px #111827"
                }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                    background: step.c, border: "2px solid #111827",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "2.5px 2.5px 0px #111827", position: "relative"
                  }}>
                    <step.i size={24} color="#111827" />
                    <span style={{
                      position: "absolute", top: -8, right: -8,
                      background: "#111827", color: "#FFFFFF",
                      fontSize: 10, fontWeight: 900, padding: "2px 6px", borderRadius: 6
                    }}>
                      {step.n}
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16.5, fontWeight: 900, color: "#111827", marginBottom: 3 }}>
                      {step.t}
                    </div>
                    <div style={{ fontSize: 13.5, color: "#4B5563" }}>
                      {step.d}
                    </div>
                  </div>
                  <ChevronRight size={20} color="#111827" />
                </div>
                {idx < arr.length - 1 && (
                  <div style={{ width: 3, height: 26, background: "#111827", marginLeft: 38 }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* MAPA DO EDITAL */}
      <section style={{ padding: "90px 24px", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle
            eyebrow="Edital Mapeado"
            stickerColor="#BAE6FD"
            subtitle="Todo o edital oficial de Língua Portuguesa organizado em módulos mastigados."
          >
            Conteúdo completo do edital
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 36 }}>
            {[
              { i: FileText, t: "Interpretação e Tipologia", topics: ["Gêneros Textuais", "Tipologia", "Coesão & Coerência"] },
              { i: Volume2, t: "Fonologia & Ortografia", topics: ["Acentuação Gráfica", "Novo Acordo", "Sílaba Tônica"] },
              { i: Puzzle, t: "Morfologia e Estrutura", topics: ["Formação de Palavras", "Derivação", "Composição"] },
              { i: BookMarked, t: "Classes de Palavras", topics: ["Verbos", "Pronomes", "Conjunções", "Preposições"] },
              { i: Network, t: "Sintaxe do Período", topics: ["Termos da Oração", "Orações Subordinadas", "Concordância"] },
              { i: PenLine, t: "Redação & Pontuação", topics: ["Crase", "Pontuação", "Proposta de Intervenção"] },
            ].map((m) => (
              <div key={m.t} className="neo-card neo-card-interactive" style={{
                padding: 22, background: "#FFFFFF",
                display: "flex", flexDirection: "column", gap: 12
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: "#D1FAE5", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "2px 2px 0px #111827" }}>
                    <m.i size={20} color="#111827" />
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 900, color: "#111827" }}>{m.t}</h4>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {m.topics.map(topic => (
                    <span key={topic} className="neo-tag-pill" style={{ fontSize: 11.5 }}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL / DEPOIMENTOS */}
      <section style={{ padding: "90px 24px", position: "relative", background: "#FAF8F3" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle
            eyebrow="Comunidade Potiguar"
            stickerColor="#FEF08A"
            subtitle="Alunos reais do Rio Grande do Norte construindo a aprovação dia após dia."
          >
            Alunos que estão construindo sua aprovação
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 22 }}>
            {[
              { n: "Mariana S.", c: "Natal · RN", q: "Em duas semanas eu já sentia evolução real. A IA corrigindo minha redação manuscrita na hora foi um divisor de águas.", tag: "Aprovada IFRN CNAT" },
              { n: "João P.", c: "Mossoró · RN", q: "Eu não sabia por onde começar a estudar sintaxe. A trilha guiada me deu foco e nunca mais perdi tempo.", tag: "Simulados 90%+" },
              { n: "Ana L.", c: "Parnamirim · RN", q: "O simulado no estilo do IFRN me fez sentir que já tinha feito a prova antes. Cheguei muito mais confiante.", tag: "Redação Nota 950" },
            ].map((dep) => (
              <div key={dep.n} className="neo-card neo-card-interactive" style={{
                padding: 26, background: "#FFFFFF",
                display: "flex", flexDirection: "column", gap: 14
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1, 2, 3, 4, 5].map(j => <Star key={j} size={15} color="#111827" fill="#FEF08A" />)}
                  </div>
                  <span className="neo-tag-pill" style={{ background: "#FEF08A", fontSize: 11 }}>
                    {dep.tag}
                  </span>
                </div>
                <p style={{ fontSize: 14.5, color: "#1F2937", lineHeight: 1.6, fontStyle: "italic", fontWeight: 500 }}>
                  "{dep.q}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto", paddingTop: 14, borderTop: "2px solid #111827" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#00E599", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#111827", boxShadow: "2px 2px 0px #111827" }}>
                    {dep.n.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: "#111827" }}>{dep.n}</div>
                    <div style={{ fontSize: 12, color: "#6B7280" }}>{dep.c}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" style={{ padding: "90px 24px", position: "relative" }}>
        <div style={{ maxWidth: 940, margin: "0 auto" }}>
          <SectionTitle
            eyebrow="Comece Hoje"
            stickerColor="#00E599"
            subtitle="Garanta sua vaga com desconto especial de lançamento antes do próximo lote."
          >
            Escolha sua preparação
          </SectionTitle>

          <div className="pricing-neo-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: 28,
            alignItems: "stretch"
          }}>
            {/* Plano Básico */}
            <div className="neo-card" style={{
              padding: 34, background: "#FFFFFF",
              display: "flex", flexDirection: "column",
              boxShadow: "5px 5px 0px #111827"
            }}>
              <div style={{ marginBottom: 6 }}>
                <span className="neo-sticker" style={{ background: "#F3F4F6", fontSize: 11 }}>
                  INICIANTE
                </span>
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 6 }}>Plano Básico</h3>
              <p style={{ color: "#6B7280", fontSize: 14, marginBottom: 22 }}>Para quem quer começar a estudar os módulos com método.</p>

              <div style={{ marginBottom: 26, paddingBottom: 20, borderBottom: "2px solid #111827" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: "#111827" }}>R$</span>
                  <span style={{ fontSize: 46, fontWeight: 900, color: "#111827" }}>29,90</span>
                </div>
                <span style={{ fontSize: 12, color: "#4B5563", fontWeight: 700, display: "block", marginTop: 4 }}>
                  Pagamento único via Pix • Sem mensalidades
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, flex: 1 }}>
                {[
                  { ok: true, t: "Acesso aos módulos teóricos do edital" },
                  { ok: true, t: "Banco de questões comentadas" },
                  { ok: false, t: "IA Corretora de Redação Ilimitada" },
                  { ok: false, t: "AURA Vision OCR (redações no papel)" },
                  { ok: false, t: "Simulados adaptativos IFRN" },
                  { ok: false, t: "Mentor Virtual de Estudos 24h" },
                ].map(item => (
                  <div key={item.t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: item.ok ? "#111827" : "#9CA3AF" }}>
                    {item.ok ? <CheckCircle size={16} color="#059669" /> : <XCircle size={16} color="#D1D5DB" />}
                    <span style={{ textDecoration: item.ok ? "none" : "line-through", fontWeight: item.ok ? 700 : 500 }}>{item.t}</span>
                  </div>
                ))}
              </div>

              {isActive && (userPlan === 'basico' || userPlan === 'completo') ? (
                <button onClick={onAccessDashboard} className="neo-btn-outline" style={{ width: "100%", padding: "15px" }}>
                  Já adquirido
                </button>
              ) : (
                <button onClick={() => handleBuy('basico')} disabled={loading !== null} className="neo-btn-outline" style={{ width: "100%", padding: "15px" }}>
                  Começar com Básico
                </button>
              )}
            </div>

            {/* Plano Completo (Featured) */}
            <div className="neo-card" style={{
              padding: 34, background: "#D1FAE5",
              display: "flex", flexDirection: "column",
              position: "relative",
              boxShadow: "8px 8px 0px #111827",
              transform: "translate(-2px, -2px)"
            }}>
              <div style={{
                position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                background: "#00E599", color: "#111827",
                border: "2px solid #111827",
                padding: "6px 16px", borderRadius: 999,
                fontSize: 11.5, fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "0.06em", whiteSpace: "nowrap",
                boxShadow: "3px 3px 0px #111827"
              }}>
                ✦ MAIS ESCOLHIDO PELOS APROVADOS
              </div>

              <div style={{ marginTop: 8, marginBottom: 6 }}>
                <span className="neo-sticker" style={{ background: "#FEF08A", fontSize: 11 }}>
                  RECOMENDADO
                </span>
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 900, color: "#111827", marginBottom: 6 }}>Plano Completo</h3>
              <p style={{ color: "#065F46", fontSize: 14, fontWeight: 700, marginBottom: 22 }}>Tudo o que você precisa para garantir sua vaga.</p>

              <div style={{ marginBottom: 26, paddingBottom: 20, borderBottom: "2px solid #111827" }}>
                <span style={{ fontSize: 15, color: "#6B7280", textDecoration: "line-through", display: "block", marginBottom: 2, fontWeight: 700 }}>
                  R$ 197
                </span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: "#111827" }}>R$</span>
                  <span style={{ fontSize: 50, fontWeight: 900, color: "#111827" }}>59,90</span>
                </div>
                <span style={{ fontSize: 12, color: "#064E3B", fontWeight: 800, display: "block", marginTop: 4 }}>
                  Pagamento único via Pix • Acesso total até a prova
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, flex: 1 }}>
                {[
                  "Acesso completo a todos os módulos do edital",
                  "IA Corretora de Redação Ilimitada",
                  "AURA Vision OCR (redações manuscritas)",
                  "Simulados com estilo e tempo de prova IFRN",
                  "Radar de fraquezas e pontos cegos",
                  "Mentor Virtual de Estudos 24 horas",
                  "Garantia blindada de 7 dias (risco zero)",
                ].map(text => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#111827", fontWeight: 700 }}>
                    <CheckCircle size={16} color="#059669" style={{ flexShrink: 0 }} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              {isActive && userPlan === 'completo' ? (
                <button onClick={onAccessDashboard} className="neo-btn-cta" style={{ width: "100%", padding: "16px" }}>
                  Plano Ativo
                </button>
              ) : (
                <button onClick={() => handleBuy('completo')} disabled={loading !== null} className="neo-btn-cta" style={{ width: "100%", padding: "16px" }}>
                  {userPlan === 'basico' ? "Fazer Upgrade Agora" : "Quero Garantir Meu Acesso Completo"}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <GuaranteeSection />

      {/* FAQ */}
      <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />

      {/* TRUST BADGES BAR */}
      <section style={{ padding: "40px 24px 70px", position: "relative" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
            {[
              { i: Lock, t: "Pagamento 100% Seguro", d: "Processado e criptografado via Asaas." },
              { i: Zap, t: "Liberação Automática", d: "Acesso liberado imediatamente via Pix." },
              { i: HeartHandshake, t: "Suporte da Equipe", d: "Atendimento direto para tirar dúvidas." },
              { i: Award, t: "Método Validado", d: "Construído exclusivamente para o IFRN." },
            ].map((item) => (
              <div key={item.t} className="neo-card" style={{
                padding: 18, background: "#FFFFFF",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: "3px 3px 0px #111827"
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "#FEF08A", border: "2px solid #111827", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.i size={20} color="#111827" />
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 900, color: "#111827" }}>{item.t}</div>
                  <div style={{ fontSize: 11.5, color: "#6B7280", marginTop: 2 }}>{item.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "60px 24px",
        background: "#111827",
        color: "#FFFFFF",
        borderTop: "3px solid #111827",
        textAlign: "center"
      }}>
        <img
          src={logoTopadoNew}
          alt="Plataforma AURA"
          style={{ height: 44, opacity: 0.95, marginBottom: 18, objectFit: "contain" }}
        />
        <p style={{ fontSize: 13.5, color: "#9CA3AF", lineHeight: 1.7, maxWidth: 640, margin: "0 auto" }}>
          <strong style={{ color: "#FFFFFF" }}>Plataforma AURA — Português para o IFRN</strong><br />
          Seu futuro começa aqui. Preparação completa para o Exame de Seleção do IFRN.<br />
          © {new Date().getFullYear()} Plataforma AURA. Todos os direitos reservados.
        </p>
      </footer>

      {/* PIX CHECKOUT MODAL */}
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
