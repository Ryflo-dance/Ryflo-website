import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { record } from "@/content/story";
import { Reveal } from "@/components/ui/Reveal";

/** Compact pointer to the full record story on /about#record. */
export function RecordStrip() {
  return (
    <section className="bg-wine text-blush" aria-label="India Book of Records">
      <Reveal className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <Link
          href="/about#record"
          className="group flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left"
        >
          <span className="relative size-20 shrink-0 overflow-hidden rounded-full ring-2 ring-[#f6d58a]">
            <Image
              src={record.images.portrait.src}
              alt={record.images.portrait.alt}
              width={record.images.portrait.width}
              height={record.images.portrait.height}
              sizes="80px"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="display bg-[linear-gradient(100deg,#f6d58a,#fff1c9,#ffb3dc,#f6d58a)] bg-clip-text text-6xl leading-none text-transparent">
            {record.highlight.value}
          </span>
          <span className="flex-1">
            <span className="eyebrow block text-[#f6d58a]">{record.publication}</span>
            <span className="mt-1 block font-serif text-xl italic text-blush/90">
              {record.highlight.label}, on one leg.
            </span>
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-blush group-hover:text-[#f6d58a]">
            The record story
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
