import Link from "next/link";
import { getSocialLinks } from "../config/commercial";

export function SiteFooter() {
  const profiles = getSocialLinks();

  return (
    <footer className="site-footer">
      <div className="content-width">
        <span>MJ Tecnology</span>
        <nav className="footer-links" aria-label="Informações e canais">
          <Link href="/portfolio/">Portfólio</Link>
          <Link href="/informacoes-comerciais/">Informações comerciais</Link>
          <Link href="/politica-de-privacidade/">Privacidade</Link>
          {profiles.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
