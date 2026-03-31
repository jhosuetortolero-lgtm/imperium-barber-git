import { PrismaClient, BillingInterval, CurrencyCode, LocaleCode, MembershipRole, SubscriptionStatus, TenantStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const basic = await prisma.plan.upsert({
    where: { code: "basic" },
    update: {},
    create: {
      code: "basic",
      name: "Basic",
      description: "Small teams starting their recurring operations.",
      interval: BillingInterval.MONTHLY,
      barberLimit: 3,
      monthlyAppointmentLimit: 300,
      locationLimit: 1,
      includesAiAssistant: false
    }
  });

  const professional = await prisma.plan.upsert({
    where: { code: "professional" },
    update: {},
    create: {
      code: "professional",
      name: "Professional",
      description: "Operational plan with AI and Google Calendar sync.",
      interval: BillingInterval.MONTHLY,
      barberLimit: 10,
      monthlyAppointmentLimit: 1500,
      locationLimit: 2
    }
  });

  const premium = await prisma.plan.upsert({
    where: { code: "premium" },
    update: {},
    create: {
      code: "premium",
      name: "Premium",
      description: "High-volume plan with premium support and growth features.",
      interval: BillingInterval.MONTHLY,
      barberLimit: 999,
      monthlyAppointmentLimit: 20000,
      locationLimit: 10
    }
  });

  const priceSeeds = [
    { planId: basic.id, currencyCode: CurrencyCode.BRL, amountMinor: 9900 },
    { planId: basic.id, currencyCode: CurrencyCode.USD, amountMinor: 1900 },
    { planId: basic.id, currencyCode: CurrencyCode.EUR, amountMinor: 1700 },
    { planId: professional.id, currencyCode: CurrencyCode.BRL, amountMinor: 19900 },
    { planId: professional.id, currencyCode: CurrencyCode.USD, amountMinor: 3900 },
    { planId: professional.id, currencyCode: CurrencyCode.EUR, amountMinor: 3500 },
    { planId: premium.id, currencyCode: CurrencyCode.BRL, amountMinor: 39900 },
    { planId: premium.id, currencyCode: CurrencyCode.USD, amountMinor: 7900 },
    { planId: premium.id, currencyCode: CurrencyCode.EUR, amountMinor: 6900 }
  ];

  for (const price of priceSeeds) {
    await prisma.planPrice.upsert({
      where: {
        planId_currencyCode_countryCode: {
          planId: price.planId,
          currencyCode: price.currencyCode,
          countryCode: null
        }
      },
      update: { amountMinor: price.amountMinor },
      create: price
    });
  }

  const superAdmin = await prisma.user.upsert({
    where: { email: "owner@barbersaas.com" },
    update: {},
    create: {
      email: "owner@barbersaas.com",
      name: "Platform Owner",
      preferredLocale: LocaleCode.PT_BR,
      preferredCurrency: CurrencyCode.BRL
    }
  });

  await prisma.membership.upsert({
    where: {
      tenantId_userId_role: {
        tenantId: null,
        userId: superAdmin.id,
        role: MembershipRole.PLATFORM_SUPER_ADMIN
      }
    },
    update: {},
    create: {
      userId: superAdmin.id,
      role: MembershipRole.PLATFORM_SUPER_ADMIN,
      isDefault: true
    }
  });

  const tenant = await prisma.tenant.upsert({
    where: { slug: "barber-club-demo" },
    update: {},
    create: {
      slug: "barber-club-demo",
      name: "Barber Club Demo",
      description: "Demo tenant for onboarding and dashboard preview.",
      status: TenantStatus.ACTIVE,
      primaryLocale: LocaleCode.PT_BR,
      primaryCurrency: CurrencyCode.BRL,
      timezone: "America/Sao_Paulo"
    }
  });

  await prisma.subscription.upsert({
    where: { tenantId: tenant.id },
    update: {},
    create: {
      tenantId: tenant.id,
      planId: professional.id,
      status: SubscriptionStatus.ACTIVE,
      billingCurrency: CurrencyCode.BRL,
      startedAt: new Date(),
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
