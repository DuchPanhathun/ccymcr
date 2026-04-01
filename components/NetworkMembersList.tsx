"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import type { NetworkMember } from "@/types/network";

interface NetworkMembersListProps {
  members: NetworkMember[];
  provinces: string[];
  categories: string[];
  memberType?: 'network-member' | 'child-youth-club';
  title?: string;
  eyebrow?: string;
  subtitle?: string;
}

export default function NetworkMembersList({ members, provinces = [], categories = [], memberType, title, eyebrow, subtitle }: NetworkMembersListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [language, setLanguage] = useState<'en' | 'km'>(() => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem('language') as 'en' | 'km') || 'en';
  });
  const filteredMembers = members.filter((member) => {
    const matchesType = !memberType || member.member_type === memberType;
    
    const matchesSearch =
      searchQuery === "" ||
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (member.name_km && member.name_km.toLowerCase().includes(searchQuery.toLowerCase())) ||
      member.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.focus.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesProvince = selectedProvince === "all" || member.province === selectedProvince;
    const matchesCategory = selectedCategory === "all" || member.category === selectedCategory;

    return matchesType && matchesSearch && matchesProvince && matchesCategory;
  });

  const isKhmer = language === "km";

  useEffect(() => {
    const handleLanguageChange = (e: CustomEvent<'en' | 'km'>) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    return () => window.removeEventListener('languageChange', handleLanguageChange as EventListener);
  }, []);

  return (
    <>
      <section className={memberType === 'child-youth-club' ? 'py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50' : 'py-20 bg-white'}>
        <div className="mx-auto max-w-7xl px-6">
          {(title || eyebrow || subtitle) && (
            <SectionHeading
              eyebrow={eyebrow}
              title={title || ""}
              subtitle={subtitle}
            />
          )}
          
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex gap-4 items-end">
              <div className="flex-1 relative">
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
              <div className="w-56">
                <select
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                >
                  {provinces.map((province) => (
                    <option key={province} value={province}>
                      {province === "all" ? "All Provinces" : province}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-56">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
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

          <div className="grid md:grid-cols-3 gap-8">
            {filteredMembers.map((member) => (
              <Link
                key={member.id}
                href={`/network/${member.slug}`}
                className="bg-white rounded-xl shadow-md border border-gray-100 p-8 hover:shadow-xl transition-shadow block"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    {member.name_km && <p className="text-sm text-gray-600 font-khmer mb-2">{member.name_km}</p>}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                        {member.province}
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
              </Link>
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
    </>
  );
}
