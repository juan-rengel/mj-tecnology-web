"use client";

import { Menu, X } from "lucide-react";
import { officialLogo } from "../config/brand";
import { BrandMark } from "./brand-mark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { getSocialLinks } from "../config/commercial";
import { SocialProfileLink } from "./social-profile-link";
import { navigation } from "../config/navigation";

const instagram = getSocialLinks().find(({ label }) => label === "Instagram");

export function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="site-header-inner">
        <Link
          href="/"
          className="wordmark"
          onClick={() => setOpen(false)}
          aria-label="MJ Tecnology, início"
        >
          <BrandMark />
        </Link>
        <button
          className="menu-toggle icon-button"
          type="button"
          ref={toggle}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav
          id="site-navigation"
          className="site-nav"
          data-open={open}
          aria-label="Navegação principal"
        >
          {officialLogo && (
            <div className="wordmark mobile-menu-brand">
              <BrandMark />
            </div>
          )}
          <ul>
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {instagram && (
            <SocialProfileLink {...instagram} className="button header-instagram" iconOnly />
          )}
          <Link
            href="/contato/"
            className="button button-outline header-contact"
            onClick={() => setOpen(false)}
          >
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
}
