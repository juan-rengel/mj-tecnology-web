import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="contact-page content-width">
      <div className="detail-panel">
        <h1>Página não encontrada</h1>
        <Link href="/" className="button button-outline">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
