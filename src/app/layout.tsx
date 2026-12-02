import type { ReactNode } from "react";
import { SiteNavigation } from "../components/site-navigation";
import { SiteFooter } from "../components/site-footer";
import { WhatsAppFloat } from "../components/whatsapp-float";
import { siteIdentity } from "../config/brand";
import { pageMetadata, siteOrigin } from "../config/seo";
import "./globals.css";

export const metadata = pageMetadata("/");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const socialImage = !siteOrigin && siteIdentity.socialImage;
  return (
    <html lang="pt-BR">
      {socialImage && (
        <head>
          <meta property="og:image" content={socialImage.src} />
          <meta property="og:image:type" content="image/webp" />
          <meta property="og:image:width" content={String(socialImage.width)} />
          <meta property="og:image:height" content={String(socialImage.height)} />
          <meta property="og:image:alt" content={socialImage.alt} />
          <meta name="twitter:image" content={socialImage.src} />
          <meta name="twitter:image:alt" content={socialImage.alt} />
        </head>
      )}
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
