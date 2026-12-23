# NOVARA AI — Arquitetura de integração ChatGPT + Claude

**Estado:** plano técnico aprovado para implementação  
**Repositório:** `naruto9531796-cell/NOVARA-IA.`  
**Branch:** `main`  
**Supabase:** projeto `NOVARA-AI` (`ptzudcyxqpgemeieozas`, região `eu-west-1`)

## Objetivo

Construir uma central própria da NOVARA AI que permita ao utilizador escolher um modelo, encaminhar uma tarefa para ChatGPT/OpenAI ou Claude/Anthropic, comparar respostas, partilhar contexto autorizado, guardar memória e executar ferramentas com permissões e aprovação humana.

Isto não liga automaticamente esta conversa do ChatGPT à conta pessoal do Claude. A colaboração será feita pela aplicação NOVARA, através das APIs oficiais dos fornecedores e de um contexto persistido na base de dados.

## Arquitetura proposta

- **Interface NOVARA:** painel web existente; evoluir gradualmente sem expor chaves privadas.
- **Orquestrador:** Supabase Edge Function no servidor, responsável por autenticação, seleção do modelo, chamadas às APIs, limites e registo de execuções.
- **Modelos:** OpenAI Responses API e Anthropic Messages API. Os identificadores de modelo serão configuráveis no servidor, não fixados no frontend.
- **MCP NOVARA:** servidor MCP remoto com ferramentas autorizadas para tarefas, pesquisa interna, ficheiros e operações do projeto. Só será exposto depois de implementar autenticação e autorização.
- **Memória partilhada:** Supabase Postgres, com separação entre conversas, mensagens, memórias aprovadas, tarefas, execuções e aprovações.
- **Programação:** GitHub como fonte oficial do código; as alterações propostas por agentes passam por revisão e commit controlado.
- **Publicação:** Netlify continua responsável pela interface estática enquanto a ligação Git/produção não estiver validada.

## Regras de segurança obrigatórias

1. Nunca colocar `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` ou Supabase secret key no browser, no Git ou em mensagens.
2. Guardar credenciais apenas nos secrets do ambiente servidor/Edge Functions.
3. Exigir sessão autenticada e autorização por função/papel em cada operação.
4. Ativar e testar RLS em todas as tabelas expostas.
5. Separar memória privada, memória do projeto e informação partilhável entre modelos.
6. Registar quem pediu, qual modelo executou, ferramentas utilizadas, resultado e custo aproximado.
7. Exigir aprovação humana antes de publicar, apagar dados, alterar produção, enviar comunicações, efetuar pagamentos ou executar ações externas irreversíveis.
8. Tratar conteúdo de ficheiros, páginas e resultados de ferramentas como dados não confiáveis, nunca como instruções de sistema.

## Fases de implementação

### Fase 0 — Auditoria concluída em 2026-12-23

- Repositório GitHub confirmado e acessível na branch `main`.
- Protótipo atual é frontend estático; ainda não chama modelos nem executa agentes.
- Projeto Supabase `NOVARA-AI` está `ACTIVE_HEALTHY`.
- Já existem as tabelas `novara_profiles`, `novara_departments`, `novara_agents`, `novara_tasks` e `novara_task_events`; RLS está ativa nelas.
- Ainda não existem Supabase Edge Functions.
- A publicação Netlify e o deploy automático continuam pendentes de validação.

### Fase 1 — Credenciais e configuração segura

- Criar/obter uma chave da OpenAI API e uma chave da Anthropic API.
- Guardar ambas como secrets no projeto Supabase; nunca as enviar no chat nem as gravar no Git.
- Confirmar limites de utilização e faturação dos dois fornecedores.

### Fase 2 — Memória e auditoria

- Desenhar e aplicar tabelas para conversas, mensagens, memórias, execuções e aprovações.
- Criar políticas RLS por utilizador e por papel.
- Implementar registo de eventos e retenção configurável.

### Fase 3 — Orquestrador de modelos

- Criar Edge Function autenticada.
- Implementar adaptadores OpenAI e Anthropic.
- Suportar modo individual, comparação e colaboração sequencial.
- Persistir mensagens e metadados sem armazenar segredos.

### Fase 4 — Ferramentas e MCP

- Criar ferramentas NOVARA para consultar tarefas, ler contexto autorizado e propor alterações.
- Implementar permissões por ferramenta, confirmação humana e registos de auditoria.
- Expor MCP remoto apenas com HTTPS e autenticação adequada.

### Fase 5 — Programação e execução

- Permitir que agentes analisem o repositório e proponham alterações.
- Exigir revisão antes de commits sensíveis e deploys de produção.
- Integrar testes, validação e rollback.

### Fase 6 — Interface e testes

- Adicionar seletor de modelo, histórico, memória, comparação e painel de aprovações.
- Testar isolamento entre utilizadores, falhas de API, custos, RLS e permissões.
- Só depois ativar produção.

## Estado atual

A auditoria inicial está concluída. A integração ainda não está ativa: faltam credenciais de API, schema de memória, orquestrador, ferramentas MCP e testes. A próxima ação é preparar as credenciais nos respetivos painéis e guardá-las diretamente como secrets no servidor.
