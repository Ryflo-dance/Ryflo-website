import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";

export const metadata: Metadata = pageMeta({
  title: "Semi-Classical Dance Photos & Videos",
  description:
    "Ryana Singh's semi-classical dance in photos and videos: mudras, expressions and poses rooted in her Bharatanatyam training.",
  path: "/gallery/semi-classical",
  card: "semi-classical",
});

export default function SemiClassicalGalleryPage() {
  return (
    <>
      <PageHeader
        className="md:pb-20"
        eyebrow="Gallery"
        title="Semi-classical"
        accent="dance."
        intro="Ryana's classical side: no hoops, just dance."
      />
      <section className="bg-ivory py-14 md:py-20" aria-label="Photos and videos">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Gallery initial="dance" />
        </div>
      </section>
    </>
  );
}
