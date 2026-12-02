import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteNavigation } from "../components/site-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MJ Tecnology", template: "%s | MJ Tecnology" },
  description:
    "Tecnologia, desenvolvimento de software, inteligência artificial e marketing digital.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="mx-auto max-w-3xl px-4 py-6">
        <a className="sr-only focus:not-sr-only" href="#conteudo">
          Ir para o conteúdo
        </a>
        <header className="mb-8 border-b border-brand-silver/30 pb-4">
          <SiteNavigation />
        </header>
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
