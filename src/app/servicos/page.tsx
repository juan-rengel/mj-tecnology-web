import type { Metadata } from "next";
import Link from "next/link";
import { servicePath } from "../../config/navigation";
import { formatPricing, services } from "../../config/services";

export const metadata: Metadata = { title: "Catálogo" };

export default function ServicesPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Catálogo</h1>
      <ul className="mt-4 grid gap-4">
        {services.map(({ slug, name, pricing }) => (
          <li key={slug}>
            <Link className="underline underline-offset-4" href={servicePath(slug)}>
              {name}
            </Link>
            <p className="text-brand-silver">{formatPricing(pricing)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
