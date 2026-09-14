import React, { useState, useEffect, useRef } from "react";
import { Flame, Star, Lock, CheckCircle, Trophy, Zap, ChevronLeft, ArrowRight, Sparkles, Target } from "lucide-react";
import { supabase } from "./integrations/supabase/client.ts";

const ACCENT = "#10B981";
const BG = "#09090b";
const CARD_BG = "#18181b";
const BORDER = "rgba(255,255,255,0.06)";

/* ══════════════════════════════════════════════════
   QUESTION BANK — auto-generated per lesson slug
══════════════════════════════════════════════════ */
const QUESTION_BANK = {
  "interp-x-decod": [
    { q: "\"A linguagem de sinais é uma língua real.\" O que o autor faz?", ops: ["Narra um fato", "Defende uma posição", "Informa objetivamente", "Descreve algo"], c: 2, exp: "Texto expositivo — informa sem opinião." },
    { q: "Inferência se refere a:", ops: ["Informação explícita", "Informação implícita", "Opinião do leitor", "Dado estatístico"], c: 1, exp: "Inferência é identificar o que está nas entrelinhas." },
    { q: "Decodificar um texto significa:", ops: ["Ir além do escrito", "Localizar informação explícita", "Dar opinião pessoal", "Resumir o texto"], c: 1, exp: "Decodificar é localizar o que está literalmente escrito." },
    { q: "Qual a diferença entre interpretar e decodificar?", ops: ["São a mesma coisa", "Interpretar é explícito, decodificar implícito", "Interpretar envolve o implícito, decodificar o explícito", "Ambos trabalham com opinião"], c: 2, exp: "Interpretar vai além; decodificar localiza o literal." },
    { q: "A ideia principal de um texto é:", ops: ["Um detalhe secundário", "A tese central que norteia todas as outras", "A conclusão final", "O título do texto"], c: 1, exp: "A ideia principal é o eixo central do texto." },
  ],
  "erros-interp": [
    { q: "Um aluno concluiu algo que o texto NÃO afirma. Que erro cometeu?", ops: ["Redução", "Contradição", "Extrapolação", "Inferência correta"], c: 2, exp: "Ir além do texto é extrapolação." },
    { q: "Redução em interpretação é:", ops: ["Ir além do texto", "Focar em apenas um aspecto", "Entender o oposto", "Copiar o texto"], c: 1, exp: "Redução é focar em um só aspecto ignorando o resto." },
    { q: "Contradição ocorre quando o leitor:", ops: ["Resume mal o texto", "Entende o oposto do que está escrito", "Copia trechos", "Ignora o título"], c: 1, exp: "Contradição é entender o oposto do autor." },
    { q: "Qual a regra de ouro da interpretação?", ops: ["Confie na sua opinião", "Esqueça sua opinião, siga o autor", "Leia apenas o título", "Busque palavras difíceis"], c: 1, exp: "Na prova, vale o que o AUTOR escreveu." },
    { q: "\"Respirar cura tudo\" a partir de \"respirar é a chave principal\" é:", ops: ["Inferência", "Decodificação", "Extrapolação", "Redução"], c: 2, exp: "Acrescentar 'cura tudo' é extrapolar." },
  ],
  "generos": [
    { q: "Artigo de opinião se caracteriza por:", ops: ["Narrar fatos", "Defender um ponto de vista", "Descrever cenários", "Instruir o leitor"], c: 1, exp: "O artigo defende uma posição com argumentos." },
    { q: "A notícia tem linguagem:", ops: ["Subjetiva e pessoal", "Objetiva e impessoal", "Literária e poética", "Instrucional"], c: 1, exp: "Notícia relata fatos sem opinião." },
    { q: "A crônica mistura:", ops: ["Dados e estatísticas", "Narração e reflexão pessoal", "Instruções e receitas", "Legislação e normas"], c: 1, exp: "Crônica é narrativa + reflexão sobre o cotidiano." },
    { q: "Propaganda tem como objetivo:", ops: ["Informar objetivamente", "Persuadir o leitor", "Narrar uma história", "Descrever um lugar"], c: 1, exp: "Propaganda quer convencer/vender algo." },
    { q: "Qual pergunta NÃO define um gênero textual?", ops: ["Qual a forma?", "Qual o tema?", "Quantas páginas tem?", "Qual a intenção do autor?"], c: 2, exp: "Número de páginas não define gênero." },
  ],
  "tipologia": [
    { q: "Texto narrativo se caracteriza por:", ops: ["Adjetivos abundantes", "Sequência de eventos com personagens", "Dados científicos", "Verbos no imperativo"], c: 1, exp: "Narrativo conta uma história." },
    { q: "O texto descritivo prioriza:", ops: ["Ações e eventos", "Características de pessoas/lugares", "Argumentos e teses", "Instruções passo a passo"], c: 1, exp: "Descritivo apresenta características." },
    { q: "Texto argumentativo busca:", ops: ["Narrar fatos", "Convencer com argumentos", "Descrever cenários", "Dar ordens"], c: 1, exp: "Argumentativo defende um ponto de vista." },
    { q: "Texto injuntivo é reconhecido por:", ops: ["Verbos no imperativo", "Adjetivos", "Tempo passado", "Figuras de linguagem"], c: 0, exp: "Injuntivo instrui/ordena com imperativos." },
    { q: "Tipologia ≠ Gênero porque:", ops: ["São a mesma coisa", "Tipologia é o modo de progressão, gênero é o formato", "Gênero é mais antigo", "Tipologia só existe em prosa"], c: 1, exp: "Tipologia é como o texto progride; gênero é o formato." },
  ],
  "citacao": [
    { q: "Citação direta é marcada por:", ops: ["Paráfrase do autor", "Aspas reproduzindo a fala original", "Verbos no infinitivo", "Ausência de referência"], c: 1, exp: "Citação direta usa aspas com a fala original." },
    { q: "Na citação indireta, o autor:", ops: ["Copia literalmente", "Parafraseia mantendo o conteúdo", "Inventa a fala", "Remove a referência"], c: 1, exp: "Indireta é paráfrase que mantém o sentido." },
    { q: "Ilha textual é:", ops: ["Uma citação completa", "Um fragmento entre aspas dentro de paráfrase", "Um texto isolado", "Uma nota de rodapé"], c: 1, exp: "Ilha textual é um trecho entre aspas na indireta." },
    { q: "Qual marca a citação direta?", ops: ["Verbos dicendi + aspas", "Apenas opinião", "Dados numéricos", "Uso de itálico apenas"], c: 0, exp: "Verbos de fala (disse, afirmou) + aspas." },
    { q: "A citação indireta NÃO usa:", ops: ["Paráfrase", "Aspas com fala original", "Verbos de fala", "Terceira pessoa"], c: 1, exp: "Na indireta não há aspas com a fala literal." },
  ],
  "variacao": [
    { q: "Variação diatópica se refere a:", ops: ["Mudança histórica", "Diferença regional", "Formalidade", "Faixa etária"], c: 1, exp: "Diatópica = variação de lugar/região." },
    { q: "Variação diafásica é:", ops: ["Histórica", "Regional", "De situação comunicativa", "Social"], c: 2, exp: "Diafásica = adequação ao contexto (formal/informal)." },
    { q: "Variação diastrática envolve:", ops: ["Lugar", "Tempo", "Grupo social", "Situação"], c: 2, exp: "Diastrática = diferença entre grupos sociais." },
    { q: "Variação diacrônica é:", ops: ["Regional", "Temporal/histórica", "De formalidade", "De gênero textual"], c: 1, exp: "Diacrônica = mudanças ao longo do tempo." },
    { q: "Usar 'vossa mercê' → 'você' é variação:", ops: ["Diatópica", "Diastrática", "Diacrônica", "Diafásica"], c: 2, exp: "Mudança histórica = diacrônica." },
  ],
  "coesao": [
    { q: "Coesão referencial usa:", ops: ["Conjunções", "Pronomes e sinônimos para retomar referentes", "Apenas vírgulas", "Repetição literal"], c: 1, exp: "Referencial retoma referentes com pronomes/sinônimos." },
    { q: "Coesão sequencial utiliza:", ops: ["Pronomes", "Conectivos para ligar ideias", "Apenas substantivos", "Figuras de linguagem"], c: 1, exp: "Sequencial usa conectivos (conjunções, preposições)." },
    { q: "Coerência depende de:", ops: ["Apenas gramática", "Conhecimento de mundo do leitor + lógica", "Número de parágrafos", "Uso de aspas"], c: 1, exp: "Coerência envolve sentido lógico + conhecimento." },
    { q: "Anáfora é quando:", ops: ["Se antecipa um termo", "Se retoma um termo já citado", "Se usa vírgula", "Se repete o sujeito"], c: 1, exp: "Anáfora retoma algo já mencionado." },
    { q: "Catáfora é quando:", ops: ["Se retoma um termo", "Se antecipa um termo que virá depois", "Se encerra o texto", "Se usa ponto final"], c: 1, exp: "Catáfora antecipa algo que será dito." },
  ],
};

/* Generate fallback questions for slugs without specific questions */
function getQuestionsForSlug(slug, subtopicos) {
  if (QUESTION_BANK[slug]) return QUESTION_BANK[slug];
  // Generate basic questions from subtopicos
  const questions = (subtopicos || []).slice(0, 5).map((st, i) => ({
    q: `Sobre "${st}", qual afirmação é correta?`,
    ops: [
      `${st} é um conceito fundamental desta aula`,
      `${st} não tem relação com o tema`,
      `${st} é apenas um termo técnico sem importância`,
      `${st} pertence a outro módulo`,
    ],
    c: 0,
    exp: `${st} é um dos tópicos centrais desta aula.`,
  }));
  while (questions.length < 5) {
    questions.push({
      q: `Qual dos seguintes tópicos faz parte desta aula?`,
      ops: [
        subtopicos?.[0] || "Tópico A",
        "Algoritmos de IA",
        "Física Quântica",
        "Biologia Celular",
      ],
      c: 0,
      exp: "Este tópico pertence ao conteúdo desta aula.",
    });
  }
  return questions.slice(0, 5);
}

/* ══════════════════════════════════════════════════
   TREINO DIÁRIO PAGE
══════════════════════════════════════════════════ */
export default function TreinoDiario({ catalog, onHome, streak: appStreak, onUpdateStreak, session }) {
  // Build trail from catalog
  const trail = React.useMemo(() => {
    const phases = [];
    (catalog?.areas || []).forEach((area) => {
      (area.modulos || []).forEach((mod) => {
        phases.push({
          id: mod.slug,
          title: mod.title,
          areaTitle: area.title,
          areaSlug: area.slug,
          areaIcon: area.icon,
          coverImage: area.coverImage,
          subtopicos: mod.subtopicos,
          type: "lesson",
        });
      });
      // Add module challenge
      phases.push({
        id: `challenge-${area.slug}`,
        title: `Desafio: ${area.title}`,
        areaTitle: area.title,
        areaSlug: area.slug,
        areaIcon: area.icon,
        type: "challenge",
      });
    });
    return phases;
  }, [catalog]);

  // Progress state (localStorage)
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("treino_progress") || "{}");
    } catch { return {}; }
  });
  const [xp, setXp] = useState(() => Number(localStorage.getItem("treino_xp") || 0));
  const [activePhase, setActivePhase] = useState(null); // phase object
  const [quizState, setQuizState] = useState(null); // { questions, current, answers, score }
  const [phaseResult, setPhaseResult] = useState(null); // { score, total, xpEarned }
  const [answerFeedback, setAnswerFeedback] = useState(null); // { correct, exp }

  useEffect(() => {
    localStorage.setItem("treino_progress", JSON.stringify(progress));
  }, [progress]);
  useEffect(() => {
    localStorage.setItem("treino_xp", String(xp));
  }, [xp]);

  // Find first locked phase
  const getUnlockedCount = () => {
    let count = 0;
    for (const p of trail) {
      if (progress[p.id]?.completed) { count++; } else { count++; break; }
    }
    return count;
  };

  const isUnlocked = (idx) => {
    if (idx === 0) return true;
    return !!progress[trail[idx - 1]?.id]?.completed;
  };

  const startPhase = (phase, idx) => {
    if (!isUnlocked(idx)) return;
    const questions = phase.type === "challenge"
      ? generateChallengeQuestions(phase.areaSlug)
      : getQuestionsForSlug(phase.id, phase.subtopicos);
    setActivePhase(phase);
    setQuizState({ questions, current: 0, answers: [], score: 0 });
    setPhaseResult(null);
    setAnswerFeedback(null);
    window.scrollTo(0, 0);
  };

  const generateChallengeQuestions = (areaSlug) => {
    const area = catalog?.areas?.find(a => a.slug === areaSlug);
    if (!area) return [];
    const allQ = [];
    area.modulos.forEach(m => {
      const qs = getQuestionsForSlug(m.slug, m.subtopicos);
      allQ.push(...qs);
    });
    // Shuffle and pick 5
    const shuffled = allQ.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  };

  const answerQuestion = (optIdx) => {
    if (answerFeedback) return; // already answered
    const q = quizState.questions[quizState.current];
    const correct = optIdx === q.c;
    const newScore = quizState.score + (correct ? 1 : 0);
    const newAnswers = [...quizState.answers, optIdx];
    
    setAnswerFeedback({ correct, exp: q.exp, selected: optIdx, correctIdx: q.c });
    
    setTimeout(() => {
      const next = quizState.current + 1;
      if (next >= quizState.questions.length) {
        // Phase complete
        const xpEarned = newScore * 10 + 50; // 10 per correct + 50 bonus
        setXp(prev => prev + xpEarned);
        setProgress(prev => ({ ...prev, [activePhase.id]: { completed: true, score: newScore, total: quizState.questions.length } }));
        setPhaseResult({ score: newScore, total: quizState.questions.length, xpEarned });
        if (onUpdateStreak) onUpdateStreak();
        // Award XP in database
        if (session?.user) {
          supabase.rpc("award_xp", { _user_id: session.user.id, _xp_amount: 50, _source: "training" }).then(() => {});
        }
      } else {
        setQuizState(prev => ({ ...prev, current: next, answers: newAnswers, score: newScore }));
      }
      setAnswerFeedback(null);
    }, 1500);
  };

  const closePhase = () => {
    setActivePhase(null);
    setQuizState(null);
    setPhaseResult(null);
    setAnswerFeedback(null);
  };

  // ─── QUIZ VIEW ───
  if (activePhase && quizState && !phaseResult) {
    const q = quizState.questions[quizState.current];
    const progressPct = ((quizState.current) / quizState.questions.length) * 100;
    return (
      <div style={{ minHeight: "100vh", background: BG, padding: "0 20px 60px" }}>
        {/* Top bar */}
        <div style={{ maxWidth: 640, margin: "0 auto", paddingTop: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <button onClick={closePhase} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${BORDER}`, borderRadius: 10, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#888" }}>
              <ChevronLeft size={20} />
            </button>
            <div style={{ flex: 1, height: 8, borderRadius: 99, background: "#27272a", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progressPct}%`, background: `linear-gradient(90deg, ${ACCENT}, #34d399)`, borderRadius: 99, transition: "width 0.4s ease" }} />
            </div>
            <span style={{ fontSize: 13, color: "#71717a", fontWeight: 700, minWidth: 40, textAlign: "right" }}>
              {quizState.current + 1}/{quizState.questions.length}
            </span>
          </div>

          {/* Phase title */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: ACCENT, marginBottom: 6 }}>
              {activePhase.type === "challenge" ? "⭐ DESAFIO" : activePhase.areaTitle}
            </p>
            <h2 style={{ fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>{activePhase.title}</h2>
          </div>

          {/* Question */}
          <div style={{
            background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 16,
            padding: "28px 24px", marginBottom: 20,
          }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#e4e4e7", lineHeight: 1.65, marginBottom: 24 }}>{q.q}</p>

            <div className="resp-grid" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {q.ops.map((op, oi) => {
                let bg = "rgba(255,255,255,0.02)";
                let border = BORDER;
                let color = "#a1a1aa";
                let icon = null;

                if (answerFeedback) {
                  if (oi === answerFeedback.correctIdx) {
                    bg = "rgba(16,185,129,0.12)"; border = "rgba(16,185,129,0.4)"; color = "#10B981";
                    icon = <CheckCircle size={16} strokeWidth={2} color="#10B981" />;
                  } else if (oi === answerFeedback.selected && !answerFeedback.correct) {
                    bg = "rgba(239,68,68,0.12)"; border = "rgba(239,68,68,0.4)"; color = "#ef4444";
                  }
                }

                return (
                  <button
                    key={oi}
                    onClick={() => answerQuestion(oi)}
                    disabled={!!answerFeedback}
                    style={{
                      width: "100%", padding: "14px 16px", borderRadius: 12,
                      background: bg, border: `1px solid ${border}`,
                      color, fontSize: 14, fontWeight: 500,
                      textAlign: "left", cursor: answerFeedback ? "default" : "pointer",
                      fontFamily: "inherit", transition: "all 0.2s",
                      display: "flex", alignItems: "center", gap: 10,
                    }}
                  >
                    <span style={{
                      width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                      background: "rgba(255,255,255,0.04)", border: `1px solid ${border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 700, color,
                    }}>
                      {icon || String.fromCharCode(65 + oi)}
                    </span>
                    {op}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Answer feedback */}
          {answerFeedback && (
            <div style={{
              padding: "16px 20px", borderRadius: 12,
              background: answerFeedback.correct ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
              border: `1px solid ${answerFeedback.correct ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
              animation: "slideIn 0.3s ease",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                {answerFeedback.correct
                  ? <><CheckCircle size={18} color="#10B981" /><span style={{ fontSize: 14, fontWeight: 800, color: "#10B981" }}>Correto! +10 XP</span></>
                  : <><span style={{ fontSize: 14, fontWeight: 800, color: "#ef4444" }}>Resposta incorreta</span></>
                }
              </div>
              <p style={{ fontSize: 13, color: "#a1a1aa", lineHeight: 1.6, margin: 0 }}>{answerFeedback.exp}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── PHASE RESULT VIEW ───
  if (phaseResult) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{
          maxWidth: 420, width: "100%", textAlign: "center",
          background: CARD_BG, border: `1px solid rgba(16,185,129,0.15)`,
          borderRadius: 24, padding: "48px 32px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(16,185,129,0.08)",
          animation: "fadeInUp 0.4s ease-out",
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
            background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 30px rgba(16,185,129,0.3)`,
          }}>
            <Trophy size={32} color="#fff" strokeWidth={2} />
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "#fff", marginBottom: 8, letterSpacing: "-0.02em" }}>Fase concluída!</h2>
          <p style={{ fontSize: 14, color: "#71717a", marginBottom: 28 }}>{activePhase?.title}</p>
          
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 32 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: ACCENT }}>{phaseResult.score}/{phaseResult.total}</div>
              <div style={{ fontSize: 11, color: "#52525b", fontWeight: 600 }}>ACERTOS</div>
            </div>
            <div style={{ width: 1, background: BORDER }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#F59E0B" }}>+{phaseResult.xpEarned}</div>
              <div style={{ fontSize: 11, color: "#52525b", fontWeight: 600 }}>XP</div>
            </div>
          </div>

          <button onClick={closePhase} style={{
            padding: "14px 40px", borderRadius: 12,
            background: `linear-gradient(135deg, ${ACCENT}, #059669)`,
            border: "none", color: "#fff", fontSize: 14, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit",
            boxShadow: "0 4px 20px rgba(16,185,129,0.3)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(16,185,129,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(16,185,129,0.3)"; }}
          >
            Continuar
          </button>
        </div>
      </div>
    );
  }

  // ─── TRAIL VIEW (main) ───
  const streakCount = appStreak?.count || 0;

  // Group phases by area
  const groupedByArea = [];
  let currentGroup = null;
  trail.forEach((phase, idx) => {
    if (!currentGroup || currentGroup.areaSlug !== phase.areaSlug) {
      currentGroup = { areaSlug: phase.areaSlug, areaTitle: phase.areaTitle, coverImage: phase.coverImage, phases: [] };
      groupedByArea.push(currentGroup);
    }
    currentGroup.phases.push({ ...phase, globalIdx: idx });
  });

  return (
    <div style={{ minHeight: "100vh", background: BG, padding: "0 20px 80px" }}>
      <div style={{ maxWidth: 520, margin: "0 auto", paddingTop: 24 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <button onClick={onHome} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${BORDER}`, borderRadius: 10, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#888" }}>
            <ChevronLeft size={20} />
          </button>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", margin: 0 }}>Treino Diário</h1>
            <p style={{ fontSize: 12, color: "#52525b", margin: 0 }}>Pratique e avance na trilha</p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="resp-grid-2" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 36,
        }}>
          <div style={{
            flex: 1, padding: "14px 16px", borderRadius: 14,
            background: "linear-gradient(135deg, rgba(255,140,0,0.08), rgba(255,140,0,0.03))",
            border: "1px solid rgba(255,140,0,0.15)",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <Flame size={22} color="#FF8C00" />
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#FF8C00" }}>{streakCount}</div>
              <div style={{ fontSize: 10, color: "#92400e", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Dias seguidos</div>
            </div>
          </div>
          <div style={{
            flex: 1, padding: "14px 16px", borderRadius: 14,
            background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.03))",
            border: "1px solid rgba(245,158,11,0.15)",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <Star size={22} color="#F59E0B" />
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#F59E0B" }}>{xp}</div>
              <div style={{ fontSize: 10, color: "#92400e", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>XP total</div>
            </div>
          </div>
        </div>

        {/* Trail */}
        {groupedByArea.map((group, gi) => (
          <div key={group.areaSlug} style={{ marginBottom: 40 }}>
            {/* Area header */}
            <div style={{
              padding: "14px 18px", borderRadius: 14, marginBottom: 20,
              background: `linear-gradient(135deg, ${ACCENT}08, ${ACCENT}03)`,
              border: `1px solid ${ACCENT}18`,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              {group.coverImage && (
                <div style={{ width: 44, height: 44, borderRadius: 10, overflow: "hidden", flexShrink: 0, border: `1px solid ${ACCENT}25` }}>
                  <img src={group.coverImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              )}
              <div>
                <p style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: ACCENT, margin: 0 }}>Módulo {gi + 1}</p>
                <p style={{ fontSize: 14, fontWeight: 800, color: "#e4e4e7", margin: 0 }}>{group.areaTitle}</p>
              </div>
            </div>

            {/* Phases */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              {group.phases.map((phase, pi) => {
                const unlocked = isUnlocked(phase.globalIdx);
                const completed = !!progress[phase.id]?.completed;
                const isChallenge = phase.type === "challenge";
                const score = progress[phase.id]?.score;
                const total = progress[phase.id]?.total;

                // Zigzag offset
                const offset = typeof window !== 'undefined' && window.innerWidth < 480 ? (pi % 2 === 0 ? -20 : 20) : (pi % 2 === 0 ? -40 : 40);

                return (
                  <React.Fragment key={phase.id}>
                    {pi > 0 && (
                      <div style={{
                        width: 2, height: 32,
                        background: completed || (unlocked && pi > 0 && progress[group.phases[pi - 1]?.id]?.completed)
                          ? `linear-gradient(180deg, ${ACCENT}, ${ACCENT}40)`
                          : "linear-gradient(180deg, #27272a, #27272a40)",
                      }} />
                    )}
                    <button
                      onClick={() => startPhase(phase, phase.globalIdx)}
                      disabled={!unlocked}
                      style={{
                        position: "relative",
                        transform: `translateX(${offset}px)`,
                        width: isChallenge ? 72 : 64,
                        height: isChallenge ? 72 : 64,
                        borderRadius: "50%",
                        border: completed
                          ? `3px solid ${ACCENT}`
                          : unlocked
                            ? `3px solid ${ACCENT}60`
                            : "3px solid #27272a",
                        background: completed
                          ? `linear-gradient(135deg, ${ACCENT}25, ${ACCENT}10)`
                          : unlocked
                            ? `linear-gradient(135deg, ${CARD_BG}, #1f1f23)`
                            : "#141416",
                        cursor: unlocked ? "pointer" : "not-allowed",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.3s",
                        boxShadow: completed
                          ? `0 0 20px ${ACCENT}20, 0 4px 12px rgba(0,0,0,0.3)`
                          : unlocked
                            ? `0 4px 12px rgba(0,0,0,0.3), 0 0 12px ${ACCENT}08`
                            : "none",
                        fontFamily: "inherit",
                      }}
                      onMouseEnter={e => { if (unlocked) { e.currentTarget.style.transform = `translateX(${offset}px) scale(1.1)`; e.currentTarget.style.boxShadow = `0 0 24px ${ACCENT}30, 0 8px 20px rgba(0,0,0,0.4)`; } }}
                      onMouseLeave={e => { e.currentTarget.style.transform = `translateX(${offset}px) scale(1)`; e.currentTarget.style.boxShadow = completed ? `0 0 20px ${ACCENT}20, 0 4px 12px rgba(0,0,0,0.3)` : unlocked ? `0 4px 12px rgba(0,0,0,0.3), 0 0 12px ${ACCENT}08` : "none"; }}
                    >
                      {completed ? (
                        <CheckCircle size={isChallenge ? 28 : 24} color={ACCENT} strokeWidth={2.5} />
                      ) : !unlocked ? (
                        <Lock size={20} color="#3f3f46" strokeWidth={2} />
                      ) : isChallenge ? (
                        <Star size={26} color="#F59E0B" strokeWidth={2} />
                      ) : (
                        <Zap size={22} color={ACCENT} strokeWidth={2} />
                      )}
                    </button>

                    {/* Label */}
                    <div style={{
                      transform: `translateX(${offset}px)`,
                      textAlign: "center", marginTop: 6, marginBottom: 4,
                      maxWidth: 160,
                    }}>
                      <p style={{
                        fontSize: 11, fontWeight: 700, margin: 0,
                        color: completed ? "#a1a1aa" : unlocked ? "#e4e4e7" : "#3f3f46",
                      }}>
                        {phase.title}
                      </p>
                      {completed && score !== undefined && (
                        <p style={{ fontSize: 10, color: ACCENT, margin: 0, fontWeight: 600 }}>{score}/{total} ✓</p>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
