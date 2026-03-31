# BarberSaaS

SaaS multi-tenant para barbearias com agendamento, billing recorrente, autenticacao social, internacionalizacao, multi-moeda e assistente de IA contextual.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- PostgreSQL + Prisma
- Auth.js
- next-intl
- Zod
- Stripe-ready billing

## Como rodar

1. Copie `.env.example` para `.env`.
2. Instale dependencias com `npm install`.
3. Gere o client Prisma com `npm run prisma:generate`.
4. Rode migracoes com `npm run prisma:migrate`.
5. Rode seed com `npm run prisma:seed`.
6. Suba a aplicacao com `npm run dev`.

## Variaveis de ambiente

Veja `.env.example`.

## Estrutura

- Arquitetura detalhada: [docs/ARCHITECTURE.md](C:\Users\LORENA\OneDrive\Saas Barbearia\docs\ARCHITECTURE.md)
- Banco: [prisma/schema.prisma](C:\Users\LORENA\OneDrive\Saas Barbearia\prisma\schema.prisma)

## Status desta iteracao

- Base do projeto criada
- Schema Prisma completo
- Seeds iniciais de planos e tenant demo
- Scaffold de auth, tenant, IA, billing e dashboard
- Paginas iniciais e middleware de locale

## Proximos passos

- Conectar providers reais de Auth.js, Stripe e OpenAI
- Implementar server actions dos modulos de negocio
- Criar migracoes Prisma
- Completar dashboards com consultas reais
