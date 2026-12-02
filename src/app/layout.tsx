import type { ReactNode } from "react";
import { SiteNavigation } from "../components/site-navigation";
import { SiteFooter } from "../components/site-footer";
import { WhatsAppFloat } from "../components/whatsapp-float";
import { pageMetadata } from "../config/seo";
import "./globals.css";

export const metadata = pageMetadata("/");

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
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
