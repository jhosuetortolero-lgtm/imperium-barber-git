import Link from "next/link";
import { Button } from "@/components/ui/button";

type AuthCardProps = {
  mode: "login" | "register";
  locale?: string;
};

export function AuthCard({ mode, locale = "pt-BR" }: AuthCardProps) {
  const isLogin = mode === "login";

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <div className="surface w-full max-w-md p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Imperium Barber Auth</p>
        <h1 className="mt-4 font-[var(--font-heading)] text-4xl">{isLogin ? "Entrar na plataforma" : "Criar conta da barbearia"}</h1>
        <form className="mt-8 grid gap-4">
          <input className="rounded-2xl border border-border bg-white px-4 py-3" placeholder="E-mail" type="email" />
          <input className="rounded-2xl border border-border bg-white px-4 py-3" placeholder="Senha" type="password" />
          {!isLogin ? <input className="rounded-2xl border border-border bg-white px-4 py-3" placeholder="Nome da barbearia" /> : null}
          <Button type="submit">{isLogin ? "Entrar" : "Criar conta"}</Button>
          <Button type="button" variant="outline">
            Continuar com Google
          </Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground">
          {isLogin ? "Ainda não tem conta?" : "Já possui conta?"}{" "}
          <Link className="text-primary" href={isLogin ? `/${locale}/auth/register` : `/${locale}/auth/login`}>
            {isLogin ? "Criar agora" : "Fazer login"}
          </Link>
        </p>
      </div>
    </main>
  );
}
