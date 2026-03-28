import EditableHero from "@/components/EditableHero";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <EditableHero />
      <section className="py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex-col">
            <p className="text-lg mb-4 opacity-95">
              CCYMC began as a small community effort and has grown into a trusted local organization
              committed to supporting youth and families. Over the years we've expanded our programs,
              partnered with local schools and volunteers, and adapted to the community's changing needs. <a href="/about" className="text-primary underline">Learn More.</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
