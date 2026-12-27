import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReachUs } from "@/components/ui/ReachUs";
import { RecordStrip } from "@/components/home/RecordStrip";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { recordGallery } from "@/content/services";
import { cn } from "@/lib/format";
import { VideoTile } from "@/components/ui/VideoTile";
import { videos } from "@/content/media";

export const metadata: Metadata = pageMeta({
  title: "Hula Hoop Record Attempts",
  description:
    "Dreaming of a hula hoop record? India Book of Records holder Ryana Singh can help you, your child or your group go after one.",
  path: "/record-with-ryana",
  card: "records",
});


export default function RecordWithRyanaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Record with Ryana"
        title="Make a record"
        accent="with Ryana."
        intro="Ryana holds an India Book of Records title for hula hoop knee spins. Now she can help you, your child or your group go after a record of your own."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#enquire" size="lg">
            Start the conversation
          </ButtonLink>
        </div>
      </PageHeader>

      <RecordStrip />

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="record-days-title">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-rose">Record days</p>
            <h2 id="record-days-title" className="display mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4.6rem)]">
              Big smiles, <em>bigger certificates.</em>
            </h2>
          </Reveal>
          <ul className="mt-14 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {recordGallery.map((im, i) => (
              <Reveal as="li" key={im.src} delay={i * 0.06} className={cn("overflow-hidden rounded-[2rem] bg-blush", i % 2 === 1 && "lg:mt-12")}>
                <Image
                  src={im.src}
                  alt={im.alt}
                  width={im.width}
                  height={im.height}
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-20 grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-14">
            <div className="aspect-video overflow-hidden rounded-[2rem] bg-ink">
              <VideoTile video={videos.inTheNews} />
            </div>
            <div>
              <p className="eyebrow text-rose">On the news</p>
              <p className="display mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight">
                Ryana&apos;s record, <em>as it aired on TV.</em>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 bg-cream py-24 md:py-32" aria-labelledby="enquire-title">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
          <h2 id="enquire-title" className="display text-[clamp(2.6rem,6vw,5rem)]">
            Tell Ryana <em>the dream.</em>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-wine/75">No record in mind yet? That&apos;s fine, start with a hello.</p>
          <ReachUs subject="Record attempt" className="mt-9 justify-center" />
        </div>
      </section>
    </>
  );
}
