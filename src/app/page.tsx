import { ServiceCarousel } from "../components/service-carousel";

export default function HomePage() {
  return (
    <div className="home">
      <section className="intro content-width" aria-labelledby="home-title">
        <p className="eyebrow">
          <span aria-hidden="true" /> Estúdio digital
        </p>
        <h1 id="home-title">
          Tecnologia que <em>ganha forma.</em>
        </h1>
        <p>Design, software e inteligência artificial para o seu negócio.</p>
      </section>
      <ServiceCarousel />
    </div>
  );
}
