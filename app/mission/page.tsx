import { Metadata } from "next";
import EditableHero from "@/components/EditableHero";
import EditableMissionContent from "@/components/EditableMissionContent";
import EditableCoreValues from "@/components/EditableCoreValues";
import EditableMissionCommitment from "@/components/EditableMissionCommitment";

export const metadata: Metadata = {
  title: "Our Mission & Values",
  description: "Discover CCYMCR's mission to protect child rights and empower youth in Cambodia. Learn about our core values, commitment to communities, and vision for a better future for Cambodian children.",
  keywords: ["CCYMCR mission", "child rights mission", "core values", "youth empowerment", "Cambodia NGO mission", "child protection values"],
  openGraph: {
    title: "Our Mission & Values - CCYMCR",
    description: "Discover CCYMCR's mission to protect child rights and empower youth in Cambodia. Learn about our core values and commitment to communities.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org'}/mission`,
  },
};

export default function MissionPage() {
  return (
    <>
      <EditableHero
        variant="centered"
        page="mission"
      />

      <EditableMissionContent />

      <EditableCoreValues />

      <EditableMissionCommitment />
    </>
  );
}
