# AURA — Segurança e escalabilidade

Esta atualização mantém o checkout e os webhooks de pagamento intactos. A Vercel publica apenas o frontend; **não publica as Edge Functions nem aplica as migrações do Supabase**.

## Publicação coordenada (não publicar apenas o frontend)

1. Inspecionar projeto e ambiente de produção, planos, migrações existentes, RLS e permissões reais. Confirmar backups/restauração e SMTP personalizado, e URLs permitidas do Auth em ambos os domínios Vercel.
2. Aplicar a migração `20261224153000_aura_security_scale.sql` em ambiente de teste. Revisar o catálogo e o nível de XP, confirmar que contas e progresso foram preservados e que somente XP/nível foram zerados. Testar as RPCs com perfis aluno, básico, completo, administrador, usuário anônimo e conta inativa.
3. Publicar no ambiente de teste as funções `corrigir-texto`, `generate-questions`, `generate-routine`, `recover-access` (desativada). Incluir `_shared/aura-ai.ts`, manter a validação explícita de sessão pelo Supabase Auth e os segredos exclusivamente no backend.
4. Validar a versão de preview do frontend com o banco de teste: login, recuperação por e-mail, XP, conclusão de aula, simulado repetido, trilha, Pomodoro, flashcards em dois dispositivos e paginação do administrador. Verificar as regras e a carga com contas de teste; não usar os dados dos alunos reais.
5. Coordenar a publicação das funções e migração na produção e do frontend na Vercel em uma janela curta. A migração remove as permissões antigas de XP, progresso e outros recursos; manter frontend e backend da mesma versão. Confirmar que o link de recuperação funciona antes de desativar o endpoint antigo. Se houver falha, não reabrir a atribuição arbitrária de XP nem a recuperação insegura.
6. Consultar métricas e logs, validar o ranking e os fluxos de estudo. Realizar teste controlado de 50 requisições de IA (ambiente de teste) antes de prometer capacidade.

## Decisões
- 5 correções de redação, 10 gerações de simulados e 3 rotinas por dia/aluno, com um teto inicial compartilhado de 30 chamadas por minuto; limites configuráveis no banco. São limites iniciais de proteção, não quotas confirmadas do fornecedor. A tentativa de uso é contabilizada antes da chamada; falhas externas podem contar. A interface tenta novamente uma vez em caso de capacidade local, sem fila durável.
- XP atribuído pelo servidor, eventos únicos por fase/aula/simulado/sessão. Por autorização do proprietário, XP e nível históricos dos alunos serão zerados uma única vez (contas administrativas ficam intactas); contadores de atividades e progressos permanecem, com cópia de segurança restrita da pontuação anterior. Respostas de simulados avaliadas a partir da chave persistida. Conteúdos de treino pedagógico continuam visíveis ao usuário: não é um sistema de prova supervisionada.
- O histórico legado local não tem identificador de conta: alunos podem importar explicitamente cartões, trilha e minutos de foco. Importação não concede XP adicional. O relógio ativo é mantido na sessão aberta; resultados completos sincronizam.
- Senha temporária via recuperação desativada; fluxo inicial de cadastro e pagamento deve ser tratado separadamente (incluindo senhas criadas no webhook). 
- Paginação de 25 registros (busca de aluno no servidor; busca por nome ou UUID completo); totais calculados no banco. Aba de pagamentos permanece somente leitura.
- O uso do projeto, plano, disponibilidade, SMTP e limites reais de produção não são inferíveis apenas pelo GitHub. A validação automatizada usa exclusivamente um banco temporário do GitHub Actions, sem credenciais ou acesso à produção.
