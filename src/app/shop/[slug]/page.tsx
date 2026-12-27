import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProduct, products } from "@/content/products";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductCard } from "@/components/shop/ProductCard";
import { site } from "@/content/site";
import { formatINR } from "@/lib/format";
import { jsonLdHtml, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const kind = p.category === "tapes" ? "Holographic Hula Hoop Tape" : "Ready to Spin";
  return pageMeta({
    title: `${p.name}: ${kind}`,
    description: `${p.tagline} ${p.category === "tapes" ? "Holographic hula hoop tape" : "A hula hoop wrapped in the tape colour you choose"} by Ryflo${p.price !== null ? `, ${formatINR(p.price)}` : ""}. Shipping across India.`,
    path: `/shop/${p.slug}`,
    card: `shop-${p.slug}`,
    fallbackImage: p.images[0].src,
  });
}

/** The page frame shows instantly; the product streams in once the URL is known. */
export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" aria-busy="true" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<PageProps<"/shop/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);

  const url = `${site.url}/shop/${product.slug}`;
  const crumbs = [
    { name: "Home", item: site.url },
    { name: "Shop", item: `${site.url}/shop` },
    { name: product.name, item: url },
  ];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    sku: product.slug,
    name: `Ryflo ${product.name}`,
    description: product.description,
    image: product.images.map((i) => `${site.url}${i.src}`),
    brand: { "@type": "Brand", name: "Ryflo" },
    ...(product.price !== null && {
      offers: {
        "@type": "Offer",
        url,
        seller: { "@id": `${site.url}/#organization` },
        priceCurrency: "INR",
        price: product.price,
        availability: product.status === "in-stock" || product.status === "low-stock" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml([jsonLd, breadcrumbs])} />
      <section className="overflow-x-clip bg-ivory pb-24 pt-28 md:pt-36">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link href="/shop" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-wine/70 hover:text-wine">
            <ArrowLeft className="h-4 w-4" /> Back to the shop
          </Link>
          <ProductDetail product={product} />
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-cream py-24" aria-labelledby="related-title">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <h2 id="related-title" className="display text-[clamp(2.4rem,5vw,4rem)]">
              More <em>shine.</em>
            </h2>
            <ul className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug} className="mx-auto w-full max-w-[320px]">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
