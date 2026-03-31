import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Imperium Barber",
  description: "Multi-tenant SaaS platform for barbershops with subscriptions, scheduling and AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
