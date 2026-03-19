import EditableHero from "@/components/EditableHero";
import EditableImpactMetrics from "@/components/EditableImpactMetrics";
import EditableSuccessStories from "@/components/EditableSuccessStories";
import EditableBeforeAfter from "@/components/EditableBeforeAfter";

export default function ImpactPage() {
  return (
    <>
      <EditableHero
        variant="centered"
        page="impact"
      />

      <EditableImpactMetrics />

      <EditableSuccessStories />

      <EditableBeforeAfter />
    </>
  );
}
