"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";

export default function ProgramsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const programs = [
    {
      id: 1,
      title: "Education for All",
      description:
        "Building schools, training teachers, and providing scholarships to ensure every child has access to quality education.",
      category: "education",
      status: "Active",
      countries: 15,
      beneficiaries: "12,000+ students",
    },
    {
      id: 2,
      title: "Healthcare Access",
      description:
        "Mobile clinics, vaccination drives, and health awareness programs bringing medical care to underserved communities.",
      category: "health",
      status: "Active",
      countries: 22,
      beneficiaries: "25,000+ patients",
    },
    {
      id: 3,
      title: "Clean Water Initiative",
      description:
        "Installing wells, water purification systems, and sanitation facilities to provide safe drinking water.",
      category: "water",
      status: "Active",
      countries: 18,
      beneficiaries: "50,000+ families",
    },
    {
      id: 4,
      title: "Women's Empowerment",
      description: "Vocational training, microfinance programs, and leadership development for women entrepreneurs.",
      category: "economic",
      status: "Active",
      countries: 12,
      beneficiaries: "8,000+ women",
    },
    {
      id: 5,
      title: "Emergency Relief",
      description:
        "Rapid response to natural disasters and humanitarian crises, providing food, shelter, and medical aid.",
      category: "relief",
      status: "Urgent",
      countries: 35,
      beneficiaries: "100,000+ affected",
    },
    {
      id: 6,
      title: "Environmental Conservation",
      description:
        "Reforestation, renewable energy projects, and climate change adaptation programs for sustainable futures.",
      category: "environment",
      status: "Active",
      countries: 20,
      beneficiaries: "Communities worldwide",
    },
    {
      id: 7,
      title: "Youth Skills Training",
      description: "Technical and vocational education programs preparing young people for meaningful employment.",
      category: "education",
      status: "Active",
      countries: 10,
      beneficiaries: "5,000+ youth",
    },
    {
      id: 8,
      title: "Agricultural Development",
      description: "Modern farming techniques, irrigation systems, and market access for smallholder farmers.",
      category: "economic",
      status: "Active",
      countries: 14,
      beneficiaries: "3,500+ farmers",
    },
    {
      id: 9,
      title: "Child Nutrition Program",
      description: "School feeding programs and nutrition education combating malnutrition in vulnerable communities.",
      category: "health",
      status: "Active",
      countries: 16,
      beneficiaries: "15,000+ children",
    },
  ];

  const filters = [
    { id: "all", label: "All Programs" },
    { id: "education", label: "Education" },
    { id: "health", label: "Healthcare" },
    { id: "water", label: "Water & Sanitation" },
    { id: "economic", label: "Economic Development" },
    { id: "relief", label: "Emergency Relief" },
    { id: "environment", label: "Environment" },
  ];

  const filteredPrograms = activeFilter === "all" ? programs : programs.filter((p) => p.category === activeFilter);

  return (
    <>
      <Hero
        variant="centered"
        title="Our Programs & Projects"
        subtitle="Sustainable, community-driven initiatives addressing the root causes of poverty and inequality across the globe."
        primaryCTA={{ text: "Support Our Work", href: "/donate" }}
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
              Showing <span className="font-semibold text-gray-900">{filteredPrograms.length}</span>{" "}
              {activeFilter === "all" ? "programs" : `programs in ${filters.find((f) => f.id === activeFilter)?.label}`}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program) => (
              <Card
                key={program.id}
                title={program.title}
                description={program.description}
                badge={program.status}
                badgeColor={program.status === "Urgent" ? "red" : "green"}
                link={`/programs/${program.id}`}
                footer={
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{program.countries} Countries</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span>{program.beneficiaries}</span>
                    </div>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Implement Programs"
            subtitle="Every program follows our proven methodology for sustainable impact."
          />
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Community Assessment</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We listen to local needs and work with community leaders to identify priorities.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Co-Design Solutions</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Together with local partners, we design culturally appropriate and sustainable programs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Implementation & Training</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We provide resources and training, empowering local teams to lead implementation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Monitor & Sustain</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ongoing evaluation and community ownership ensure long-term success and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Support a Program Today</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Your donation directly funds these life-changing programs. Choose a cause close to your heart and make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Donate Now
            </a>
            <a
              href="/impact"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              See Our Impact
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
