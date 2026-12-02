"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef } from "react";

export function ModelPreview({ image, name }: { image: string; name: string }) {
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
        <Image src={image} alt="" width={800} height={520} />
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
          <Image src={image} alt="" width={800} height={520} />
          <figcaption id={captionId}>Ilustração conceitual de demonstração.</figcaption>
        </figure>
      </dialog>
    </>
  );
}
