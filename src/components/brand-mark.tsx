import Image from "next/image";
import { officialLogo } from "../config/brand";

export function BrandMark() {
  if (officialLogo) {
    return (
      <picture>
        <source srcSet={officialLogo.webp} type="image/webp" />
        <Image
          src={officialLogo.src}
          width={officialLogo.width}
          height={officialLogo.height}
          className="official-logo"
          alt="MJ Tecnology"
        />
      </picture>
    );
  }

  return (
    <>
      <span className="wordmark-initials">MJ</span>
      <span>Tecnology</span>
    </>
  );
}
