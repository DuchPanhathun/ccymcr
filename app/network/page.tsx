"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export default function NetworkPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const networkMembers = [
    {
      name: "Community Health Initiative Kenya",
      region: "Africa",
      category: "Healthcare",
      country: "Kenya",
      focus: "Rural healthcare delivery, maternal health",
      contact: "contact@chik.org",
    },
    {
      name: "Education First Bangladesh",
      region: "Asia",
      category: "Education",
      country: "Bangladesh",
      focus: "Primary education, teacher training",
      contact: "info@edfirstbd.org",
    },
    {
      name: "Clean Water Alliance Peru",
      region: "Latin America",
      category: "Water & Sanitation",
      country: "Peru",
      focus: "Rural water access, sanitation facilities",
      contact: "agua@cwaperu.org",
    },
    {
      name: "Women Empower Uganda",
      region: "Africa",
      category: "Economic Development",
      country: "Uganda",
      focus: "Microfinance, vocational training for women",
      contact: "hello@weuganda.org",
    },
    {
      name: "Youth Skills India",
      region: "Asia",
      category: "Education",
      country: "India",
      focus: "Technical training, youth employment",
      contact: "connect@ysindia.org",
    },
    {
      name: "Green Future Guatemala",
      region: "Latin America",
      category: "Environment",
      country: "Guatemala",
      focus: "Reforestation, sustainable agriculture",
      contact: "info@greenfuturegt.org",
    },
    {
      name: "Hope Healthcare Cambodia",
      region: "Asia",
      category: "Healthcare",
      country: "Cambodia",
      focus: "Mobile clinics, vaccination programs",
      contact: "hope@hhcambodia.org",
    },
    {
      name: "Literacy Project Tanzania",
      region: "Africa",
      category: "Education",
      country: "Tanzania",
      focus: "Adult literacy, library development",
      contact: "read@lptz.org",
    },
  ];

  const regions = ["all", "Africa", "Asia", "Latin America", "Europe", "Middle East"];
  const categories = ["all", "Education", "Healthcare", "Water & Sanitation", "Economic Development", "Environment"];

  const filteredMembers = networkMembers.filter((member) => {
    const matchesSearch =
      searchQuery === "" ||
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.focus.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRegion = selectedRegion === "all" || member.region === selectedRegion;
    const matchesCategory = selectedCategory === "all" || member.category === selectedCategory;

    return matchesSearch && matchesRegion && matchesCategory;
  });

  return (
    <>
      <Hero
        variant="centered"
        title="Network Members"
        subtitle="A global network of local organizations working together to create sustainable change in their communities."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search by organization name, country, or focus area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
              />
              <svg
                className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region === "all" ? "All Regions" : region}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredMembers.length}</span> network members
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                        {member.region}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-xs">
                        {member.category}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary-green/20 flex-shrink-0" />
                </div>

                <div className="space-y-3 text-sm mb-4">
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-600">{member.country}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-gray-600">{member.focus}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <a
                    href={`mailto:${member.contact}`}
                    className="text-secondary-blue hover:underline text-sm font-medium inline-flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    {member.contact}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-600">No members found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Join Our Network"
            title="Become a Network Member"
            subtitle="Local organizations making a difference can join our global network for support, resources, and collaboration."
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Benefits of Membership</h3>
                <ul className="space-y-3">
                  {[
                    "Access to funding opportunities",
                    "Technical assistance and training",
                    "Best practice sharing",
                    "Global network connections",
                    "Joint advocacy initiatives",
                    "Resource sharing platform",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Membership Criteria</h3>
                <ul className="space-y-3">
                  {[
                    "Registered non-profit organization",
                    "Operating for at least 2 years",
                    "Aligned mission and values",
                    "Demonstrated community impact",
                    "Financial transparency",
                    "Commitment to collaboration",
                  ].map((criteria, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Join?</h3>
              <p className="text-gray-600 mb-6">
                Apply to become a network member and join organizations working together for global impact.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                Apply for Membership
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
