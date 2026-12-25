# HELLEN BRITO Planner

Painel pessoal para estudos ANPD Cargo 04, metas, finanças, mudança para o Quadra Parque e planejamento de aulas SENAC/SEEDF.

## Tecnologias
- HTML, CSS e JavaScript puro.
- Sem dependências e sem necessidade de build.
- Dados salvos no `localStorage` do navegador.
- Layout responsivo para desktop e celular.

## Executar localmente
Abra `index.html` no navegador ou use a extensão Live Server do VS Code.

## Publicar na Vercel
1. Extraia o ZIP.
2. Crie um repositório no GitHub e envie os arquivos desta pasta para a raiz do repositório.
3. Na Vercel, escolha **Add New → Project** e importe o repositório.
4. Framework Preset: **Other**.
5. Build Command: deixe vazio.
6. Output Directory: `.` (raiz do projeto).
7. Clique em Deploy.

Também é possível usar a Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Dados e privacidade
Esta versão não usa backend. Metas, lançamentos, checklists e planejamentos ficam no armazenamento local do navegador. Eles não sincronizam entre dispositivos ou navegadores. Use **Backup e configurações → Baixar backup completo** para exportar um JSON e guarde-o em local seguro. A importação substitui os dados atuais.

## Referência financeira
Os lançamentos iniciais foram pré-preenchidos a partir do arquivo histórico de despesas de 2025 já compartilhado anteriormente. Não representam confirmação dos valores atuais. Revise os valores, vencimentos e receitas antes de usar o painel para decisões financeiras.

## Calendário escolar SEEDF 2027

O painel SEEDF inclui marcos do Calendário Escolar Anual 2027 da rede pública, com referência à Portaria SEEDF nº 436/2026 e links para a página oficial. A Secretaria também publicou calendários distintos para regime semestral, CILs e instituições parceiras (Portaria nº 476/2026). Confirme a modalidade da sua unidade e consulte eventuais atualizações no portal oficial: https://www.educacao.df.gov.br/calendario-escolar.

## Referência do concurso
O conteúdo foi estruturado a partir do Edital nº 1 – ANPD, de 18/12/2026, para o Cargo 04 – Tecnologia da Informação. A data prevista das provas é 18/04/2027. Consulte o edital oficial e retificações antes de tomar decisões.

## Conexão com Supabase

Esta versão inclui login por e-mail/senha e sincronização do objeto de dados do Planner na tabela `public.planner_data`.

1. Abra `supabase.js` e substitua `COLE_AQUI_SUA_PUBLISHABLE_KEY` pela chave pública `sb_publishable_...` do projeto. A URL do projeto já está preenchida com o identificador exibido no painel Supabase.
2. Nunca use uma chave `sb_secret_` ou `service_role` no navegador.
3. No Supabase, confirme que a tabela `planner_data` existe, que o RLS está ativado e que as políticas `select`, `insert` e `update` para `authenticated` restringem `user_id` a `auth.uid()`.
4. Sirva o projeto por HTTP/HTTPS (por exemplo, Live Server ou Vercel) e entre com o e-mail e a senha já cadastrados em Authentication → Users.
5. No primeiro login, se ainda não existir um registro na nuvem para esse usuário, a aplicação migra os dados presentes no `localStorage` do navegador para o Supabase. Se já existir registro na nuvem, ele será carregado e substituirá a cópia local.

O salvamento na nuvem ocorre automaticamente após alterações, com pequeno intervalo para agrupar gravações. Recomenda-se exportar um backup pelo menu do Planner antes de atualizar/publicar.
