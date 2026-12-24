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
export function EditalMapeado({ onHome, catalog }) {
  const TAG = RED;
  const GOLD = "#F59E0B";
  const GREEN = "#22C97A";
  const BLUE = "#4F7CFF";
  const PURPLE = "#8B5CF6";

  // Map edital topics to catalog module coverage
  const topicCoverage = {};
  if (catalog) {
    const topicMap = {
      "Interpretação de texto": ["interpretacao"],
      "Gêneros textuais": ["interpretacao"],
      "Ortografia": ["ortografia"],
      "Pontuação": ["ortografia"],
      "Concordância": ["sintaxe"],
      "Regência": ["sintaxe"],
      "Figuras de linguagem": [],
      "Sintaxe": ["sintaxe"],
      "Coesão e coerência": ["interpretacao"],
    };
    Object.entries(topicMap).forEach(([topic, areaSlugs]) => {
      if (areaSlugs.length === 0) { topicCoverage[topic] = false; return; }
      const covered = areaSlugs.some(slug => {
        const area = catalog.areas.find(a => a.slug === slug);
        return area && area.modulos.some(m => m.progresso >= 50);
      });
      topicCoverage[topic] = covered;
    });
  }

  const Block = ({ emoji, num, title, page: pg, color = TAG, children }) => (
    <div className="aura-panel" style={{ background: CARD_BG, border: `1px solid ${color}25`, borderTop: `3px solid ${color}`, borderRadius: 12, padding: "28px 32px", marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <span style={{ fontSize: 24 }}>{emoji}</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>Bloco {num}</div>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: "#111827", margin: 0, letterSpacing: "-0.02em" }}>{title}</h2>
        </div>
        {pg && <span style={{ marginLeft: "auto", fontSize: 11, color: "#4B5563", background: "#FAF8F3", border: "1.5px solid #111827", padding: "3px 10px", borderRadius: 20, flexShrink: 0, fontFamily: "monospace" }}>{pg}</span>}
      </div>
      {children}
    </div>
  );

  const Item = ({ children, icon = "▸", color = "#aaa" }) => (
    <div style={{ display: "flex", gap: 9, alignItems: "flex-start", marginBottom: 8 }}>
      <span style={{ color: TAG, fontSize: 11, marginTop: 3, flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 13, color, lineHeight: 1.6 }}>{children}</span>
    </div>
  );

  const Tag = ({ label, color }) => (
    <span style={{ display: "inline-block", background: (color || TAG) + "18", border: `1px solid ${color || TAG}35`, color: color || TAG, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, marginRight: 6, marginBottom: 6 }}>{label}</span>
  );

  const Row = ({ label, value, accent }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
      <span style={{ fontSize: 12, color: "#4B5563" }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: accent || "#374151" }}>{value}</span>
    </div>
  );

  const CronoItem = ({ icon, date, label, color }) => (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid rgba(255,255,255,0.04)` }}>
      <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: color || GOLD, marginBottom: 2 }}>{date}</div>
        <div style={{ fontSize: 13, color: "#374151" }}>{label}</div>
      </div>
    </div>
  );

  const cotasData = [
    { sigla: "AC", nome: "Ampla Concorrência", desc: "Aberta a todos os candidatos, sem restrição.", color: BLUE },
    { sigla: "LB", nome: "EP + Baixa Renda", desc: "Todo o Fundamental em escola pública E renda familiar até 1 salário mínimo per capita.", color: GREEN },
    { sigla: "LI", nome: "EP Independente de Renda", desc: "Todo o Fundamental em escola pública, independentemente da renda familiar.", color: PURPLE },
    { sigla: "PPI", nome: "Pretos, Pardos e Indígenas", desc: "Candidatos que se autodeclaram PPI, sujeitos à heteroidentificação presencial.", color: "#9D174D" },
    { sigla: "Q", nome: "Quilombola", desc: "Candidatos quilombolas mediante comprovação documental.", color: GOLD },
    { sigla: "PCD", nome: "Pessoa com Deficiência", desc: "Candidatos com deficiência, mediante apresentação de laudo médico atualizado.", color: "#047857" },
  ];

  const portuguesConteudos = ["Interpretação de texto", "Gêneros textuais", "Ortografia", "Pontuação", "Concordância", "Regência", "Figuras de linguagem", "Sintaxe", "Coesão e coerência"];
  const matemConteudos = ["Operações", "Frações", "Porcentagem", "Razão e proporção", "Regra de três", "Equações do 1º grau", "Geometria básica", "Área e perímetro", "Problemas interpretativos"];

  const eliminacoes = [
    "Chegar após o fechamento dos portões (12h45)",
    "Não pagar a taxa de inscrição dentro do prazo",
    "Fraude ou falsificação de documentos",
    "Uso ou porte de celular durante a prova",
    "Redação com menos de 8 linhas",
  ];

  const resumoItems = [
    { icon: "📋", label: "Faça sua inscrição dentro do prazo" },
    { icon: "🏷️", label: "Escolha corretamente sua lista de cotas" },
    { icon: "📁", label: "Organize seus documentos com antecedência" },
    { icon: "📚", label: "Estude Português, Matemática e Redação" },
    { icon: "⏰", label: "Chegue cedo: portões fecham às 12h45" },
    { icon: "📡", label: "Acompanhe todos os resultados no site" },
  ];

  return (
    <div className="edital-page" style={{ maxWidth: 900, margin: "0 auto", padding: "48px 32px 100px" }}>
      {/* Hero */}
      <div style={{ marginBottom: 48, paddingBottom: 36, borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: TAG + "18", border: `1px solid ${TAG}30`, color: TAG, padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>📘 Edital Mapeado</div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#111827", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 16 }}>IFRN 2026<br /><span style={{ color: TAG }}>Guia Completo e Definitivo</span></h1>
        <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.8, maxWidth: 560 }}>Todas as informações do Edital nº 48/2025 organizadas em linguagem simples, direta e juridicamente correta. As referências de página estão indicadas entre parênteses.</p>
      </div>

      {/* Bloco 1 */}
      <Block emoji="📘" num="1" title="O que é o Curso Técnico Integrado?" page="(p.1)" color={BLUE}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 16 }}>
          {[
            { icon: "🎓", label: "Ensino Médio", sub: "+ Curso Técnico juntos" },
            { icon: "📅", label: "Duração", sub: "4 anos" },
            { icon: "📜", label: "Diploma", sub: "Só ao concluir o curso completo" },
          ].map(c => (
            <div key={c.label} className="aura-panel" style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: BLUE, marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 12, color: "#4B5563" }}>{c.sub}</div>
            </div>
          ))}
        </div>
        <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "12px 16px" }}>
          <Item icon="⚠️" color="#ddd">Não é possível concluir apenas o Ensino Médio ou apenas o Curso Técnico separadamente.</Item>
        </div>
      </Block>

      {/* Bloco 2 */}
      <Block emoji="👥" num="2" title="Quem Pode Participar?" page="(p.1–2)" color={GREEN}>
        <Item icon="✅" color="#bbb">Quem está concluindo o <strong style={{ color: "#111827" }}>9º ano em 2025</strong></Item>
        <Item icon="✅" color="#bbb">Quem já concluiu o <strong style={{ color: "#111827" }}>Ensino Fundamental</strong></Item>
      </Block>

      {/* Bloco 3 */}
      <Block emoji="📊" num="3" title="Como Funcionam as Vagas e Cotas?" page="(p.2–9)" color={PURPLE}>
        <div style={{ background: PURPLE + "12", border: `1px solid ${PURPLE}30`, borderRadius: 8, padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: PURPLE, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>Regra geral (p.8)</div>
          <span style={{ fontSize: 13, color: "#374151" }}>50% das vagas são reservadas a candidatos que cursaram <strong style={{ color: "#111827" }}>todo o Ensino Fundamental em escola pública</strong> (do 1º ao 9º ano).</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginBottom: 20 }}>
          {cotasData.map(c => (
            <div key={c.sigla} className="aura-panel" style={{ background: "#FFFFFF", border: `2px solid ${c.color}`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ background: c.color + "20", border: `1px solid ${c.color}40`, color: c.color, fontSize: 11, fontWeight: 900, padding: "3px 9px", borderRadius: 6 }}>{c.sigla}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{c.nome}</span>
              </div>
              <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Regras das listas (p.9)</div>
        <Item icon="✔" color="#bbb">Escola pública integral — do 1º ao 9º ano, sem exceção</Item>
        <Item icon="✔" color="#bbb">Renda LB — até <strong style={{ color: "#111827" }}>1 salário mínimo por pessoa</strong> na família</Item>
        <Item icon="✔" color="#bbb">Heteroidentificação — banca presencial para candidatos PPI</Item>
        <Item icon="✔" color="#bbb">Laudo médico — obrigatório e atualizado para candidatos PCD</Item>
      </Block>

      {/* Bloco 4 */}
      <Block emoji="📝" num="4" title="Inscrição" page="(p.11–14)" color={GOLD}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 20 }}>
          <div className="aura-panel" style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Site</div>
            <a href="https://inscricoes.funcern.org" target="_blank" rel="noreferrer" style={{ fontSize: 13, color: "#1D4ED8", fontWeight: 700 }}>inscricoes.funcern.org</a>
          </div>
          <div className="aura-panel" style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Taxa</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: "#111827" }}>R$ 50</div>
          </div>
          <div className="aura-panel" style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Inscrições</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>05/09 a 06/10/2025</div>
            <div style={{ fontSize: 11, color: "#4B5563" }}>Início: 14h do dia 05/09</div>
          </div>
          <div className="aura-panel" style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>Pagamento</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>Até 07/10/2025</div>
          </div>
        </div>
        <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "12px 16px", marginBottom: 20 }}>
          <Item icon="⚠️" color="#ddd">Cada candidato pode realizar apenas <strong style={{ color: "#111827" }}>UMA inscrição</strong>. Inscrições duplicadas serão canceladas.</Item>
        </div>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Isenção da Taxa</div>
        <Row label="📩 Solicitação" value="05/09 a 18/09/2025" />
        <Row label="📋 Resultado preliminar" value="22/09/2025" />
        <Row label="✍️ Prazo para recurso" value="23/09/2025" />
        <Row label="✅ Resultado final" value="26/09/2025" />
      </Block>

      {/* Bloco 5 */}
      <Block emoji="📚" num="5" title="Provas e Conteúdos" page="(p.17 e Anexo IV)" color={BLUE}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
          {[
            { icon: "📖", label: "Língua Portuguesa", qtd: "20 questões", note: "Nota 0–100" },
            { icon: "➗", label: "Matemática", qtd: "20 questões", note: "Nota 0–100" },
            { icon: "✍️", label: "Redação", qtd: "Dissertativo-arg.", note: "Mínimo 8 linhas" },
          ].map(c => (
            <div key={c.label} style={{ background: BLUE + "10", border: `1px solid ${BLUE}25`, borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: BLUE, marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 2 }}>{c.qtd}</div>
              <div style={{ fontSize: 11, color: "#4B5563" }}>{c.note}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: BLUE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>📖 Português</div>
            {portuguesConteudos.map(c => {
              const covered = topicCoverage[c];
              return (
                <Item key={c} icon={covered ? "✓" : "▸"} color={covered ? ACCENT : "#aaa"}>
                  <span style={{ textDecoration: covered ? "none" : "none" }}>{c}</span>
                  {covered && <span style={{ fontSize: 10, color: ACCENT_DARK, fontWeight: 700, marginLeft: 6 }}>estudado</span>}
                </Item>
              );
            })}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: GREEN, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>➗ Matemática</div>
            {matemConteudos.map(c => <Item key={c}>{c}</Item>)}
          </div>
        </div>
        <div style={{ background: GOLD + "10", border: `1px solid ${GOLD}25`, borderRadius: 8, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: GOLD, textTransform: "uppercase", marginBottom: 8 }}>✍️ Redação</div>
          <Item color="#bbb">Texto dissertativo-argumentativo ou gênero indicado no edital</Item>
          <Item color="#bbb">Mínimo de <strong style={{ color: "#111827" }}>8 linhas</strong></Item>
          <Item color="#bbb">Avalia norma culta, organização e argumentação</Item>
        </div>
      </Block>

      {/* Bloco 6 */}
      <Block emoji="📅" num="6" title="Dia da Prova" page="(p.18)" color={TAG}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Data", value: "26/10/2025", color: TAG },
            { label: "Duração", value: "13h às 17h", color: GOLD },
            { label: "Portões fecham", value: "12h45", color: "#9D174D" },
          ].map(c => (
            <div key={c.label} style={{ background: `${c.color}12`, border: `1px solid ${c.color}25`, borderRadius: 10, padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: c.color, textTransform: "uppercase", marginBottom: 6 }}>{c.label}</div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#111827" }}>{c.value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: GREEN + "10", border: `1px solid ${GREEN}25`, borderRadius: 8, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: GREEN, marginBottom: 8 }}>✅ LEVAR</div>
            <Item icon="✔" color="#bbb">Documento oficial com foto</Item>
            <Item icon="✔" color="#bbb">Caneta preta ou azul transparente</Item>
          </div>
          <div style={{ background: TAG + "10", border: `1px solid ${TAG}25`, borderRadius: 8, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: TAG, marginBottom: 8 }}>❌ PROIBIDO</div>
            <Item icon="✘" color="#bbb">Celular ligado</Item>
            <Item icon="✘" color="#bbb">Relógio digital</Item>
            <Item icon="✘" color="#bbb">Material impresso</Item>
          </div>
        </div>
      </Block>

      {/* Cronograma */}
      <div className="aura-panel" style={{ background: CARD_BG, border: `1.5px solid #CBD5E1`, borderTop: `3px solid ${GOLD}`, borderRadius: 12, padding: "28px 32px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 24 }}>📅</span>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: GOLD, textTransform: "uppercase", letterSpacing: "0.08em" }}>Cronograma</div>
            <h2 style={{ fontSize: 18, fontWeight: 900, color: "#111827", margin: 0 }}>Calendário Completo</h2>
          </div>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "#4B5563", background: "#FAF8F3", border: "1.5px solid #111827", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace" }}>(Anexo II)</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>📌 Publicação &amp; Inscrição</div>
            <CronoItem icon="📌" date="02/09/2025" label="Publicação do edital" />
            <CronoItem icon="✍️" date="05/09 a 06/10/2025" label="Período de inscrições (a partir das 14h no dia 05/09)" />
            <CronoItem icon="💳" date="07/10/2025" label="Último dia para pagamento da taxa" />
            <CronoItem icon="🎟️" date="20/10/2025" label="Divulgação do cartão de confirmação" />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>🧠 Prova e Gabarito</div>
            <CronoItem icon="🧠" date="26/10/2025" label="Aplicação das provas" color={TAG} />
            <CronoItem icon="📋" date="26/10/2025" label="Gabarito preliminar" />
            <CronoItem icon="✍️" date="27/10/2025" label="Prazo para recurso do gabarito" />
            <CronoItem icon="✅" date="04/11/2025" label="Gabarito definitivo" />
            <CronoItem icon="📊" date="06/11/2025" label="Resultado das questões objetivas" />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>📑 Redação e Renda</div>
            <CronoItem icon="📑" date="26/11/2025" label="Lista de candidatos para correção da redação" color={BLUE} />
            <CronoItem icon="📊" date="09/12/2025" label="Resultado preliminar (redação e renda)" />
            <CronoItem icon="✍️" date="10/12/2025" label="Recurso (redação e renda)" />
            <CronoItem icon="🏁" date="18/12/2025" label="Resultado final" color={GREEN} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", marginBottom: 8 }}>🧑🏾‍⚖️ Heteroident. e PCD</div>
            <CronoItem icon="🧑🏾‍⚖️" date="27/11 a 08/12/2025" label="Avaliação presencial de heteroidentificação" color={PURPLE} />
            <CronoItem icon="♿" date="27/11 a 08/12/2025" label="Aferição de laudos PCD" color={PURPLE} />
            <CronoItem icon="🏁" date="18/12/2025" label="Resultado final (heter. e PCD)" color={GREEN} />
          </div>
        </div>
      </div>

      {/* Bloco 7 — Eliminações */}
      <Block emoji="🚫" num="7" title="Motivos de Eliminação" page="(p.18–21)" color={TAG}>
        {eliminacoes.map((e, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", background: TAG + "08", border: `1px solid ${TAG}18`, borderRadius: 8, marginBottom: 8 }}>
            <span style={{ color: TAG, fontSize: 16, flexShrink: 0 }}>❌</span>
            <span style={{ fontSize: 13, color: "#374151" }}>{e}</span>
          </div>
        ))}
      </Block>

      {/* Resumo final */}
      <div className="aura-panel" style={{ background: "#FFFFFF", border: `1px solid ${TAG}30`, borderRadius: 16, padding: "32px", marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: TAG, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>🎯 Resumo Final</div>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: "#111827", marginBottom: 24, letterSpacing: "-0.02em" }}>Se você quer entrar no IFRN 2026:</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {resumoItems.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", background: "#F3F4F6", border: "1.5px solid #111827", borderRadius: 10, padding: "14px 16px" }}>
              <span style={{ fontSize: 20 }}>{r.icon}</span>
              <span style={{ fontSize: 13, color: "#374151", lineHeight: 1.5 }}>{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Link do Edital */}
      <div className="aura-panel" style={{ background: CARD_BG, border: `1.5px solid #CBD5E1`, borderRadius: 12, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#555", textTransform: "uppercase", marginBottom: 4 }}>📄 Edital Completo</div>
          <div style={{ fontSize: 13, color: "#4B5563" }}>Edital nº 48/2025 — Cursos Técnicos Integrados 2026</div>
        </div>
        <a
          href="https://nyc3.digitaloceanspaces.com/repo/funcern.br/media/documents/Edital_48_2025_Cursos_Tecnicos_Integrados_2026_-_Retificado_01_e_02.pdf"
          target="_blank" rel="noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", background: TAG, border: "none", borderRadius: 8, color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", textDecoration: "none", transition: "opacity 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >👉 Acessar Edital Oficial</a>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   LOCKED FEATURE VIEW
══════════════════════════════════════════════════ */
