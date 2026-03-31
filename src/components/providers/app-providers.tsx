"use client";

import { ReactNode } from "react";

type AppProvidersProps = {
  children: ReactNode;
  locale: string;
};

export function AppProviders({ children }: AppProvidersProps) {
  return children;
}
