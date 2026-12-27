import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { FindYourShine } from "@/components/shop/FindYourShine";
import { Marquee } from "@/components/ui/Marquee";

export const metadata: Metadata = pageMeta({
  title: "Hula Hoop Tapes & Taped Hoops",
  description:
    "Shop holographic hula hoop tapes in seven colours, or a hula hoop that arrives ready taped. Chosen by performer Ryana Singh and shipped across India.",
  path: "/shop",
  card: "shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Ryflo Shop"
        title="Hoop tapes"
        accent="& taped hoops."
        intro="Tape your own hoop, or get one ready to spin."
      />
      <Marquee className="holo-surface text-wine" items={["Lilac", "Bubblegum Pink", "Cotton Candy", "Kiwi Gold", "Rainbow", "Orange Pop", "Neon Lemon"]} />
      <section className="bg-ivory pb-28 pt-20 md:pb-40" aria-label="Products">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ShopGrid />
        </div>
      </section>
      <section className="bg-ivory pb-28" aria-label="Find your shine">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <FindYourShine />
        </div>
      </section>
    </>
  );
}
