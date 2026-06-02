import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableAboutContent from "@/components/EditableAboutContent";
import EditableMissionContent from "@/components/EditableMissionContent";
import EditableCoreValues from "@/components/EditableCoreValues";
import EditableMissionCommitment from "@/components/EditableMissionCommitment";
import EditableImpactMetrics from "@/components/EditableImpactMetrics";
import EditableSuccessStories from "@/components/EditableSuccessStories";
import EditableBeforeAfter from "@/components/EditableBeforeAfter";
import EditableTimeline from "@/components/EditableTimeline";
import EditableTeam from "@/components/EditableTeam";
import EditablePartners from "@/components/EditablePartners";
import AboutContactForm from "@/components/AboutContactForm";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "About Us - Our Mission, Vision, Values, Impact & Team",
  description: "Learn about CCYMCR's identity, mission, vision, and values. See our impact through metrics and success stories, discover our history, meet our team and board members, and explore our partnerships as we work to empower children and youth in Cambodia.",
  keywords: ["about CCYMCR", "our mission", "our vision", "core values", "CCYMCR impact", "child rights Cambodia", "our team", "NGO mission", "child protection", "youth empowerment", "our partners", "success stories"],
  openGraph: {
    title: "About CCYMCR - Our Mission, Vision, Values, Impact & Team",
    description: "Learn about CCYMCR's mission to empower children and youth in Cambodia. Discover our vision, values, impact, history, team, and partners working to create lasting change.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org'}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <FadeInSection>
        <EditableHero
          variant="centered"
          page="about"
        />
      </FadeInSection>

      <FadeInSection>
        <EditableAboutContent />
      </FadeInSection>

      {/* <EditableMissionContent /> */}

      {/* <EditableCoreValues /> */}

      {/* <EditableMissionCommitment /> */}

      <FadeInSection>
        <EditableImpactMetrics />
      </FadeInSection>

      <FadeInSection>
        <EditableSuccessStories />
      </FadeInSection>

      <FadeInSection>
        <EditableBeforeAfter />
      </FadeInSection>

      {/* <EditableTimeline /> */}

      <FadeInSection>
        <EditableTeam />
      </FadeInSection>

      <FadeInSection>
        <EditablePartners />
      </FadeInSection>

      <FadeInSection>
        <AboutContactForm />
      </FadeInSection>
    </>
  );
}
