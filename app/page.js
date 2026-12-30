import { pageMetadata, saleImage } from "@/lib/seo";
import CountUp from "@/components/ui/CountUp";
import Link from "next/link";
import { FaRobot, FaCheckCircle, FaUsers, FaChalkboardTeacher, FaTools, FaBullhorn, FaGraduationCap, FaAward } from "react-icons/fa";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EnquiryTriggerButton from "@/components/enquiry/EnquiryTriggerButton";
import { DEMO_TYPE } from "@/lib/enquiryTypes";
import SectionDivider from "@/components/ui/SectionDivider";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import HomeHero from "@/components/home/HomeHero";
import Faq from "@/components/home/Faq";
import SaleBanner from "@/components/sale/SaleBanner";
import SaveTag from "@/components/sale/SaveTag";
import CommunitySection from "@/components/community/CommunitySection";
import CommunityPopup from "@/components/community/CommunityPopup";
import CardSnow from "@/components/home/CardSnow";
import GoldFlake from "@/components/home/GoldFlake";
import SnowDrift from "@/components/home/SnowDrift";
import SnowCap from "@/components/home/SnowCap";
import KitPrice from "@/components/ui/KitPrice";
import SantaHat from "@/components/home/SantaHat";
import SantaSleigh from "@/components/home/SantaSleigh";
import ChristmasCracker from "@/components/home/ChristmasCracker";
import { formats } from "@/data/courses";
import { site } from "@/data/site";
import { kits } from "@/data/kits";
import { testimonials } from "@/data/testimonials";

const reasons = [
  {
    icon: FaChalkboardTeacher,
    title: "Experienced mentors",
    description: "Learn from instructors who've worked in the field, not just taught it.",
  },
  {
    icon: FaUsers,
    title: "Small group sizes",
    description: "Every student gets real attention, whether learning solo or in a group.",
  },
  {
    icon: FaCheckCircle,
    title: "Proven curriculum",
    description: "Structured, project-based classes that build real, demonstrable skills.",
  },
];

const courseKeywords = [
  "Electronics",
  "Circuits",
  "Arduino",
  "Mechanics",
  "Sensors & Motors",
  "AI & Robotics",
  "Hands-on Projects",
];

const statIcons = [FaBullhorn, FaGraduationCap, FaAward];

// The three "what is what" blocks. `panel` is the coloured visual on the
// other side of the text; the camp panel is waiting for a real photo.
const featureBlocks = [
  {
    eyebrow: "Learn with a mentor",
    title: "Hands-on classes that build real robotics skills",
    text: "Kids learn robotics from the ground up through practical activities and projects, guided by experienced mentors.",
    bullets: [
      "Electricity and electronics fundamentals",
      "Practical workshop skills and hands-on activities",
      "Programming and microcontrollers",
      "Mechanics and how machines move",
      "AI in robotics and real-world applications",
      "Real projects built from start to finish",
    ],
    href: "/courses/robotics/",
    cta: "Explore syllabus",
    icon: FaChalkboardTeacher,
    tone: "blue",
    image: {
      src: "/images/classes-mentor.jpg",
      alt: "An Exabyte mentor showing two students how a circuit works during a class",
      // The photo is a tall portrait, so it is cropped to a wider frame
      // that keeps the faces and hands in view.
      crop: true,
    },
  },
  {
    eyebrow: "Build at home",
    title: "Original learning kits, designed in-house",
    text: "Aurolynx kits are conceived and developed by our own robotics educators, so each one is purpose-built for learning and exclusive to Aurolynx.",
    bullets: [
      "Exclusive, in-house designs",
      "A detailed learning guide with every kit",
      "Experiments designed for easy use at home",
    ],
    href: "/aurolynx/kits",
    image: {
      src: "/images/aurolynx-kits-box.jpg",
      alt: "Aurolynx Robotics & STEM Learning Kit boxes with a trainer board and a robot car",
    },
    cta: "Shop the kits",
    icon: FaRobot,
    tone: "peach",
  },
  {
    eyebrow: "Robotics Summer Camp",
    title: "A summer of robots, games and new friends",
    text: "Robotics camp where learning feels like play. Fun games, team challenges and hands-on builds make the holidays one to remember.",
    bullets: [
      "Fun games and challenges that make learning feel like play",
      "Building and creating together with new friends",
      "Hands-on activities with electronics, robots and more",
      "Friendly mentors who keep every day exciting",
    ],
    href: "/robotics-summer-camp",
    cta: "See the camp",
    icon: FaTools,
    tone: "blue",
    image: {
      src: "/images/summer-camp-group.jpg",
      alt: "Children and mentors at Exabyte's Robotics Summer Camp, holding the robots and circuits they built",
    },
  },
];

const panelTones = {
  blue: { panel: "bg-sky", circle: "bg-white text-primary", link: "text-primary" },
  peach: { panel: "bg-peach-soft", circle: "bg-white text-peach-deep", link: "text-peach-deep" },
};

export const metadata = pageMetadata({
  title: "Robotics & STEM Classes for Kids in Pune | Exabyte Academy",
  description:
    "Hands-on robotics and STEM classes for kids across Pune, at home, in schools and societies, or at our Bund Garden classroom.",
  path: "/",
  image: saleImage,
});

export default function Home() {
  return (
    <main>
      <HomeHero />

      <section className="relative z-10 flow-root bg-mist px-4 pb-4 sm:px-6">
        <dl className="relative -mt-6 mx-auto grid max-w-4xl grid-cols-3 gap-3 sm:gap-6">
          {site.homeStats.map((stat, i) => {
            const xmas = site.christmas;
            const Icon = statIcons[i % statIcons.length];
            return (
              <div
                key={stat.label}
                className={`relative flex flex-col items-center overflow-hidden rounded-2xl border px-2 py-5 text-center shadow-lg sm:px-6 sm:py-7 ${
                  xmas
                    ? "border-[#b8404b] bg-gradient-to-b from-[#a82a35] to-[#84202a]"
                    : "border-line bg-white"
                }`}
              >
                {xmas && <SnowCap />}
                <span
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 ${
                    xmas ? "bg-[#fbf3e0] text-[#a02631]" : "bg-sky text-primary"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>
                <dt
                  className={`relative mt-3 font-heading text-3xl font-semibold sm:text-4xl ${
                    xmas
                      ? "text-[#fbf3e0]"
                      : "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                  }`}
                >
                  <CountUp value={stat.value} />
                </dt>
                <dd
                  className={`relative mt-1 text-xs font-medium uppercase tracking-wide sm:text-sm ${
                    xmas ? "text-[#f6ead2]/85" : "text-navy/70"
                  }`}
                >
                  {stat.label}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <SaleBanner />

      <Section
        background={site.christmas ? "none" : "mist"}
        id="ways"
        className={`scroll-mt-20 ${
          site.christmas
            ? "relative overflow-hidden bg-gradient-to-b from-[#14224d] to-[#0c1738]"
            : ""
        }`}
      >
        {site.christmas && (
          <>
            <GoldFlake className="absolute left-4 top-4 sm:left-8" />
            <GoldFlake className="absolute right-4 top-4 sm:right-8" />
          </>
        )}
        <p
          className={`relative text-sm font-medium uppercase ${
            site.christmas ? "text-[#e8b85a]" : "text-primary"
          }`}
        >
          One goal, two ways in
        </p>
        <h2
          className={`relative mt-1 font-heading text-2xl sm:text-3xl font-semibold ${
            site.christmas ? "text-[#fbf3e0]" : "text-ink"
          }`}
        >
          Two ways to start
        </h2>
        <p
          className={`relative mt-3 max-w-2xl text-sm ${
            site.christmas ? "text-[#f6ead2]/85" : "text-navy/80"
          }`}
        >
          Same team, same hands-on approach. Learn with a mentor by your
          side, or on your own with a kit in your hands.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="relative flex h-full flex-col border-t-4 border-t-primary p-8">
            {site.christmas && (
              <SantaSleigh
                className="pointer-events-none absolute right-8 sm:right-12"
                style={{ top: -45 }}
              />
            )}
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky text-primary">
                <FaChalkboardTeacher size={22} aria-hidden="true" />
              </span>
              <p className="text-sm font-medium uppercase text-primary">
                With a mentor
              </p>
            </div>
            <h3 className="mt-4 font-heading text-2xl font-semibold text-ink">
              Learn with Exabyte Academy
            </h3>
            <p className="mt-2 text-sm text-navy/80">
              Structured, project-based classes where students build real
              things with guidance from experienced mentors.
            </p>

            <p className="mt-6 text-xs font-medium uppercase text-navy/60">
              Class content
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {courseKeywords.map((keyword) => (
                <li
                  key={keyword}
                  className="rounded-full bg-sky px-3 py-1 text-sm font-medium text-ink"
                >
                  {keyword}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs font-medium uppercase text-navy/60">
              Pick a format
            </p>
            <ul className="mt-3 space-y-3">
              {formats.map((format) => (
                <li key={format.slug}>
                  <Link
                    href={`/courses#${format.slug}`}
                    className="group flex items-stretch overflow-hidden rounded-lg border border-line focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <img
                      src={format.image}
                      alt=""
                      className="aspect-[5/3] w-32 sm:w-40 shrink-0 object-cover"
                    />
                    <span className="flex flex-1 flex-col justify-center gap-1 bg-sky px-4 py-3">
                      <span className="font-medium text-ink group-hover:underline">
                        {format.name}
                      </span>
                      <span className="text-sm text-navy/80">
                        {format.tagline}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-8">
              <Button href="/courses" variant="primary">
                Explore Classes
              </Button>
              <EnquiryTriggerButton format={DEMO_TYPE} variant="secondary">
                Enquire Now
              </EnquiryTriggerButton>
            </div>
          </Card>

          <Card className="relative flex h-full flex-col border-peach-line border-t-4 border-t-peach p-8">
            {site.christmas && (
              <>
                {/* Position lives in globals.css (.santa-corner): on the card's
                    corner from tablets up, perched on the top edge on phones. */}
                <SantaHat className="santa-corner absolute" />
                <ChristmasCracker
                  title="Year-End"
                  className="mb-4 self-start sm:absolute sm:right-8 sm:top-8 sm:mb-0 sm:rotate-[4deg]"
                >
                  Sale!
                </ChristmasCracker>
              </>
            )}
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-peach-soft text-peach-deep">
                <FaRobot size={22} aria-hidden="true" />
              </span>
              <p className="text-sm font-medium uppercase text-rose">
                At home, hands-on
              </p>
            </div>
            <h3 className="mt-4 font-heading text-2xl font-semibold text-ink">
              Build with Aurolynx kits
            </h3>
            <p className="mt-2 text-sm text-navy/80">
              Learning kits that turn electricity, electronics and robotics
              into experiments, made by the team that teaches robotics.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-3">
              {kits.map((kit) => (
                <li key={kit.slug}>
                  <Link
                    href={`/aurolynx/${kit.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-peach-line focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <img
                      src={kit.photos[0].src}
                      alt={kit.photos[0].alt}
                      className="aspect-[3/2] w-full object-cover"
                    />
                    <span className="flex flex-1 flex-col justify-between gap-1 bg-peach-soft px-3 py-2 text-sm">
                      <span className="font-medium text-ink group-hover:underline">
                        {kit.name}
                      </span>
                      <span className="font-semibold text-peach-deep">
                        <KitPrice kit={kit} />
                      </span>
                      <SaveTag kit={kit} className="mt-1 self-start" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-8">
              <Button href="/aurolynx/kits" variant="peach">
                Shop the Kits →
              </Button>
              <Button href="/aurolynx" variant="secondary">
                About Aurolynx
              </Button>
            </div>
          </Card>
        </div>
        {site.christmas && (
          <>
            <div className="h-8" aria-hidden="true" />
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-12"
            >
              <path
                d="M0 34 C150 8 300 8 450 30 C600 52 750 14 900 24 C1050 34 1120 20 1200 30 V60 H0 Z"
                fill="#8f9bc9"
                opacity="0.55"
              />
              <path
                d="M0 46 C200 28 380 44 560 40 C740 36 900 50 1200 38 V60 H0 Z"
                fill="#ece4d4"
              />
            </svg>
          </>
        )}
      </Section>

      <Section background="white" id="what-we-offer" className="scroll-mt-28">
        <p className="text-sm font-medium uppercase text-primary">
          What we offer
        </p>
        <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Everything your child needs to learn robotics and STEM
        </h2>
        <div className="mt-14 space-y-20">
          {featureBlocks.map((block, i) => {
            const tone = panelTones[block.tone];
            const Icon = block.icon;
            return (
              <div
                key={block.eyebrow}
                className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <p className={`text-sm font-medium uppercase ${tone.link}`}>
                    {block.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-xl sm:text-2xl font-semibold text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-navy/80">{block.text}</p>
                  {block.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-navy/80">
                      {block.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <FaCheckCircle
                            size={14}
                            className={`mt-1 shrink-0 ${tone.link}`}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={block.href}
                    className={`mt-6 inline-flex items-center rounded-sm text-sm font-semibold underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${tone.link}`}
                  >
                    {block.cta} →
                  </Link>
                </div>
                {block.image ? (
                  <div
                    className={`overflow-hidden rounded-3xl shadow-md ${
                      i % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <img
                      src={block.image.src}
                      alt={block.image.alt}
                      className={
                        block.image.crop
                          ? "aspect-[4/3] w-full object-cover object-[center_45%]"
                          : "h-auto w-full"
                      }
                    />
                  </div>
                ) : (
                  <div
                    className={`flex min-h-[260px] items-center justify-center rounded-3xl ${tone.panel} ${
                      i % 2 === 1 ? "md:order-1" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`flex h-24 w-24 items-center justify-center rounded-full shadow-sm ${tone.circle}`}
                    >
                      <Icon size={40} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <SectionDivider />

      <Section
        background={site.christmas ? "none" : "sky"}
        className={
          site.christmas
            ? "relative overflow-hidden bg-gradient-to-b from-[#14224d] to-[#0c1738]"
            : ""
        }
      >
        <h2
          className={`font-heading text-2xl sm:text-3xl font-semibold ${
            site.christmas ? "!text-[#fbf3e0]" : "text-ink"
          }`}
        >
          Why Exabyte Academy?
        </h2>
        <p
          className={`mt-3 max-w-2xl text-sm ${
            site.christmas ? "text-[#f6ead2]/90" : "text-navy/80"
          }`}
        >
          We believe the best way to learn technology is by building it. Our
          practical, project-based approach encourages students to explore,
          experiment, and solve real-world problems while developing
          creativity, logical thinking, and confidence.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <Card key={reason.title}>
                <Icon size={28} className="text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-navy/80">
                  {reason.description}
                </p>
              </Card>
            );
          })}
        </div>
        {site.christmas && <SnowDrift />}
      </Section>

      <SectionDivider />

      <SectionDivider />

      <Section
        background={site.christmas ? "none" : "white"}
        className={
          site.christmas
            ? "relative overflow-hidden bg-gradient-to-b from-[#14224d] to-[#0c1738]"
            : ""
        }
      >
        <h2
          className={`font-heading text-2xl sm:text-3xl font-semibold ${
            site.christmas ? "!text-[#fbf3e0]" : "text-ink"
          }`}
        >
          Testimonials
        </h2>
        <p
          className={`mt-3 max-w-2xl text-sm ${
            site.christmas ? "text-[#f6ead2]/90" : "text-navy/80"
          }`}
        >
          Hear from families who&apos;ve been part of the Exabyte Academy
          journey.
        </p>
        <div className="mt-10">
          <TestimonialCarousel items={testimonials} />
        </div>
        {site.christmas && <SnowDrift />}
      </Section>

      <CommunitySection />

      <Faq />

      <Section
        background="none"
        className="footer-gradient text-white text-center"
      >
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
          Ready to see what your child could build?
        </h2>
        <p className="mt-3 text-white/90 max-w-xl mx-auto">
          Join our classes, or start with an Aurolynx kit at home.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/courses" variant="secondary">
            I want to join classes
          </Button>
          <Button href="/aurolynx/kits" variant="secondary">
            I want to buy learning kits
          </Button>
        </div>
      </Section>

      <CommunityPopup />
    </main>
  );
}
