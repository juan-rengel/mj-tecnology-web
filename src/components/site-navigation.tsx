import Link from "next/link";
import { navigation } from "../config/navigation";

export function SiteNavigation() {
  return (
    <nav aria-label="Navegação principal">
      <ul className="flex flex-wrap gap-4">
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <Link className="underline underline-offset-4" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
