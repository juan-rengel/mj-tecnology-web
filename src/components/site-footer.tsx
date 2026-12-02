import Link from "next/link";
import { getSocialLinks } from "../config/commercial";
import { BrandMark } from "./brand-mark";
import { SocialProfileLink } from "./social-profile-link";

export function SiteFooter() {
  const profiles = getSocialLinks();

  return (
    <footer className="site-footer">
      <div className="content-width">
        <Link href="/" className="wordmark" aria-label="MJ Tecnology, início">
          <BrandMark />
        </Link>
        <nav className="footer-links" aria-label="Informações e canais">
          <Link href="/portfolio/">Portfólio</Link>
          <Link href="/informacoes-comerciais/">Informações comerciais</Link>
          <Link href="/politica-de-privacidade/">Privacidade</Link>
          {profiles.map((profile) => (
            <SocialProfileLink key={profile.label} {...profile} />
          ))}
        </nav>
      </div>
    </footer>
  );
}
