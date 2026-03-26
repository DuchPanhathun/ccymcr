"use client";

import EditableHero from "@/components/EditableHero";
import EditableGallery from "@/components/EditableGallery";
import EditableVideoStories from "@/components/EditableVideoStories";

export default function GalleryPage() {
  return (
    <>
      <EditableHero
        variant="centered"
        page="gallery"
      />

      <EditableGallery />

      <EditableVideoStories />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Share Your Photos</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Volunteered with us or visited our programs? Share your photos and help tell our story!
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            Submit Photos
          </a>
        </div>
      </section>
    </>
  );
}
