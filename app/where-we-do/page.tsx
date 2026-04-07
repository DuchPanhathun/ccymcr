import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableWhereWeDo from "@/components/EditableWhereWeDo";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "Where We Do - Our Reach & Impact Areas",
  description: "Discover CCYMCR's operational areas across Cambodia. See our current reach in 11 provinces with 13 clubs and 293 members, and learn about our 5-year expansion plans to 21 provinces with 26 clubs reaching 450 young people.",
  keywords: ["CCYMCR locations", "operational areas", "Cambodia provinces", "youth clubs", "child rights network", "target areas", "implementation approach", "community reach"],
  openGraph: {
    title: "Where We Do - CCYMCR's Reach Across Cambodia",
    description: "Explore CCYMCR's operational map and expansion plans across Cambodia. Currently active in 11 provinces, expanding to 21 provinces to empower more children and youth.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org'}/where-we-do`,
  },
};

export default function WhereWeDoPage() {
  return (
    <>
      <FadeInSection>
        <EditableWhereWeDo />
      </FadeInSection>
    </>
  );
}
