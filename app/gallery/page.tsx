"use client";

import EditableHero from "@/components/EditableHero";
import EditableGallery from "@/components/EditableGallery";
import SectionHeading from "@/components/SectionHeading";

export default function GalleryPage() {
  return (
    <>
      <EditableHero
        variant="centered"
        page="gallery"
      />

      <EditableGallery />

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Video Stories" title="Watch Our Impact" subtitle="Hear directly from the communities we serve." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "A Day at Our School in Kenya", duration: "4:32" },
              { title: "Mobile Clinic Journey", duration: "6:15" },
              { title: "Clean Water Transforms Village", duration: "3:45" },
              { title: "Women Entrepreneurs Success", duration: "5:20" },
              { title: "Volunteer Testimonials", duration: "7:10" },
              { title: "2025 Year in Review", duration: "8:45" },
            ].map((video, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-secondary-blue/20 to-primary/20 relative flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span className="absolute top-4 right-4 px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {video.duration}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
