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

## Próxima etapa
Criar projeto Supabase dedicado, implementar autenticação e papéis, tabelas com RLS, orquestrador servidor do NOVARA CEO, fila de aprovações e integração gradual dos agentes.

## Stack proposta a validar
Next.js + TypeScript; Supabase (Auth/Postgres); backend seguro para orquestração; API de modelos no servidor; GitHub; Netlify para pré-visualizações após validar compatibilidade.

Nunca expor segredos ou chaves privadas no frontend. Ações externas, pagamentos, publicações, contratos, eliminação de dados e alterações em produção exigem aprovação humana.
