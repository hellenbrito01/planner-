# Integração segura do Hellen Planner com ChatGPT

## Estado atual confirmado no repositório

- Frontend em HTML/CSS/JavaScript puro.
- `app.js` sincroniza o objeto agregado `data` na tabela `public.planner_data` por meio do Supabase JS.
- O registro usa `user_id` igual ao ID do usuário autenticado e a interface possui login Supabase.
- `supabase.js` contém a URL do projeto e uma publishable key no cliente. Publishable keys são apropriadas para uso no navegador quando o RLS está corretamente configurado; nunca colocar service-role/secret key no frontend.
- O repositório não apresenta ainda endpoint MCP ou API server-side para o ChatGPT.
- A documentação antiga em `index.html` sobre armazenamento exclusivamente local está desatualizada em relação ao código; atualizar essa informação na próxima alteração do site.

## Arquitetura recomendada

Não expor a service-role key nem criar uma função que aceite um user_id arbitrário enviado pelo cliente. Criar uma camada server-side, preferencialmente Supabase Edge Functions ou um MCP server hospedado, que autentique cada chamada e derive o usuário a partir de uma credencial válida. Todas as consultas devem restringir o registro ao usuário autenticado.

Opções de integração:
1. **Supabase Edge Functions** para endpoints HTTP autenticados.
2. **MCP server** fino que chama essas funções e expõe ferramentas ao ChatGPT.

O plugin Hellen Planner criado nesta primeira etapa é um assistente de orientação, não possui conexão MCP com o Supabase. Não alegar que lê ou grava dados até a conexão ser implementada, autenticada e testada.

## Ferramentas iniciais sugeridas

Começar com operações pequenas e com escopo claro:
- `get_planner_overview`: retorna um resumo agregado seguro dos módulos e atualizado_em.
- `list_goals` / `create_goal` / `update_goal_status`.
- `get_study_progress` / `add_study_log`.
- `get_financial_summary`: somente agregados; não retornar credenciais ou dados bancários sensíveis.
- `list_lessons` / `create_lesson_draft`.

Para cada ferramenta de escrita:
- Validar tipos, limites, datas e enumerações.
- Verificar autenticação e autorização no servidor.
- Exigir confirmação explícita no chat antes de gravar, excluir ou importar grandes conjuntos.
- Auditar ação, usuário e horário, sem gravar tokens.
- Não devolver mais dados pessoais do que o necessário.

## Segurança e verificação obrigatória

- Confirmar RLS ativo em `planner_data`.
- Políticas SELECT, INSERT e UPDATE devem restringir `user_id = auth.uid()`; restringir DELETE se não for necessário.
- Nunca usar uma chave `sb_secret_` ou `service_role` em arquivos públicos ou variáveis expostas ao navegador.
- Não registrar tokens, senhas ou o payload financeiro completo nos logs.
- Usar HTTPS e autenticação adequada para a camada MCP/Edge Function.
- Testar com duas contas distintas para provar isolamento entre usuários.
- Testar chamadas sem token, com token expirado e com usuário diferente; todas devem falhar sem vazar dados.
- Revisar CORS, rate limits, validação e política de retenção.
- Não fazer deploy em produção nem substituir arquivos existentes sem revisão.

## Próxima etapa de implementação

1. Validar as políticas RLS no painel Supabase (sem compartilhar credenciais).
2. Implementar função `planner-api` autenticada.
3. Definir contrato JSON pequeno e documentado.
4. Criar MCP server que utiliza a API.
5. Atualizar o plugin privado existente para incluir a conexão real e preservar a identidade já criada.
6. Testar leitura e escrita com confirmação e isolamento por usuário.
