import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { courses, formats } from "@/data/courses";
import { site } from "@/data/site";
import EnquiryTriggerButton from "@/components/enquiry/EnquiryTriggerButton";
import { DEMO_TYPE } from "@/lib/enquiryTypes";

// Static export: one page is written for each course, and nothing else exists.
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  return pageMetadata({
    title: `${course.name} Syllabus | Exabyte Academy`,
    description: `What students learn in the ${course.name} class at Exabyte Academy, step by step.`,
    path: `/courses/${course.slug}/`,
  });
}

export default async function SyllabusPage({ params }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  const { intro, steps, footnote } = course.syllabusPage;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.name,
          description: course.longDescription,
          url: `${site.url}/courses/${course.slug}/`,
          provider: { "@type": "EducationalOrganization", name: site.name, url: site.url },
        }}
      />
      <Section
        background="none"
        className="hero-gradient overflow-hidden text-white"
      >
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/80">
            <Link href="/courses" className="hover:underline">
              Classes
            </Link>
            <span aria-hidden="true"> › </span>
            <span className="text-white">{course.name}</span>
          </nav>
          <p className="text-sm font-medium uppercase text-white/80">
            Class syllabus
          </p>
          <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-semibold max-w-2xl">
            {course.name}
          </h1>
          <p className="mt-4 max-w-2xl text-white/90">
            {course.longDescription}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium">
            <li className="rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-sm">
              Hands-on and project-based
            </li>
            {course.isOnline && (
              <li className="rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-sm">
                Available online
              </li>
            )}
          </ul>
        </div>
      </Section>

      <Section background="white">
        <p className="text-sm font-medium uppercase text-primary">
          How the course unfolds
        </p>
        <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-ink">
          The learning journey
        </h2>
        <p className="mt-3 max-w-2xl text-navy/80">{intro}</p>

        <ol className="mt-12 max-w-3xl">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
              {i < steps.length - 1 && (
                <span
                  className="absolute left-5 top-12 bottom-0 w-px bg-line"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-semibold text-white">
                {i + 1}
              </span>
              <div className="flex-1 pt-1">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-navy/80">{step.text}</p>
                {step.learn && (
                  <ul className="mt-4 space-y-2 text-sm text-navy/80">
                    {step.learn.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <FaCheckCircle
                          size={14}
                          className="mt-1 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {step.outcome && (
                  <p className="mt-4 rounded-lg bg-mist px-4 py-3 text-sm text-ink">
                    <span className="font-semibold text-primary">
                      By the end:{" "}
                    </span>
                    {step.outcome}
                  </p>
                )}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {step.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-ink"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {footnote && (
          <p className="mt-10 max-w-3xl rounded-xl bg-mist px-5 py-4 text-sm text-navy/80">
            {footnote}
          </p>
        )}
      </Section>

      <Section background="sky">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Pick how you want to learn
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {formats.map((format) => {
            const offering = course.offerings[format.slug];
            const available = offering?.status === "available";
            return (
              <Card key={format.slug} className="flex flex-col">
                {/* Phones: the format's picture tops the card. */}
                <img
                  src={format.image}
                  alt=""
                  className="mb-4 aspect-[5/3] w-full rounded-lg object-cover sm:hidden"
                />
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {format.name}
                </h3>
                {available ? (
                  <>
                    <ul className="mt-3 flex-1 space-y-2 text-sm text-navy/80">
                      {offering.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <FaCheckCircle
                            size={14}
                            className="mt-1 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 flex-1 text-sm text-navy/60">
                    {offering?.message ?? "Not available for this course."}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        background="none"
        className="footer-gradient text-white text-center"
      >
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
          Want to see it in action?
        </h2>
        <p className="mt-3 text-white/90 max-w-xl mx-auto">
          Book a free demo, or message us for more details.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <EnquiryTriggerButton
            format={DEMO_TYPE}
            course={course.slug}
            variant="secondary"
          >
            Enquire Now
          </EnquiryTriggerButton>
          <a
            href={site.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 px-6 py-3 font-body text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
          >
            <FaWhatsapp size={18} aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </Section>
    </main>
  );
}
