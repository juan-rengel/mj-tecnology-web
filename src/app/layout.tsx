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
      <body>
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <SiteNavigation />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="content-width">
            <span>MJ Tecnology</span>
            <span>Tecnologia, design e marketing digital.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
