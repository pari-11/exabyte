import { kitsImage, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  FaBolt,
  FaCogs,
  FaSearch,
  FaWhatsapp,
  FaUserGraduate,
  FaSchool,
  FaFlask,
  FaChalkboardTeacher,
  FaLightbulb,
  FaDigitalTachograph,
  FaMicrochip,
  FaRobot,
  FaMagnet,
  FaArrowRight,
} from "react-icons/fa";
import Section from "@/components/ui/Section";
import PartyPopper from "@/components/sale/PartyPopper";
import Countdown from "@/components/sale/Countdown";
import Button from "@/components/ui/Button";
import SectionDivider from "@/components/ui/SectionDivider";
import { kitAudience } from "@/data/kits";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Aurolynx Robotics & STEM Learning Kits | Exabyte Academy",
  description:
    "Aurolynx hands-on electricity, electronics and robotics learning kits for kids, from Exabyte Academy.",
  path: "/aurolynx/",
  image: kitsImage,
});

const steps = [
  {
    icon: FaSearch,
    title: "Explore",
    description: "Meet batteries, bulbs, LEDs, sensors and motors, and find out what each one does.",
    chips: ["Batteries", "Bulbs", "LEDs", "Sensors", "Motors"],
  },
  {
    icon: FaBolt,
    title: "Develop",
    description: "Make the connections yourself, test your circuit and see what changes.",
    chips: ["Connect", "Test", "Observe"],
  },
  {
    icon: FaCogs,
    title: "Evolve",
    description: "Take what you have learned further, up to a robot car that follows your hand.",
    chips: ["Robot car", "Follows your hand"],
  },
];


// What the kits cover. The cards are display only, not links.
const topics = [
  { name: "Electricity and circuits", icon: FaBolt, image: "/images/topic-electricity.jpg", position: "center 55%" },
  { name: "Robotics and automation", icon: FaRobot, image: "/images/topic-automation.jpg", position: "center 45%" },
  { name: "Electronic components", icon: FaMicrochip, image: "/images/topic-components-board.jpg" },
  { name: "7 segment displays", icon: FaDigitalTachograph, image: "/images/topic-seven-segment.jpg", position: "center 52%" },
  { name: "Motors and sensors", icon: FaCogs, image: "/images/topic-components.jpg", position: "center 62%" },
  { name: "Magnetism and mechanics", icon: FaMagnet, image: "/images/topic-magnetism.jpg" },
  // A card without an `image` shows its icon on a tinted panel instead. A
  // photo can be nudged with `position: "center 30%"`.
];

// Same order as kitAudience.
const audienceIcons = [FaUserGraduate, FaSchool, FaFlask, FaChalkboardTeacher, FaLightbulb];

const orderSteps = [
  { title: "Pick a kit", description: "Look through the photos, price and experiments." },
  { title: "Message us", description: "Tap the order button to open WhatsApp with your kit already named." },
  { title: "Confirm and pay", description: "We confirm your order and arrange payment on WhatsApp." },
];

const heading = "font-heading text-2xl sm:text-3xl font-semibold text-ink";

export default function AurolynxHomePage() {
  const xmas = site.christmas;
  return (
    <main>
      {/* Same teal banner as the homepage's kits slide. From tablets up the
          picture sits on the right; on phones it has its own band under the
          words. Backgrounds are in globals.css (.kits-hero). */}
      <Section background="none" className="kits-hero relative overflow-hidden text-white">
        <div className="relative z-10 max-w-2xl">
          {site.discountActive && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#c8323c] px-4 py-1.5 font-heading text-sm font-bold uppercase tracking-wide text-white shadow">
              <PartyPopper className="h-6 w-6" />
              Year-End Sale is on
            </p>
          )}
          <p className="text-sm font-semibold uppercase tracking-widest text-[#ffc55c]">
            Tech innovators · Shaping future minds
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold leading-tight">
            Science you can
            <br />
            wire up yourself
          </h1>
          <p className="relative z-10 mt-5 max-w-xl text-lg text-white/90">
            Aurolynx is the learning kit brand from Exabyte Academy. Our kits
            turn electricity, electronics and robotics from diagrams in a book
            into things that light up, buzz and move.
          </p>
          {/* Phones: the kits picture, edge to edge, fading into the backdrop. */}
          <div
            className="kits-hero-band -mx-4 -mt-6 md:hidden"
            aria-hidden="true"
          />
          <div className="relative -mt-8 md:mt-8">
            <Button href="/aurolynx/kits" variant="darkred" className="gap-2">
              See our kits
              <FaArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
          <Countdown className="mt-6 w-fit text-center text-white" />
        </div>
      </Section>

      <Section
        background={site.christmas ? "none" : "mist"}
        className={`overflow-hidden ${
          site.christmas
            ? "relative bg-gradient-to-b from-[#14224d] to-[#0c1738]"
            : ""
        }`}
      >
        <h2
          className={`${heading} relative ${site.christmas ? "!text-[#fbf3e0]" : ""}`}
        >
          Topics you will explore
        </h2>
        <p
          className={`relative mt-3 max-w-2xl ${
            site.christmas ? "text-[#f6ead2]/85" : "text-navy/80"
          }`}
        >
          Hands-on experiments that build real understanding of electricity,
          electronics and robotics, one idea at a time.
        </p>
        {/* A row of tilted cards, each straightening and lifting on hover. Below
            a large screen the row scrolls sideways. */}
        <ul className="-mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 py-10 sm:-mx-6 sm:px-6 lg:gap-0 lg:overflow-visible">
          {topics.map(({ name, icon: Icon, image, position }, i) => (
            <li
              key={name}
              className={`w-48 shrink-0 snap-center transition-transform duration-300 [transform:perspective(900px)_rotateY(-24deg)_rotateZ(2deg)] hover:z-10 motion-safe:hover:[transform:perspective(900px)_rotateY(0deg)_rotateZ(0deg)_translateY(-10px)] lg:w-auto lg:flex-1 ${
                i > 0 ? "lg:-ml-3" : ""
              }`}
            >
              <div className="flex h-60 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-lg transition-shadow hover:shadow-2xl">
                {image ? (
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    style={position ? { objectPosition: position } : undefined}
                    className="h-32 w-full object-cover"
                  />
                ) : (
                  <span className="flex h-32 w-full items-center justify-center bg-peach-soft text-peach-deep">
                    <Icon size={44} aria-hidden="true" />
                  </span>
                )}
                <span className="flex flex-1 items-center gap-2 p-4 font-heading text-base font-semibold leading-snug text-ink">
                  {name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section background="none" className="bg-peach-soft">
        <h2 className={`${heading} text-center`}>Explore. Develop. Evolve.</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-navy/80">
          Every kit takes a child up the same three steps, from curious to
          confident.
        </p>
        {/* The cards climb from left to right, with an arrow between each, to
            show learning building step by step. */}
        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start md:gap-10">
          {steps.map(({ icon: Icon, title, description, chips }, i) => (
            <li
              key={title}
              className={`relative ${["md:mt-20", "md:mt-10", "md:mt-0"][i]}`}
            >
              <div
                className={`group relative overflow-hidden rounded-2xl border p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  xmas
                    ? "border-[#b8404b] bg-gradient-to-b from-[#a82a35] to-[#84202a]"
                    : "border-peach-line bg-white"
                }`}
              >
                <span
                  className={`pointer-events-none absolute -right-2 -top-4 select-none font-heading text-8xl font-bold ${xmas ? "text-white/15" : "text-peach-soft"}`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                    xmas ? "bg-[#fbf3e0] text-[#a02631]" : "bg-[#0b2560] text-[#ffc55c]"
                  }`}
                >
                  <Icon size={26} aria-hidden="true" />
                </span>
                <p
                  className={`relative mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${
                    xmas ? "text-[#ffd166]" : "text-peach-deep"
                  }`}
                >
                  Step {i + 1}
                  <span className="flex gap-1" aria-hidden="true">
                    {steps.map((_, n) => (
                      <span
                        key={n}
                        className={`h-1.5 w-5 rounded-full ${
                          n <= i
                            ? xmas
                              ? "bg-[#ffd166]"
                              : "bg-peach-deep"
                            : xmas
                              ? "bg-white/30"
                              : "bg-peach-line"
                        }`}
                      />
                    ))}
                  </span>
                </p>
                <h3
                  className={`relative mt-2 font-heading text-2xl font-semibold ${
                    xmas ? "text-white" : "text-ink"
                  }`}
                >
                  {title}
                </h3>
                <p
                  className={`relative mt-2 text-sm ${
                    xmas ? "text-white/85" : "text-navy/80"
                  }`}
                >
                  {description}
                </p>
                <ul className="relative mt-4 flex flex-wrap gap-2">
                  {chips.map((chip) => (
                    <li
                      key={chip}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        xmas ? "bg-white/15 text-white" : "bg-peach-soft text-ink"
                      }`}
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              {i < steps.length - 1 && (
                <span
                  className="absolute -right-8 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffc55c] text-[#0b2560] shadow md:flex"
                  aria-hidden="true"
                >
                  <FaArrowRight size={12} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section background="white">
        <h2 className={`${heading} text-center`}>Who our kits are for</h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {kitAudience.map((name, i) => {
            const Icon = audienceIcons[i];
            return (
              <li
                key={name}
                className="flex items-center gap-3 rounded-full border border-peach-line px-5 py-3 font-medium text-ink"
              >
                <Icon size={20} className="text-peach-deep" aria-hidden="true" />
                {name}
              </li>
            );
          })}
        </ul>

        <h2 className={`${heading} mt-20 text-center`}>How ordering works</h2>
        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {orderSteps.map((step, i) => (
            <li key={step.title} className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-peach-deep font-heading text-lg font-semibold text-peach-deep">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-navy/80">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <SectionDivider variant="aurolynx" />

      <Section background="none" className="aurolynx-hero overflow-hidden text-center text-white">
        <div className="relative z-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
            Have a question about a kit?
          </h2>
          <p className="mt-3 text-white/90">
            For a single kit, a classroom or a science lab, talk to us.
          </p>
          <a
            href="https://wa.me/919075942631?text=Hi%2C%20I%20have%20a%20question%20about%20the%20Aurolynx%20kits."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#128c4a] px-6 py-3 font-semibold text-white hover:bg-[#0f7a40] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaWhatsapp size={20} aria-hidden="true" />
            Chat with us on WhatsApp
          </a>
        </div>
      </Section>
    </main>
  );
}
