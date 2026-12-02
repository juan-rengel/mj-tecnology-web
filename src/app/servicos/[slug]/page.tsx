import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademyShowcase } from "../../../components/academy-showcase";
import { NexoraPresentation } from "../../../components/nexora-presentation";
import { ServiceDetails } from "../../../components/service-details";
import { getServiceContent } from "../../../config/service-content";
import { pageMetadata } from "../../../config/seo";
import { servicePath } from "../../../config/navigation";
import { services } from "../../../config/services";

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
  const { name, slug } = await getService(params);
  return pageMetadata(
    servicePath(slug),
    slug === "cursos-e-inteligencia-artificial" ? "MJ Academy" : name,
    getServiceContent(slug).description,
  );
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await getService(params);

  if (service.slug === "nexora") return <NexoraPresentation />;
  if (service.slug === "cursos-e-inteligencia-artificial") return <AcademyShowcase />;
  return <ServiceDetails service={service} />;
}
