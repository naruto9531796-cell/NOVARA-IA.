# NOVARA AI — Protótipo V0.1

Primeiro protótipo visual do painel de comando da NOVARA AI.

## Incluído
- Painel de controlo responsivo.
- Cartões dos dez agentes planeados.
- Centro de tarefas com filtros, pesquisa e criação local.
- Indicadores e atividade demonstrativos.
- Direção visual natural: pérola, areia, verde-sálvia, carvão e dourado discreto.

## Abrir
Extraia o ZIP e abra `index.html` num navegador moderno.

## Limites
Este é apenas um protótipo frontend. Não possui autenticação, base de dados, chamadas a IA, execução de agentes ou persistência central. Os dados são de demonstração. Não publicar como sistema de produção.

## Integração Supabase (primeira fase)
- Projeto Supabase `NOVARA-AI` na região `eu-west-1`.
- Autenticação por e-mail e palavra-passe via Supabase Auth.
- Criação de perfil automático com papel inicial `member`.
- Leitura dos agentes registados e CRUD inicial de criação/listagem de tarefas do utilizador autenticado.
- RLS ativa nas tabelas `novara_profiles`, `novara_departments`, `novara_agents`, `novara_tasks` e `novara_task_events`.
- A configuração pública do projeto está em `supabase-config.js`; publishable key é destinada ao cliente e depende sempre de RLS. Nunca colocar service role/secret keys no frontend.

## Limites da fase atual
- Ainda é necessário configurar e testar o fornecedor de e-mail/SMTP e a confirmação de e-mail no painel Supabase.
- A conta criada recebe papel `member`; a promoção do Diretor deve ser feita por procedimento administrativo seguro, nunca pelo browser.
- O sistema ainda não chama modelos de IA nem executa agentes, não implementa aprovações reais, nem disponibiliza gestão administrativa completa.
- Antes de produção: testar RLS com contas distintas, configurar domínio/URLs de redirecionamento, proteção contra abuso, backups e monitorização.

## Próxima etapa
Preparar a atribuição segura do papel de Direção Geral, validar autenticação com uma conta real e construir a primeira API server-side do NOVARA CEO.

## Stack proposta a validar
Next.js + TypeScript; Supabase (Auth/Postgres); backend seguro para orquestração; API de modelos no servidor; GitHub; Netlify para pré-visualizações após validar compatibilidade.

Nunca expor segredos ou chaves privadas no frontend. Ações externas, pagamentos, publicações, contratos, eliminação de dados e alterações em produção exigem aprovação humana.
