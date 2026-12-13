import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { RecordStrip } from "@/components/home/RecordStrip";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { recordGallery } from "@/content/services";
import { record } from "@/content/story";
import { cn } from "@/lib/format";
import { Hoop } from "@/components/ui/Hoop";
import { VideoTile } from "@/components/ui/VideoTile";
import { videos } from "@/content/media";

const hero = record.images.hero;

export const metadata: Metadata = {
  title: "Record with Ryana",
  description:
    "Dreaming of a hula hoop record? Reach out to India Book of Records holder Ryana Singh about record attempts for yourself, your child or your group.",
};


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

      <section id="enquire" className="relative scroll-mt-20 overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="enquire-title">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
          <div>
            <Reveal>
              <p className="eyebrow text-rose">Record enquiry</p>
              <h2 id="enquire-title" className="display mt-5 text-[clamp(2.6rem,5.5vw,4.6rem)]">
                Tell Ryana <em>the dream.</em>
              </h2>
              <p className="mt-6 max-w-md text-lg text-wine/75">
                No idea what record yet? That&apos;s fine — share a few details and Ryana will get back to you personally.
              </p>
            </Reveal>
            <div className="relative mx-auto mt-14 hidden w-[78%] max-w-[380px] lg:block">
              <div aria-hidden className="absolute inset-[-9%]">
                <Hoop thickness={2.4} speed={16} seams={false} />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] shadow-[0_40px_80px_-40px_rgba(88,11,29,0.55)]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.width}
                  height={hero.height}
                  sizes="380px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-ivory p-6 shadow-[0_40px_100px_-50px_rgba(88,11,29,0.45)] ring-1 ring-wine/5 sm:p-10 md:p-12">
            <EnquiryForm kind="record" />
          </div>
        </div>
      </section>
    </>
  );
}
