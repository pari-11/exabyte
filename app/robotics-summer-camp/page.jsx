import { pageMetadata } from "@/lib/seo";
import { FaInstagram } from "react-icons/fa";
import Section from "@/components/ui/Section";
import EnquiryTriggerButton from "@/components/enquiry/EnquiryTriggerButton";
import { DEMO_TYPE } from "@/lib/enquiryTypes";

export const metadata = pageMetadata({
  title: "Robotics Summer Camp in Pune | Exabyte Academy",
  description:
    "A hands-on robotics summer camp for kids in Pune. See moments from our camps and enquire about joining.",
  path: "/robotics-summer-camp/",
});

// `embed: false` is for a reel Instagram will not show inside another site;
// it gets a card that opens Instagram instead.
const reels = [
  {
    year: 2026,
    url: "https://www.instagram.com/reel/DeOtIVwo9d7/",
    embed: true,
  },
  {
    year: 2025,
    url: "https://www.instagram.com/reel/DKcBMP8zQ5S/",
    embed: false,
  },
];

export default function RoboticsSummerCampPage() {
  return (
    <main>
      <Section
        background="none"
        className="hero-gradient overflow-hidden text-white"
      >
        <div className="relative z-10">
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold max-w-2xl">
            Robotics Summer Camp
          </h1>
          <p className="mt-3 max-w-xl text-lg text-white/90">
            A summer of robots, games and new friends, where every day is
            hands-on and every child builds something to be proud of.
          </p>
          <EnquiryTriggerButton
            format={DEMO_TYPE}
            variant="secondary"
            className="mt-6"
          >
            Enquire Now
          </EnquiryTriggerButton>
        </div>
      </Section>

      <Section background="white">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink text-center">
          Moments from our summer camps
        </h2>
        <div className="mt-10 flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-center">
          {reels.map((reel) => (
            <div key={reel.year} className="w-full max-w-sm">
              <h3 className="mb-3 text-center font-heading text-lg font-semibold text-ink">
                Summer Camp {reel.year}
              </h3>
              {reel.embed ? (
                <iframe
                  src={`${reel.url}embed/`}
                  title={`Robotics Summer Camp ${reel.year} reel`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-[640px] w-full rounded-xl border border-line bg-white"
                />
              ) : (
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[640px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-line bg-sky text-ink hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <FaInstagram size={48} className="text-primary" aria-hidden="true" />
                  <span className="font-semibold">Watch the {reel.year} reel on Instagram</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
