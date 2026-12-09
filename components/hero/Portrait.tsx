/**
 * Hero portrait: the photo sits in a squircle, offset against a tilted
 * "spec card" outline in the accent colour, with a soft glow behind.
 * Served by next/image (AVIF/WebP, responsive sizes); `priority` because it's above the fold.
 */
import Image from "next/image";
import { profile } from "@/data/profile";

export default function Portrait() {
  const { photo } = profile.hero;
  return (
    <div className="relative mx-auto w-40 sm:w-52 md:w-64 lg:w-72">
      <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-6 rounded-[2rem] border-2 border-accent/70" />
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface-2">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={300}
          height={300}
          priority
          sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, (min-width: 640px) 208px, 160px"
          className="aspect-square h-auto w-full object-cover"
        />
      </div>
      <p
        aria-hidden
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
      >
        nashik · IN
      </p>
    </div>
  );
}
