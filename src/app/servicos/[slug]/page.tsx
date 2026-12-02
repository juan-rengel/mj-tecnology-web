import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPricing, services } from "../../../config/services";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: ServicePageProps["params"]) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { name } = await getService(params);
  return { title: name };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { name, pricing } = await getService(params);

  return (
    <>
      <h1 className="text-3xl font-semibold">{name}</h1>
      <p className="mt-2 text-brand-silver">{formatPricing(pricing)}</p>
      <Link className="mt-4 inline-block underline underline-offset-4" href="/servicos/">
        Voltar ao catálogo
      </Link>
    </>
  );
}
