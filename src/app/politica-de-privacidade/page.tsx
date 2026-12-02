import Link from "next/link";
import { businessIdentity } from "../../config/business";
import { getWhatsAppUrl } from "../../config/commercial";
import { pageMetadata } from "../../config/seo";

export const metadata = pageMetadata(
  "/politica-de-privacidade/",
  "Política de privacidade",
  "Informações sobre privacidade, atendimento e serviços externos da MJ Tecnology.",
  { index: false },
);

export default function PrivacyPage() {
  const privacyChannel = getWhatsAppUrl("Olá, MJ Tecnology! Tenho uma solicitação de privacidade.");

  return (
    <article className="listing-page content-width policy-page">
      <header className="listing-heading">
        <h1>Política de privacidade</h1>
        <p className="eyebrow">Versão em revisão</p>
        <p className="feature-description">
          Como a MJ Tecnology trata os dados de navegação e atendimento e o que acontece ao abrir um
          serviço externo.
        </p>
      </header>
      <section className="detail-panel">
        <h2>Responsável e canal de privacidade</h2>
        <p>
          {businessIdentity.responsible} é o responsável pelo tratamento de dados no atendimento da
          MJ Tecnology, como prestador autônomo em {businessIdentity.location}. Para solicitar
          informações, acesso, correção ou exclusão de dados, use o{" "}
          {privacyChannel ? (
            <a href={privacyChannel}>WhatsApp oficial de privacidade</a>
          ) : (
            <Link href="/contato/">canal de contato oficial</Link>
          )}
          .
        </p>
      </section>
      <section className="detail-panel">
        <h2>Navegação e hospedagem</h2>
        <p>
          O catálogo é estático. O site não oferece cadastro, formulário ou pagamento e não carrega
          pixels, ferramentas de análise ou rastreadores. Quando hospedado na Cloudflare Pages, a
          Cloudflare poderá tratar dados técnicos da conexão, como IP e informações da requisição,
          para entregar e proteger as páginas.
        </p>
      </section>
      <section className="detail-panel">
        <h2>WhatsApp, Instagram e Facebook</h2>
        <p>
          O WhatsApp é usado para responder dúvidas, elaborar orçamentos, agendar visitas e tratar
          solicitações de privacidade. Ao iniciar uma conversa, é possível compartilhar nome,
          telefone, mensagens e informações sobre o serviço. Envie apenas os dados necessários ao
          atendimento.
        </p>
        <p>
          Os links do WhatsApp, Instagram e Facebook abrem serviços externos da Meta. As plataformas
          tratam dados segundo suas próprias políticas. Se você enviar uma mensagem por esses
          canais, a MJ Tecnology a usa para responder à solicitação.
        </p>
      </section>
      <section className="detail-panel">
        <h2>Compras e afiliação pela Kiwify</h2>
        <p>
          A MJ Academy inclui ofertas de terceiros. Ao escolher uma oferta, o link de afiliado pode
          atribuir a indicação à MJ Tecnology. A Kiwify e o responsável pela oferta tratam os dados
          necessários ao cadastro, pagamento e entrega de acordo com suas políticas e termos. O site
          da MJ Tecnology não recebe os dados de cartão ou do formulário do checkout.
        </p>
      </section>
    </article>
  );
}
