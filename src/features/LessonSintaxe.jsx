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
const syntaxSectionsNames = [
  "Frase, Oração e Período",
  "A Estrutura da Oração",
  "Classificação do Verbo",
  "Termos Sintáticos I",
  "Termos Sintáticos II",
  "Adjunto vs Complemento",
  "Estudo do Sujeito",
  "Sujeito Inexistente",
  "Concordância Verbal",
  "Concordância Nominal",
  "O Período Composto",
  "Orações Substantivas",
  "Orações Adjetivas",
  "Orações Adverbiais",
  "Orações Coordenadas",
  "Partículas QUE e SE",
  "Estudo da Crase",
  "Estudo da Pontuação",
  "Quiz de Fixação"
];

function SecFraseOracao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="1" title="Frase, Oração e Período" subtitle="A base da organização das sentenças." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 18 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 16px" }}>
          Na sintaxe, não estudamos a classificação gramatical (morfologia), mas sim as <strong style={{ color: "#B91C1C" }}>funções</strong> que as palavras exercem na frase.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { t: "FRASE", d: "Enunciado com sentido completo.", e: "Bom dia!" },
            { t: "ORAÇÃO", d: "Frase que contém verbo (ou locução).", e: "Tenha um bom dia!" },
            { t: "PERÍODO", d: "Organização de uma ou mais orações.", e: "Período Simples ou Composto." }
          ].map(x => (
            <div key={x.t} style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1.5px solid ${BORDER}` }}>
              <p style={{ fontSize: 11, fontWeight: 900, color: "#B91C1C", marginBottom: 4 }}>{x.t}</p>
              <p style={{ fontSize: 12, color: "#111827", marginBottom: 6 }}>{x.d}</p>
              <p style={{ fontSize: 11, color: "#4B5563", fontStyle: "italic" }}>Ex: {x.e}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 12 }}>PERÍODO SIMPLES</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Possui apenas uma oração (chamada de oração absoluta).</p>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 10, borderRadius: 6, fontSize: 13, color: "#B91C1C" }}>
            "Tenha um bom dia!"
          </div>
        </div>
        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 12 }}>PERÍODO COMPOSTO</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Possui duas ou mais orações.</p>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 10, borderRadius: 6, fontSize: 13, color: "#B91C1C" }}>
            "Tenha um bom dia e acredite no futuro!"
          </div>
        </div>
      </div>
    </section>
  );
}

function SecEstruturaOracao() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="2" title="A Estrutura da Oração" subtitle="A ordem direta dos elementos sintáticos." />
      <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "24px", textAlign: "center" }}>
        <p style={{ fontSize: 11, fontWeight: 800, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>ORDEM DIRETA</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {[
            { label: "SUJEITO", content: "O ALUNO", color: "#1D4ED8" },
            { label: "VERBO", content: "APRENDEU", color: "#B91C1C" },
            { label: "COMPLEMENTO", content: "LÍNGUA PORTUGUESA", color: "#047857" },
            { label: "ADJUNTO ADV.", content: "COM FACILIDADE", color: "#92400E" }
          ].map(x => (
            <div key={x.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ background: x.color + "20", border: `1px solid ${x.color}40`, color: x.color, padding: "6px 12px", borderRadius: 4, fontSize: 11, fontWeight: 800 }}>{x.label}</div>
              <div style={{ background: "#fff", color: "#111", padding: "12px 16px", borderRadius: 4, fontSize: 14, fontWeight: 700 }}>{x.content}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecClassificacaoVerbo() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="3" title="Classificação do Verbo" subtitle="Como o verbo se relaciona com seus complementos." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "VERBO INTRANSITIVO", d: "Não possui complemento.", e: "O bebê dormiu." },
          { t: "VERBO TRANSITIVO", d: "Possui complemento (objeto).", e: "Eu comprei um livro." },
          { t: "VERBO DE LIGAÇÃO", d: "Liga o sujeito ao seu atributo.", e: "O professor é poeta." },
          { t: "BITRANSITIVO", d: "Possui dois complementos (Direto e Indireto).", e: "Dei o presente ao João." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 8 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: "#B91C1C", fontWeight: 600, fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecTermosSintaticos() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="4" title="Termos Sintáticos I" subtitle="Os complementos verbais e acessórios." />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { t: "OBJETO DIRETO", d: "Complemento sem preposição obrigatória.", e: "O professor ensinou gramática." },
          { t: "OBJETO INDIRETO", d: "Complemento com preposição obrigatória.", e: "O professor gosta de gramática." },
          { t: "PREDICATIVO DO SUJEITO", d: "Atributo dado ao sujeito.", e: "O professor é poeta." },
          { t: "ADJUNTO ADVERBIAL", d: "Circunstância (lugar, tempo, modo...).", e: "O professor ensina com amor." }
        ].map(x => (
          <div key={x.t} style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderLeft: `4px solid ${RED}`, borderRadius: "0 10px 10px 0", padding: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 4 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 8 }}>{x.d}</p>
            <div style={{ padding: "8px 12px", background: "#FAF8F3", border: "1.5px solid #111827", borderRadius: 6, fontSize: 13, color: "#374151" }}>
              {x.e.split(' ').map((word, i) => (
                <span key={i} style={{ color: (i === x.e.split(' ').length - 1 || (x.t === "OBJETO INDIRETO" && i >= 3)) ? "#111827" : "inherit", fontWeight: (i === x.e.split(' ').length - 1 || (x.t === "OBJETO INDIRETO" && i >= 3)) ? 800 : 400 }}>{word} </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecTermosSintaticos2() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="5" title="Termos Sintáticos II" subtitle="Relações entre nomes e funções acessórias." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "ADJUNTO ADNOMINAL", d: "Acompanha/determina o núcleo substantivo.", e: "O bom professor é admirado." },
          { t: "COMPLEMENTO NOMINAL", d: "Complementa o sentido de nomes.", e: "O professor está orgulhoso do aluno." },
          { t: "APOSTO", d: "Explica outro termo na mesma oração.", e: "O professor, mestre de todos nós, gosta de gramática." },
          { t: "VOCATIVO", d: "Termo que indica chamamento.", e: "Professor, venha aqui." },
          { t: "AGENTE DA PASSIVA", d: "Quem age na voz passiva.", e: "O professor foi homenageado pelos alunos." },
          { t: "PREDICATIVO DO OBJETO", d: "Atributo dado ao objeto.", e: "O professor considera aquele aluno inteligente." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#B91C1C", marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10, lineHeight: 1.5 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: "#111827", fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecAdjuntoVsComplemento() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="6" title="Adjunto Adnominal vs Complemento Nominal" subtitle="O terror dos concursos decodificado." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 12, padding: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(79,124,255,0.05)", border: "1.5px solid #111827", borderRadius: 10, padding: 16 }}>
            <h4 style={{ color: "#1D4ED8", fontSize: 13, marginBottom: 12, fontWeight: 900 }}>ADJUNTO ADNOMINAL</h4>
            <ul style={{ fontSize: 12, color: "#4B5563", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Acompanha substantivo <strong>concreto ou abstrato</strong>.</li>
              <li>Tem valor <strong>ATIVO</strong> (pratica a ação).</li>
              <li>Podem ser: Artigo, Adjetivo, Locução Adjetiva, Numeral, Pronome.</li>
            </ul>
          </div>
          <div style={{ background: "rgba(34,201,122,0.05)", border: "1px solid rgba(34,201,122,0.2)", borderRadius: 10, padding: 16 }}>
            <h4 style={{ color: "#047857", fontSize: 13, marginBottom: 12, fontWeight: 900 }}>COMPLEMENTO NOMINAL</h4>
            <ul style={{ fontSize: 12, color: "#4B5563", paddingLeft: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>Acompanha <strong>adjetivo, advérbio ou substantivo abstrato</strong>.</li>
              <li>Tem valor <strong>PASSIVO</strong> (sofre a ação).</li>
              <li>Sempre vem preposicionado (Termo preposicionado).</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecEstudoSujeito() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="7" title="Estudo do Sujeito" subtitle="Tipos de sujeito e suas particularidades." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { t: "SUJEITO SIMPLES", d: "Apenas 1 núcleo.", e: "Os alunos estudam muito." },
          { t: "SUJEITO COMPOSTO", d: "2 ou mais núcleos.", e: "Os alunos e os professores estudam muito." },
          { t: "SUJEITO OCULTO", d: "Não pronunciado, mas identificado pelo contexto.", e: "(Eu) Estudo muito." },
          { t: "SUJEITO INDETERMINADO", d: "Não se quer ou não se pode identificar.", e: "Quebraram a janela / Precisa-se de trabalhadores." }
        ].map(x => (
          <div key={x.t} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#111827", marginBottom: 6 }}>{x.t}</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>{x.d}</p>
            <p style={{ fontSize: 12, color: "#B91C1C", fontStyle: "italic" }}>Ex: {x.e}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecSujeitoInexistente() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="8" title="Sujeito Inexistente (Verbos Impessoais)" subtitle="Regras fundamentais para redação e gramática." />
      <div style={{ background: RED + "0a", border: `1px solid ${RED}20`, borderRadius: 12, padding: "24px" }}>
        <p style={{ fontSize: 12, color: "#111827", marginBottom: 16, fontWeight: 700 }}>VERBOS QUE NÃO TÊM SUJEITO (Sempre no Singular!*) :</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: "#B91C1C", fontWeight: 900, marginBottom: 6 }}>HAVER</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido de EXISTÊNCIA ou TEMPO DECORRIDO.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Houve muitos problemas / Há anos não te vejo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: "#B91C1C", fontWeight: 900, marginBottom: 6 }}>FAZER</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido de TEMPO DECORRIDO.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Faz dez anos / Fazia meses.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: "#B91C1C", fontWeight: 900, marginBottom: 6 }}>FENÔMENOS DA NATUREZA</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Sentido denotativo (real).</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: Choveu muito em São Paulo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 11, color: "#B91C1C", fontWeight: 900, marginBottom: 6 }}>INDICAÇÃO DE TEMPO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Horas, datas e distâncias.</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>Ex: São duas horas / É meio-dia.</p>
          </div>
        </div>
        <div style={{ marginTop: 16, padding: 12, background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 8, fontSize: 11, color: "#4B5563" }}>
          *Nota: Verbos impessoais concordam com o número da hora/data (ex: É uma hora / São dez horas).
        </div>
      </div>
    </section>
  );
}

function SecConcordanciaVerbal() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Concordância Verbal" subtitle="A relação de concordância entre o sujeito e o verbo." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px", marginBottom: 18 }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 16px" }}>
          Regra Geral: O verbo deve concordar com o <strong style={{ color: "#B91C1C" }}>núcleo do sujeito</strong> em número e pessoa.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1.5px solid ${BORDER}` }}>
            <p style={{ fontSize: 13, color: "#111827", marginBottom: 6 }}>O menino comeu o bolo.</p>
            <p style={{ fontSize: 11, color: "#4B5563" }}>Singular (menino) → Verbo no Singular</p>
          </div>
          <div style={{ background: "#F3F4F6", padding: 14, borderRadius: 8, border: `1.5px solid ${BORDER}` }}>
            <p style={{ fontSize: 13, color: "#111827", marginBottom: 6 }}>Os meninos comeram o bolo.</p>
            <p style={{ fontSize: 11, color: "#4B5563" }}>Plural (meninos) → Verbo no Plural</p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Callout icon="⚠️" title="Perigo! Verbo Antes do Sujeito" color="#F59E0B">
          <p style={{ fontSize: 13, color: "#111827" }}>Existe muitos problemas. (❌ Errado)</p>
          <p style={{ fontSize: 13, color: "#111827" }}><strong>Existem</strong> muitos problemas. (✅ Correto)</p>
        </Callout>

        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", marginBottom: 12 }}>EXPRESSÕES PARTITIVAS</p>
          <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>(A maioria de, Grande parte de, etc. + Plural)</p>
          <p style={{ fontSize: 13, color: "#111827" }}>A maioria das pessoas <strong>gosta/gostam</strong> de gramática.</p>
          <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>*Ambas as formas são aceitas.</p>
        </div>

        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", marginBottom: 12 }}>ESTADOS UNIDOS / NOMES NO PLURAL</p>
          <div style={{ fontSize: 13, color: "#111827", display: "flex", flexDirection: "column", gap: 6 }}>
            <p>Estados Unidos <strong>é</strong> uma nação poderosa. (Sem artigo → Singular)</p>
            <p><strong>Os</strong> Estados Unidos <strong>são</strong> uma potência. (Com artigo → Plural)</p>
          </div>
        </div>

        <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: "#B91C1C", marginBottom: 12 }}>UM DOS QUE</p>
          <p style={{ fontSize: 13, color: "#111827" }}>Um dos que <strong>participou/participaram</strong>...</p>
          <p style={{ fontSize: 11, color: "#4B5563", marginTop: 4 }}>*Preferencialmente no plural, mas o singular é aceito.</p>
        </div>
      </div>
    </section>
  );
}

function SecConcordanciaNominal() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="10" title="Concordância Nominal" subtitle="A relação entre o substantivo e seus determinantes." />
      <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "24px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          Diz respeito à relação do <strong>substantivo</strong> com seus determinantes (artigo, adjetivo, pronome, numeral).
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: "#111827" }}>O menino lindo <strong>comeu</strong> o bolo.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: "#111827" }}>Os meninos lindos <strong>comeram</strong> os bolos.</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 16 }}>PLURAL DOS SUBSTANTIVOS COMPOSTOS</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#B91C1C", marginBottom: 10 }}>CLASSES QUE VARIAM (Vão ao plural)</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Substantivos, Adjetivos, Pronomes, Numerais.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 10, fontStyle: "italic" }}>Ex: Beija-flores, Guardas-civis.</p>
          </div>
          <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: "#4B5563", marginBottom: 10 }}>CLASSES QUE NÃO VARIAM (Ficam no singular)</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Advérbios, Verbos, Prefixos.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 10, fontStyle: "italic" }}>Ex: Guarda-roupas (Guarda é verbo).</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#111827", marginBottom: 16 }}>CASOS ESPECIAIS: É BOM / É PRECISO / É PROIBIDO</p>
        <div style={{ background: "#FAF8F3", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 6 }}>Sem determinante (Invariável):</p>
              <p style={{ fontSize: 13, color: "#111827" }}>Maçã é <strong>bom</strong> para a saúde.</p>
              <p style={{ fontSize: 13, color: "#111827" }}>É <strong>proibido</strong> entrada.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 6 }}>Com determinante (Varia):</p>
              <p style={{ fontSize: 13, color: "#111827" }}><strong>A</strong> maçã é <strong>boa</strong> para a saúde.</p>
              <p style={{ fontSize: 13, color: "#111827" }}>É <strong>proibida a</strong> entrada.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecPeriodoComposto() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="11" title="O Período Composto" subtitle="Coordenação vs Subordinação." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "24px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          O período composto é aquele formado por duas ou mais orações.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "rgba(192,57,43,0.05)", border: "1px solid rgba(192,57,43,0.15)", borderRadius: 8, padding: 16 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: "#B91C1C", marginBottom: 8 }}>COORDENAÇÃO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Orações independentes sintaticamente. Fazem sentido sozinhas.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 8 }}>Ex: Fui à praia <strong>e</strong> tomei sorvete.</p>
          </div>
          <div style={{ background: "#F3F4F6", border: `1.5px solid ${BORDER}`, borderRadius: 8, padding: 16 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: "#111827", marginBottom: 8 }}>SUBORDINAÇÃO</p>
            <p style={{ fontSize: 12, color: "#4B5563" }}>Orações dependentes. Uma exerce função sintática em relação à outra.</p>
            <p style={{ fontSize: 12, color: "#111827", marginTop: 8 }}>Ex: Quero <strong>que você seja feliz</strong>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecSubstantivas() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="12" title="Orações Subordinadas Substantivas" subtitle="Exercem função de substantivo." />
      <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "20px" }}>
        <Callout icon="💡" title="Truque de Mestre: O Método ISSO" color="#3B82F6">
          <p style={{ fontSize: 13, color: "#111827" }}>
            As orações substantivas podem ser substituídas pela palavra <strong>"ISSO"</strong>.
          </p>
          <p style={{ fontSize: 13, color: "#111827", marginTop: 8 }}>
            É preciso <strong>que você estude</strong>. → É preciso <strong>ISSO</strong>.
          </p>
        </Callout>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
          {[
            { nome: "Subjetiva", func: "Sujeito", ex: "É necessário que todos venham." },
            { nome: "Objetiva Direta", func: "Objeto Direto", ex: "Desejo que tenhas sorte." },
            { nome: "Objetiva Indireta", func: "Objeto Indireto", ex: "Não me oponho a que você vá." },
            { nome: "Completiva Nominal", func: "Compl. Nominal", ex: "Tenho medo de que ele falhe." },
            { nome: "Apositiva", func: "Aposto", ex: "Só peço uma coisa: que seja honesto." },
            { nome: "Predicativa", func: "Predicativo", ex: "A verdade é que eu te amo." },
          ].map((item, idx) => (
            <div key={idx} style={{ background: "#FAF8F3", border: "1.5px solid #111827", padding: 14, borderRadius: 8 }}>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#B91C1C", textTransform: "uppercase", marginBottom: 4 }}>{item.nome}</p>
              <p style={{ fontSize: 10, color: "#4B5563", marginBottom: 8 }}>Função: {item.func}</p>
              <p style={{ fontSize: 12, color: "#111827" }}>{item.ex}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecAdjetivas() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="13" title="Orações Subordinadas Adjetivas" subtitle="Exercem função de adjetivo." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px" }}>
        <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, marginBottom: 20 }}>
          Sempre iniciadas por <strong>Pronome Relativo</strong> (Que, o qual, no qual).
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `4px solid ${RED}`, padding: 18, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>RESTRITIVA (Sem vírgula)</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Restringe o sentido a uma parte específica do grupo.</p>
            <p style={{ fontSize: 13, color: "#111827" }}>Os alunos <strong>que estudam muito</strong> passarão.</p>
          </div>

          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #444", padding: 18, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 13, fontWeight: 900, color: "#111827", marginBottom: 6 }}>EXPLICATIVA (Com vírgula)</p>
            <p style={{ fontSize: 12, color: "#4B5563", marginBottom: 10 }}>Refere-se a todo o grupo, adicionando uma informação extra.</p>
            <p style={{ fontSize: 13, color: "#111827" }}>O homem, <strong>que é mortal</strong>, deve aproveitar a vida.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecAdverbiais() {
  const adverbiais = [
    { tipo: "Causal", ex: "Já que não veio, comemos tudo.", conj: "porque, já que, visto que" },
    { tipo: "Concessiva", ex: "Embora chovesse, fomos à praia.", conj: "embora, conquanto, mesmo que" },
    { tipo: "Condicional", ex: "Se você for, eu também vou.", conj: "se, caso, desde que" },
    { tipo: "Conformativa", ex: "Fiz como você pediu.", conj: "como, conforme, segundo" },
    { tipo: "Comparativa", ex: "Ele é mais forte do que parece.", conj: "como, tal qual, do que" },
    { tipo: "Consecutiva", ex: "Bebeu tanto que passou mal.", conj: "que (precedido de tal, tão, tanto)" },
    { tipo: "Final", ex: "Estude para que passe.", conj: "para que, a fim de que" },
    { tipo: "Temporal", ex: "Quando saí, começou a chover.", conj: "quando, logo que, assim que" },
    { tipo: "Proporcional", ex: "À medida que estudo, aprendo.", conj: "à medida que, ao passo que" },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="14" title="Orações Subordinadas Adverbiais" subtitle="Exercem função de advérbio (circunstância)." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {adverbiais.map((a, idx) => (
          <div key={idx} style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <p style={{ fontSize: 12, fontWeight: 900, color: "#B91C1C" }}>{a.tipo.toUpperCase()}</p>
              <span style={{ fontSize: 9, color: "#4B5563" }}>#{idx + 1}</span>
            </div>
            <p style={{ fontSize: 12, color: "#111827", marginBottom: 8, lineHeight: 1.4 }}>{a.ex}</p>
            <p style={{ fontSize: 10, color: "#4B5563" }}>Conectivos: {a.conj}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SecCoordenadas() {
  const coordenadas = [
    { t: "Aditivas", ex: "e, nem, não só... mas também", frases: ["Mãe foi ao shopping e comprou roupas.", "Pai não só foi ao bar como bebeu todas."] },
    { t: "Adversativas", ex: "mas, porém, contudo, todavia", frases: ["Foi ao shopping, mas não comprou nada.", "Estudou muito, contudo não passou."] },
    { t: "Alternativas", ex: "ou... ou, ora... ora, quer... quer", frases: ["Ou vou à praia, ou ao shopping.", "Ora quer estudar, ora quer dormir."] },
    { t: "Conclusivas", ex: "logo, portanto, por isso, pois (deslocado)", frases: ["Estudei muito, portanto passei.", "Fui ao shopping, logo comprei roupa."] },
    { t: "Explicativas", ex: "porque, que, pois (no início)", frases: ["Vá ao shopping, que quero te ver lá.", "Chorava muito, pois estava doente."] },
  ];

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="15" title="Orações Coordenadas" subtitle="Independência sintática e conectivos." />
      <div style={{ background: "#FFFFFF", border: `2px solid #111827`, boxShadow: "3px 3px 0px #111827", borderRadius: 10, padding: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {coordenadas.map((c, i) => (
            <div key={i} style={{ background: "#F3F4F6", padding: 16, borderRadius: 8, border: `1.5px solid ${BORDER}` }}>
              <p style={{ fontSize: 13, fontWeight: 800, color: "#B91C1C", marginBottom: 8 }}>{c.t.toUpperCase()}</p>
              <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 12 }}>Conectivos: {c.ex}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {c.frases.map((f, j) => <p key={j} style={{ fontSize: 13, color: "#111827" }}>• {f}</p>)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          <Callout icon="⚠️" title="Uso do POIS" color="#F59E0B">
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Conclusivo:</strong> Depois do verbo e deslocado. (Ex: Estudei; passei, <strong>pois</strong>.)</p>
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Explicativo:</strong> No começo da oração. (Ex: Estude, <strong>pois</strong> a prova é amanhã.)</p>
          </Callout>
          <Callout icon="⚠️" title="Uso do E" color="#F59E0B">
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Aditivo:</strong> Sentido de soma. (Ex: Estudava <strong>e</strong> trabalhava.)</p>
            <p style={{ fontSize: 12, color: "#111827" }}><strong>Adversativo:</strong> Sentido de MAS. (Ex: Estudou muito <strong>e</strong> não passou.)</p>
          </Callout>
        </div>
      </div>
    </section>
  );
}

function SecParticulasQueSe() {
  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="16" title="As Partículas QUE e SE" subtitle="Funções morfos sintáticas essenciais." />

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#B91C1C", marginBottom: 16 }}>FUNÇÕES DO "QUE"</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Pronome Relativo</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Substituível por "o qual". Inicia Oração Adjetiva.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>O aluno <strong>que</strong> estuda passa.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Conjunção Integrante</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Substituível por "ISSO". Inicia Oração Substantiva.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Disse <strong>que</strong> viria.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Partícula Expletiva</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Pode ser retirada sem prejuízo gramatical.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Quase <strong>que</strong> caí.</p>
          </div>
          <div style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 6 }}>Consecutiva</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 8 }}>Ideia de consequência (tão... que).</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Gritou tanto <strong>que</strong> ficou rouco.</p>
          </div>
        </div>
      </div>

      <div>
        <p style={{ fontSize: 14, fontWeight: 800, color: "#B91C1C", marginBottom: 16 }}>FUNÇÕES DO "SE"</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: `4px solid ${RED}`, padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Partícula Apassivadora (PA)</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 6 }}>Acompanha VTD/VTDI. O objeto vira sujeito.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Alugam-<strong>se</strong> casas. (Casas são alugadas)</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #444", padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Índice de Indeterminação do Sujeito (IIS)</p>
            <p style={{ fontSize: 11, color: "#4B5563", marginBottom: 6 }}>Acompanha VTI/VI/VL. Verbo sempre no singular.</p>
            <p style={{ fontSize: 12, color: "#374151" }}>Precisa-<strong>se</strong> de funcionários.</p>
          </div>
          <div style={{ background: "#FAF8F3", border: "1.5px solid #111827", borderLeft: "4px solid #222", padding: 16, borderRadius: "0 8px 8px 0" }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Conjunção Condicional</p>
            <p style={{ fontSize: 12, color: "#374151" }}><strong>Se</strong> você for, eu também vou.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const syntaxQuiz = [
  { id: 1, pergunta: "Na frase 'Bom dia!', temos qual estrutura sintática?", opcoes: ["Oração absoluta", "Período simples", "Frase sem verbo", "Período composto"], correta: 2, explicacao: "Uma frase sem verbo é apenas um enunciado com sentido. Para ser oração, precisa de um verbo." },
  { id: 2, pergunta: "Qual é a função sintática de 'gramática' em 'O professor gosta de gramática'?", opcoes: ["Objeto Direto", "Objeto Indireto", "Complemento Nominal", "Adjunto Adnominal"], correta: 1, explicacao: "O verbo 'gostar' exige a preposição 'de'. Portanto, seu complemento é um Objeto Indireto." },
  { id: 3, pergunta: "Na frase 'Os Estados Unidos ___ a maior potência mundial', qual a forma correta?", opcoes: ["é", "são", "foi", "será"], correta: 1, explicacao: "Nomes no plural acompanhados de artigo (Os) exigem o verbo no plural." },
  { id: 4, pergunta: "Qual oração pode ser substituída pela palavra 'ISSO'?", opcoes: ["Subordinada Adjetiva", "Subordinada Adverbial", "Subordinada Substantiva", "Coordenada Sindética"], correta: 2, explicacao: "O 'macete' do ISSO funciona para identificar Orações Subordinadas Substantivas." },
  { id: 5, pergunta: "Qual a diferença sintática entre 'Alunos que estudam passam' e 'Alunos, que estudam, passam'?", opcoes: ["Nenhuma", "A primeira restringe o grupo; a segunda explica uma característica de todos", "A primeira é explicativa; a segunda é restritiva", "A primeira tem vírgula escondida"], correta: 1, explicacao: "A ausência de vírgulas indica que apenas 'os alunos que estudam' passam (restrição). Com vírgulas, diz-se que 'todos estudam e por isso passam' (explicação)." },
  { id: 6, pergunta: "Em 'Fui eu quem ___', qual a concordância correta?", opcoes: ["fez", "fiz", "Ambas estão corretas", "fizeram"], correta: 2, explicacao: "Com o pronome 'quem', o verbo pode concordar com o antecedente (eu fiz) ou ficar na 3ª pessoa do singular (fez)." },
  { id: 7, pergunta: "Em 'Vou ___ cidade de Natal', o uso da crase é:", opcoes: ["Obrigatório", "Proibido", "Facultativo", "Depende do contexto"], correta: 1, explicacao: "Se vou A e volto DE (Natal), crase pra quê? Não se usa crase antes de nomes de cidades que não admitem artigo." },
  { id: 8, pergunta: "Na frase 'Alugam-se casas', a partícula SE exerce função de:", opcoes: ["Índice de Indeterminação do Sujeito", "Partícula Apassivadora", "Conjunção Condicional", "Pronome Reflexivo"], correta: 1, explicacao: "Quem aluga, aluga algo (VTD). Com o SE, o objeto (casas) vira sujeito paciente (casas são alugadas). É uma PA." },
  { id: 9, pergunta: "FUNCERN 2019: No trecho 'poderemos assistir à queda de um deles', a crase ocorre por:", opcoes: ["Exigência de artigo do termo regente e preposição do termo regido", "Exigência de preposição do termo regente (assistir) e artigo do termo regido (queda)", "Uso facultativo antes de substantivo feminino", "Trata-se de uma locução adverbial de tempo"], correta: 1, explicacao: "O verbo 'assistir' (no sentido de ver/presenciar) exige a preposição 'A', e o substantivo 'queda' admite o artigo feminino 'A'. A + A = À." },
  { id: 10, pergunta: "Na frase 'Os alunos do IF, estão focados', a vírgula está incorreta porque:", opcoes: ["Separa o sujeito do verbo", "Separa o verbo do complemento", "Separa o adjunto adnominal do núcleo", "Não há erro na frase"], correta: 0, explicacao: "A regra de ouro da pontuação proíbe separar o Sujeito do Verbo (Ordem S-V-C) por vírgula." },
];

function SecSyntaxQuiz() {
  const [respostas, setRespostas] = useState({});
  const [revelados, setRevelados] = useState({});

  return (
    <section style={{ marginBottom: 52 }}>
      <SectionTitle number="9" title="Quiz de Fixação" subtitle="Teste seus conhecimentos sobre sintaxe." />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {syntaxQuiz.map(q => {
          const resp = respostas[q.id];
          const rev = revelados[q.id];
          const acertou = resp === q.correta;

          return (
            <div key={q.id} style={{ background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>{q.id}. {q.pergunta}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {q.opcoes.map((op, oi) => {
                  const border = rev ? (oi === q.correta ? "#22C97A40" : oi === resp ? "#C0392B40" : BORDER) : (resp === oi ? RED + "40" : BORDER);
                  const bg = rev ? (oi === q.correta ? "#22C97A10" : oi === resp ? "#C0392B10" : "transparent") : (resp === oi ? RED + "08" : "transparent");
                  const cor = rev ? (oi === q.correta ? "#22C97A" : oi === resp ? RED : "#aaa") : (resp === oi ? RED : "#aaa");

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

export function LessonSintaxe({ modulo, area, onHome, onUpdateProgress, onNextLesson }) {
  const { activeSec, setActiveSec, showSidebar, setShowSidebar } = useLessonNavigation(modulo);
  const [completedSections, setCompletedSections] = useState(new Set([0]));


  const handleSectionClick = (i) => {
    setActiveSec(i);
    setShowSidebar(false);
    document.getElementById(`sec-syn-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

    // Update progress tracking
    if (onUpdateProgress && !completedSections.has(i)) {
      const nextSet = new Set(completedSections).add(i);
      setCompletedSections(nextSet);
      const total = syntaxSectionsNames.length; // Including Quiz
      const progress = Math.min(75, Math.round((nextSet.size / total) * 100));
      onUpdateProgress(modulo.slug, progress);
    }
  };

  return (
    <div className="lesson-container" style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <LessonMenuToggle area={area} showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <aside id={`aura-lesson-sidebar-${area.slug}`} aria-label="Sumário da aula" className={`lesson-sidebar ${showSidebar ? "open" : ""}`} style={{ width: 210, flexShrink: 0, borderRight: "1px solid rgba(255,255,255,0.06)", padding: "20px 14px", position: "sticky", top: 52, height: "calc(100vh - 52px)", overflowY: "auto" }}>
        <p style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#4B5563", marginBottom: 10 }}>Neste módulo</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {syntaxSectionsNames.map((s, i) => (
            <button key={i} type="button" data-lesson-section aria-current={activeSec === i ? "location" : undefined} onClick={() => handleSectionClick(i)}
              style={{ width: "100%", padding: "7px 9px", borderRadius: 6, background: activeSec === i ? "#C0392B15" : "transparent", border: `1px solid ${activeSec === i ? "#C0392B30" : "transparent"}`, color: activeSec === i ? "#374151" : "#555", fontSize: 11, fontWeight: activeSec === i ? 700 : 400, textAlign: "left", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.15s" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: activeSec === i ? "#C0392B30" : "#FAF8F3", border: `1px solid ${activeSec === i ? "#C0392B50" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: activeSec === i ? "#C0392B" : "#444" }}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>
        <div style={{ height: 1, background: "#E5E7EB", margin: "16px 0" }} />
        <button onClick={onHome} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, background: "#FAF8F3", border: "2px solid #111827", boxShadow: "2px 2px 0px #111827", color: "#4B5563", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
          ← Voltar à home
        </button>
      </aside>

      <main style={{ flex: 1, padding: "36px 44px 80px", overflowX: "hidden", maxWidth: 840 }}>
        <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 20, background: `${ACCENT}12`, border: `1px solid ${ACCENT}25`, color: ACCENT_DARK, fontSize: 11, fontWeight: 700, marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}><AreaIcon area={area} size={12} /> {area.title}</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, margin: "0 0 14px", letterSpacing: "-0.04em", lineHeight: 1.1, color: "#111827",  }}>{modulo.title}</h1>
            <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, maxWidth: 520, margin: "0 0 16px" }}>Domine a organização das frases e as funções sintáticas fundamentais.</p>
          </div>
        </div>

        <div id="sec-syn-0" style={{ scrollMarginTop: 68 }}><SecFraseOracao /></div>
        <div id="sec-syn-1" style={{ scrollMarginTop: 68 }}><SecEstruturaOracao /></div>
        <div id="sec-syn-2" style={{ scrollMarginTop: 68 }}><SecClassificacaoVerbo /></div>
        <div id="sec-syn-3" style={{ scrollMarginTop: 68 }}><SecTermosSintaticos /></div>
        <div id="sec-syn-4" style={{ scrollMarginTop: 68 }}><SecTermosSintaticos2 /></div>
        <div id="sec-syn-5" style={{ scrollMarginTop: 68 }}><SecAdjuntoVsComplemento /></div>
        <div id="sec-syn-6" style={{ scrollMarginTop: 68 }}><SecEstudoSujeito /></div>
        <div id="sec-syn-7" style={{ scrollMarginTop: 68 }}><SecSujeitoInexistente /></div>
        <div id="sec-syn-8" style={{ scrollMarginTop: 68 }}><SecConcordanciaVerbal /></div>
        <div id="sec-syn-9" style={{ scrollMarginTop: 68 }}><SecConcordanciaNominal /></div>
        <div id="sec-syn-10" style={{ scrollMarginTop: 68 }}><SecPeriodoComposto /></div>
        <div id="sec-syn-11" style={{ scrollMarginTop: 68 }}><SecSubstantivas /></div>
        <div id="sec-syn-12" style={{ scrollMarginTop: 68 }}><SecAdjetivas /></div>
        <div id="sec-syn-13" style={{ scrollMarginTop: 68 }}><SecAdverbiais /></div>
        <div id="sec-syn-14" style={{ scrollMarginTop: 68 }}><SecCoordenadas /></div>
        <div id="sec-syn-15" style={{ scrollMarginTop: 68 }}><SecParticulasQueSe /></div>
        <div id="sec-syn-16" style={{ scrollMarginTop: 68 }}><SecCrase /></div>
        <div id="sec-syn-17" style={{ scrollMarginTop: 68 }}><SecPontuacao /></div>
        <div id="sec-syn-18" style={{ scrollMarginTop: 68 }}><SecSyntaxQuiz /></div>
        <div id="sec-summary" style={{ scrollMarginTop: 68 }}><SecResumo onHome={onHome} onNextLesson={onNextLesson} /></div>
      </main>
    </div>
  );
}


