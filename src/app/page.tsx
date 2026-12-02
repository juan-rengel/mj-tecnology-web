import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">MJ Tecnology</h1>
      <p className="mt-2 text-brand-silver">
        Tecnologia, desenvolvimento de software, inteligência artificial e marketing digital.
      </p>
      <Link className="mt-4 inline-block underline underline-offset-4" href="/servicos/">
        Explorar o catálogo
      </Link>
    </>
  );
}
