import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReachUs } from "@/components/ui/ReachUs";
import { classOfferings, disciplines, studentGallery } from "@/content/services";
import { videos } from "@/content/media";
import { Reveal, CircleReveal } from "@/components/ui/Reveal";
import { VideoTile } from "@/components/ui/VideoTile";
import { ButtonLink } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { cn } from "@/lib/format";

export const metadata: Metadata = pageMeta({
  title: "Hula Hoop & Semi-Classical Dance Classes",
  description:
    "Beginner and advanced classes in hula hooping and semi-classical dance with Ryana Singh, plus private sessions and workshops, in the studio or online.",
  path: "/classes",
  card: "classes",
});

const approach = [
  { title: "Performer's experience", text: "Learn from someone who hoops and dances on stage — moves that work in real routines, not just in practice." },
  { title: "Classical foundation", text: "Bharatanatyam taught Ryana rhythm and expression; she brings that musicality into every lesson." },
  { title: "Movement as art", text: "Hoop or no hoop, it's self-expression: posture, lines, flow and the joy of finding your own style." },
  { title: "Patient & playful", text: "From a very first spin or step to a full routine, at a pace that keeps it fun." },
];

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Classes & workshops"
        title="Learn hula hoop"
        accent="& classical dance."
        intro="Beginner and advanced classes in both hula hooping and semi-classical dance, plus private sessions and workshops — in the studio or live online."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#enquire" size="lg">
            Learn with Ryana
          </ButtonLink>
          <ButtonLink href="#offerings" size="lg" variant="outline">
            See the classes
          </ButtonLink>
        </div>
      </PageHeader>

      <section id="offerings" className="bg-ivory py-24 md:py-32" aria-label="Class types">
        <div className="mx-auto max-w-[1440px] space-y-24 px-4 sm:px-6 md:space-y-32 lg:px-10">
          {disciplines.map((d, i) => {
            const photo = (
              <CircleReveal className="relative aspect-square overflow-hidden rounded-full bg-blush">
                <Image src={d.image.src} alt={d.image.alt} width={d.image.width} height={d.image.height} sizes="(min-width:768px) 45vw, 92vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </CircleReveal>
            );
            return (
              <article key={d.id} id={d.id} className="grid scroll-mt-24 items-center gap-10 md:grid-cols-2 md:gap-20">
                <div className={cn(i % 2 === 1 && "md:order-2")}>
                  {d.gallery ? (
                    <Link href={d.gallery.href} aria-label={d.gallery.label} className="group relative block rounded-full">
                      {photo}
                      <span className="absolute bottom-[6%] left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ivory px-5 py-2.5 text-sm font-semibold shadow-lg transition group-hover:bg-wine group-hover:text-blush">
                        {d.gallery.label} <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ) : (
                    photo
                  )}
                </div>
                <Reveal>
                  <h2 className="display text-[clamp(2.6rem,6vw,5rem)]">
                    {d.title} <em>{d.accent}</em>
                  </h2>
                  <p className="mt-5 max-w-md text-lg text-wine/75">{d.blurb}</p>
                  <ul className="mt-8 divide-y divide-wine/15 border-y border-wine/15">
                    {classOfferings
                      .filter((c) => c.group === d.id)
                      .map((c) => (
                        <li key={c.id} className="py-6">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="display text-3xl">{c.level}</h3>
                            <p className="text-sm text-wine/65">{c.for}</p>
                          </div>
                          <p className="mt-2 text-wine/75">{c.blurb}</p>
                        </li>
                      ))}
                  </ul>
                  <ButtonLink href="#enquire" variant="outline" className="mt-8">
                    Enquire about this
                  </ButtonLink>
                </Reveal>
              </article>
            );
          })}
          <div className="grid gap-16 md:grid-cols-2 md:gap-20">
            {classOfferings
              .filter((c) => c.group === "together")
              .map((c) => (
                <article key={c.id}>
                  <CircleReveal className="relative aspect-[4/3] overflow-hidden rounded-[3rem] bg-blush">
                    <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(min-width:768px) 45vw, 92vw" className="h-full w-full object-cover object-[50%_30%]" />
                  </CircleReveal>
                  <Reveal>
                    <p className="eyebrow mt-8 text-rose">{c.for}</p>
                    <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">{c.title}</h2>
                    <p className="mt-4 max-w-md text-lg text-wine/75">{c.blurb}</p>
                    <ButtonLink href="#enquire" variant="outline" className="mt-7">
                      Enquire about this
                    </ButtonLink>
                  </Reveal>
                </article>
              ))}
          </div>
        </div>
      </section>

      <Marquee className="bg-wine text-blush" items={["Spin", "Mudra", "Flow", "Rhythm", "Isolate", "Expression"]} />

      <section className="bg-cream py-24 md:py-32" aria-labelledby="approach-title">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div>
            <p className="eyebrow text-rose">How Ryana teaches</p>
            <h2 id="approach-title" className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">
              A dancer&apos;s ear, <em>a hooper&apos;s heart.</em>
            </h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2">
              {approach.map((a) => (
                <li key={a.title} className="border-t border-wine/20 pt-5">
                  <h3 className="display text-2xl">{a.title}</h3>
                  <p className="mt-2 text-wine/75">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="row-span-2 overflow-hidden rounded-t-full rounded-b-[2rem]">
              <VideoTile video={videos.online2} />
            </div>
            {[studentGallery[0], classOfferings[2].image].map((s, i) => (
              <div key={s.src} className={cn("aspect-square overflow-hidden", i ? "rounded-[2rem]" : "rounded-full")}>
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="25vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 bg-ivory py-24 md:py-32" aria-labelledby="enquire-title">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
          <h2 id="enquire-title" className="display text-[clamp(2.6rem,6vw,5rem)]">
            Learn <em>with Ryana.</em>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-wine/75">Ask about formats, timings and fees, for hooping or semi-classical dance.</p>
          <ReachUs subject="Class enquiry" className="mt-9 justify-center" />
        </div>
      </section>
    </>
  );
}
