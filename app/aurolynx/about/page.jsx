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
} from "react-icons/fa";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import SectionDivider from "@/components/ui/SectionDivider";
import { kits, kitAudience } from "@/data/kits";
import { kitGuides } from "@/data/kitGuides";

export const metadata = {
  title: "About | Aurolynx",
  description:
    "Aurolynx makes hands-on electricity, electronics and robotics learning kits, from Exabyte Academy.",
};

const steps = [
  {
    icon: FaSearch,
    title: "Explore",
    description: "Meet batteries, bulbs, LEDs, sensors and motors, and find out what each one does.",
  },
  {
    icon: FaBolt,
    title: "Develop",
    description: "Make the connections yourself, test your circuit and see what changes.",
  },
  {
    icon: FaCogs,
    title: "Evolve",
    description: "Take what you have learned further, up to a robot car that follows your hand.",
  },
];

// Same order as kitAudience.
const audienceIcons = [FaUserGraduate, FaSchool, FaFlask, FaChalkboardTeacher, FaLightbulb];

const orderSteps = [
  { title: "Pick a kit", description: "Look through the photos, price and experiments." },
  { title: "Message us", description: "Tap the order button to open WhatsApp with your kit already named." },
  { title: "Confirm and pay", description: "We confirm your order and arrange payment on WhatsApp." },
];

const heading = "font-heading text-2xl sm:text-3xl font-semibold text-ink";

export default function AurolynxAboutPage() {
  return (
    <main>
      <Section background="none" className="aurolynx-hero overflow-hidden text-white">
        <div className="relative z-10 grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#ffc55c]">
              Tech innovators · Shaping future minds
            </p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold leading-tight">
              Science you can
              <br />
              wire up yourself
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Aurolynx is the learning kit brand from Exabyte Academy. Our kits
              turn electricity, electronics and robotics from diagrams in a book
              into things that light up, buzz and move.
            </p>
            <div className="mt-8">
              <Button href="/aurolynx#kits" variant="peach">
                See our kits
              </Button>
            </div>
          </div>
          <div className="w-64 justify-self-center rounded-2xl bg-white p-4 shadow-2xl lg:w-80">
            <img
              src="/images/aurolynx-logo.png"
              alt="Aurolynx logo"
              width={700}
              height={541}
              className="h-auto w-full"
            />
          </div>
        </div>
      </Section>

      <Section background="white">
        <h2 className={heading}>What you can build</h2>
        <p className="mt-3 max-w-2xl text-navy/80">
          Four kits, each with its own experiments. Pick where you want to start.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kits.map((kit) => (
            <Link
              key={kit.slug}
              href={`/aurolynx/${kit.slug}`}
              className="group overflow-hidden rounded-xl border border-peach-line bg-white transition-all hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={kit.photos[0].src}
                  alt={kit.photos[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-peach-line p-4">
                <h3 className="font-heading font-semibold text-ink">{kit.name}</h3>
                <p className="mt-1 text-sm text-peach-deep">
                  {kitGuides[kit.slug].length} guided sections
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section background="none" className="bg-peach-soft">
        <h2 className={`${heading} text-center`}>Explore. Develop. Evolve.</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-peach-line text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0b2560] text-[#ffc55c]">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-navy/80">{description}</p>
            </Card>
          ))}
        </div>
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
