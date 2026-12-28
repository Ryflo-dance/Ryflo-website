import Image from "next/image";
import Link from "next/link";
import { img } from "@/content/media";
import { products } from "@/content/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { FindYourShine } from "@/components/shop/FindYourShine";
import { Reveal, StaggerWords } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Ribbon } from "@/components/ui/Ribbon";

const hoopShots = [
  img("products/hoops/taped-hoops-close", "Taped hula hoops in several colours, close up"),
  img("products/tapes/bubblegum-pink-hoop", "Two hoops wrapped in pink tape on the grass"),
  img("products/tapes/neon-lemon-hoop", "Hoops wrapped in neon lemon tape on the grass"),
  img("products/tapes/orange-pop-hoop", "Hoops wrapped in orange tape on the grass"),
];

export function ShopSection() {
  const featured = ["taped-hula-hoop", "lilac", "bubblegum-pink", "rainbow"].flatMap((s) => products.filter((p) => p.slug === s));
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-36" aria-labelledby="shop-title">
      <Ribbon variant="wave" className="-right-32 top-10 w-[600px] opacity-60" rotate={-6} width={14} />
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-rose">The Ryflo Shop</p>
            </Reveal>
            <h2 id="shop-title" className="display mt-5 max-w-4xl text-[clamp(2.8rem,7.5vw,6.6rem)]">
              <StaggerWords text="Your hoop deserves" />
              <br />
              <StaggerWords text="a little" delay={0.2} /> <em><StaggerWords text="sparkle." wordClassName="holo-text pr-2" delay={0.3} /></em>
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-lg text-wine/75">Discover tapes and hoops made to move, shine, and stand out.</p>
            <ButtonLink href="/shop" variant="outline" className="mt-6">
              Shop tapes and hoops
            </ButtonLink>
          </Reveal>
        </div>

        {/* staggered, off-grid product line-up */}
        <div className="mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6 [scrollbar-width:none] md:mt-24 md:grid md:grid-cols-4 md:gap-10 md:overflow-visible">
          {featured.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 0.1}
              className="w-[72vw] shrink-0 snap-center sm:w-[44vw] md:w-auto"
              style={{ marginTop: `${[0, 5, 1.5, 7][i]}rem` }}
            >
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        {/* the tapes on real hoops */}
        <Reveal className="mt-16 md:mt-24">
          <Link href="/shop/taped-hula-hoop" aria-label="See the Taped Hula Hoop" className="group grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {hoopShots.map((h) => (
              <span key={h.src} className="block aspect-[4/3] overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
                <Image src={h.src} alt={h.alt} width={h.width} height={h.height} sizes="(min-width: 768px) 24vw, 48vw" className="h-full w-full object-cover transition duration-[1.2s] ease-[var(--ease-flow)] group-hover:scale-105" />
              </span>
            ))}
          </Link>
        </Reveal>

        <div className="mt-20 md:mt-32">
          <FindYourShine initial="cotton-candy" />
        </div>
      </div>
    </section>
  );
}
