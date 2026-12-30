import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Countdown from "@/components/sale/Countdown";
import SaveTag from "@/components/sale/SaveTag";
import ProductGallery from "@/components/ui/ProductGallery";
import KitPrice, { kitPrice } from "@/components/ui/KitPrice";
import OrderButton from "@/components/ui/OrderButton";
import { kits, kitAudience } from "@/data/kits";
import { kitTopics } from "@/data/kitTopics";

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
  const topics = kitTopics[kit.slug];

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
            <Countdown className="mt-4 w-fit text-center text-[#8f1f2b]" />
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
          </div>
        </div>


        {topics && (
          <div className="mt-14">
            <h2 className="text-center font-heading text-2xl font-semibold text-ink sm:text-3xl">
              What you will explore
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {topics.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex flex-col items-center rounded-2xl border border-peach-line bg-gradient-to-b from-peach-soft to-white p-4 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14224d] text-[#ffd166] sm:h-14 sm:w-14">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-heading text-base font-semibold leading-snug text-ink sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-navy/80">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>
    </main>
  );
}
