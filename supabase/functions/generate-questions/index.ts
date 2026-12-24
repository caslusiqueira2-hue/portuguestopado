import { authenticate, readJson, reserveAI, RequestError, errorResponse } from "../_shared/aura-ai.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers": "Retry-After",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Each topic has its own focused prompt instructions so the AI doesn't mix them up
const topicPrompts: Record<string, { name: string; instructions: string }> = {
  interpretacao: {
    name: "Interpretação e Análise de Textos",
    instructions: `FOCO EXCLUSIVO: Interpretação e Compreensão de Textos.

TODAS as questões devem avaliar a capacidade de LEITURA do aluno. NÃO faça questões de gramática, sintaxe, classes de palavras ou pontuação.

Tipos de questão que você DEVE gerar:
- Identificar a ideia central / tese do texto
- Identificar informações explícitas (compreensão literal)
- Fazer inferências a partir de pistas do texto (interpretação)
- Identificar a intenção comunicativa do autor
- Reconhecer o ponto de vista defendido no texto
- Identificar o público-alvo do texto
- Distinguir fato de opinião
- Reconhecer o gênero textual e suas características
- Estabelecer relações entre textos (intertextualidade)
- Identificar ironia, humor ou crítica implícita

REGRAS:
- A resposta correta NUNCA deve ser uma cópia literal do texto; deve ser uma paráfrase ou conclusão lógica
- Os distratores devem extrapolar o texto ou limitar seu sentido a um detalhe
- O enunciado deve usar verbos como: "infere-se", "depreende-se", "o autor defende que", "a finalidade do texto é", "o título sugere que"`,
  },
  fonologia: {
    name: "Fonologia",
    instructions: `FOCO EXCLUSIVO: Fonologia e Acentuação.

TODAS as questões devem ser sobre fonemas, letras, sílabas e acentuação. NÃO faça questões de interpretação, sintaxe ou classes de palavras.

Tipos de questão que você DEVE gerar:
- Contagem de fonemas vs letras em palavras do texto
- Identificação de encontros vocálicos (ditongo, tritongo, hiato)
- Identificação de encontros consonantais e dígrafos
- Classificação de palavras quanto à sílaba tônica (oxítona, paroxítona, proparoxítona)
- Regras de acentuação gráfica aplicadas a palavras do texto
- Separação silábica
- Diferença entre letra e fonema em contexto

REGRA: Sempre extraia as palavras analisadas do texto-base fornecido.`,
  },
  classes: {
    name: "Classes de Palavras",
    instructions: `FOCO EXCLUSIVO: Classes de Palavras (Morfologia).

TODAS as questões devem ser sobre classificação e função de palavras. NÃO faça questões de interpretação pura ou sintaxe de orações.

Tipos de questão que você DEVE gerar:
- Identificar a classe gramatical de uma palavra DESTACADA no texto, considerando o CONTEXTO
- Reconhecer mudança de classe gramatical conforme o uso (ex: "o jantar" = substantivo vs "jantar cedo" = verbo)
- Identificar o valor semântico de pronomes no texto (anáfora, dêixis)
- Reconhecer o papel de conjunções e preposições na construção de sentido
- Flexão verbal: tempo, modo e sua contribuição para o sentido do texto
- Identificar advérbios e seu papel argumentativo

REGRA: Sempre contextualize no texto. Nunca pergunte "Qual a classe de X?" isoladamente. Use: "No trecho '...', a palavra destacada funciona como..."`,
  },
  formacao: {
    name: "Formação de Palavras",
    instructions: `FOCO EXCLUSIVO: Formação de Palavras (Morfologia).

TODAS as questões devem ser sobre processos de formação de palavras. NÃO faça questões de interpretação, sintaxe ou pontuação.

Tipos de questão que você DEVE gerar:
- Identificar o processo de formação (derivação prefixal, sufixal, parassintética, regressiva; composição por justaposição ou aglutinação)
- Identificar radicais, prefixos e sufixos e seus significados
- Relacionar palavras da mesma família no texto
- Neologismos e estrangeirismos encontrados no texto
- Efeito de sentido produzido pela formação de uma palavra no contexto

REGRA: Sempre use palavras que apareçam no texto-base.`,
  },
  sintaxe: {
    name: "Sintaxe",
    instructions: `FOCO EXCLUSIVO: Sintaxe (análise de orações e períodos).

TODAS as questões devem ser sobre relações sintáticas. NÃO faça questões de interpretação de texto pura ou fonologia.

Tipos de questão que você DEVE gerar:
- Identificar a relação lógico-semântica entre orações (causa, consequência, oposição, condição, concessão, finalidade)
- Identificar conectivos e seu valor semântico no período
- Substituir conectivos por outros de mesmo valor sem prejuízo de sentido
- Identificar funções sintáticas (sujeito, objeto, adjunto) de termos destacados no texto
- Concordância verbal e nominal em contexto
- Regência verbal e nominal
- Colocação pronominal

REGRA: NÃO peça apenas para "nomear" a oração. Pergunte qual RELAÇÃO se estabelece entre os trechos. Use modelos como: "A relação entre o trecho [A] e o trecho [B] é de..."`,
  },
  ortografia: {
    name: "Ortografia e Pontuação",
    instructions: `FOCO EXCLUSIVO: Ortografia e Pontuação.

TODAS as questões devem ser sobre escrita correta e uso de sinais de pontuação. NÃO faça questões de interpretação pura ou sintaxe de orações.

Tipos de questão que você DEVE gerar:
- Uso da crase (quando usar e quando não usar, com justificativa)
- Função da vírgula no trecho (isolar adjunto, aposto, vocativo, oração explicativa)
- Função dos dois-pontos (introduzir explicação, enumeração, citação)
- Uso de aspas (citação, ironia, destaque)
- Emprego de por que / porque / porquê / por quê
- Ortografia: palavras com s/z, x/ch, g/j, ss/ç
- Uso do hífen em palavras compostas

REGRA: Sempre contextualize no texto. Use: "No trecho '...', a vírgula foi empregada para..."`,
  },
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { admin, userId } = await authenticate(req);
    const body = await readJson(req, 16000);
    const { topic, topics, quantity } = body;
    const topicList: string[] = [...new Set((Array.isArray(topics) ? topics : (typeof topic==="string" ? [topic] : [])).filter((t: unknown): t is string=>typeof t==="string" && Object.hasOwn(topicPrompts,t)))].slice(0,12);
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const count = Math.min(Math.max(Math.floor(Number(quantity)) || 5, 3), 15);

    // Build topic-specific instructions ONLY for requested topics
    const requestedTopics = topicList
      .map(t => topicPrompts[t])
      .filter(Boolean);

    if (requestedTopics.length === 0) {
      return new Response(JSON.stringify({ error: "Nenhum tema válido selecionado." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const topicInstructions = requestedTopics
      .map(t => `### TEMA: ${t.name}\n${t.instructions}`)
      .join("\n\n---\n\n");

    const topicNamesList = requestedTopics.map(t => t.name).join(", ");

    const systemPrompt = `Você é um elaborador de questões da banca FUNCERN para o IFRN, criando itens para alunos do 9º ano.

REGRAS GERAIS:
- 4 alternativas (A, B, C, D), apenas UMA correta
- Cada questão OBRIGATORIAMENTE tem um texto-base (notícia, crônica, artigo, charge descrita)
- Textos-base com 5-15 linhas, temas atuais (educação, tecnologia, meio ambiente, cidadania)
- Inclua fonte fictícia realista (ex: "Adaptado de G1, 2024")
- Distratores sofisticados (extrapolação, limitação de sentido, troca de relações lógicas)
- Explicação pedagógica detalhada para cada questão

REGRA SOBRE ENUNCIADOS (MUITO IMPORTANTE):
Os enunciados devem ser ELABORADOS e no estilo formal da banca FUNCERN. NÃO use enunciados curtos e genéricos como "O que o texto diz?" ou "Qual a resposta correta?".

Siga estes padrões de enunciado:
- Cite SEMPRE um trecho específico do texto-base entre aspas no enunciado. Ex: "No fragmento 'a educação transforma realidades', o autor utiliza essa afirmação para..."
- Use construções formais como:
  • "Considerando a leitura do texto, é correto afirmar que..."
  • "No fragmento '[trecho do texto]', a expressão destacada contribui para..."
  • "A partir da leitura do texto, infere-se que o posicionamento do autor..."
  • "Releia o trecho: '[citação]'. Nesse contexto, o termo destacado..."
  • "Ao analisar o fragmento '[trecho]', percebe-se que o recurso linguístico empregado..."
  • "Com base nas informações do texto, é INCORRETO afirmar que..."
  • "O trecho '[citação]' revela que o autor, ao construir sua argumentação..."
- Os enunciados devem ter no MÍNIMO 2 linhas de texto
- Contextualize o que está sendo perguntado — não seja vago
- Varie os verbos: "infere-se", "depreende-se", "é correto afirmar", "pode-se concluir", "o autor sugere", "a finalidade comunicativa"

REGRA CRÍTICA DE TEMA:
Você SOMENTE deve gerar questões dos temas listados abaixo.
NÃO misture temas. Se o tema é "Interpretação", NÃO faça questões de gramática.
Se o tema é "Sintaxe", NÃO faça questões de interpretação pura.
Cada questão deve pertencer CLARAMENTE a um dos temas solicitados.

${topicInstructions}

IMPORTANTE: Retorne APENAS JSON válido, sem markdown, sem backticks.`;

    const userPrompt = `Gere exatamente ${count} questões sobre: ${topicNamesList}.
${requestedTopics.length > 1 ? `Distribua de forma equilibrada entre os ${requestedTopics.length} temas.` : `TODAS as ${count} questões devem ser de ${topicNamesList}. NÃO gere questões de outros temas.`}

JSON esperado:
{
  "questions": [
    {
      "id": 1,
      "topic": "${topicList[0]}",
      "texto_base": "Texto obrigatório aqui",
      "enunciado": "Pergunta contextualizada no texto",
      "alternativas": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correta": 0,
      "explicacao": "Explicação pedagógica"
    }
  ]
}

Campo "topic": use EXATAMENTE um destes slugs: ${topicList.join(", ")}
Campo "correta": índice 0-3 da alternativa correta.`;

    await reserveAI(admin,userId,"quiz");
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
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Limite de requisições excedido. Tente novamente em alguns segundos." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Créditos insuficientes para gerar questões." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", response.status);
      return new Response(JSON.stringify({ error: "Erro ao gerar questões. Tente novamente." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    let questions;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (e) {
      console.error("Invalid AI response");
      return new Response(JSON.stringify({ error: "Erro ao processar questões. Tente novamente." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validate and force-correct topic slugs
    if (questions.questions) {
      const validSlugs = new Set(topicList);
      questions.questions = questions.questions.map((q: any, i: number) => ({
        ...q,
        topic: validSlugs.has(q.topic) ? q.topic : topicList[i % topicList.length],
      }));
    }

    if (!Array.isArray(questions.questions)) throw new RequestError(502,"A IA retornou questões inválidas. Tente novamente.");
    questions.questions=questions.questions.filter((q:any)=>q && typeof q.enunciado==="string" && Array.isArray(q.alternativas) && q.alternativas.length===4 && q.alternativas.every((v:unknown)=>typeof v==="string") && Number.isInteger(q.correta) && q.correta>=0 && q.correta<4).slice(0,count);
    if (questions.questions.length<3) throw new RequestError(502,"A IA retornou poucas questões válidas. Tente novamente.");
    const {data:attempt,error:attemptError}=await admin.from("aura_quiz_attempts").insert({user_id:userId,questions:questions.questions.map((q:any)=>({topic:q.topic,correta:q.correta}))}).select("id").single();
    if (attemptError || !attempt) throw new RequestError(503,"Não foi possível registrar o simulado. Tente novamente.");
    questions.attemptId=attempt.id;
    return new Response(JSON.stringify(questions), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return errorResponse(e,corsHeaders);
  }
});
