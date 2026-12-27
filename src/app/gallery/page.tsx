import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";

export const metadata: Metadata = pageMeta({
  title: "Hula Hoop & Dance Gallery",
  description:
    "Photos and videos of Ryana Singh: live hula hoop performances, classes, semi-classical dance and her India Book of Records day.",
  path: "/gallery",
  card: "gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        className="md:pb-20"
        eyebrow="Gallery"
        title="Rooftops, stages"
        accent="& studio floors."
        intro="Performances, classes, record day and old yearbook pages — a scrapbook from Ryana's world."
      />
      <section className="bg-ivory py-14 md:py-20" aria-label="Photos and videos">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Gallery />
        </div>
      </section>
    </>
  );
}
