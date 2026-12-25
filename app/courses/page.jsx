import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { FaListUl } from "react-icons/fa";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import SectionDivider from "@/components/ui/SectionDivider";
import { courses, formats } from "@/data/courses";
import EnquiryTriggerButton from "@/components/enquiry/EnquiryTriggerButton";

export const metadata = pageMetadata({
  title: "Robotics & Technical Writing Classes in Pune | Exabyte Academy",
  description:
    "Robotics and Technical Writing classes in Pune: personal mentoring at home, group sessions for schools and societies, and our Bund Garden classroom.",
  path: "/courses/",
});

export default function CoursesPage() {
  return (
    <main>
      <Section
        background="none"
        className="hero-gradient overflow-hidden text-white"
      >
        <div className="relative z-10">
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold max-w-2xl">
            Classes built to turn curiosity into real skills
          </h1>
          <p className="mt-4 max-w-xl text-white/90">
            At Exabyte Academy, learning goes beyond textbooks. Our
            project-based Robotics classes build practical skills,
            creativity, and confidence — inspiring
            curiosity and preparing students for whatever comes next.
          </p>
          <EnquiryTriggerButton variant="secondary" className="mt-6 w-full sm:w-auto">
            Enquire Now
          </EnquiryTriggerButton>
        </div>
      </Section>

      <Section background="white">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Our Courses
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {courses.map((course) => {
            return (
              <Card
                key={course.slug}
                className="flex h-full flex-col overflow-hidden p-0"
              >
                {course.image && (
                  <img
                    src={course.image.src}
                    alt={course.image.alt}
                    className="aspect-[5/3] w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {course.name}
                </h3>
                <p className="mt-2 text-sm text-navy/80">
                  {course.description}
                </p>
                <p className="mt-2 text-sm text-navy/70 flex-1">
                  {course.longDescription}
                </p>
                {course.isOnline && (
                  <p className="mt-3 text-xs font-medium text-primary">
                    Available online
                  </p>
                )}
                <Link
                  href={`/courses/${course.slug}/`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border-2 border-primary px-6 py-3 text-base font-semibold text-primary transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <FaListUl size={18} aria-hidden="true" />
                  View syllabus
                </Link>
                <EnquiryTriggerButton course={course.slug} className="mt-3 w-full">
                  Enquire Now
                </EnquiryTriggerButton>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <SectionDivider />

      <Section background="sky">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Find The Right Learning Plan
        </h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {formats.map((format) => {
            return (
              <Card
                key={format.slug}
                id={format.slug}
                className="flex scroll-mt-28 flex-col overflow-hidden p-0"
              >
                <img
                  src={format.image}
                  alt=""
                  className="aspect-[5/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {format.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {format.tagline}
                  </p>
                  <p className="mb-6 mt-2 text-sm text-navy/80">{format.short}</p>

                  <EnquiryTriggerButton
                    format={format.slug}
                    className="mt-auto w-full"
                  >
                    {format.ctaLabel}
                  </EnquiryTriggerButton>
                </div>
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
          Ready to start your child&apos;s learning journey?
        </h2>
        <p className="mt-3 text-white/90 max-w-xl mx-auto">
          Get in touch and we&apos;ll help you pick the right class and
          format.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="secondary">
            Talk to Us
          </Button>
        </div>
      </Section>
    </main>
  );
}
