import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Logo de House & Keeping (símbolo HK) + nombre. El archivo está en /public/logo-hk.png. */
export default function Brand({ tagline = false }: { tagline?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label={`${site.name} — inicio`}>
      <span className="brand-mark">
        <Image src="/logo-hk.png" alt="" width={38} height={38} priority />
      </span>
      <span className="brand-text">
        <span className="brand-name">{site.name}</span>
        {tagline && <span className="brand-tag">{site.tagline}</span>}
      </span>
    </Link>
  );
}
