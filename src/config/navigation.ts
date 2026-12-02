export const navigation = [
  { href: "/", label: "Início" },
  { href: "/servicos/", label: "Catálogo" },
] as const;

export function servicePath(slug: string) {
  return `/servicos/${slug}/`;
}
