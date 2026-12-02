import Link from "next/link";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <Link className="mt-4 inline-block underline underline-offset-4" href="/">
        Voltar ao início
      </Link>
    </>
  );
}
