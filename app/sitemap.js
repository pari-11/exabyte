import { courses } from "@/data/courses";
import { kits } from "@/data/kits";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = [
    "/",
    "/courses/",
    ...courses.map((course) => `/courses/${course.slug}/`),
    "/robotics-summer-camp/",
    "/aurolynx/",
    "/aurolynx/kits/",
    ...kits.map((kit) => `/aurolynx/${kit.slug}/`),
    "/about/",
    "/contact/",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
