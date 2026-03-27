import EditableHero from "@/components/EditableHero";
import EditableMetrics from "@/components/EditableMetrics";
import EditablePrograms from "@/components/EditablePrograms";
import EditableNews from "@/components/EditableNews";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <EditableHero />

      <EditableMetrics />

      <EditablePrograms />

      <EditableNews />

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Be Part of the Change</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Your support can transform lives. Whether through donations, volunteering, or spreading awareness, every action counts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Make a Donation
            </Link>
            <Link
              href="/volunteer"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Volunteer With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
