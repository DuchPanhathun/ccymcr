"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All" },
    { id: "education", label: "Education" },
    { id: "healthcare", label: "Healthcare" },
    { id: "water", label: "Water Projects" },
    { id: "community", label: "Community" },
    { id: "events", label: "Events" },
  ];

  const galleryItems = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    category: ["education", "healthcare", "water", "community", "events"][i % 5],
    caption: [
      "Children in newly built classroom",
      "Mobile clinic serving rural village",
      "Community well installation",
      "Women's cooperative meeting",
      "Annual fundraising gala",
      "Teacher training workshop",
      "Healthcare worker with patient",
      "Clean water celebration",
      "Youth skills program",
      "Volunteer appreciation event",
    ][i % 10],
  }));

  const filteredItems = activeFilter === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
      <Hero
        variant="centered"
        title="Photo & Video Gallery"
        subtitle="Visual stories from the field. See the faces and places behind our impact."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                  activeFilter === filter.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredItems.length}</span> photos
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                className="group relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary-green/20 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.caption}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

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
