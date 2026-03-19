import EditableHero from "@/components/EditableHero";
import EditableAboutContent from "@/components/EditableAboutContent";
import EditableTeam from "@/components/EditableTeam";
import EditableTimeline from "@/components/EditableTimeline";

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
