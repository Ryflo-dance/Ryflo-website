import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { RecordStrip } from "@/components/home/RecordStrip";
import { ShopSection } from "@/components/home/ShopSection";
import { LearnSection } from "@/components/home/LearnSection";
import { BookSection } from "@/components/home/BookSection";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Marquee } from "@/components/ui/Marquee";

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
      <FinalCTA />
    </>
  );
}
