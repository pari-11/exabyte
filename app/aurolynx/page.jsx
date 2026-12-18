import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import SectionDivider from "@/components/ui/SectionDivider";
import { kits, kitAudience } from "@/data/kits";

export const metadata = {
  title: "Aurolynx Robotics & STEM Learning Kits | Exabyte Academy",
  description:
    "Aurolynx — robotics and STEM learning kits that turn scientific concepts into hands-on experiences. From Exabyte Academy.",
};

export default function AurolynxPage() {
  return (
    <main>
      <Section
        background="none"
        className="aurolynx-hero overflow-hidden text-white"
      >
        <div className="relative z-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold max-w-2xl">
              Aurolynx — Robotics &amp; STEM Learning Kits
            </h1>
            <p className="mt-4 max-w-xl text-white/90">
              Turning scientific concepts into hands-on experiences. Make
              science tangible with practical learning kits that help students
              discover electricity, electronics and robotics through experiments
              and real-world activities.
            </p>
          </div>
          <div className="w-64 shrink-0 self-center rounded-2xl bg-white p-3 shadow-lg lg:w-80">
            <img
              src="/images/aurolynx-logo.png"
              alt="Aurolynx: tech innovators, shaping future minds. Explore, develop, evolve."
              width={700}
              height={541}
              className="h-auto w-full"
            />
          </div>
        </div>
      </Section>

      <Section background="white">
        <p className="text-sm font-medium uppercase text-rose">
          Explore. Experiment. Innovate.
        </p>
        <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Our Learning Kits
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {kits.map((kit) => (
            <Link
              key={kit.slug}
              href={`/aurolynx/${kit.slug}`}
              className="group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Card className="flex h-full items-center justify-between gap-4 border-peach-line transition-shadow group-hover:shadow-md">
                <div>
                  <span className="font-heading text-sm font-semibold text-peach-deep">
                    {kit.number}
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-ink group-hover:underline">
                    {kit.name}
                  </h3>
                  <p className="mt-2 text-sm text-navy/80">{kit.description}</p>
                </div>
                <FaChevronRight
                  size={16}
                  className="shrink-0 text-peach-deep"
                  aria-hidden="true"
                />
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <SectionDivider variant="aurolynx" />

      <Section background="none" className="bg-peach-soft">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Learn by doing. Build by exploring.
        </h2>
        <p className="mt-3 max-w-2xl text-navy/80">
          Build curiosity, logical thinking, problem-solving and
          creativity — one experiment at a time.
        </p>
        <p className="mt-6 text-sm font-medium uppercase text-rose">
          For {kitAudience.join(" · ")}
        </p>
      </Section>
    </main>
  );
}
