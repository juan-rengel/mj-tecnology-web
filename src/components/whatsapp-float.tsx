"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getQuoteMessage, getWhatsAppUrl } from "../config/commercial";
import { servicePath } from "../config/navigation";
import { services } from "../config/services";

const protectedElements = [
  ".gallery-controls",
  ".footer-links",
  ".site-footer .wordmark",
  "main h1",
  "main h2",
  "main a:not(.service-card)",
  "main button",
  "main summary",
  ".service-card .card-action",
].join(", ");

export function WhatsAppFloat() {
  const pathname = usePathname();
  const service = services.find(({ slug }) => servicePath(slug) === pathname);
  const message = service
    ? getQuoteMessage(service)
    : "Olá, MJ Tecnology! Gostaria de conversar sobre um projeto.";
  const href = getWhatsAppUrl(message);
  const anchor = useRef<HTMLAnchorElement>(null);
  const [occluded, setOccluded] = useState(true);

  useEffect(() => {
    const button = anchor.current;
    if (!button) return;

    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      const rect = button.getBoundingClientRect();
      const visibleTargets = new Set<Element>();
      // Confina a área observada à posição do botão fixo no viewport.
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visibleTargets.add(entry.target);
            else visibleTargets.delete(entry.target);
          }
          setOccluded(visibleTargets.size > 0);
        },
        {
          rootMargin: `${-rect.top}px ${rect.right - document.documentElement.clientWidth}px ${rect.bottom - document.documentElement.clientHeight}px ${-rect.left}px`,
        },
      );

      document.querySelectorAll(protectedElements).forEach((element) => observer?.observe(element));
    };

    watch();
    const resize = new ResizeObserver(watch);
    resize.observe(button);
    window.addEventListener("resize", watch);
    return () => {
      observer?.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, [pathname, href]);

  if (!href) return null;

  return (
    <a
      ref={anchor}
      className="whatsapp-float button"
      href={href}
      aria-label="Abrir WhatsApp da MJ Tecnology"
      data-occluded={occluded}
    >
      <MessageCircle size={21} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
