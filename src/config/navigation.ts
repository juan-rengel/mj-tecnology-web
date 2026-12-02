export function servicePath(slug: string) {
  return `/servicos/${slug}/`;
}

export const navigation = [
  { href: "/servicos/", label: "Serviços" },
  { href: servicePath("nexora"), label: "Projetos próprios" },
  { href: servicePath("cursos-e-inteligencia-artificial"), label: "Cursos e produtos" },
] as const;
