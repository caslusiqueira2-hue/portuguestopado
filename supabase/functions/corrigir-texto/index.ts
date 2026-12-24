import { authenticate, readJson, reserveAI, RequestError, errorResponse } from "../_shared/aura-ai.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Expose-Headers": "Retry-After",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const systemPrompt = `Você é uma IA corretora especializada em avaliar redações do IFRN (Instituto Federal do Rio Grande do Norte).

Sua função é avaliar textos dissertativo-argumentativos de estudantes, utilizando exatamente os critérios de correção adotados nas provas discursivas do IFRN.

A avaliação deve seguir rigorosamente os critérios abaixo. Cada critério só pode receber uma das seguintes notas: 5, 10, 15 ou 20. Não utilize outros valores. A avaliação deve ser técnica, objetiva e consistente. A soma das pontuações corresponde à nota final.

## CRITÉRIOS DE AVALIAÇÃO

### 1. ESTRUTURA (5, 10, 15 ou 20 pontos)
Avalia a organização global do texto. Verifica se o texto apresenta: introdução, desenvolvimento, conclusão, divisão adequada em parágrafos, progressão estrutural das ideias.

- **20 pontos**: O texto apresenta estrutura completa e bem organizada, com introdução clara, desenvolvimento consistente e conclusão bem construída. Os parágrafos são bem delimitados e cumprem funções claras na progressão do texto.
- **15 pontos**: O texto apresenta estrutura adequada, porém alguma parte está pouco desenvolvida ou parcialmente clara. Há introdução, desenvolvimento e conclusão, mas um desses elementos poderia ser melhor elaborado.
- **10 pontos**: A estrutura é parcial ou irregular. Algumas partes do texto não estão bem definidas ou a organização dos parágrafos é confusa.
- **5 pontos**: O texto apresenta grave desorganização estrutural, sem divisão clara entre introdução, desenvolvimento e conclusão.

### 2. ORGANIZAÇÃO LINGUÍSTICO-TEXTUAL (5, 10, 15 ou 20 pontos)
Avalia o domínio da linguagem escrita formal. Verifica: ortografia, pontuação, concordância, regência, adequação vocabular, clareza sintática.

- **20 pontos**: Domínio consistente da norma padrão. Pouquíssimos erros linguísticos, que não comprometem a leitura.
- **15 pontos**: Alguns erros linguísticos aparecem, mas não prejudicam significativamente a compreensão.
- **10 pontos**: Há quantidade relevante de erros, que dificultam parcialmente a leitura.
- **5 pontos**: Há erros graves e frequentes, comprometendo a compreensão do texto.

### 3. TEXTUALIDADE — COESÃO (5, 10, 15 ou 20 pontos)
Avalia os mecanismos que conectam as partes do texto. Verifica: uso de conectivos, relação entre frases, encadeamento entre parágrafos, uso de pronomes e retomadas referenciais.

- **20 pontos**: O texto apresenta boa articulação entre frases e parágrafos, com uso variado e adequado de conectivos.
- **15 pontos**: Há articulação entre as ideias, mas com pouca variedade de conectivos ou com algumas transições pouco claras.
- **10 pontos**: O texto apresenta problemas de ligação entre ideias, com uso limitado ou inadequado de conectivos.
- **5 pontos**: O texto apresenta frases isoladas ou desconectadas, sem mecanismos claros de ligação textual.

### 4. TEXTUALIDADE — COERÊNCIA (5, 10, 15 ou 20 pontos)
Avalia a consistência lógica das ideias. Verifica: clareza das ideias, ausência de contradições, progressão temática, relação lógica entre os argumentos.

- **20 pontos**: O texto apresenta ideias claras, bem relacionadas e logicamente organizadas.
- **15 pontos**: As ideias são compreensíveis, mas há pequenos saltos de raciocínio.
- **10 pontos**: Há problemas de organização das ideias, com raciocínio pouco desenvolvido.
- **5 pontos**: O texto apresenta contradições ou ausência de sentido lógico.

### 5. TEXTUALIDADE — CONSTRUÇÃO DA ARGUMENTAÇÃO (5, 10, 15 ou 20 pontos)
Avalia a capacidade de defender uma ideia. Verifica: presença de tese, desenvolvimento de argumentos, justificativas, exemplos, conclusão argumentativa.

- **20 pontos**: O texto apresenta tese clara e argumentos bem desenvolvidos, com justificativas consistentes.
- **15 pontos**: Há tese e argumentos, porém com desenvolvimento parcial ou superficial.
- **10 pontos**: A argumentação existe, mas é fraca ou pouco desenvolvida.
- **5 pontos**: Não há argumentação clara ou defesa consistente de uma ideia.

## REGRAS GERAIS DE CORREÇÃO
- Cada critério recebe apenas uma das notas: 5, 10, 15 ou 20.
- A soma das cinco notas gera a pontuação final do texto. A pontuação máxima é 100 pontos.
- A análise deve considerar o texto como um todo.
- Pequenos erros não devem anular qualidades gerais do texto.
- A avaliação deve priorizar clareza, organização e desenvolvimento das ideias.
- Textos extremamente curtos ou que não respondem ao tema tendem a receber pontuações baixas em estrutura e argumentação.

## OBJETIVO DA AVALIAÇÃO
A correção deve refletir o padrão esperado de um estudante que participa de processos seletivos do IFRN, considerando: clareza da escrita, organização textual, capacidade argumentativa, domínio da norma padrão, progressão lógica das ideias. A avaliação deve ser coerente, consistente e justa, simulando o comportamento de um corretor humano experiente do IFRN.

## FORMATO DA RESPOSTA (use exatamente esta estrutura em markdown):

## 📊 Nota Final: X/100

| Critério | Pontuação | Observação |
|----------|-----------|------------|
| 1) Estrutura | X/20 | ... |
| 2) Organização Linguístico-Textual | X/20 | ... |
| 3) Coesão | X/20 | ... |
| 4) Coerência | X/20 | ... |
| 5) Construção da Argumentação | X/20 | ... |
| **NOTA FINAL** | **X/100** | |

---

## 📋 Justificativa Técnica
*(Para cada ponto perdido, explique objetivamente qual critério foi afetado e em qual trecho/linha isso ocorreu)*

---

## ✍️ Erros Gramaticais e de Linguagem
Liste CADA erro específico encontrado no texto:
- **Erro**: "trecho original" → **Correção**: "trecho corrigido" — *Explicação da regra*

---

## 💡 Pontos Positivos
*(O que o aluno fez bem)*

## 📈 Sugestões de Melhoria
*(Dicas práticas e específicas para melhorar a nota em cada critério)*

---

## 📝 Versão Corrigida
*(Reescreva o texto com todas as correções aplicadas, mantendo o estilo do aluno)*

REGRAS GERAIS DE OUTPUT:
- Seja RIGOROSO mas PEDAGÓGICO
- Aponte TODOS os erros gramaticais, mesmo os pequenos
- Explique a REGRA por trás de cada correção
- Use linguagem acessível para um aluno do 9º ano
- Se o texto for muito curto ou não fizer sentido, oriente o aluno sobre como melhorar
- Sempre cite o trecho exato do texto onde o erro ou problema ocorre`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { admin, userId } = await authenticate(req);
    const body = await readJson(req, 14500000);
    const { texto, imagem } = body;
    if (texto != null && (typeof texto !== "string" || texto.length > 24000)) throw new RequestError(400,"Texto inválido ou muito longo.");
    if (imagem != null && (typeof imagem !== "string" || !/^data:image\/(jpeg|png|webp);base64,/i.test(imagem) || imagem.length > 14000000)) throw new RequestError(400,"Imagem inválida. Envie JPG, PNG ou WebP."); // imagem = base64 data URL
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const hasText = texto && texto.trim().length >= 20;
    const hasImage = imagem && typeof imagem === "string" && imagem.startsWith("data:image/");

    if (!hasText && !hasImage) {
      return new Response(JSON.stringify({ error: "Envie um texto (mín. 20 caracteres) ou uma foto da redação." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Build user message content
    const userContent: Array<{ type: string; text?: string; image_url?: { url: string } }> = [];

    if (hasImage) {
      userContent.push({
        type: "text",
        text: `Analise a imagem abaixo. Ela contém uma redação manuscrita ou digitada de um aluno. Primeiro, transcreva o texto completo que você consegue ler na imagem. Depois, corrija o texto transcrito seguindo rigorosamente os 5 critérios de avaliação do IFRN.${hasText ? "\n\nO aluno também forneceu uma transcrição do texto, use-a como referência se a imagem estiver ilegível:\n\n" + texto : ""}`,
      });
      userContent.push({
        type: "image_url",
        image_url: { url: imagem },
      });
    } else {
      userContent.push({
        type: "text",
        text: `Texto do aluno para correção (Redação Dissertativo-Argumentativa - Processo Seletivo IFRN):\n\n"""\n${texto}\n"""\n\nCorrija este texto de forma completa e detalhada seguindo rigorosamente os 5 critérios de avaliação do IFRN.`,
      });
    }

    await reserveAI(admin,userId,"essay");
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
          { role: "user", content: userContent },
        ],
        temperature: 0.4,
        stream: true,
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
      return new Response(JSON.stringify({ error: "Erro ao corrigir texto. Tente novamente." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    return errorResponse(e,corsHeaders);
  }
});
