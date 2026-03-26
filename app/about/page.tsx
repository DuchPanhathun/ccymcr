import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableAboutContent from "@/components/EditableAboutContent";
import EditableMissionContent from "@/components/EditableMissionContent";
import EditableCoreValues from "@/components/EditableCoreValues";
import EditableMissionCommitment from "@/components/EditableMissionCommitment";
import EditableTimeline from "@/components/EditableTimeline";
import EditableTeam from "@/components/EditableTeam";
import EditablePartners from "@/components/EditablePartners";

export const metadata: Metadata = {
  title: "About Us - Our Mission, Vision, Values & Team",
  description: "Learn about CCYMCR's identity, mission, vision, and values. Discover our history, meet our team and board members, and explore our partnerships as we work to empower children and youth in Cambodia.",
  keywords: ["about CCYMCR", "our mission", "our vision", "core values", "child rights Cambodia", "our team", "NGO mission", "child protection", "youth empowerment", "our partners"],
  openGraph: {
    title: "About CCYMCR - Our Mission, Vision, Values & Team",
    description: "Learn about CCYMCR's mission to empower children and youth in Cambodia. Discover our vision, values, history, team, and partners working to create lasting change.",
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

      <EditableMissionContent />

      <EditableCoreValues />

      <EditableMissionCommitment />

      <EditableTimeline />

      <EditableTeam />

      <EditablePartners />
    </>
  );
}
