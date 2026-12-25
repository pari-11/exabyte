import Section from "@/components/ui/Section";
import CommunityButtons from "@/components/community/CommunityLinks";
import { communityLinks } from "@/lib/community";

export default function CommunitySection() {
  if (communityLinks.length === 0) return null;

  return (
    <Section background="white" id="community" className="text-center">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink">
        Join our community
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-navy/80">
        Exciting updates, project ideas and offers for your young inventor.
      </p>
      <CommunityButtons className="mt-6" />
    </Section>
  );
}
