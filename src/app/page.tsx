import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { RecordStrip } from "@/components/home/RecordStrip";
import { ShopSection } from "@/components/home/ShopSection";
import { LearnSection } from "@/components/home/LearnSection";
import { BookSection } from "@/components/home/BookSection";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { Marquee } from "@/components/ui/Marquee";

export const metadata: Metadata = pageMeta({
  title: "Ryflo | Hula Hoop Tapes, Classes & Shows by Ryana Singh",
  absoluteTitle: true,
  description: site.description,
  path: "/",
  card: "home",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        className="holo-surface text-wine"
        items={["Holographic hoop tapes", "Classes with Ryana", "Live performances", "India Book of Records holder"]}
      />
      <Story />
      <RecordStrip />
      <ShopSection />
      <LearnSection />
      <BookSection />
      <GalleryTeaser />
    </>
  );
}
