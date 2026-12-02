import Link from "next/link";
import { pageMetadata } from "../../config/seo";

export const metadata = pageMetadata(
  "/politica-de-privacidade/",
  "Política de privacidade",
  "Informações sobre privacidade, contato externo e links de terceiros.",
  { index: false },
);

export default function PrivacyPage() {
  return (
    <article className="listing-page content-width policy-page">
      <header className="listing-heading">
        <h1>Política de privacidade</h1>
        <p className="eyebrow">Versão em revisão</p>
        <p className="feature-description">
          Como esta versão do site funciona e o que muda ao acessar um serviço de terceiros.
        </p>
      </header>
      <section className="detail-panel">
        <h2>Navegação no site</h2>
        <p>
          O catálogo é estático. Esta versão não oferece cadastro ou formulário e não instala
          ferramentas de rastreamento. A infraestrutura de hospedagem pode processar dados técnicos,
          como endereço IP e informações da requisição, para entregar as páginas.
        </p>
      </section>
      <section className="detail-panel">
        <h2>Contato e serviços externos</h2>
        <p>
          Ao escolher um canal externo disponível, como WhatsApp, redes sociais ou Kiwify, você sai
          deste site. A plataforma de destino aplica suas próprias regras de privacidade. Envie
          apenas as informações necessárias para sua solicitação.
        </p>
      </section>
      <section className="detail-panel">
        <h2>Identificação e contato</h2>
        <p>
          A identificação jurídica e o canal oficial para solicitações de privacidade aguardam
          confirmação. Consulte os dados disponíveis na página de{" "}
          <Link href="/informacoes-comerciais/">informações comerciais</Link>.
        </p>
      </section>
    </article>
  );
}
