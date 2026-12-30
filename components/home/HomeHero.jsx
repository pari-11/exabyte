import Link from "next/link";
import { FaRobot, FaChalkboardTeacher, FaWhatsapp } from "react-icons/fa";
import HeroSlides from "@/components/ui/HeroSlides";
import { site } from "@/data/site";

// Slide order: the original blue hero, the teal Aurolynx kits picture (kits on
// the right; the left fill is a gradient copied from the picture's own left
// edge, floor included, so the join is invisible), a classroom photo and the
// Aurolynx stall photo. The last two are wide pictures made from the photos,
// with a blurred fill on the left for the text.
const heroSlides = [
  {
    background:
      'linear-gradient(135deg, rgba(0,26,77,0.45) 0%, rgba(0,45,122,0.38) 28%, rgba(0,71,184,0.32) 58%, rgba(15,111,214,0.28) 100%), url("/images/bg-2.jpg") center / cover',
    bgOnly: true,
    // Phones only: fills the space where the other slides have a picture.
    points: [
      "Robotics and electronics fundamentals",
      "Coding, microcontrollers and AI",
      "Real projects they build themselves",
    ],
    title: "Turn curiosity into things they build",
    text: "Hands-on robotics and STEM that help your child think, build and create with confidence. Learn with expert mentors, or explore at home with Aurolynx learning kits.",
  },
  {
    background:
      'url("/images/slideshow/kits-teal.jpg") right center / auto 100% no-repeat, linear-gradient(to bottom, #002526 0%, #002828 20%, #002727 40%, #002627 50%, #002325 60%, #002122 70%, #001b1b 79%, #002a29 83%, #003130 88%, #023b3b 92%, #013d3d 100%)',
    // Phones: the picture gets its own band (any width) that fades into a
    // matching backdrop, so nothing overlaps it.
    phoneBand: {
      image: "/images/slideshow/kits-teal-band.jpg",
      ratio: "1086 / 1040",
    },
    phoneBackdrop:
      "linear-gradient(to bottom, #012a2f 0%, #08494c 55%, #0b5558 80%, #04484c 100%)",
    title: "Original learning kits for curious young minds",
    text: "Aurolynx kits, designed in-house, turn electronics and robotics into hands-on experiments your child can try at home.",
  },
  {
    background:
      'url("/images/slideshow/classes-room.jpg") right center / auto 100% no-repeat, linear-gradient(135deg, #1b2c58 0%, #18284f 50%, #14234a 100%)',
    phoneClass: "classes-phone",
    title: "Classes where every child learns by doing",
    text: "Friendly, hands-on sessions led by experienced mentors, with real circuits and real projects in every class.",
  },
  {
    background:
      'url("/images/slideshow/aurolynx-stall.jpg") right center / cover',
    // Phones: the full tall picture, with its own gradient (globals.css).
    phoneClass: "stall-phone",
    title: "Real experiments, real excitement",
    text: "From torch-making challenges to circuits and robot cars, Aurolynx puts hands-on learning in children\'s hands.",
  },
];

// While `site.christmas` is on, the teal Christmas kits picture (stacked boxes
// with a red ribbon) comes first. Otherwise the order above is kept.
const orderedSlides = site.christmas
  ? [
      {
        ...heroSlides.find((slide) => slide.background.includes("kits-teal")),
        title: "Year-end sale: the gift they explore, not just unwrap",
        // the whole of this slide opens the kits page
        href: "/aurolynx/kits",
        text: "Aurolynx robotics and electronics kits at special prices, so the holidays turn into a try-it-yourself adventure.",
      },
      ...heroSlides.filter((slide) => !slide.background.includes("kits-teal")),
    ]
  : heroSlides;

// The sliding banner shared by the Exabyte homepage and the Aurolynx page.
export default function HomeHero() {
  return (
    <HeroSlides slides={orderedSlides}>
        <div className="mt-5 flex gap-3">
          <Link
            href="/courses"
            className="group flex w-[calc(50%-0.5rem)] flex-col gap-2 rounded-2xl bg-white p-3 text-left shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-44"
          >
            <span className="flex items-start justify-between">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky text-primary">
                <FaChalkboardTeacher size={18} aria-hidden="true" />
              </span>
              <span
                className="text-xl text-primary transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </span>
            <span>
              <span className="block font-heading text-base font-semibold leading-snug text-ink">
                I want to <span className="text-primary">join</span> classes
              </span>
              <span className="mt-0.5 block text-sm text-navy/70">
                Robotics and STEM with expert mentors
              </span>
            </span>
          </Link>
          <Link
            href="/aurolynx"
            className="group flex w-[calc(50%-0.5rem)] flex-col gap-2 rounded-2xl bg-white p-3 text-left shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-44"
          >
            <span className="flex items-start justify-between">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach-soft text-peach-deep">
                <FaRobot size={18} aria-hidden="true" />
              </span>
              <span
                className="text-xl text-peach-deep transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </span>
            <span>
              <span className="block font-heading text-base font-semibold leading-snug text-ink">
                I want to <span className="text-peach-deep">buy</span> learning kits
              </span>
              <span className="mt-0.5 block text-sm text-navy/70">
                Aurolynx robotics and STEM kits
              </span>
            </span>
          </Link>
        </div>
        <a
          href={site.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex w-full max-w-[24rem] items-center gap-3 rounded-2xl border border-white/50 bg-white/15 px-4 py-2 text-sm text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:rounded-full sm:px-6"
        >
          <FaWhatsapp size={20} className="shrink-0" aria-hidden="true" />
          <span>
            <span className="text-white/80">Not sure yet?</span>{" "}
            <span className="font-semibold">
              Contact us on WhatsApp for more details
            </span>
          </span>
        </a>
    </HeroSlides>
  );
}
