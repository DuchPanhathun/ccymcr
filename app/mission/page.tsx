import EditableHero from "@/components/EditableHero";
import EditableMissionContent from "@/components/EditableMissionContent";
import EditableCoreValues from "@/components/EditableCoreValues";
import EditableMissionCommitment from "@/components/EditableMissionCommitment";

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
