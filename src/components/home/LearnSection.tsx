"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { classOfferings } from "@/content/services";
import { Reveal, StaggerWords } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Hoop } from "@/components/ui/Hoop";
import { CircularText } from "@/components/ui/CircularText";
import { cn } from "@/lib/format";

export function LearnSection() {
  const [active, setActive] = useState(0);
  const current = classOfferings[active];
  return (
    <section className="relative overflow-hidden bg-blush py-20 md:py-28" aria-labelledby="learn-title">
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        {/* layered, circular image stage */}
        <div className="relative order-2 lg:order-1">
          <div>
            <div className="relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[560px]">
              <div className="absolute inset-[-4%]">
                <Hoop thickness={3} speed={9} />
              </div>
              <div className="absolute inset-[3%] overflow-hidden rounded-full bg-ivory">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={{ clipPath: "circle(0% at 50% 50%)" }}
                    animate={{ clipPath: "circle(75% at 50% 50%)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
                  >
                    <Image
                      src={current.image.src}
                      alt={current.image.alt}
                      width={current.image.width}
                      height={current.image.height}
                      sizes="560px"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="absolute -right-2 bottom-4 w-24 rounded-full bg-wine sm:-right-6 sm:bottom-6 sm:w-36 p-1 text-blush shadow-xl">
                <CircularText text="LEARN THE FLOW • LEARN THE FLOW • " duration={16}>
                  <span className="display text-3xl italic">R</span>
                </CircularText>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow text-rose">Learn to hoop with Ryana</p>
          </Reveal>
          <h2 id="learn-title" className="display mt-5 text-[clamp(2.6rem,6vw,5.2rem)]">
            <StaggerWords text="Your flow" />
            <br />
            <em><StaggerWords text="starts here." delay={0.2} /></em>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg text-wine/75">
              Whether you&apos;re picking up a hoop for the first time or finding your next move, discover the joy of
              hooping with Ryana.
            </p>
          </Reveal>

          {/* compact list: full descriptions live on /classes */}
          <ul className="mt-10 border-t border-wine/15">
            {classOfferings.map((c, i) => (
              <li key={c.id} className="border-b border-wine/15">
                <a
                  href={`/classes?type=${c.id}#enquire`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="eyebrow w-6 text-wine/40">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("display block text-[clamp(1.5rem,2.6vw,2.1rem)] transition", active === i && "italic")}>
                      {c.title}
                    </span>
                    <span className="mt-1 block text-sm text-wine/60">{c.for}</span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-wine/25 transition duration-500 group-hover:rotate-45 group-hover:bg-wine group-hover:text-blush">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Reveal className="mt-8">
            <ButtonLink href="/classes#enquire" size="lg">
              Learn with Ryana
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
