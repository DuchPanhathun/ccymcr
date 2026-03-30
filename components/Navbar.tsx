"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import LogoImage from "@/public/logo.png";
import Image from "next/image";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "km" : "en";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    window.dispatchEvent(new CustomEvent("languageChange", { detail: newLanguage }));
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setAboutDropdownOpen(true);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setAboutDropdownOpen(false);
    }, 150);
  };

  const isKhmer = language === "km";

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link className="flex items-center gap-3" href="/">
          <Image src={LogoImage} alt="CCYMCR Logo" width={100} height={100} />
        </Link>

        <nav className="hidden lg:flex gap-6 items-center">
          <div 
            className="relative"
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <Link 
              className="text-gray-700 hover:text-secondary-blue transition-colors cursor-pointer flex items-center gap-1 py-2" 
              href="/about"
            >
              {isKhmer ? "យើងជានរណា" : "Who We Are"}
              <svg 
                className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            
            {aboutDropdownOpen && (
              <div className="absolute top-full left-0 pt-1 w-56 z-50">
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <Link 
                    href="/about#our-story" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "ប្រវត្តិ" : "History"}
                  </Link>
                  <Link 
                    href="/about#about-us" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "អំពីយើង" : "About Us"}
                  </Link>
                  {/* <Link 
                    href="/about#our-vision" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    Our Vision
                  </Link> */}
                  {/* <Link 
                    href="/about#core-values" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    Core Values
                  </Link> */}
                  {/* <Link 
                    href="/about#our-commitment" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    Our Commitment
                  </Link> */}
                  <Link 
                    href="/about#our-impact" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "ផលជះរបស់យើង" : "Our Impact"}
                  </Link>
                  {/* <Link 
                    href="/about#timeline" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    Timeline
                  </Link> */}
                  <Link 
                    href="/about#our-team" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "ក្រុមយើង" : "Our Team"}
                  </Link>
                  <Link 
                    href="/about#our-partner" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "ដៃគូរសហការយើង" : "Our Partner"}
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/where-we-do">
            {isKhmer ? "យើងជានរណា" : "Where We Do"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/programs">
            {isKhmer ? "កម្មវិធីសាកល្បងរបស់យើង" : "Our Works"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/resources">
            {isKhmer ? "ភាពសាកល្បងរបស់យើង" : "Resources"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/network">
            {isKhmer ? "មន្ទីតសាកល្បងរបស់យើង" : "Network Members"}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {!loading && user && (
            <>
              <Link
                href="/dashboard"
                className="hidden md:inline-block px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-secondary-blue hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {isKhmer ? "កម្មវិធីសាកល្បងរបស់យើង" : "Dashboard"}
              </Link>
              <button
                onClick={handleSignOut}
                className="hidden md:inline-block px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                {isKhmer ? "ចាកចេញ" : "Sign Out"}
              </button>
            </>
          )}
          <button
            onClick={toggleLanguage}
            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-secondary-blue hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            aria-label="Toggle language"
            title={language === "en" ? "Switch to Khmer" : "Switch to English"}
          >
            <span className="text-xl">{language === "en" ? "🇺🇸" : "🇰🇭"}</span>
            <span>{language === "en" ? "EN" : "ខ្មែរ"}</span>
          </button>
          <Link
            className="inline-block px-6 py-2.5 rounded-lg bg-primary text-white font-semibold shadow-sm hover:bg-[#0d8a40] transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            href="/contact"
          >
            {isKhmer ? "ដើម្បីជូនដល់" : "Donate"}
          </Link>
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="px-6 py-4 flex flex-col gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-secondary-blue hover:text-secondary-blue transition-colors w-full"
            >
              <span className="text-xl">{language === "en" ? "🇺🇸" : "🇰🇭"}</span>
              <span>{language === "en" ? "Switch to Khmer" : "Switch to English"}</span>
            </button>
            
            <div className="border-b border-gray-100 pb-2">
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                className="text-gray-700 hover:text-secondary-blue py-2 flex items-center justify-between w-full font-medium"
              >
                <span>{isKhmer ? "តើយើងជានរណា" : "Who We Are"}</span>
                <svg 
                  className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {aboutDropdownOpen && (
                <div className="ml-4 mt-2 flex flex-col gap-2">
                  <Link 
                    href="/about#our-story" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "ប្រឌិតិ" : "Our Story"}
                  </Link>
                  <Link 
                    href="/about#about-us" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "អំពីយើង" : "About Us"}
                  </Link>
                  {/* <Link 
                    href="/about#our-vision" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Vision
                  </Link>
                  <Link 
                    href="/about#core-values" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Core Values
                  </Link>
                  <Link 
                    href="/about#our-commitment" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Commitment
                  </Link> */}
                  <Link 
                    href="/about#our-impact" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "សាកល្បងរបស់យើង" : "Our Impact"}
                  </Link>
                  {/* <Link 
                    href="/about#timeline" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Timeline
                  </Link> */}
                  <Link 
                    href="/about#our-team" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "ការរួមគ្នារបស់យើង" : "Our Team"}
                  </Link>
                  <Link 
                    href="/about#our-partner" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "កម្មវិធីសាកល្បងរបស់យើង" : "Our Partner"}
                  </Link>
                </div>
              )}
            </div>
            
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/where-we-do">
              {isKhmer ? "តើយើងតាមដូចម្តេច" : "Where We Do"}
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/programs">
              {isKhmer ? "កម្មវិធីសាកល្បងរបស់យើង" : "Our Works"}
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/resources">
              {isKhmer ? "ភាពសាកល្បងរបស់យើង" : "Resources"}
            </Link>
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/about#partners">
              Partners
            </Link> */}
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/network">
              {isKhmer ? "មន្ទីតសាកល្បងរបស់យើង" : "Network Members"}
            </Link>
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/report">
              Report Case
            </Link> */}
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/contact">
              {isKhmer ? "ទូរទាត់" : "Contact"}
            </Link>
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/faq">
              FAQs
            </Link> */}
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/reports">
              Annual Reports
            </Link> */}
            <div className="border-t border-gray-200 pt-3 mt-3">
              {user && (
                <>
                  <Link className="text-gray-700 hover:text-secondary-blue py-2 block" href="/dashboard">
                    {isKhmer ? "កម្មវិធីសាកល្បងរបស់យើង" : "Dashboard"}
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-gray-700 hover:text-secondary-blue py-2 block text-left w-full"
                  >
                    {isKhmer ? "ចាកចេញ" : "Sign Out"}
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
