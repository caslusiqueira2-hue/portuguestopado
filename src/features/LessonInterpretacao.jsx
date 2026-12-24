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
import { Callout, SectionDivider, SectionTitle, SecResumo, useLessonNavigation, LessonMenuToggle, SecCrase, SecPontuacao } from "./LessonShared.jsx";
const quiz = [
  { id: 1, pergunta: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas, assim como ocorre nas línguas faladas.\" O que o autor faz nessa frase?", opcoes: ["Narra um acontecimento passado", "Defende que a linguagem de sinais é inferior à falada", "Informa e compara as linguagens, apresentando um dado", "Descreve a aparência das linguagens"], correta: 2, explicacao: "O trecho é expositivo — informa sobre a linguagem de sinais e a compara com a falada. Apenas um dado é apresentado, sem opinião do autor." },
  { id: 2, pergunta: "Um aluno leu: \"Respirar conscientemente é a chave principal.\" e concluiu: \"O texto diz que respirar cura todas as doenças.\" Que erro cometeu?", opcoes: ["Redução — focou num só aspecto", "Extrapolação — foi além do que o texto afirma", "Contradição — entendeu o oposto", "Nenhum erro — a conclusão está correta"], correta: 1, explicacao: "O texto fala em 'cura e renovação' de modo geral. Concluir que cura TODAS as doenças é extrapolação: o aluno acrescentou algo que o texto não afirma." },
  { id: 3, pergunta: "\"O maior programa brasileiro de notícias completa 40 anos. A história de quatro décadas registra os fatos mais relevantes da história mundial.\" Qual é a IDEIA PRINCIPAL?", opcoes: ["O programa tem 40 anos documentando fatos e evoluções", "O programa faz propaganda de si mesmo", "A tecnologia transformou as comunicações no mundo", "O programa é o maior em número de espectadores"], correta: 0, explicacao: "A ideia principal norteia todas as outras. O trecho celebra os 40 anos do programa destacando sua documentação histórica." },
];

const tipologias = [
  { tipo: "Narrativo", Icon: BookOpen, cor: "#4F7CFF", desc: "Conta uma história com personagens, tempo e espaço.", marcas: ["verbos de ação no passado", "personagens e narrador", "sequência de eventos"], ex: "\"Maria saiu de casa cedo, atravessou o bairro e chegou à escola antes de todos.\"" },
  { tipo: "Descritivo", Icon: Eye, cor: "#22C97A", desc: "Descreve características de pessoas, lugares ou objetos.", marcas: ["adjetivos abundantes", "verbos de estado (ser, estar, parecer)", "sem progressão de ação"], ex: "\"A sala era ampla, iluminada por janelas altas. As paredes brancas contrastavam com o piso escuro.\"" },
  { tipo: "Expositivo", Icon: BarChart3, cor: "#F59E0B", desc: "Informa, explica ou apresenta dados sobre um tema.", marcas: ["linguagem objetiva", "dados e fatos", "sem opinião do autor"], ex: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas.\"" },
  { tipo: "Argumentativo", Icon: Scale, cor: "#EC4899", desc: "Defende um ponto de vista com argumentos.", marcas: ["conectivos: portanto, logo, pois", "opinião explícita do autor", "contra-argumentos"], ex: "\"A educação pública precisa de mais investimentos, pois é o único caminho para reduzir as desigualdades.\"" },
  { tipo: "Injuntivo", Icon: ListChecks, cor: "#8B5CF6", desc: "Instrui, orienta ou manda fazer algo.", marcas: ["verbos no imperativo", "linguagem direta e clara", "sequência de ações"], ex: "\"Abra o documento. Clique em Arquivo. Selecione Salvar Como.\"" },
  { tipo: "Dialogal", Icon: MessageSquare, cor: RED, desc: "Apresenta diálogos diretos entre personagens.", marcas: ["travessão (—) ou aspas", "verbos de fala: disse, respondeu", "turnos de fala alternados"], ex: "\"— Você estudou para a prova?\n— Estudei sim — respondeu Pedro.\"" },
];

const erros = [
  { tipo: "EXTRAPOLAÇÃO", Icon: ArrowRight, cor: "#FF6B4A", def: "Você vai ALÉM do texto, acrescentando ideias que não estão escritas — seja por conhecimento prévio ou imaginação.", texto: "\"Respirar conscientemente é a chave principal.\"", errado: "\"O texto diz que respirar cura todas as doenças físicas e mentais.\"", certo: "\"O texto sugere que a respiração consciente ajuda a tranquilizar a mente.\"", dica: "Pergunte-se: isso está ESCRITO no texto ou estou inventando?" },
  { tipo: "REDUÇÃO", Icon: Minus, cor: "#4F7CFF", def: "Você foca em apenas UM aspecto e ignora o restante, como se o texto falasse só daquilo.", texto: "\"Linguagens de sinais têm gramática, evoluem com o uso e variam entre países.\"", errado: "\"O texto fala apenas sobre a gramática das linguagens de sinais.\"", certo: "\"O texto aborda vários aspectos: gramática, evolução e variação.\"", dica: "Leia o texto completo antes de responder. Um texto é um conjunto de ideias!" },
  { tipo: "CONTRADIÇÃO", Icon: RotateCw, cor: "#22C97A", def: "Você entende o OPOSTO do que está escrito, geralmente porque a ideia do texto contraria sua opinião.", texto: "\"O pensamento correto nos leva à fala e à ação corretas.\"", errado: "\"O texto afirma que a fala e a ação são mais importantes que o pensamento.\"", certo: "\"O texto afirma que o pensamento correto é o ponto de partida para fala e ação.\"", dica: "Na prova, esqueça sua opinião. O que importa é o que o AUTOR disse." },
];

function SecInferencia() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="1" title="Interpretar × Decodificar" subtitle="Não é a mesma coisa! Entender essa diferença já te coloca à frente na prova." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
        {[
          { label: "INFERÊNCIA", color: "#2563EB", bg: "#EFF6FF", icon: "🧠", def: "Identificar informações IMPLÍCITAS — o que está nas entrelinhas.", acoes: ["Sair do explícito para o implícito", "Concluir ideias a partir do que está escrito", "Ir além das palavras sem inventar"] },
          { label: "DECODIFICAÇÃO", color: "#047857", bg: "#ECFDF5", icon: "🔍", def: "Localizar informações EXPLÍCITAS — o que está literalmente escrito.", acoes: ["Buscar dados concretos no texto", "Verificar palavras-chave", "Confirmar informações diretas"] },
        ].map(item => (
          <div key={item.label} style={{ background: item.bg, border: `2px solid #111827`, borderTop: `4px solid ${item.color}`, borderRadius: 12, padding: "18px 16px", boxShadow: "3px 3px 0px #111827" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 900, color: item.color, letterSpacing: "0.08em" }}>{item.label}</span>
            </div>
            <p style={{ fontSize: 13, color: "#1F2937", marginBottom: 12, lineHeight: 1.6, fontWeight: 600 }}>{item.def}</p>
            {item.acoes.map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 5 }}>
                <span style={{ color: item.color, fontSize: 10, marginTop: 3, flexShrink: 0 }}>▸</span>
                <span style={{ fontSize: 12, color: "#374151", fontWeight: 600 }}>{a}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ background: "#FFFFFF", border: `2.5px solid #111827`, borderRadius: 16, padding: "20px", boxShadow: "4px 4px 0px #111827" }}>
        <p style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.08em", color: "#111827", textTransform: "uppercase", marginBottom: 12 }}>💡 Mesmo texto, duas perguntas diferentes</p>
        <div style={{ background: "#FAF8F3", border: "2px solid #111827", borderLeft: "5px solid #F59E0B", borderRadius: "0 10px 10px 0", padding: "14px 16px", marginBottom: 16, fontSize: 14, fontStyle: "italic", color: "#111827", lineHeight: 1.7 }}>
          "A linguagem de sinais é uma língua real que requer habilidades expressivas, <strong style={{ color: "#111827", fontStyle: "normal", fontWeight: 900, textDecoration: "underline" }}>assim como ocorre nas línguas faladas.</strong>"
        </div>
        <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "🔍 DECODIFICAÇÃO", color: "#2563EB", bg: "#EFF6FF", q: "O texto afirma que a linguagem de sinais é uma língua real?", r: "→ Sim. Está explícito na primeira linha." },
            { label: "🧠 INFERÊNCIA", color: "#047857", bg: "#ECFDF5", q: "O autor considera as linguagens de sinais e faladas equivalentes?", r: "→ Sim. A comparação implica equiparação." },
          ].map(item => (
            <div key={item.label} style={{ background: item.bg, border: `2px solid #111827`, borderRadius: 10, padding: "14px 16px", boxShadow: "2.5px 2.5px 0px #111827" }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: item.color, margin: "0 0 6px" }}>{item.label}</p>
              <p style={{ fontSize: 13, color: "#1F2937", margin: "0 0 8px", lineHeight: 1.5, fontWeight: 600 }}>{item.q}</p>
              <p style={{ fontSize: 13, color: item.color, margin: 0, fontWeight: 800 }}>{item.r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecErros() {
  const [aberto, setAberto] = useState(null);
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="2" title="Os 3 Erros Fatais de Interpretação" subtitle="Esses erros eliminam mais candidatos do que qualquer conteúdo gramatical." />
      <Callout icon="⚠️" title="REGRA DE OURO" color="#D97706">
        Na hora da prova: <strong style={{ color: "#111827", fontWeight: 900 }}>esqueça sua opinião.</strong> O que vale é o que o AUTOR escreveu. Nada mais, nada menos.
      </Callout>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {erros.map((e, i) => (
          <div key={i} style={{ background: CARD_BG, border: `2px solid #111827`, borderRadius: 12, overflow: "hidden", boxShadow: "3px 3px 0px #111827" }}>
            <button onClick={() => setAberto(aberto === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: e.cor + "20", border: `2px solid #111827`, display: "flex", alignItems: "center", justifyContent: "center" }}>{e.Icon ? React.createElement(e.Icon, { size: 18, strokeWidth: 2, color: "#111827" }) : null}</div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{e.tipo}</p>
                  <p style={{ fontSize: 12, color: "#4B5563", margin: 0, fontWeight: 600 }}>{e.def.slice(0, 55)}...</p>
                </div>
              </div>
              <span style={{ color: "#111827", fontSize: 18, fontWeight: 900, transition: "transform 0.2s", transform: aberto === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </button>
            {aberto === i && (
              <div style={{ padding: "0 16px 18px", borderTop: `2px solid #111827` }}>
                <p style={{ fontSize: 14, color: "#1F2937", lineHeight: 1.65, margin: "14px 0 14px", fontWeight: 600 }}>{e.def}</p>
                <div style={{ background: "#FAF8F3", border: "2px solid #111827", borderLeft: `5px solid ${e.cor}`, borderRadius: "0 8px 8px 0", padding: "12px 14px", fontSize: 13, fontStyle: "italic", color: "#111827", marginBottom: 14, lineHeight: 1.6 }}>{e.texto}</div>
                <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                  <div style={{ background: "#FEE2E2", border: "2px solid #111827", borderRadius: 8, padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, fontWeight: 900, color: "#991B1B", margin: "0 0 5px" }}>INCORRETA</p>
                    <p style={{ fontSize: 12, color: "#1F2937", margin: 0, lineHeight: 1.5, fontWeight: 600 }}>{e.errado}</p>
                  </div>
                  <div style={{ background: "#D1FAE5", border: "2px solid #111827", borderRadius: 8, padding: "12px 14px" }}>
                    <p style={{ fontSize: 11, fontWeight: 900, color: "#065F46", margin: "0 0 5px" }}>CORRETA</p>
                    <p style={{ fontSize: 12, color: "#1F2937", margin: 0, lineHeight: 1.5, fontWeight: 600 }}>{e.certo}</p>
                  </div>
                </div>
                <div style={{ background: "#FEF08A", border: `2px solid #111827`, borderRadius: 8, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 14 }}>💡</span>
                  <p style={{ fontSize: 12, color: "#111827", margin: 0, fontWeight: 800 }}>{e.dica}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── DADOS DOS GÊNEROS ─────────────────────────── */
const generosData = [
  {
    g: "Artigo de Opinião", ico: "✍️", cor: "#4F7CFF",
    def: "Texto que defende um ponto de vista sobre um tema atual e relevante. O autor assina o texto e usa argumentos para convencer o leitor.",
    onde: "Jornal, revista, internet",
    marcas: ["Verbos de opinião: acredito, considero, defendo", "Conectivos argumentativos: portanto, logo, pois", "Primeira pessoa ou terceira com posição clara"],
    ex: "\"A educação pública precisa de mais investimentos. Sem isso, a desigualdade social nunca será reduzida de forma efetiva no Brasil.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "O autor DEFENDE algo e usa argumentos. Você sente que ele quer te convencer de alguma coisa.",
  },
  {
    g: "Notícia", ico: "📰", cor: "#22C97A",
    def: "Relata um fato recente de forma objetiva, sem opinião. Responde às perguntas básicas: quem? o quê? quando? onde? como? por quê?",
    onde: "Jornal, telejornal, portal de notícias",
    marcas: ["Linguagem objetiva e impessoal", "Verbos no passado recente ou presente", "Ausência de opinião do autor"],
    ex: "\"O governo anunciou ontem um novo pacote de medidas econômicas. A proposta será votada na Câmara dos Deputados na próxima semana.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Fato concreto, recente, sem julgamento do autor. Linguagem seca e direta.",
  },
  {
    g: "Crônica", ico: "📝", cor: "#F59E0B",
    def: "Texto literário curto sobre um fato do cotidiano. Pode ser reflexiva, humorística ou lírica. Mistura narração com argumentação.",
    onde: "Jornal, revistas, livros",
    marcas: ["Linguagem mais próxima da fala", "Tom pessoal e subjetivo", "Mistura narrativo + argumentativo ou narrativo + descritivo"],
    ex: "\"Toda segunda-feira é igual: a fila do pão, o ônibus lotado, o chefe com cara de poucos amigos. Mas hoje tinha sol, e isso já muda tudo.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Texto curto, assunto do dia a dia, tom pessoal. O autor narra E reflete ao mesmo tempo.",
  },
  {
    g: "Propaganda / Publicidade", ico: "📣", cor: "#EC4899",
    def: "Texto criado para persuadir o leitor a consumir um produto, serviço ou ideia. Usa recursos visuais e linguísticos para seduzir.",
    onde: "TV, internet, outdoor, embalagens",
    marcas: ["Linguagem sedutora e apelativa", "Slogan (frase curta e marcante)", "Figuras de linguagem: metáfora, hipérbole"],
    ex: "\"O maior programa brasileiro de notícias completa 40 anos. Quatro décadas de história, verdade e credibilidade.\"",
    perguntaProva: "Como identificar na prova?",
    respostaProva: "Quer te vender algo ou te convencer de uma ideia. Sempre tem uma chamada, um slogan ou uma promessa.",
  },
];

function SecGeneros() {
  const [sel, setSel] = useState(null);
  const [quizResp, setQuizResp] = useState(null);
  const [quizRev, setQuizRev] = useState(false);

  const quizGeneros = [
    { texto: "\"A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas, assim como ocorre nas línguas faladas. Os cientistas demonstraram que os circuitos cerebrais são essencialmente os mesmos.\"", resposta: 2, opcoes: ["Artigo de opinião — defende a língua de sinais", "Crônica — conta uma história do cotidiano", "Notícia — relata um fato usando dados científicos", "Propaganda — quer vender algo relacionado à linguagem"], feedback: "Texto expositivo/notícia: apresenta dados objetivos (circuitos cerebrais, cientistas) sem opinião do autor. Nenhuma defesa, nenhum produto — só informação." },
    { texto: "\"O maior programa brasileiro de notícias completa 40 anos. A história de quatro décadas registra os fatos mais relevantes da história mundial, bem como as evoluções tecnológicas que vêm transformando as comunicações.\"", resposta: 3, opcoes: ["Notícia — relata um fato jornalístico recente", "Crônica — reflexão sobre a passagem do tempo", "Artigo de opinião — defende a importância do programa", "Propaganda — celebra e valoriza o programa para atrair audiência"], feedback: "É propaganda comemorativa: o texto NÃO informa com neutralidade — ele exalta o programa (\"maior\", \"mais relevantes\") para atrair e convencer o público." },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="3" title="Gêneros Textuais" subtitle="Todo texto se apresenta por meio de um gênero. Saber identificar qual é ele define como você vai interpretá-lo." />

      {/* ── O QUE É GÊNERO TEXTUAL ── */}
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: RED + "18", border: `1px solid ${RED}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📌</div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", margin: "0 0 8px" }}>O que é gênero textual?</p>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: "0 0 14px" }}>
              Gêneros textuais são <strong style={{ color: "#111827" }}>formas de expressão</strong> que a comunicação humana desenvolveu ao longo do tempo. Todo texto se apresenta por meio de um gênero — e a comunicação humana se baseia neles.
            </p>
            {/* Os 4 fatores do gênero — visual igual ao quadro da apostila */}
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", margin: "0 0 10px" }}>4 fatores que definem o gênero</p>
            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "FORMA", desc: "Estrutura do texto", icon: "📐", cor: "#4F7CFF" },
                { label: "CONTEÚDO / TEMA", desc: "Sobre o que fala", icon: "💬", cor: "#22C97A" },
                { label: "CONTEXTO DE CIRCULAÇÃO", desc: "Onde o texto aparece", icon: "📍", cor: "#F59E0B" },
                { label: "INTENCIONALIDADE DO AUTOR", desc: "O que ele quer com o texto", icon: "🎯", cor: "#EC4899" },
              ].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, background: f.cor + "0d", border: `1px solid ${f.cor}20` }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 900, color: f.cor, margin: 0, letterSpacing: "0.06em" }}>{f.label}</p>
                    <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CARDS DE GÊNEROS — clicáveis ── */}
      <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 12 }}>
        Clique em um gênero para ver detalhes
      </p>
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {generosData.map((item, i) => (
          <div key={i}
            onClick={() => setSel(sel === i ? null : i)}
            style={{
              background: sel === i ? item.cor + "12" : CARD_BG,
              border: `1px solid ${sel === i ? item.cor + "50" : BORDER}`,
              borderTop: `3px solid ${sel === i ? item.cor : "transparent"}`,
              borderRadius: 10, padding: "14px 14px",
              cursor: "pointer", transition: "all 0.18s",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{item.ico}</span>
                <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>{item.g}</p>
              </div>
              <span style={{ fontSize: 14, color: sel === i ? item.cor : "#444", transition: "transform 0.2s", transform: sel === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </div>
            <p style={{ fontSize: 12, color: "#4B5563", margin: "0 0 10px", lineHeight: 1.55 }}>{item.def}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <p style={{ fontSize: 11, margin: 0 }}>📍 <span style={{ color: "#4B5563" }}>{item.onde}</span></p>
            </div>

            {/* Expandido */}
            {sel === i && (
              <div style={{ marginTop: 14, borderTop: `1px solid ${item.cor}20`, paddingTop: 14 }}>
                {/* Marcas linguísticas */}
                <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: item.cor, margin: "0 0 8px" }}>🔑 Como reconhecer</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 14 }}>
                  {item.marcas.map((m, mi) => (
                    <div key={mi} style={{ display: "flex", gap: 7, alignItems: "flex-start" }}>
                      <div style={{ width: 16, height: 16, borderRadius: "50%", background: item.cor + "20", border: `1px solid ${item.cor}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: item.cor, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{mi + 1}</div>
                      <span style={{ fontSize: 12, color: "#4B5563" }}>{m}</span>
                    </div>
                  ))}
                </div>
                {/* Exemplo */}
                <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: item.cor, margin: "0 0 6px" }}>📝 Exemplo real</p>
                <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `3px solid ${item.cor}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", fontSize: 12, fontStyle: "italic", color: "#374151", lineHeight: 1.6, marginBottom: 12 }}>
                  {item.ex}
                </div>
                {/* Dica prova */}
                <div style={{ background: item.cor + "0d", border: `1px solid ${item.cor}25`, borderRadius: 8, padding: "10px 12px", display: "flex", gap: 8 }}>
                  <span style={{ fontSize: 14, flexShrink: 0 }}>🎯</span>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: item.cor, margin: "0 0 2px" }}>{item.perguntaProva}</p>
                    <p style={{ fontSize: 12, color: "#4B5563", margin: 0, lineHeight: 1.5 }}>{item.respostaProva}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── TEXTO JORNALÍSTICO — REGRA DE OURO ── */}
      <Callout icon="🎯" title="REGRA DE OURO PARA A PROVA DO IFRN" color={RED}>
        Texto jornalístico <strong style={{ color: "#111827" }}>sem imagens</strong>? É quase certo que é um destes três:{" "}
        <strong style={{ color: "#111827" }}>artigo de opinião, notícia ou crônica.</strong>
        <br />
        A diferença está na <strong style={{ color: "#111827" }}>intencionalidade</strong>: o artigo defende, a notícia informa, a crônica reflete.
      </Callout>

      {/* ── COMO IDENTIFICAR: FLUXOGRAMA MENTAL ── */}
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 16 }}>🧭 Fluxograma mental — como identificar o gênero</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { perg: "O texto informa um fato recente com neutralidade?", sim: "→ NOTÍCIA", nao: "Continue..." },
            { perg: "O texto defende uma opinião com argumentos?", sim: "→ ARTIGO DE OPINIÃO", nao: "Continue..." },
            { perg: "O texto conta um fato do cotidiano com tom pessoal?", sim: "→ CRÔNICA", nao: "Continue..." },
            { perg: "O texto quer te vender algo ou te convencer com apelo?", sim: "→ PROPAGANDA", nao: "→ Pode ser outro gênero!" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 0 }}>
              {/* Linha vertical */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 28, flexShrink: 0 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === 0 ? RED : "#E5E7EB", border: "2px solid #111827", flexShrink: 0, marginTop: 14 }} />
                {i < 3 && <div style={{ width: 2, flex: 1, background: "#111827", minHeight: 20 }} />}
              </div>
              <div style={{ flex: 1, paddingBottom: i < 3 ? 12 : 0, paddingTop: 8 }}>
                <p style={{ fontSize: 13, color: "#374151", fontWeight: 600, margin: "0 0 4px" }}>{item.perg}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "#22C97A15", border: "1px solid #22C97A30", color: "#047857", fontWeight: 700 }}>SIM {item.sim}</span>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "#F3F4F6", border: `1.5px solid ${BORDER}`, color: "#4B5563" }}>NÃO {item.nao}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MINI QUIZ DE GÊNEROS ── */}
      <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: "20px 20px" }}>
        <p style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 4 }}>⚡ Treino rápido — identifique o gênero</p>
        <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 18 }}>Questões retiradas da apostila. Use o fluxograma!</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {quizGeneros.map((q, qi) => {
            const respAtual = quizResp?.[qi];
            const revelado = quizRev && respAtual !== undefined;
            const acertou = respAtual === q.resposta;
            return (
              <div key={qi} style={{ borderTop: qi > 0 ? `1px solid ${BORDER}` : "none", paddingTop: qi > 0 ? 18 : 0 }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: RED + "20", border: `1px solid ${RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, color: "#B91C1C", marginTop: 1 }}>{qi + 1}</span>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Leia o trecho e identifique o gênero:</p>
                    <div style={{ background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderLeft: "3px solid #F59E0B", borderRadius: "0 8px 8px 0", padding: "10px 12px", fontSize: 13, fontStyle: "italic", color: "#374151", lineHeight: 1.65 }}>
                      {q.texto}
                    </div>
                  </div>
                </div>
                <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginLeft: 32, marginBottom: 10 }}>
                  {q.opcoes.map((op, oi) => {
                    let bg = "transparent", border = BORDER, cor = "#777";
                    if (revelado) {
                      if (oi === q.resposta) { bg = "#22C97A15"; border = "#22C97A50"; cor = "#22C97A"; }
                      else if (oi === respAtual && oi !== q.resposta) { bg = "#FF6B4A15"; border = "#FF6B4A50"; cor = "#FF6B4A"; }
                    } else if (oi === respAtual) { bg = RED + "15"; border = RED + "50"; cor = "#ddd"; }
                    return (
                      <button key={oi} onClick={() => !quizRev && setQuizResp(r => ({ ...(r || {}), [qi]: oi }))}
                        style={{ padding: "9px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 7, color: cor, fontSize: 12, textAlign: "left", cursor: quizRev ? "default" : "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 7 }}>
                        <span style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, background: "#F3F4F6", border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: cor }}>
                          {revelado && oi === q.resposta ? "✓" : revelado && oi === respAtual && oi !== q.resposta ? "✗" : String.fromCharCode(65 + oi)}
                        </span>
                        {op}
                      </button>
                    );
                  })}
                </div>
                {revelado && (
                  <div style={{ marginLeft: 32, background: "#FFFFFF", border: "2px solid #111827", boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px" }}>
                    <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#047857" : "#92400E", margin: "0 0 3px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
                    <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{q.feedback}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {/* Botão confirmar */}
        {quizResp && Object.keys(quizResp).length === quizGeneros.length && !quizRev && (
          <button onClick={() => setQuizRev(true)}
            style={{ marginTop: 16, padding: "9px 22px", borderRadius: 7, background: "#FECACA", border: "2px solid #111827", color: "#111827", boxShadow: "3px 3px 0 #111827", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >Ver resultado</button>
        )}
        {quizRev && (
          <div style={{ marginTop: 14, padding: "12px 16px", background: "#22C97A15", border: "1px solid #22C97A30", borderRadius: 8, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>
              {Object.keys(quizResp).filter(k => quizResp[Number(k)] === quizGeneros[Number(k)].resposta).length === quizGeneros.length ? "🏆" : "💪"}
            </span>
            <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>
                {Object.keys(quizResp).filter(k => quizResp[Number(k)] === quizGeneros[Number(k)].resposta).length}/{quizGeneros.length} corretas
              </p>
              <p style={{ fontSize: 11, color: "#4B5563", margin: 0 }}>Continue para a próxima seção!</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SecTipologia() {
  const [sel, setSel] = useState(0);
  const t = tipologias[sel];
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Tipologia Textual" subtitle="Gênero ≠ Tipologia. O gênero é o formato; a tipologia é o modo como o texto progride." />
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {tipologias.map((tip, i) => (
          <button key={i} onClick={() => setSel(i)} style={{ padding: "6px 12px", borderRadius: 20, border: `1px solid ${sel === i ? tip.cor + "60" : BORDER}`, background: sel === i ? tip.cor + "18" : "transparent", color: sel === i ? tip.cor : "#666", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 5 }}>
            {tip.Icon ? React.createElement(tip.Icon, { size: 13, strokeWidth: 1.5 }) : null} {tip.tipo}
          </button>
        ))}
      </div>
      <div style={{ background: CARD_BG, border: `1px solid ${t.cor}30`, borderTop: `3px solid ${t.cor}`, borderRadius: 10, padding: "20px 18px" }}>
        <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 6px" }}>O que é</p>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "0 0 16px" }}>{t.desc}</p>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 8px" }}>Como identificar</p>
            {t.marcas.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", background: t.cor + "20", border: `1px solid ${t.cor}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: t.cor, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                <span style={{ fontSize: 12, color: "#4B5563" }}>{m}</span>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: t.cor, margin: "0 0 8px" }}>Exemplo</p>
            <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${t.cor}`, borderRadius: "0 8px 8px 0", padding: "14px 14px", fontSize: 13, fontStyle: "italic", color: "#374151", lineHeight: 1.7, whiteSpace: "pre-line" }}>{t.ex}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecIdeias() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="5" title="Ideia Principal × Ideias Secundárias" subtitle="Saber distinguir o central do acessório é fundamental para questões de interpretação." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        {[
          { label: "IDEIA PRINCIPAL", color: "#B91C1C", icon: "⭐", desc: "Aquela que norteia todas as outras. É o esqueleto do texto — sem ela, o texto não faz sentido.", como: ["Geralmente aparece no início do parágrafo", "Resume o assunto central", "Sem ela o texto perde o sentido"] },
          { label: "IDEIAS SECUNDÁRIAS", color: "#1D4ED8", icon: "🔗", desc: "Dão progressão à ideia central: exemplos, explicações, comparações e dados que desenvolvem a principal.", como: ["Exemplos e ilustrações", "Dados estatísticos ou científicos", "Comparações e contra-argumentos"] },
        ].map(item => (
          <div key={item.label} style={{ background: CARD_BG, border: `1px solid ${item.color}30`, borderRadius: 10, padding: "16px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 900, color: item.color, letterSpacing: "0.08em", background: item.color + "18", border: `1px solid ${item.color}30`, padding: "2px 8px", borderRadius: 20 }}>{item.label}</span>
            </div>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "0 0 12px" }}>{item.desc}</p>
            {item.como.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 7, marginBottom: 5 }}>
                <span style={{ color: item.color, fontSize: 10, marginTop: 3 }}>▸</span>
                <span style={{ fontSize: 12, color: "#4B5563" }}>{c}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "18px 18px" }}>
        <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4B5563", marginBottom: 12 }}>🔬 Passe o mouse sobre cada parte para ver o rótulo</p>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 2.2, margin: 0 }}>
          <span title="IDEIA PRINCIPAL" style={{ background: RED + "25", borderBottom: `2px solid ${RED}`, padding: "1px 2px", cursor: "help", borderRadius: 2 }}>A linguagem de sinais é uma língua real que requer habilidades expressivas e comunicativas.</span>{" "}
          <span title="IDEIA SECUNDÁRIA — comparação" style={{ background: "#4F7CFF25", borderBottom: "2px solid #4F7CFF", padding: "1px 2px", cursor: "help", borderRadius: 2 }}>Os cientistas demonstraram que os circuitos cerebrais que dirigem a construção de orações na linguagem falada e na de sinais são essencialmente os mesmos.</span>{" "}
          <span title="IDEIA SECUNDÁRIA — dado adicional" style={{ background: "#22C97A25", borderBottom: "2px solid #22C97A", padding: "1px 2px", cursor: "help", borderRadius: 2 }}>Apesar da diferença das vias neurais que atuam para sua articulação.</span>
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 12, flexWrap: "wrap" }}>
          {[{ label: "Ideia principal", color: "#B91C1C" }, { label: "Ideia sec. — comparação", color: "#1D4ED8" }, { label: "Ideia sec. — dado", color: "#047857" }].map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 10, height: 3, background: l.color, borderRadius: 2 }} />
              <span style={{ fontSize: 10, color: "#4B5563" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const citacoesData = [
  { tipo: "Citação Direta", Icon: Quote, cor: "#4F7CFF", def: "Aquela em que o discurso alheio é citado de forma original, geralmente marcado pelo uso das aspas. Ocorre quando um determinado autor pausa sua fala para dar voz a outro autor.", ex: 'Ex.: Os especialistas em concursos afirmam: "o aluno que estuda a teoria e responde a questões dos assuntos trabalhados passa com facilidade no concurso".' },
  { tipo: "Citação Indireta", Icon: RotateCw, cor: "#22C97A", def: "Ocorre quando um determinado autor parafraseia a frase alheia, ou seja, muda sua forma mantendo o seu conteúdo. Dessa forma, a citação indireta é marcada pela incorporação da frase alheia pelo autor que a cita.", ex: 'Ex.: Os especialistas afirmam que o aluno que se dedica a estudar a teoria e responder a questões passa no concurso.' },
  { tipo: "Ilha Textual", Icon: Hash, cor: "#F59E0B", def: "Trata-se da citação de apenas um pequeno trecho, de forma direta. Ocorre para dar ênfase a uma determinada parte da fala/escrito de um determinado autor. Sua diferença em relação à citação direta é que na ilha textual há a mistura de paráfrase e citação direta.", ex: 'Ex.: Especialistas afirmam que, com estudo e prática, pode-se passar "com facilidade" em concursos.' },
  { tipo: "Modalização em Discurso Segundo", Icon: Clipboard, cor: "#EC4899", def: "Trata-se da citação marcada pelo uso das conjunções de conformidade: segundo, como, para, de acordo com...", ex: 'Ex.: Segundo os especialistas, a dedicação do aluno ao estudo da teoria e à prática de questões o leva à aprovação.' },
];

function SecCitacao() {
  const [aberto, setAberto] = useState(null);
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="6" title="Citação" subtitle="Diferentes formas de utilizar a voz de outro autor dentro do seu próprio texto." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
          A citação se trata da utilização em seu texto de uma fala/escrita que já tinha sido utilizado em outro texto. Na verdade, sempre que se fala em citação, devemos nos lembrar das classificações desse fenômeno.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {citacoesData.map((c, i) => (
          <div key={i} style={{ background: CARD_BG, border: `1px solid ${aberto === i ? c.cor + "40" : BORDER}`, borderRadius: 10, overflow: "hidden", transition: "border-color 0.2s" }}>
            <button onClick={() => setAberto(aberto === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "transparent", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0, background: c.cor + "18", border: `1px solid ${c.cor}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.Icon ? React.createElement(c.Icon, { size: 17, strokeWidth: 1.5, color: c.cor }) : null}</div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: 0 }}>{c.tipo}</p>
                </div>
              </div>
              <span style={{ color: "#4B5563", fontSize: 18, transition: "transform 0.2s", transform: aberto === i ? "rotate(180deg)" : "none" }}>⌄</span>
            </button>
            {aberto === i && (
              <div style={{ padding: "0 16px 18px", borderTop: `1px solid ${BORDER}` }}>
                <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, margin: "14px 0 14px" }}>{c.def}</p>
                <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `3px solid ${c.cor}`, borderRadius: "0 8px 8px 0", padding: "12px 14px", fontSize: 13, fontStyle: "italic", color: "#374151", margin: 0, lineHeight: 1.6 }}>{c.ex}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const variacoesData = [
  { tipo: "Diatópica", subtipo: "Variação de lugar", Icon: MapPin, cor: "#4F7CFF", def: "Mudanças na língua a depender da região geográfica do falante (ex: giria de estado, sotaque)." },
  { tipo: "Diafásica", subtipo: "Variação de situação comunicativa", Icon: Layers, cor: "#22C97A", def: "Adequação da linguagem de acordo com o contexto (formalidade x informalidade)." },
  { tipo: "Diacrônica", subtipo: "Variação de tempo", icone: "⏳", cor: "#F59E0B", def: "Mudanças que a língua sofre com a passagem do tempo (ex: vossa mercê -> vosmecê -> você)." },
  { tipo: "Diamésica", subtipo: "Variação de modo (oral x escrito)", icone: "🗣️", cor: "#EC4899", def: "Diferenças entre a língua falada (geralmente mais espontânea) e a língua escrita (mais regrada)." },
  { tipo: "Diastrática", subtipo: "Variação de classes sociais", icone: "👥", cor: "#8B5CF6", def: "Variações ligadas ao grupo social, profissão, idade ou nível de escolaridade do falante (jargões, gírias de grupo)." },
];

function SecVariacao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="7" title="Variação Linguística" subtitle="A língua não apresenta uma forma padrão única. Ela se manifesta de diversas formas em variados contextos." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px 20px", marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, margin: 0 }}>
          A língua não é estática. Ela apresenta formas diversas em suas múltiplas manifestações nos mais variados contextos. Compreender essas variações é essencial para a interpretação de textos de diferentes origens e épocas.
        </p>
      </div>
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {variacoesData.map((v, i) => (
          <div key={i} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderLeft: `3px solid ${v.cor}`, borderRadius: 10, padding: "16px 16px", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0 }}>{v.Icon ? React.createElement(v.Icon, { size: 20, strokeWidth: 1.5, color: v.cor }) : null}</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", margin: "0 0 2px" }}>{v.tipo}</p>
              <p style={{ fontSize: 11, fontWeight: 700, color: v.cor, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{v.subtipo}</p>
              <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.5 }}>{v.def}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecCoesaoCoerencia() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="8" title="Coesão e Coerência" subtitle="Os pilares da construção de sentido e ligação de ideias no texto." />
      <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* COESÃO */}
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderTop: `4px solid #4F7CFF`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ background: "#4F7CFF15", padding: "16px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "center" }}>
            <span style={{ fontSize: 24, display: "block", marginBottom: 6 }}>🔗</span>
            <h3 style={{ fontSize: 16, fontWeight: 900, color: "#1D4ED8", margin: 0, letterSpacing: "0.05em" }}>COESÃO</h3>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "4px 0 0", textTransform: "uppercase" }}>Ligação de Ideias no Texto</p>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ background: "#4F7CFF20", color: "#1D4ED8", fontSize: 10, fontWeight: 900, padding: "3px 8px", borderRadius: 4, letterSpacing: "0.05em" }}>REFERENCIAL</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.6 }}>Insere e retoma referentes no texto (evitando repetições através de pronomes, sinônimos, etc).</p>
            </div>
            <div style={{ height: 1, background: BORDER, margin: "16px 0" }} />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ background: "#4F7CFF20", color: "#1D4ED8", fontSize: 10, fontWeight: 900, padding: "3px 8px", borderRadius: 4, letterSpacing: "0.05em" }}>SEQUENCIAL</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.6 }}>Utiliza conectivos (conjunções, preposições) para estabelecer ligação entre as ideias contidas na progressão textual.</p>
            </div>
          </div>
        </div>

        {/* COERÊNCIA */}
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderTop: `4px solid #22C97A`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ background: "#22C97A15", padding: "16px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "center" }}>
            <span style={{ fontSize: 24, display: "block", marginBottom: 6 }}>🧠</span>
            <h3 style={{ fontSize: 16, fontWeight: 900, color: "#047857", margin: 0, letterSpacing: "0.05em" }}>COERÊNCIA</h3>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", margin: "4px 0 0", textTransform: "uppercase" }}>Estabelecimento de Sentido</p>
          </div>
          <div style={{ padding: "20px" }}>
            <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.65 }}>
              A coerência é estabelecida quando o leitor detém o conhecimento de mundo necessário para se ler aquele texto, além do conhecimento gramatical e interacional.
              <br /><br />
              A coerência não se encontra apenas no texto explícito, mas na sua <strong style={{ color: "#374151" }}>relação com o leitor</strong> e no sentido lógico global.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecQuiz() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});
  const corretas = Object.keys(revelados).filter(k => respostas[Number(k)] === quiz.find(q => q.id === Number(k))?.correta).length;
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Pratique agora!" subtitle="3 questões no estilo IFRN. Escolha sua resposta e veja a explicação." />
      {Object.keys(revelados).length === quiz.length && (
        <div style={{ background: corretas === quiz.length ? "#22C97A18" : "#F59E0B18", border: `1px solid ${corretas === quiz.length ? "#22C97A40" : "#F59E0B40"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 26 }}>{corretas === quiz.length ? "🏆" : corretas >= 2 ? "💪" : "📚"}</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 900, color: "#111827", margin: 0 }}>{corretas}/{quiz.length} corretas</p>
            <p style={{ fontSize: 12, color: "#4B5563", margin: 0 }}>{corretas === quiz.length ? "Perfeito! Você dominou o conteúdo." : corretas >= 2 ? "Muito bom! Revise a questão errada." : "Releia o conteúdo e tente novamente."}</p>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {quiz.map((q, qi) => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;
          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1px solid ${rev ? (acertou ? "#22C97A40" : "#FF6B4A40") : BORDER}`, borderRadius: 10, padding: "18px 18px", overflow: "hidden" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: rev ? (acertou ? "#22C97A20" : "#FF6B4A20") : RED + "20", border: `1px solid ${rev ? (acertou ? "#22C97A" : "#FF6B4A") : RED}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: rev ? (acertou ? "#047857" : "#B91C1C") : RED }}>{qi + 1}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", lineHeight: 1.55, margin: 0 }}>{q.pergunta}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
                {q.opcoes.map((op, oi) => {
                  let bg = "#FFFFFF", border = BORDER, cor = "#374151";
                  if (rev) {
                    if (oi === q.correta) { bg = "#22C97A15"; border = "#22C97A50"; cor = "#22C97A"; }
                    else if (oi === resp && oi !== q.correta) { bg = "#FF6B4A15"; border = "#FF6B4A50"; cor = "#FF6B4A"; }
                  } else if (oi === resp) { bg = RED + "15"; border = RED + "50"; cor = "#ddd"; }
                  return (
                    <button key={oi} type="button" className="aura-quiz-option" aria-pressed={oi === resp} aria-label={op + (rev ? (oi === q.correta ? " — resposta correta" : oi === resp ? " — resposta incorreta" : "") : "")} disabled={Boolean(rev)} data-answer-state={rev ? (oi === q.correta ? "correct" : oi === resp ? "incorrect" : "idle") : (oi === resp ? "selected" : "idle")} onClick={() => !rev && setRespostas(r => ({ ...r, [q.id]: oi }))}
                      style={{ width: "100%", padding: "10px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 7, color: cor, fontSize: 12, textAlign: "left", cursor: rev ? "default" : "pointer", fontFamily: "inherit", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, background: "#F3F4F6", border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: cor }}>
                        {rev && oi === q.correta ? "✓" : rev && oi === resp && oi !== q.correta ? "✗" : String.fromCharCode(65 + oi)}
                      </span>
                      {op}
                    </button>
                  );
                })}
              </div>
              {resp !== undefined && !rev && (
                <button onClick={() => setRevelados(r => ({ ...r, [q.id]: true }))}
                  style={{ padding: "8px 18px", borderRadius: 7, background: "#FECACA", border: "2px solid #111827", color: "#111827", boxShadow: "3px 3px 0 #111827", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Confirmar resposta</button>
              )}
              {rev && (
                <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `3px solid ${acertou ? "#22C97A" : "#F59E0B"}`, borderRadius: "0 8px 8px 0", padding: "10px 12px", marginTop: 4 }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: acertou ? "#047857" : "#92400E", margin: "0 0 4px" }}>{acertou ? "✓ Correto!" : "✗ Incorreto"} — Explicação</p>
                  <p style={{ fontSize: 12, color: "#374151", margin: 0, lineHeight: 1.6 }}>{q.explicacao}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function LessonInterpretacao({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
  const sections = [
    "Interpretação × Decodificar",
    "Erros de Interpretação",
    "Gêneros Textuais",
    "Tipologia Textual",
    "Ideias Principal e Secundárias",
    "Citação",
    "Variação Linguística",
    "Coesão e Coerência",
    "Quiz de Fixação",
    "Resumo e Mapa Mental"
  ];
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo, onUpdateProgress);


  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{
        width: 220, flexShrink: 0,
        borderRight: `1px solid rgba(16,185,129,0.08)`,
        padding: "24px 16px",
        position: "sticky", top: 60, height: "calc(100vh - 60px)", overflowY: "auto",
        background: "linear-gradient(180deg, rgba(16,185,129,0.02) 0%, transparent 100%)",
      }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", color: ACCENT_DARK, marginBottom: 14 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {sections.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => { setActiveSec(i); setShowSidebar(false); document.getElementById(`sec-int-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              style={{
                width: "100%", padding: "8px 10px", borderRadius: 8,
                background: activeSec === i ? `${ACCENT}12` : "transparent",
                border: `1px solid ${activeSec === i ? `${ACCENT}25` : "transparent"}`,
                color: activeSec === i ? "#111827" : "#52525b",
                fontSize: 11, fontWeight: activeSec === i ? 700 : 500,
                textAlign: "left", cursor: "pointer", fontFamily: "inherit",
                display: "flex", alignItems: "center", gap: 8,
                transition: "all 0.2s",
              }}>
              <span style={{
                width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                background: activeSec === i ? `${ACCENT}20` : "#1a1a1e",
                border: `1px solid ${activeSec === i ? `${ACCENT}40` : "#27272a"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 800, color: activeSec === i ? ACCENT_DARK : "#52525b",
              }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.12), transparent)", margin: "20px 0" }} />
        <button onClick={onHome} style={{
          width: "100%", padding: "10px 12px", borderRadius: 8,
          background: "#F3F4F6",
          border: "1.5px solid #111827",
          color: "#52525b", fontSize: 11, fontWeight: 600,
          cursor: "pointer", fontFamily: "inherit",
          display: "flex", alignItems: "center", gap: 6,
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = `${ACCENT}30`; e.currentTarget.style.color = "#111827"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#111827"; e.currentTarget.style.color = "#52525b"; }}
        >
          ← Voltar à home
        </button>
      </aside>

      {/* MAIN */}
      <main style={{
        flex: 1, padding: "48px 52px 100px", overflowX: "hidden", maxWidth: 860,
        position: "relative",
      }}>
        {/* Subtle brand watermark */}
        <div style={{
          position: "fixed", right: 40, bottom: 40,
          width: 200, height: 200, opacity: 0.015,
          backgroundImage: `url(${logoTopadoNew})`,
          backgroundSize: "contain", backgroundRepeat: "no-repeat",
          backgroundPosition: "center", pointerEvents: "none", zIndex: 0,
        }} />




        {/* Module header */}
        <div style={{ marginBottom: 52, paddingBottom: 32, borderBottom: "1px solid rgba(16,185,129,0.1)", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
          <h1 style={{
            fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px",
            letterSpacing: "-0.04em", lineHeight: 1.1,
            color: "#111827", 
          }}>{modulo.title}</h1>
          <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 20px" }}>Domine a leitura e análise crítica para as provas do IFRN.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[`${sections.length} seções`, "Conteúdo oficial IFRN"].map(b => (
              <div key={b} style={{ padding: "4px 12px", borderRadius: 20, background: "#F3F4F6", border: "1.5px solid #111827", fontSize: 10, color: "#52525b", fontWeight: 600, letterSpacing: "0.04em" }}>{b}</div>
            ))}
          </div>
        </div>

        <div id="sec-int-0" style={{ scrollMarginTop: 72 }}><SecInferencia /></div>
        <div id="sec-int-1" style={{ scrollMarginTop: 72 }}><SecErros /></div>
        <div id="sec-int-2" style={{ scrollMarginTop: 72 }}><SecGeneros /></div>
        <div id="sec-int-3" style={{ scrollMarginTop: 72 }}><SecTipologia /></div>
        <div id="sec-int-4" style={{ scrollMarginTop: 72 }}><SecIdeias /></div>
        <div id="sec-int-5" style={{ scrollMarginTop: 72 }}><SecCitacao /></div>
        <div id="sec-int-6" style={{ scrollMarginTop: 72 }}><SecVariacao /></div>
        <div id="sec-int-7" style={{ scrollMarginTop: 72 }}><SecCoesaoCoerencia /></div>
        <div id="sec-int-8" style={{ scrollMarginTop: 72 }}><SecQuiz /></div>
        <div id="sec-int-9" style={{ scrollMarginTop: 72 }}><SecResumo onHome={onHome} onNextLesson={onNextLesson} /></div>
      </main>
    </div>
  );
}

