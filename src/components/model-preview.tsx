"use client";

import { Maximize2, X } from "lucide-react";
import { ServiceArtwork } from "./service-artwork";
import type { ServiceSlug } from "../config/services";
import { useId, useRef } from "react";

export function ModelPreview({ slug, name }: { slug: ServiceSlug; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const captionId = useId();

  return (
    <>
      <button
        type="button"
        className="model-preview"
        aria-label={`Ampliar ${name}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <ServiceArtwork slug={slug} />
        <span>
          <Maximize2 size={17} aria-hidden="true" /> Ampliar
        </span>
      </button>
      <dialog
        ref={dialog}
        className="model-dialog"
        aria-labelledby={titleId}
        aria-describedby={captionId}
      >
        <div className="model-dialog-header">
          <h2 id={titleId}>{name}</h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Fechar visualização"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <figure>
          <ServiceArtwork slug={slug} />
          <figcaption id={captionId}>Ilustração conceitual de demonstração.</figcaption>
        </figure>
      </dialog>
    </>
  );
}
