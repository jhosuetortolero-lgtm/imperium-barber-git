import { CurrencyCode } from "@prisma/client";

export const pricingCards = [
  {
    code: "basic",
    name: "Basic",
    description: "Essencial para uma unidade iniciando operacoes digitais.",
    prices: {
      [CurrencyCode.BRL]: 9900,
      [CurrencyCode.USD]: 1900,
      [CurrencyCode.EUR]: 1700
    },
    features: ["Ate 3 barbeiros", "300 agendamentos/mes", "Dashboard operacional", "Pagamentos online base"]
  },
  {
    code: "professional",
    name: "Professional",
    description: "Plano principal para barbearias com equipe e automacao.",
    prices: {
      [CurrencyCode.BRL]: 19900,
      [CurrencyCode.USD]: 3900,
      [CurrencyCode.EUR]: 3500
    },
    features: ["Ate 10 barbeiros", "IA conversacional", "Google Calendar", "Relatorios avancados"]
  },
  {
    code: "premium",
    name: "Premium",
    description: "Escala multiunidade e crescimento internacional.",
    prices: {
      [CurrencyCode.BRL]: 39900,
      [CurrencyCode.USD]: 7900,
      [CurrencyCode.EUR]: 6900
    },
    features: ["Limites elevados", "Preparado para multiunidade", "Suporte prioritario", "Recursos avancados"]
  }
] as const;
