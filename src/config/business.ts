export const businessIdentity = {
  brand: "MJ Tecnology",
  responsible: "Juan José Rengel Linares",
  serviceModel: "Pessoa física, prestador autônomo",
  location: "Manaus — AM",
  serviceAvailability: "Atendimento online e visitas ao cliente mediante agendamento.",
  premises: "Sem estabelecimento aberto ao público.",
};

export const publication = {
  preferredOrigin: "https://mj-tecnology.pages.dev",
  legalApproved: false,
};

export function assertPagesPublication(cfPages: string | undefined): void {
  if (cfPages === "1" && !publication.legalApproved) {
    throw new Error(
      "Publicação bloqueada. Conclua a revisão jurídica antes de gerar um build na Cloudflare Pages.",
    );
  }
}
