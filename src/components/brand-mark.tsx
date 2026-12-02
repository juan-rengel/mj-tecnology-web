import Image from "next/image";
import { officialLogo } from "../config/brand";

export function BrandMark() {
  if (officialLogo) {
    return (
      <Image
        src={officialLogo.src}
        width={officialLogo.width}
        height={officialLogo.height}
        className="official-logo"
        alt="MJ Tecnology"
      />
    );
  }

  return (
    <>
      <span className="wordmark-initials">MJ</span>
      <span>Tecnology</span>
    </>
  );
}
