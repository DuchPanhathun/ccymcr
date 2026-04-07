import EditableHero from "@/components/EditableHero";
import EditableHomeSummary from "@/components/EditableHomeSummary";
import FadeInSection from "@/components/FadeInSection";

export default function Home() {
  return (
    <>
      <FadeInSection>
        <EditableHero />
      </FadeInSection>
      <FadeInSection>
        <EditableHomeSummary />
      </FadeInSection>
    </>
  );
}
