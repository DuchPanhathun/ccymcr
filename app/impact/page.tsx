import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableImpactMetrics from "@/components/EditableImpactMetrics";
import EditableSuccessStories from "@/components/EditableSuccessStories";
import EditableBeforeAfter from "@/components/EditableBeforeAfter";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "Our Impact - Real Change in Cambodia",
  description: "See the measurable impact of CCYMCR's work in Cambodia. Read success stories, view transformation data, and discover how we're changing lives of children and youth through education, protection, and advocacy programs.",
  keywords: ["CCYMCR impact", "child rights impact", "Cambodia success stories", "NGO impact", "youth empowerment results", "child protection outcomes"],
  openGraph: {
    title: "Our Impact - Real Change in Cambodia | CCYMCR",
    description: "See the measurable impact of CCYMCR's work in Cambodia. Read success stories and discover how we're changing lives of children and youth.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org'}/impact`,
  },
};

export default function ImpactPage() {
  return (
    <>
      <FadeInSection>
        <EditableHero
          variant="centered"
          page="impact"
        />
      </FadeInSection>

      <FadeInSection>
        <EditableImpactMetrics />
      </FadeInSection>

      <FadeInSection>
        <EditableSuccessStories />
      </FadeInSection>

      <FadeInSection>
        <EditableBeforeAfter />
      </FadeInSection>
    </>
  );
}
