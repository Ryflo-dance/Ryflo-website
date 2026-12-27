import { eventTypes, performanceReel } from "@/content/services";
import { videos } from "@/content/media";
import { VideoTile } from "@/components/ui/VideoTile";
import { Reveal, StaggerWords } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CircularText } from "@/components/ui/CircularText";
import { Star } from "@/components/ui/Sparkles";

/** Cinematic performance showcase with spotlight + reel. */
export function BookSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-blush md:py-36" aria-labelledby="book-title">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-35">
        <VideoTile video={videos.flowArt} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(40%_55%_at_50%_0%,rgba(255,220,240,0.35),transparent_70%),linear-gradient(180deg,rgba(42,6,16,0.55),rgba(42,6,16,0.92)_70%)]" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="eyebrow text-blush-deep">Book Ryana for events</p>
          </Reveal>
          <h2 id="book-title" className="display mt-5 text-[clamp(3rem,9vw,8rem)]">
            <StaggerWords text="Let the hoops" />
            <br />
            <em><StaggerWords text="steal the show." delay={0.2} /></em>
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-blush/80">
              Bring movement, energy, and something unforgettable to your next event.
            </p>
            <ul className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-2.5">
              {eventTypes.slice(0, 5).map((e) => (
                <li key={e} className="rounded-full border border-blush/25 px-4 py-2 text-sm backdrop-blur">
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/performances#book" variant="holo" size="lg">
                Book for your event
              </ButtonLink>
              <ButtonLink href="/performances" variant="outline-light" size="lg">
                See performances
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* reel — hover to play, or plays by itself on touch screens */}
        <div className="relative mt-20 md:mt-28">
          <div className="absolute -top-16 right-4 z-10 hidden w-32 text-blush md:block">
            <CircularText text="LIVE • ON STAGE • IN FLOW • " duration={14} reverse>
              <Star className="h-5 w-5 text-blush-deep" />
            </CircularText>
          </div>
          <ul className="grid grid-cols-2 items-start gap-3 sm:grid-cols-4 sm:gap-4 lg:gap-6">
            {performanceReel.filter((v) => v !== videos.flowArt && v !== videos.goldenHour && v !== videos.whiteRoom).map((v) => (
              <li
                key={v.src}
                className="relative aspect-[3/4] overflow-hidden rounded-[999px_999px_1.5rem_1.5rem] even:mt-6 sm:aspect-[9/16] lg:rounded-b-[2rem] lg:even:mt-12"
              >
                <VideoTile video={v} mode="hover" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-12 text-center font-serif text-sm italic leading-snug lg:p-5 lg:pt-16 lg:text-lg">
                  {v.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
