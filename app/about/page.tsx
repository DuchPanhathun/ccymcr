import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableAboutContent from "@/components/EditableAboutContent";
import EditableTeam from "@/components/EditableTeam";
import EditableTimeline from "@/components/EditableTimeline";

export const metadata: Metadata = {
  title: "About Us - Our Mission & Team",
  description: "Learn about CCYMCR's mission to empower children and youth in Cambodia. Meet our dedicated team working to protect child rights, promote education, and create lasting change in Cambodian communities.",
  keywords: ["about CCYMCR", "our mission", "child rights Cambodia", "our team", "NGO mission", "child protection", "youth empowerment"],
  openGraph: {
    title: "About CCYMCR - Our Mission & Team",
    description: "Learn about CCYMCR's mission to empower children and youth in Cambodia. Meet our dedicated team working to protect child rights and create lasting change.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org'}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <EditableHero
        variant="centered"
        page="about"
      />

      <EditableAboutContent />

      <EditableTeam />

      <EditableTimeline />
    </>
  );
}
