import React, { useState, useEffect } from "react";
import { Flame, Star, Lock, CheckCircle, Trophy, Zap, ChevronLeft, ArrowRight, Sparkles, Target } from "lucide-react";
import { supabase } from "./integrations/supabase/client.ts";
import { LessonAreaMark } from "./components/LessonCoverCard.jsx";

const ACCENT = "#00E599";
const INK = "#111827";
const BG = "#FAF8F3";
const CARD_BG = "#FFFFFF";
const BORDER = "#111827";

/* ══════════════════════════════════════════════════
   QUESTION BANK — auto-generated per lesson slug
══════════════════════════════════════════════════ */
const QUESTION_BANK = {
  "interp-x-decod": [
    { q: "\"A linguagem de sinais é uma língua real.\" O que o autor faz?", ops: ["Narra um fato", "Defende uma posição", "Informa objetivamente", "Descreve algo"], c: 2, exp: "Texto expositivo — informa sem emitir juízo pessoal." },
    { q: "Inferência se refere a:", ops: ["Informação explícita", "Informação implícita nas entrelinhas", "Opinião aleatória do leitor", "Dado puramente estatístico"], c: 1, exp: "Inferência é deduzir o que o texto sugere sem dizer diretamente." },
    { q: "Decodificar um texto significa:", ops: ["Ir além do escrito", "Localizar informação literal explícita", "Dar opinião pessoal", "Resumir o texto"], c: 1, exp: "Decodificar é localizar o que está literalmente impresso na página." },
    { q: "Qual a diferença entre interpretar e decodificar?", ops: ["São exatamente a mesma coisa", "Interpretar é explícito, decodificar implícito", "Interpretar envolve o implícito, decodificar o explícito", "Ambos trabalham apenas com opinião"], c: 2, exp: "Interpretar vai além do texto; decodificar apenas lê o que já está expresso." },
    { q: "A ideia principal de um texto é:", ops: ["Um detalhe secundário de apoio", "A tese central que norteia toda a argumentação", "Apenas a conclusão final", "O título do texto obrigatoriamente"], c: 1, exp: "A ideia principal é a espinha dorsal sobre a qual se constrói todo o texto." },
  ],
  "erros-interp": [
    { q: "Um aluno concluiu algo que o texto NÃO afirma nem sugere. Que erro cometeu?", ops: ["Redução", "Contradição", "Extrapolação", "Inferência correta"], c: 2, exp: "Acrescentar dados ou intenções que não estão no texto é extrapolação." },
    { q: "Redução em interpretação é:", ops: ["Ir além do texto", "Focar em apenas um aspecto e ignorar o conjunto", "Entender o oposto do que foi dito", "Copiar partes literais"], c: 1, exp: "Redução é restringir o sentido de uma ideia ampla a um único detalhe isolado." },
    { q: "Contradição ocorre quando o leitor:", ops: ["Resume mal o texto", "Entende o sentido oposto ao pretendido pelo autor", "Copia trechos sem citar", "Ignora o subtítulo"], c: 1, exp: "Contradição é interpretar uma afirmação no sentido exatamente contrário." },
    { q: "Qual a regra de ouro da interpretação no IFRN?", ops: ["Confie na sua opinião do dia a dia", "Esqueça opiniões pessoais: foque rigorosamente no autor", "Leia apenas o primeiro e o último parágrafo", "Busque sempre palavras difíceis"], c: 1, exp: "Na prova do IFRN, o gabarito é respaldado estritamente pelas palavras do autor." },
    { q: "\"Respirar cura tudo\" a partir de \"respirar é a chave principal\" é um exemplo de:", ops: ["Inferência válida", "Decodificação textual", "Extrapolação abusiva", "Redução de tema"], c: 2, exp: "Transformar 'chave principal' em 'cura tudo' extrapola e distorce a mensagem." },
  ],
  "generos": [
    { q: "Artigo de opinião se caracteriza por:", ops: ["Narrar uma ficção linear", "Defender uma tese com argumentos convincentes", "Apenas descrever cenários", "Dar comandos imperativos de receita"], c: 1, exp: "O artigo de opinião visa persuadir o leitor por meio de argumentação sólida." },
    { q: "A notícia jornalística possui linguagem:", ops: ["Subjetiva e lírica", "Objetiva, impessoal e focada no fato", "Literária e cheia de metáforas", "Puramente instrucional"], c: 1, exp: "A notícia deve ser neutra, clara e pautada no relato fidedigno do acontecimento." },
    { q: "A crônica combina:", ops: ["Dados estatísticos frios", "Narração leve e reflexão crítica sobre o cotidiano", "Instruções técnicas de montagem", "Termos jurídicos formais"], c: 1, exp: "A crônica é uma prosa poética ou reflexiva inspirada no dia a dia." },
    { q: "O gênero propaganda tem como objetivo principal:", ops: ["Informar sem qualquer interesse", "Persuadir o leitor a adotar uma ideia ou produto", "Narrar histórias medievais", "Definir termos em dicionário"], c: 1, exp: "A propaganda atua na persuasão direta do leitor ou consumidor." },
    { q: "Qual critério NÃO determina o gênero textual?", ops: ["O suporte e a forma", "O tema e a esfera de circulação", "A quantidade exata de páginas", "A intencionalidade discursiva"], c: 2, exp: "O tamanho ou número de páginas não interfere na natureza do gênero." },
  ],
  "tipologia": [
    { q: "O texto puramente narrativo se alicerça em:", ops: ["Excesso de termos técnicos", "Sucessão cronológica de eventos com personagens no tempo/espaço", "Tabelas e equações matemáticas", "Ordens de conduta"], c: 1, exp: "A narração requer personagens em transformação de estado ao longo do tempo." },
    { q: "O texto descritivo tem como foco:", ops: ["Acontecimentos sucessivos", "Retrato detalhado de atributos, pessoas, objetos ou locais", "Debate de teses antagônicas", "Passos de um manual"], c: 1, exp: "A descrição funciona como uma fotografia verbal cheia de adjetivos." },
    { q: "O tipo textual injuntivo é facilmente reconhecido por:", ops: ["Verbos no modo imperativo e caráter orientador", "Figuras de linguagem poéticas", "Verbos no pretérito mais-que-perfeito", "Citações acadêmicas"], c: 0, exp: "Textos injuntivos (receitas, manuais, editais) instruem e ordenam ações." },
    { q: "A distinção entre gênero e tipo textual reside no fato de que:", ops: ["São expressões sinônimas na linguística", "O tipo é estrutural (limitado); o gênero é discursivo e infinito", "Gênero só existe em poesia", "Tipologia foi inventada pela internet"], c: 1, exp: "Os tipos textuais são poucos (narrar, descrever, dissertar, etc.); os gêneros são incontáveis." },
  ],
  "citacao": [
    { q: "A citação direta é inequivocamente identificada por:", ops: ["Paráfrase livre das ideias", "Reprodução fidedigna entre aspas ou recuo", "Uso exclusivo de verbos no infinitivo", "Ausência de indicação do autor"], c: 1, exp: "A citação direta exige transcrição idêntica entre aspas ou bloco destacado." },
    { q: "Na citação indireta, o autor do texto:", ops: ["Copia palavra por palavra", "Reescreve o pensamento alheio com suas próprias palavras", "Inventa o conteúdo citado", "Oculta a fonte de propósito"], c: 1, exp: "Citação indireta é uma paráfrase fiel do conteúdo original." },
    { q: "Denomina-se 'Ilha Textual':", ops: ["Um livro sem prefácio", "Pequeno trecho literal entre aspas dentro de uma citação indireta", "Uma bibliografia isolada", "O parágrafo introdutório de um artigo"], c: 1, exp: "A ilha textual preserva entre aspas palavras específicas de relevância única." },
  ],
  "variacao": [
    { q: "Variação diatópica (geográfica) diz respeito a:", ops: ["Mudanças linguísticas ao longo dos séculos", "Diferenças regionais de sotaque e vocabulário", "Nível de escolaridade do falante", "Registro formal versus coloquial"], c: 1, exp: "Diatópica (topo = lugar) reflete as particularidades de cada região brasileira." },
    { q: "A evolução histórica de 'Vossa Mercê' para 'Você' e 'Cê' exemplifica a variação:", ops: ["Diafásica", "Diastrática", "Diacrônica (histórica)", "Regional"], c: 2, exp: "Diacrônica (crono = tempo) mapeia a transformação linguística através do tempo." },
  ],
  "coesao": [
    { q: "O mecanismo da anáfora ocorre quando:", ops: ["Um pronome retoma um termo mencionado anteriormente no texto", "Uma palavra antecipa um conceito que virá no parágrafo seguinte", "O autor omite todo o predicado", "Ocorre contradição gramatical"], c: 0, exp: "A anáfora 'olha para trás' e resgata um termo prévio." },
    { q: "A catáfora, por outro lado, caracteriza-se por:", ops: ["Encerrar o texto abruptamente", "Antecipar um termo que ainda será apresentado", "Repetir o mesmo substantivo três vezes", "Uso indevido de conjunções adversativas"], c: 1, exp: "A catáfora 'olha para a frente' no texto (ex: 'O segredo é este: estudar sempre')." },
  ]
};

function getQuestionsForSlug(slug, subtopicos) {
  if (QUESTION_BANK[slug]) return QUESTION_BANK[slug];
  const questions = (subtopicos || []).slice(0, 5).map((st) => ({
    q: `Em relação ao conteúdo de "${st}", qual assertiva é correta para o IFRN?`,
    ops: [
      `${st} é um conceito essencial e recorrente nas questões do processo seletivo`,
      `${st} não possui qualquer relevância para a prova de Português`,
      `${st} é um detalhe dispensável no estudo da norma-padrão`,
      `${st} é exclusivo de matérias de ciências exatas`,
    ],
    c: 0,
    exp: `"${st}" é um dos eixos programáticos fundamentais cobrados pelo edital do IFRN.`,
  }));
  while (questions.length < 5) {
    questions.push({
      q: `Qual dos seguintes tópicos integra esta fase de estudos da Plataforma AURA?`,
      ops: [
        subtopicos?.[0] || "Tópico Essencial da Aula",
        "Algoritmos em Python",
        "Termodinâmica Quântica",
        "História Medieval Européia",
      ],
      c: 0,
      exp: "Este tópico é parte integrante do conteúdo programático de Português para o IFRN.",
    });
  }
  return questions.slice(0, 5);
}

export default function TreinoDiario({ catalog, onHome, streak: appStreak, onUpdateStreak, session }) {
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
          subtopicos: mod.subtopicos,
          type: "lesson",
        });
      });
      phases.push({
        id: `challenge-${area.slug}`,
        title: `Desafio Prático: ${area.title}`,
        areaTitle: area.title,
        areaSlug: area.slug,
        areaIcon: area.icon,
        type: "challenge",
      });
    });
    return phases;
  }, [catalog]);

  const [progress,setProgress]=useState({});
  const [xp,setXp]=useState(0);
  const [ready,setReady]=useState(false);
  const [syncError,setSyncError]=useState("");
  const [saving,setSaving]=useState(false);
  const [legacy,setLegacy]=useState(null);
  const [activePhase,setActivePhase]=useState(null);
  const [quizState,setQuizState]=useState(null);
  const [phaseResult,setPhaseResult]=useState(null);
  const [answerFeedback,setAnswerFeedback]=useState(null);
  const uid=session?.user?.id;
  useEffect(()=>{
    let alive=true;setReady(false);setProgress({});setXp(0);
    if(!uid)return;
    Promise.all([supabase.from("aura_training_progress").select("phase_slug,score,total").eq("user_id",uid),supabase.from("user_xp").select("total_xp").eq("user_id",uid).maybeSingle(),supabase.from("aura_legacy_imports").select("kind").eq("user_id",uid).eq("kind","training").maybeSingle()]).then(([{data,error},xpResult,legacyResult])=>{
      if(!alive)return;
      if(error){setSyncError("Não foi possível carregar a trilha. Reabra a página para tentar novamente.");return;}
      const entries=Object.fromEntries((data||[]).map(r=>[r.phase_slug,{completed:true,score:r.score,total:r.total}]));
      setProgress(entries);setXp(xpResult.data?.total_xp||0);setReady(true);
      if(!legacyResult.data&&!legacyResult.error){try{const old=JSON.parse(localStorage.getItem("treino_progress")||"{}");if(Object.keys(old).length)setLegacy(old);}catch{}}
    });
    return ()=>{alive=false;};
  },[uid]);

  const importLegacy=async()=>{if(!legacy||!confirm("Confirma que o histórico deste navegador pertence à sua conta? Não serão adicionados pontos extras ao ranking."))return;setSaving(true);const {error}=await supabase.rpc("aura_import_training",{_legacy:legacy});setSaving(false);if(error){setSyncError("Não foi possível importar o histórico.");return;}setLegacy(null);const {data}=await supabase.from("aura_training_progress").select("phase_slug,score,total").eq("user_id",uid);if(data)setProgress(Object.fromEntries(data.map(r=>[r.phase_slug,{completed:true,score:r.score,total:r.total}])));};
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
    const shuffled = allQ.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  };

  const savePhase=async(result)=>{
    if(saving||!activePhase)return;
    setSaving(true);setSyncError("");
    try{
      const {data,error}=await supabase.rpc("aura_record_training",{_phase:activePhase.id,_score:result.score,_total:result.total});
      if(error)throw error;
      setProgress(prev=>({...prev,[activePhase.id]:{completed:true,score:result.score,total:result.total}}));
      if(data)setXp(v=>v+50);
      setPhaseResult({...result,xpEarned:data?50:0});onUpdateStreak?.();
      setAnswerFeedback(null);
    }catch{
      setSyncError("Não foi possível salvar o treino. Tente novamente.");
      setPhaseResult({...result,xpEarned:0,pending:true});
      setAnswerFeedback(null);
    }finally{setSaving(false);}
  };
  const answerQuestion=optIdx=>{
    if(answerFeedback||saving)return;
    const q=quizState.questions[quizState.current];const correct=optIdx===q.c;
    const newScore=quizState.score+(correct?1:0);const newAnswers=[...quizState.answers,optIdx];
    setAnswerFeedback({correct,exp:q.exp,selected:optIdx,correctIdx:q.c});
    setTimeout(()=>{
      const next=quizState.current+1;
      if(next>=quizState.questions.length)savePhase({score:newScore,total:quizState.questions.length});
      else{setQuizState(prev=>({...prev,current:next,answers:newAnswers,score:newScore}));setAnswerFeedback(null);}
    },1500);
  };

  const closePhase = () => {
    setActivePhase(null);
    setQuizState(null);
    setPhaseResult(null);
    setAnswerFeedback(null);
  };

  if(!ready)return <main role="status" style={{padding:32,textAlign:"center"}}>{syncError||"Carregando sua trilha..."}</main>;
  // ─── QUIZ VIEW ───
  if (activePhase && quizState && !phaseResult) {
    const q = quizState.questions[quizState.current];
    const progressPct = ((quizState.current) / quizState.questions.length) * 100;
    return (
      <div style={{
        minHeight: "100vh",
        background: BG,
        backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)",
        backgroundSize: "26px 26px",
        padding: "0 20px 60px",
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        <div style={{ maxWidth: 660, margin: "0 auto", paddingTop: 24 }}>
          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <button
              onClick={closePhase}
              style={{
                background: "#FFFFFF",
                border: `2px solid ${INK}`,
                boxShadow: `2px 2px 0px ${INK}`,
                borderRadius: 10,
                width: 42,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: INK,
                transition: "all .15s ease"
              }}
            >
              <ChevronLeft size={22} strokeWidth={2.5} />
            </button>
            <div style={{
              flex: 1,
              height: 14,
              borderRadius: 99,
              background: "#E5E7EB",
              border: `2px solid ${INK}`,
              boxShadow: `2px 2px 0px ${INK}`,
              overflow: "hidden"
            }}>
              <div style={{
                height: "100%",
                width: `${progressPct}%`,
                background: ACCENT,
                transition: "width 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
              }} />
            </div>
            <span style={{
              fontSize: 13,
              color: INK,
              fontWeight: 900,
              minWidth: 44,
              textAlign: "right",
              fontFamily: "ui-monospace, monospace"
            }}>
              {quizState.current + 1}/{quizState.questions.length}
            </span>
          </div>

          {/* Phase Title Badge */}
          <div style={{ marginBottom: 24, textAlign: "center" }}>
            <span style={{
              display: "inline-block",
              background: "#FEF08A",
              border: `2px solid ${INK}`,
              boxShadow: `2px 2px 0px ${INK}`,
              borderRadius: 999,
              padding: "4px 14px",
              fontSize: 11,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: INK,
              marginBottom: 8
            }}>
              {activePhase.type === "challenge" ? "⭐ DESAFIO AURA" : activePhase.areaTitle}
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: INK, letterSpacing: "-0.02em", margin: 0 }}>
              {activePhase.title}
            </h2>
          </div>

          {/* Question Card */}
          <div style={{
            background: "#FFFFFF",
            border: `3px solid ${INK}`,
            boxShadow: `6px 6px 0px ${INK}`,
            borderRadius: 20,
            padding: "28px 24px",
            marginBottom: 20,
          }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: INK, lineHeight: 1.6, marginBottom: 24 }}>
              {q.q}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {q.ops.map((op, oi) => {
                let bg = "#FAF8F3";
                let borderColor = INK;
                let textColor = INK;
                let letterBg = "#FEF08A";
                let icon = null;

                if (answerFeedback) {
                  if (oi === answerFeedback.correctIdx) {
                    bg = "#D1FAE5";
                    letterBg = ACCENT;
                    textColor = "#065F46";
                    icon = <CheckCircle size={18} strokeWidth={2.5} color="#065F46" />;
                  } else if (oi === answerFeedback.selected && !answerFeedback.correct) {
                    bg = "#FEE2E2";
                    letterBg = "#FECACA";
                    textColor = "#991B1B";
                  }
                }

                return (
                  <button
                    key={oi}
                    onClick={() => answerQuestion(oi)}
                    disabled={!!answerFeedback}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: 14,
                      background: bg,
                      border: `2.5px solid ${borderColor}`,
                      boxShadow: `3px 3px 0px ${INK}`,
                      color: textColor,
                      fontSize: 14,
                      fontWeight: 700,
                      textAlign: "left",
                      cursor: answerFeedback ? "default" : "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.15s ease",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                    onMouseEnter={e => {
                      if (!answerFeedback) {
                        e.currentTarget.style.transform = "translate(-2px, -2px)";
                        e.currentTarget.style.boxShadow = `5px 5px 0px ${INK}`;
                      }
                    }}
                    onMouseLeave={e => {
                      if (!answerFeedback) {
                        e.currentTarget.style.transform = "translate(0, 0)";
                        e.currentTarget.style.boxShadow = `3px 3px 0px ${INK}`;
                      }
                    }}
                  >
                    <span style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      flexShrink: 0,
                      background: letterBg,
                      border: `2px solid ${INK}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 900,
                      color: INK,
                    }}>
                      {icon || String.fromCharCode(65 + oi)}
                    </span>
                    <span style={{ flex: 1 }}>{op}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Card */}
          {answerFeedback && (
            <div style={{
              padding: "18px 22px",
              borderRadius: 14,
              background: answerFeedback.correct ? "#D1FAE5" : "#FEE2E2",
              border: `2.5px solid ${INK}`,
              boxShadow: `4px 4px 0px ${INK}`,
              animation: "slideIn 0.25s ease",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                {answerFeedback.correct ? (
                  <>
                    <CheckCircle size={20} color="#065F46" strokeWidth={2.5} />
                    <span style={{ fontSize: 15, fontWeight: 900, color: "#065F46", textTransform: "uppercase" }}>
                      Resposta correta!
                    </span>
                  </>
                ) : (
                  <span style={{ fontSize: 15, fontWeight: 900, color: "#991B1B", textTransform: "uppercase" }}>
                    Ops, Resposta Incorreta
                  </span>
                )}
              </div>
              <p style={{ fontSize: 13, color: INK, lineHeight: 1.6, margin: 0, fontWeight: 600 }}>
                {answerFeedback.exp}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── PHASE RESULT VIEW ───
  if(phaseResult?.pending)return <main style={{maxWidth:500,margin:"40px auto",padding:24,textAlign:"center"}}><p role="alert">{syncError}</p><button className="aura-action aura-action--mint" disabled={saving} onClick={()=>savePhase(phaseResult)}>{saving?"Salvando...":"Tentar salvar novamente"}</button><button className="aura-action" disabled={saving} onClick={closePhase}>Voltar</button></main>;
  if (phaseResult) {
    return (
      <div style={{
        minHeight: "100vh",
        background: BG,
        backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)",
        backgroundSize: "26px 26px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        <div style={{
          maxWidth: 440,
          width: "100%",
          textAlign: "center",
          background: "#FFFFFF",
          border: `3px solid ${INK}`,
          borderRadius: 24,
          padding: "40px 32px",
          boxShadow: `8px 8px 0px ${INK}`,
          overflow: "hidden"
        }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            margin: "0 auto 20px",
            background: "#FEF08A",
            border: `3px solid ${INK}`,
            boxShadow: `4px 4px 0px ${INK}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Trophy size={40} color={INK} strokeWidth={2.5} />
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: INK, marginBottom: 8, letterSpacing: "-0.03em" }}>
            Fase Concluída!
          </h2>
          <p style={{ fontSize: 14, color: "#4B5563", marginBottom: 28, fontWeight: 600 }}>
            {activePhase?.title}
          </p>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 28,
            padding: 16,
            background: "#FAF8F3",
            border: `2px solid ${INK}`,
            boxShadow: `3px 3px 0px ${INK}`,
            borderRadius: 14,
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#059669" }}>
                {phaseResult.score}/{phaseResult.total}
              </div>
              <div style={{ fontSize: 11, color: INK, fontWeight: 800, textTransform: "uppercase" }}>Acertos</div>
            </div>
            <div style={{ textAlign: "center", borderLeft: `2px dashed ${INK}` }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#D97706" }}>
                +{phaseResult.xpEarned}
              </div>
              <div style={{ fontSize: 11, color: INK, fontWeight: 800, textTransform: "uppercase" }}>XP Ganho</div>
            </div>
          </div>

          <button
            onClick={closePhase}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: 14,
              background: ACCENT,
              border: `2.5px solid ${INK}`,
              boxShadow: `4px 4px 0px ${INK}`,
              color: INK,
              fontSize: 16,
              fontWeight: 900,
              cursor: "pointer",
              fontFamily: "inherit",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translate(-2px, -2px)";
              e.currentTarget.style.boxShadow = `6px 6px 0px ${INK}`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translate(0, 0)";
              e.currentTarget.style.boxShadow = `4px 4px 0px ${INK}`;
            }}
          >
            Continuar na Trilha →
          </button>
        </div>
      </div>
    );
  }

  // ─── TRAIL VIEW (main) ───
  const streakCount = appStreak?.count || 0;

  const groupedByArea = [];
  let currentGroup = null;
  trail.forEach((phase, idx) => {
    if (!currentGroup || currentGroup.areaSlug !== phase.areaSlug) {
      currentGroup = { areaSlug: phase.areaSlug, areaTitle: phase.areaTitle, phases: [] };
      groupedByArea.push(currentGroup);
    }
    currentGroup.phases.push({ ...phase, globalIdx: idx });
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: BG,
      backgroundImage: "radial-gradient(#111827 1.2px, transparent 1.2px)",
      backgroundSize: "26px 26px",
      padding: "0 20px 80px",
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      <div style={{ maxWidth: 540, margin: "0 auto", paddingTop: 28 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
          <button
            onClick={onHome}
            style={{
              background: "#FFFFFF",
              border: `2px solid ${INK}`,
              boxShadow: `3px 3px 0px ${INK}`,
              borderRadius: 12,
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: INK,
              transition: "all .15s ease"
            }}
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: INK, letterSpacing: "-0.03em", margin: 0 }}>
                Treino Diário
              </h1>
              <span style={{ background: ACCENT, border: `1.5px solid ${INK}`, padding: "2px 8px", borderRadius: 6, fontSize: 10, fontWeight: 900, color: INK }}>
                IFRN
              </span>
            </div>
            <p style={{ fontSize: 13, color: "#4B5563", margin: 0, fontWeight: 600 }}>Pratique questões e escale sua aprovação</p>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 36,
        }}>
          <div style={{
            padding: "16px 18px",
            borderRadius: 16,
            background: "#FEF08A",
            border: `2.5px solid ${INK}`,
            boxShadow: `4px 4px 0px ${INK}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            <Flame size={28} color="#EA580C" strokeWidth={2.5} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: INK }}>{streakCount} dias</div>
              <div style={{ fontSize: 11, color: "#78350F", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em" }}>Ofensiva Diária</div>
            </div>
          </div>

          <div style={{
            padding: "16px 18px",
            borderRadius: 16,
            background: "#D1FAE5",
            border: `2.5px solid ${INK}`,
            boxShadow: `4px 4px 0px ${INK}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            <Star size={28} color="#059669" strokeWidth={2.5} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: INK }}>{xp} XP</div>
              <div style={{ fontSize: 11, color: "#065F46", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em" }}>Pontos Totais</div>
            </div>
          </div>
        </div>

        {legacy && <div className="aura-panel" style={{padding:16,marginBottom:20}}><p style={{fontSize:13,marginBottom:10}}>Encontramos um histórico antigo neste navegador. Importe apenas se ele pertence à sua conta.</p><button className="aura-action aura-action--mint" disabled={saving} onClick={importLegacy}>Importar meu histórico</button></div>}
        {syncError && <p role="alert" style={{color:"#B91C1C"}}>{syncError}</p>}
        {/* Trail */}
        {groupedByArea.map((group, gi) => (
          <div key={group.areaSlug} style={{ marginBottom: 44 }}>
            {/* Area Header Card */}
            <div style={{
              padding: "16px 20px",
              borderRadius: 16,
              marginBottom: 24,
              background: "#FFFFFF",
              border: `2.5px solid ${INK}`,
              boxShadow: `5px 5px 0px ${INK}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}>
              <LessonAreaMark slug={group.areaSlug} />
              <div>
                <span style={{
                  background: "#FEF08A",
                  border: `1.5px solid ${INK}`,
                  padding: "1px 6px",
                  borderRadius: 6,
                  fontSize: 10,
                  fontWeight: 900,
                  color: INK,
                  textTransform: "uppercase"
                }}>
                  Módulo {gi + 1}
                </span>
                <p style={{ fontSize: 15, fontWeight: 900, color: INK, margin: "4px 0 0" }}>{group.areaTitle}</p>
              </div>
            </div>

            {/* Trail Phases */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              {group.phases.map((phase, pi) => {
                const unlocked = isUnlocked(phase.globalIdx);
                const completed = !!progress[phase.id]?.completed;
                const isChallenge = phase.type === "challenge";
                const score = progress[phase.id]?.score;
                const total = progress[phase.id]?.total;

                const offset = typeof window !== 'undefined' && window.innerWidth < 480
                  ? (pi % 2 === 0 ? -24 : 24)
                  : (pi % 2 === 0 ? -44 : 44);

                return (
                  <React.Fragment key={phase.id}>
                    {pi > 0 && (
                      <div style={{
                        width: 4,
                        height: 34,
                        background: INK,
                        borderRadius: 2,
                        marginBottom: 4,
                      }} />
                    )}
                    <button
                      onClick={() => startPhase(phase, phase.globalIdx)}
                      disabled={!unlocked}
                      style={{
                        position: "relative",
                        transform: `translateX(${offset}px)`,
                        width: isChallenge ? 74 : 64,
                        height: isChallenge ? 74 : 64,
                        borderRadius: "50%",
                        border: `3px solid ${INK}`,
                        boxShadow: completed || unlocked ? `4px 4px 0px ${INK}` : `2px 2px 0px #9CA3AF`,
                        background: completed
                          ? ACCENT
                          : unlocked
                            ? (isChallenge ? "#FEF08A" : "#FFFFFF")
                            : "#E5E7EB",
                        cursor: unlocked ? "pointer" : "not-allowed",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s ease",
                        fontFamily: "inherit",
                      }}
                      onMouseEnter={e => {
                        if (unlocked) {
                          e.currentTarget.style.transform = `translateX(${offset}px) translate(-2px, -2px)`;
                          e.currentTarget.style.boxShadow = `6px 6px 0px ${INK}`;
                        }
                      }}
                      onMouseLeave={e => {
                        if (unlocked) {
                          e.currentTarget.style.transform = `translateX(${offset}px) translate(0, 0)`;
                          e.currentTarget.style.boxShadow = `4px 4px 0px ${INK}`;
                        }
                      }}
                    >
                      {completed ? (
                        <CheckCircle size={isChallenge ? 32 : 28} color={INK} strokeWidth={2.8} />
                      ) : !unlocked ? (
                        <Lock size={20} color="#9CA3AF" strokeWidth={2.5} />
                      ) : isChallenge ? (
                        <Star size={28} color="#D97706" strokeWidth={2.5} />
                      ) : (
                        <Zap size={26} color={INK} strokeWidth={2.5} />
                      )}
                    </button>

                    {/* Label */}
                    <div style={{
                      transform: `translateX(${offset}px)`,
                      textAlign: "center",
                      marginTop: 8,
                      marginBottom: 6,
                      maxWidth: 180,
                    }}>
                      <p style={{
                        fontSize: 12,
                        fontWeight: 800,
                        margin: 0,
                        color: completed ? "#059669" : unlocked ? INK : "#9CA3AF",
                      }}>
                        {phase.title}
                      </p>
                      {completed && score !== undefined && (
                        <span style={{
                          display: "inline-block",
                          marginTop: 3,
                          fontSize: 10,
                          color: INK,
                          fontWeight: 900,
                          background: "#D1FAE5",
                          border: `1px solid ${INK}`,
                          padding: "1px 6px",
                          borderRadius: 4
                        }}>
                          {score}/{total} Acertos ✓
                        </span>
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
