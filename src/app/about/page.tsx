import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { archive, chapters, milestones } from "@/content/story";
import { img, videos } from "@/content/media";
import { RecordShowcase } from "@/components/home/RecordShowcase";
import { Hoop } from "@/components/ui/Hoop";
import { CircularText } from "@/components/ui/CircularText";
import { Ribbon } from "@/components/ui/Ribbon";
import { Reveal, StaggerWords, CircleReveal } from "@/components/ui/Reveal";
import { Sparkles, Star } from "@/components/ui/Sparkles";
import { VideoTile } from "@/components/ui/VideoTile";
import { cn } from "@/lib/format";

export const metadata: Metadata = pageMeta({
  title: "Meet Ryana Singh, Hula Hooper & Dancer",
  description:
    "Ryana Singh is a Bharatanatyam-trained dancer, professional hula hoop performer, India Book of Records holder and the founder of Ryflo.",
  path: "/about",
  card: "about",
});

const portrait = img("ryana/portraits/ryana-pink-hoop", "Ryana smiling through a pink taped hula hoop");

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="grain relative isolate overflow-hidden bg-blush pb-24 pt-32 md:pt-40">
        <Ribbon variant="loop" className="-left-24 bottom-10 w-[640px] opacity-70" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <Reveal>
              <p className="eyebrow text-rose">Meet Ryana</p>
            </Reveal>
            <h1 className="display mt-5 text-[clamp(3rem,7vw,6.8rem)]">
              <StaggerWords text="The story of" />
              <br />
              <em>
                <StaggerWords text="Ryana Singh." delay={0.2} />
              </em>
            </h1>
            <Reveal delay={0.3}>
              <p className="mt-7 max-w-xl text-lg text-wine/80">
                Classical dancer, hula hoop performer, teacher, India Book of Records holder — and the founder of Ryflo.
              </p>
            </Reveal>
          </div>
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="absolute inset-[-9%]">
              <Hoop thickness={3} speed={8} tilt={62} />
            </div>
            <CircleReveal className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[3rem] bg-ivory shadow-[0_40px_80px_-30px_rgba(88,11,29,0.55)]">
              <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} sizes="(min-width:1024px) 34vw, 90vw" priority className="h-full w-full object-cover object-top" />
            </CircleReveal>
            <div className="absolute -bottom-6 -left-8 w-32 rounded-full bg-wine p-1 text-blush shadow-xl">
              <CircularText text="DANCER • HOOPER • CREATOR • " duration={16}>
                <Star className="h-5 w-5 text-blush-deep" />
              </CircularText>
            </div>
            <Sparkles className="-inset-8" />
          </div>
        </div>
      </section>

      {/* long-form chapters */}
      <section className="bg-ivory py-24 md:py-36" aria-label="Ryana's journey">
        <div className="mx-auto max-w-[1100px] space-y-28 px-4 sm:px-6 md:space-y-40 lg:px-10">
          {chapters.map((c, i) => (
            <article key={c.id} className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
              <CircleReveal
                className={cn(
                  "relative aspect-square overflow-hidden bg-blush",
                  i === 1 ? "rounded-full" : "rounded-[3rem]",
                  i % 2 === 1 && "md:order-2",
                )}
              >
                <Image src={c.aboutImage.src} alt={c.aboutImage.alt} width={c.aboutImage.width} height={c.aboutImage.height} sizes="(min-width:768px) 45vw, 92vw" className="h-full w-full object-cover object-[50%_25%]" />
              </CircleReveal>
              <Reveal>
                <p className="eyebrow text-rose">Chapter {c.number}</p>
                <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">
                  The <em>{c.title.replace("The ", "")}</em>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-wine/80">{c.body}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* milestones */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="milestones-title">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-10 hidden w-[520px] opacity-40 lg:block">
          <Hoop thickness={1.4} speed={30} seams={false} />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-rose">Milestones</p>
              <h2 id="milestones-title" className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">
                A journey <em>in circles.</em>
              </h2>
            </div>
            <p className="max-w-sm text-lg text-wine/70">Six turns of the hoop — from the first classical steps to a brand of her own.</p>
          </Reveal>

          <ol className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.label} delay={(i % 3) * 0.08} className={cn("group", i % 3 === 1 && "lg:mt-16")}>
                <div className="relative">
                  <div className={cn("aspect-[4/5] overflow-hidden bg-blush", i % 2 ? "rounded-[2rem]" : "rounded-t-full rounded-b-[2rem]")}>
                    <Image
                      src={m.image.src}
                      alt={m.image.alt}
                      width={m.image.width}
                      height={m.image.height}
                      sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="display absolute -bottom-6 left-5 grid h-14 w-14 place-items-center rounded-full bg-wine text-xl text-blush ring-4 ring-cream">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="eyebrow mt-10 text-rose">{m.label}</p>
                <p className="mt-3 max-w-sm text-lg leading-snug text-wine/80">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <RecordShowcase />

      {/* archive scrapbook */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="archive-title">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-rose">From the archive</p>
            <h2 id="archive-title" className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">
              Always <em>on stage.</em>
            </h2>
            <p className="mt-5 text-lg text-wine/75">Yearbook pages, prize days and stage nights — a life that has always been about dance and performance.</p>
          </div>
          <ul className="mt-14 columns-2 gap-5 md:columns-3 lg:columns-4">
            {archive.map((a, i) => (
              <li key={a.src} className="mb-5 break-inside-avoid">
                <Reveal delay={(i % 4) * 0.06}>
                  <div className={cn("overflow-hidden bg-blush p-2 shadow-[0_20px_40px_-25px_rgba(88,11,29,0.5)]", i % 3 === 0 ? "rotate-[-1.5deg] rounded-xl" : i % 3 === 1 ? "rotate-[1.2deg] rounded-xl" : "rounded-xl")}>
                    <Image src={a.src} alt={a.alt} width={a.width} height={a.height} sizes="(min-width:1024px) 22vw, 45vw" className="h-auto w-full rounded-lg" />
                  </div>
                </Reveal>
              </li>
            ))}
            <li className="mb-5 break-inside-avoid">
              <div className="aspect-[9/16] overflow-hidden rounded-xl">
                <VideoTile video={videos.childhood} />
              </div>
            </li>
          </ul>
        </div>
      </section>

    </>
  );
}
