import { authenticate, readJson, reserveAI, RequestError, errorResponse } from "../_shared/aura-ai.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers": "Retry-After",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const systemPrompt = `Você é um assistente especialista em planejamento de estudos para estudantes brasileiros, especialmente para quem está se preparando para o processo seletivo do IFRN (Instituto Federal do Rio Grande do Norte).

Sua função é gerar uma rotina de estudos semanal personalizada, estratégica e realista.

## FERRAMENTAS DA PLATAFORMA PORTUGUÊS TOPADO
A plataforma oferece as seguintes ferramentas que DEVEM ser integradas à rotina:
- **Aulas Topadas** — aulas de Gramática (fonologia, classes de palavras, formação de palavras, sintaxe, crase e pontuação)
- **Interpretação e Análise de Textos** — aulas de compreensão textual, gêneros, tipologia, variação linguística, coesão e coerência
- **Trilha da Aprovação** — exercícios diários gamificados
- **Simulado IA** — questões no estilo FUNCERN/IFRN geradas por IA
- **Corretor Topado** — corretor de redações com IA (padrão IFRN)
- **Foco Lendário** — timer Pomodoro integrado

Sempre que a rotina incluir Português, recomende atividades ESPECÍFICAS da plataforma.

## REGRAS DE GERAÇÃO

1. Distribua matérias ao longo da semana equilibradamente
2. Priorize matérias: mais difíceis > urgentes para prova > essenciais para IFRN
3. Sessões de 25-50 minutos com pausas de 5-10 minutos entre elas
4. Alterne matérias para reduzir fadiga cognitiva
5. Não sobrecarregue um único dia
6. Se o objetivo for IFRN, estruture em 3 pilares: Conteúdo, Prática, Revisão
7. Inclua dias mais leves para descanso e revisão
8. Considere o período preferido do aluno
9. Para modo simples: menos blocos, linguagem simples
10. Para modo avançado: divida em teoria, exercícios, revisão, simulados

IMPORTANTE: Gere slots APENAS para os dias que o aluno marcou como disponíveis. Dias não disponíveis devem ter slots vazios ou ser omitidos.
Sempre use horários realistas baseados na rotina informada pelo aluno.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { admin, userId } = await authenticate(req);
    const body = await readJson(req, 50000);
    const { studentData, mode } = body;
    if (!studentData || typeof studentData!=="object" || Array.isArray(studentData) || (studentData.subjects && (!Array.isArray(studentData.subjects)||studentData.subjects.length>20)) || (studentData.availableDays && (!Array.isArray(studentData.availableDays)||studentData.availableDays.length>7))) throw new RequestError(400,"Dados de rotina inválidos.");
    if (studentData.goal!=null && typeof studentData.goal!=="string") throw new RequestError(400,"Objetivo inválido.");

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    if (!studentData) {
      return new Response(JSON.stringify({ error: "Dados do estudante são obrigatórios." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const dayMap: Record<string, string> = {
      seg: "Segunda-feira", ter: "Terça-feira", qua: "Quarta-feira",
      qui: "Quinta-feira", sex: "Sexta-feira", sab: "Sábado", dom: "Domingo",
    };
    const availableDayNames = (studentData.availableDays || ["seg", "ter", "qua", "qui", "sex"])
      .map((d: string) => dayMap[d] || d);

    const userPrompt = `Gere uma rotina de estudos semanal para o seguinte estudante:

**Nome**: ${studentData.name || "Estudante"}
**Série**: ${studentData.grade || "Não informado"}
**Objetivo**: ${studentData.goal || "Melhorar notas"}

**Rotina Diária**:
- Acorda: ${studentData.wakeTime || "06:00"}
- Dorme: ${studentData.sleepTime || "22:00"}
- Horário da escola: ${studentData.schoolHours || "07:00 às 12:00"}
- Tempo de deslocamento: ${studentData.commuteTime || "30 min"}
- Atividades fixas: ${studentData.fixedActivities || "Nenhuma"}

**Disponibilidade**:
- Horas por dia para estudar: ${studentData.hoursPerDay || "2"}
- Dias disponíveis: ${availableDayNames.join(", ")}

**Matérias**:
${(studentData.subjects || []).map((s: any) => `- ${s.name} (Dificuldade: ${s.difficulty}, Urgência: ${s.urgency})`).join("\n") || "- Português (Dificuldade: média, Urgência: normal)"}

**Preferências**:
- Período preferido: ${studentData.preferredPeriod || "tarde"}
- Duração das sessões: ${studentData.sessionLength || "média"}
- Pausas frequentes: ${studentData.frequentBreaks ? "Sim" : "Não"}

**Modo**: ${mode === "simple" ? "Simples (linguagem mais acessível, menos blocos)" : "Avançado (dividir em teoria, exercícios, revisão, simulados)"}

${studentData.goal?.toLowerCase().includes("ifrn") ? "IMPORTANTE: O aluno está se preparando para o IFRN. Estruture a rotina com foco em: Conteúdo → Prática → Revisão." : ""}

Gere a rotina usando a função generate_study_routine. Preencha TODOS os dias disponíveis com slots de estudo.`;

    await reserveAI(admin,userId,"routine");
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      signal: AbortSignal.timeout(90000),
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.5,
        tools: [
          {
            type: "function",
            function: {
              name: "generate_study_routine",
              description: "Retorna a rotina de estudos semanal completa em formato estruturado.",
              parameters: {
                type: "object",
                properties: {
                  summary: {
                    type: "object",
                    properties: {
                      weeklyHours: { type: "string", description: "Total de horas semanais de estudo" },
                      prioritizedSubjects: { type: "string", description: "Matérias priorizadas" },
                      mainStrategy: { type: "string", description: "Estratégia principal em uma frase" },
                    },
                    required: ["weeklyHours", "prioritizedSubjects", "mainStrategy"],
                    additionalProperties: false,
                  },
                  days: {
                    type: "array",
                    description: "Array de dias da semana com slots de estudo",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string", description: "Nome do dia, ex: Segunda-feira" },
                        slots: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              startTime: { type: "string", description: "Horário de início, ex: 14:00" },
                              endTime: { type: "string", description: "Horário de fim, ex: 14:40" },
                              activity: { type: "string", description: "Descrição curta da atividade" },
                              type: { type: "string", enum: ["Teoria", "Prática", "Revisão", "Simulado", "Pausa", "Descanso"], description: "Tipo da atividade" },
                              tool: { type: "string", description: "Ferramenta da plataforma ou 'Externo' ou '-'" },
                              isBreak: { type: "boolean", description: "Se é uma pausa" },
                            },
                            required: ["startTime", "endTime", "activity", "type", "tool", "isBreak"],
                            additionalProperties: false,
                          },
                        },
                      },
                      required: ["name", "slots"],
                      additionalProperties: false,
                    },
                  },
                  tips: {
                    type: "array",
                    description: "4-6 dicas personalizadas para o aluno",
                    items: { type: "string" },
                  },
                  weeklyStrategy: {
                    type: "string",
                    description: "Texto curto explicando a lógica da distribuição semanal",
                  },
                },
                required: ["summary", "days", "tips", "weeklyStrategy"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "generate_study_routine" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Limite de requisições excedido. Tente novamente em alguns segundos." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Créditos insuficientes." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", response.status);
      return new Response(JSON.stringify({ error: "Erro ao gerar rotina. Tente novamente." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    
    if (!toolCall || toolCall.function.name !== "generate_study_routine") {
      console.error("Unexpected AI response");
      return new Response(JSON.stringify({ error: "Formato de resposta inesperado da IA." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let routine;
    try {
      routine = JSON.parse(toolCall.function.arguments);
    } catch (e) {
      console.error("Invalid AI tool arguments");
      return new Response(JSON.stringify({ error: "Erro ao processar a rotina gerada." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ routine }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return errorResponse(e,corsHeaders);
  }
});
