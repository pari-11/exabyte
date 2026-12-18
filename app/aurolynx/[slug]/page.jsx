import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import Section from "@/components/ui/Section";
import KitGuide from "@/components/ui/KitGuide";
import { kits } from "@/data/kits";
import { kitGuides } from "@/data/kitGuides";

// Static export: one page is written for each kit, and nothing else exists.
export const dynamicParams = false;

export function generateStaticParams() {
  return kits.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const kit = kits.find((item) => item.slug === slug);
  return {
    title: `${kit.name} | Aurolynx | Exabyte Academy`,
    description: kit.description,
  };
}

export default async function KitPage({ params }) {
  const { slug } = await params;
  const kit = kits.find((item) => item.slug === slug);

  return (
    <main>
      <Section
        background="none"
        className="aurolynx-hero overflow-hidden text-white"
      >
        <div className="relative z-10">
          <Link
            href="/aurolynx"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-white/90 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaArrowLeft size={12} aria-hidden="true" />
            All kits
          </Link>
          <h1 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold">
            {kit.name}
          </h1>
          <p className="mt-4 max-w-xl text-white/90">{kit.description}</p>
        </div>
      </Section>

      <Section background="white">
        <div className="mx-auto max-w-3xl">
          {kitGuides[kit.slug] && <KitGuide sections={kitGuides[kit.slug]} />}
        </div>
      </Section>
    </main>
  );
}
