"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { services } from "../config/services";
import { ServiceCard } from "./service-card";
import "swiper/css";
import "swiper/css/effect-coverflow";

const initialIndex = services.findIndex(({ slug }) => slug === "criacao-de-sites");
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function ServiceCarousel() {
  const slider = useRef<SwiperInstance>(null);
  const controls = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(initialIndex);
  const reduceMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  function handleKeys(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || !slider.current) return;

    switch (event.key) {
      case "ArrowLeft":
        slider.current.slidePrev();
        break;
      case "ArrowRight":
        slider.current.slideNext();
        break;
      case "Home":
        slider.current.slideTo(0);
        break;
      case "End":
        slider.current.slideTo(services.length - 1);
        break;
      default:
        return;
    }

    event.preventDefault();
  }

  return (
    <section
      className="service-gallery"
      aria-labelledby="gallery-label"
      aria-roledescription="carrossel"
      onKeyDown={handleKeys}
      data-reduced-motion={Boolean(reduceMotion)}
    >
      <div className="gallery-top content-width">
        <h2 id="gallery-label">Explore o catálogo</h2>
        <p className="gallery-status" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{services[selected].name}, item </span>
          {(selected + 1).toString().padStart(2, "0")} <span>/</span>{" "}
          {services.length.toString().padStart(2, "0")}
        </p>
      </div>
      <div className="gallery-track">
        <Swiper
          modules={[EffectCoverflow]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          initialSlide={initialIndex}
          speed={reduceMotion ? 0 : 590}
          rewind
          grabCursor
          coverflowEffect={{
            rotate: 24,
            stretch: 6,
            depth: 150,
            scale: 0.91,
            modifier: 1,
            slideShadows: false,
          }}
          onSwiper={(instance) => {
            slider.current = instance;
          }}
          onSlideChange={(instance) => {
            if (document.activeElement?.closest(".swiper-slide")) {
              controls.current?.focus({ preventScroll: true });
            }
            setSelected(instance.realIndex);
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide
              key={service.slug}
              role="group"
              data-direct-link={service.slug === "identidade-visual" ? "" : undefined}
              aria-hidden={index !== selected}
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${services.length}`}
            >
              <ServiceCard
                service={service}
                active={index === selected}
                priority={index === initialIndex}
                onSelect={
                  service.slug === "identidade-visual"
                    ? undefined
                    : () => slider.current?.slideTo(index)
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div
        className="gallery-controls"
        tabIndex={-1}
        ref={controls}
        role="group"
        aria-label="Controles do catálogo"
      >
        <button
          className="icon-button"
          type="button"
          aria-label="Item anterior"
          onClick={() => slider.current?.slidePrev()}
        >
          <ChevronLeft size={21} aria-hidden="true" />
        </button>
        <div className="gallery-dots" role="group" aria-label="Escolher categoria">
          {services.map(({ slug, name }, index) => (
            <button
              key={slug}
              type="button"
              aria-label={name}
              aria-current={index === selected ? "true" : undefined}
              onClick={() => slider.current?.slideTo(index)}
            >
              <span />
              {index === selected && (
                <motion.span
                  className="gallery-dot-active"
                  layoutId="selected-service"
                  transition={
                    reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 410, damping: 32 }
                  }
                />
              )}
            </button>
          ))}
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label="Próximo item"
          onClick={() => slider.current?.slideNext()}
        >
          <ChevronRight size={21} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
