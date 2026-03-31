# BarberSaaS Architecture

## 1. Arquitetura geral

O produto foi estruturado como um SaaS multi-tenant B2B2C em uma base Next.js full stack, com separacao clara entre `core`, `modules`, `components` e `app`.

- `src/app`: interface, layouts, route handlers e composicao de paginas.
- `src/core`: infraestrutura e cross-cutting concerns.
- `src/modules`: regras de negocio por dominio.
- `prisma`: banco, migracoes e seeds.
- `docs`: documentacao arquitetural e operacional.

## 2. Decisoes tecnicas

- Frontend e backend em Next.js App Router para reduzir latencia entre UI e operacoes server-side.
- PostgreSQL + Prisma para modelagem relacional forte, integridade e evolucao segura.
- Auth.js para autenticacao com email/senha e Google OAuth.
- `next-intl` para i18n orientado a locale em toda a aplicacao.
- Persistencia monetaria em minor units para evitar erro de precisao.
- Preparacao para Stripe e PIX, com webhooks e invoices desacoplados.
- IA separada do dominio central, usando prompts versionaveis e tool calling seguro.

## 3. Multi-tenancy

Estrategia inicial:

- Todas as entidades de tenant carregam `tenantId`.
- Contexto do tenant resolvido por `slug` e preparado para subdominio ou dominio customizado.
- RBAC em `Membership`.
- Guardas server-side devem validar `tenantId + userId + role`.
- Logs, notificacoes e conversas de IA tambem sao segregados por tenant.

## 4. Fluxos principais

### Autenticacao

1. Usuario cria conta com email/senha ou Google.
2. Sistema valida email, cria `User`.
3. No onboarding, cria `Tenant`, `Membership` e assinatura inicial.
4. Sessao passa a carregar contexto do usuario e memberships.

### Assinatura

1. Tenant escolhe plano e moeda.
2. Sistema cria `Subscription` e `BillingInvoice`.
3. Gateway confirma pagamento por webhook.
4. Status da assinatura atualiza status operacional do tenant.

### Agendamento

1. Cliente escolhe tenant, servico, barbeiro, data e horario.
2. Sistema valida horario de funcionamento, folgas, pausas e conflitos.
3. Calcula preco, duracao e necessidade de pagamento.
4. Cria `Appointment`, itens do atendimento e historico de status.
5. Dispara notificacoes e sincronizacao externa quando aplicavel.

### IA conversacional

1. UI envia mensagem com `tenantId`, `userId`, `role` e `locale`.
2. Orquestrador monta prompt com contexto seguro do tenant.
3. Ferramentas disponiveis sao filtradas por permissao.
4. Acoes criticas geram auditoria.
5. Caso a IA nao possa agir, retorna fallback seguro e orienta fluxo manual.

## 5. Estrutura de pastas

```text
src/
  app/
    [locale]/
      (marketing)/
      auth/
      app/
    api/
  components/
    providers/
    ui/
  core/
    ai/
    auth/
    config/
    db/
    i18n/
    money/
    tenant/
    utils/
  i18n/
    messages/
  modules/
    appointments/
    auth/
    billing/
    dashboard/
    integrations/
    tenants/
prisma/
docs/
```

## 6. Lista de paginas planejadas

Publicas:

- Landing page
- Precos
- Login
- Cadastro
- Recuperacao de senha

Onboarding:

- Criar tenant
- Escolher plano
- Conectar Google
- Configurar servicos
- Cadastrar primeiro barbeiro
- Configurar horarios
- Idioma e moeda

Tenant admin:

- Dashboard
- Agenda
- Clientes
- Barbeiros
- Servicos
- Pagamentos
- Assinatura
- Configuracoes
- Integracoes
- Relatorios
- Assistente de IA

Barber:

- Minha agenda
- Meus atendimentos
- Indisponibilidades
- Assistente

Customer:

- Perfil
- Meus agendamentos
- Novo agendamento
- Pagamentos
- Assistente

Platform admin:

- Dashboard global
- Tenants
- Planos
- Assinaturas
- Financeiro
- Metricas

## 7. APIs e server actions planejadas

- `POST /api/auth/*` via Auth.js
- `GET /api/health`
- `POST /api/webhooks/stripe`
- `POST /api/ai/chat`
- Server actions para:
  - onboarding de tenant
  - CRUD de barbeiros
  - CRUD de servicos
  - criacao, cancelamento e reagendamento de appointments
  - sincronizacao Google Calendar
  - gerenciamento de assinatura e billing portal

## 8. Regras de negocio chave

- Sem conflito de horario para o barbeiro.
- Sem agendamento fora da jornada valida.
- Respeito a antecedencia minima de cancelamento e reagendamento por tenant.
- Bloqueio de tenant inadimplente com degradacao graciosa.
- Todas as acoes criticas registram `AuditLog`.
- O assistente de IA nunca opera fora do tenant e do role atual.

## 9. Plano de implementacao por fases

1. Fundacao: scaffold, schema, auth, i18n, moeda e middleware.
2. Onboarding: tenant, plano, membership, configuracoes iniciais.
3. Agenda: barbeiros, servicos, working hours, time off e appointments.
4. Billing: subscriptions, invoices, pagamentos e webhooks.
5. Integracoes: Google OAuth, Calendar e notificacoes.
6. IA: tool registry, historico de conversa, auditoria e UI de chat.
7. Analytics: dashboards com consultas reais e exports.
