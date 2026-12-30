import { site } from "@/data/site";

const academyImage = {
  url: "/images/share/academy.jpg",
  width: 1200,
  height: 630,
  alt: "A robotics class at Exabyte Academy",
};

export const kitsImage = {
  url: "/images/share/kits.jpg",
  width: 1200,
  height: 630,
  alt: "Aurolynx robotics and electronics learning kits",
};

// The homepage's link preview during the year-end sale.
export const saleImage = {
  url: "/images/share/year-end-kits.jpg",
  width: 1200,
  height: 630,
  alt: "Aurolynx learning kits stacked as a gift",
};

// What a page needs for search results and link previews: its title, its one
// official (canonical) address and the preview card. `path` ends with a slash,
// like the pages themselves (see next.config.mjs).
export function pageMetadata({ title, description, path, image = academyImage }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
