export function DashboardHero() {
  return (
    <section className="surface grid gap-6 p-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-accent">Tenant dashboard</p>
        <h1 className="mt-3 font-[var(--font-heading)] text-5xl">Operacao completa da barbearia em uma unica plataforma.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Agenda, billing, equipe, relatorios e assistente de IA organizados para uma operacao multi-tenant segura.
        </p>
      </div>
      <div className="rounded-3xl bg-secondary p-6">
        <p className="text-sm text-muted-foreground">Status da assinatura</p>
        <p className="mt-3 text-3xl font-semibold">Professional</p>
        <p className="mt-2 text-sm text-muted-foreground">Renovacao em 12 dias • Tenant ativo • IA habilitada</p>
      </div>
    </section>
  );
}
