import Section from "@/components/ui/Section";

// Questions parents ask, answered only with what the rest of the site says.
// Keep it in step when classes, formats or ordering change.
const faqs = [
  {
    question: "What classes do you offer?",
    answer:
      "Robotics, a hands-on STEM class, and Technical Writing.",
  },
  {
    question: "What will my child learn in robotics?",
    answer:
      "Electronics fundamentals, coding with Arduino, sensors and motors, and a first look at AI, all through building real projects.",
  },
  {
    question: "What age group are the robotics classes for?",
    answer: "Children aged 8 to 14.",
  },
  {
    question: "What are the batch timings?",
    answer:
      "Timings are arranged to suit parents. Send us an enquiry with the days and time that work for you.",
  },
  {
    question: "Where are robotics classes held?",
    answer:
      "Across Pune, as one-to-one mentoring at your home or group sessions for schools and housing societies, and at our classroom in Bund Garden.",
  },
  {
    question: "Are all formats available for every class?",
    answer:
      "Robotics is offered as Personal Mentoring, Community Learning and Academy Classroom. Technical Writing is currently available as Personal Mentoring only.",
  },
  {
    question: "Can we try a class first?",
    answer:
      "Yes. You can book a free demo: send us an enquiry or message us on WhatsApp.",
  },
  {
    question: "How do I order an Aurolynx kit?",
    answer:
      "Pick a kit and tap Order. WhatsApp opens with the kit already named, and we confirm your order and payment there.",
  },
];

export default function Faq() {
  return (
    <Section background="sky" id="faq">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
        FAQs
      </h2>
      <div className="mt-8 max-w-3xl space-y-3">
        {faqs.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-xl border border-line bg-white px-5 py-4"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm font-medium text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              {question}
              <span
                className="text-xl text-primary transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-navy/80">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
