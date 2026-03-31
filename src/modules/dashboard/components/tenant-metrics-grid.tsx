const metrics = [
  { label: "Agendamentos no mes", value: "412", helper: "+14% vs mes anterior" },
  { label: "Faturamento", value: "R$ 18.490", helper: "Liquido confirmado" },
  { label: "Taxa de cancelamento", value: "4,1%", helper: "Dentro da meta" },
  { label: "Clientes recorrentes", value: "63%", helper: "Retencao forte" }
];

export function TenantMetricsGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="surface interactive-card p-5">
          <p className="text-sm text-muted-foreground">{metric.label}</p>
          <p className="mt-2 text-[1.75rem] font-semibold leading-none">{metric.value}</p>
          <p className="mt-2 text-sm text-accent">{metric.helper}</p>
        </div>
      ))}
    </section>
  );
}
