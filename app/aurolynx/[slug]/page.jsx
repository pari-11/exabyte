import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Section from "@/components/ui/Section";
import SaveTag from "@/components/sale/SaveTag";
import ProductGallery from "@/components/ui/ProductGallery";
import KitPrice, { kitPrice } from "@/components/ui/KitPrice";
import OrderButton from "@/components/ui/OrderButton";
import { kits, kitAudience } from "@/data/kits";
import { kitGuides } from "@/data/kitGuides";

// Static export: one page is written for each kit, and nothing else exists.
export const dynamicParams = false;

export function generateStaticParams() {
  return kits.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const kit = kits.find((item) => item.slug === slug);
  return pageMetadata({
    title: `${kit.name} | Aurolynx | Exabyte Academy`,
    description: kit.description,
    path: `/aurolynx/${kit.slug}/`,
    image: { url: kit.thumb, alt: kit.name },
  });
}

export default async function KitPage({ params }) {
  const { slug } = await params;
  const kit = kits.find((item) => item.slug === slug);
  const guide = kitGuides[kit.slug];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: kit.name,
          description: kit.description,
          image: kit.photos.map((photo) => `${site.url}${photo.src}`),
          brand: { "@type": "Brand", name: "Aurolynx" },
          offers: {
            "@type": "Offer",
            price: kitPrice(kit),
            priceCurrency: "INR",
            url: `${site.url}/aurolynx/${kit.slug}/`,
          },
        }}
      />
      <Section background="white">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-navy/60">
          <Link href="/aurolynx/kits" className="hover:underline">
            Aurolynx kits
          </Link>
          <span aria-hidden="true"> › </span>
          <span className="text-ink">{kit.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2">
          {kit.photos && <ProductGallery photos={kit.photos} />}

          <div>
            <p className="text-sm font-semibold uppercase text-rose">Aurolynx</p>
            <h1 className="mt-1 font-heading text-3xl font-semibold text-ink">
              {kit.name}
            </h1>
            {site.discountActive && (
              <p className="mt-3 inline-block rounded-md bg-[#8f1f2b] px-3 py-1 font-heading text-sm font-bold uppercase tracking-wide text-[#ffe08a]">
                Year-End Sale · Limited period offer
              </p>
            )}
            <p className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-semibold text-ink">
              <KitPrice kit={kit} />
              <SaveTag kit={kit} />
            </p>
            <OrderButton kit={kit} className="mt-4 w-full sm:w-auto" />
            <p className="mt-2 text-sm text-navy/60">
              We will confirm your order and payment on WhatsApp.
            </p>
            <p className="mt-4 border-t border-line pt-4 text-navy/80">
              {kit.description}
            </p>
            <p className="mt-4 text-sm text-navy/60">
              For {kitAudience.join(" · ")}
            </p>
            {guide && (
              <>
                <h2 className="mt-6 border-t border-line pt-4 font-semibold text-ink">
                  What you will explore
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-navy/80">
                  {guide.map((section) => (
                    <li key={section.title}>{section.title}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

      </Section>
    </main>
  );
}
