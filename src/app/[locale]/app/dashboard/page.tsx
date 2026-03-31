import { DashboardHero } from "@/modules/dashboard/components/dashboard-hero";
import { TenantMetricsGrid } from "@/modules/dashboard/components/tenant-metrics-grid";
import { todaysAppointments } from "@/modules/dashboard/data/mock-dashboard";

export default function TenantDashboardPage() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10">
      <DashboardHero />
      <TenantMetricsGrid />
      <section className="surface p-6">
        <h2 className="text-xl font-semibold">Agenda de hoje</h2>
        <div className="mt-6 grid gap-3">
          {todaysAppointments.map((appointment) => (
            <div key={appointment.id} className="rounded-2xl border border-border p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium">{appointment.customerName}</p>
                <span className="text-sm text-muted-foreground">{appointment.time}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {appointment.serviceName} • {appointment.barberName}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
