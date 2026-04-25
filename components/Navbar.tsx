"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import LogoImage from "@/public/logo.png";
import Image from "next/image";
import { IMPACT_SECTION_VISIBILITY_EVENT } from "@/lib/impactSectionVisibility";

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
  const [impactSectionInNav, setImpactSectionInNav] = useState(true);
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

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/impact-metrics");
        if (!cancelled && res.ok) {
          const data = await res.json();
          setImpactSectionInNav(data.heading?.is_visible !== false);
        }
      } catch {
        /* default: show link */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onVisibility = (e: Event) => {
      const ce = e as CustomEvent<{ visible?: boolean }>;
      if (typeof ce.detail?.visible === "boolean") {
        setImpactSectionInNav(ce.detail.visible);
      }
    };
    window.addEventListener(IMPACT_SECTION_VISIBILITY_EVENT, onVisibility);
    return () =>
      window.removeEventListener(IMPACT_SECTION_VISIBILITY_EVENT, onVisibility);
  }, []);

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
          <Image src={LogoImage} alt="CCYMCR Logo" width={100} height={100} priority unoptimized />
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
                    {isKhmer ? "ប្រវត្តិស្ថាប័ន" : "History"}
                  </Link>
                  <Link 
                    href="/about#about-us" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "អំពីពួកយើង" : "About Us"}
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
                  {impactSectionInNav && (
                    <Link
                      href="/about#our-impact"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                    >
                      {isKhmer ? "ផលជះរបស់យើង" : "Our Impact"}
                    </Link>
                  )}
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
                    {isKhmer ? "ក្រុមពួកយើង" : "Our Team"}
                  </Link>
                  <Link 
                    href="/about#our-partner" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-secondary-blue transition-colors"
                  >
                    {isKhmer ? "ម្ចាស់ជំនួយ និងអង្គការដៃគូរ" : "Our Donor and Partner"}
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/where-we-do">
            {isKhmer ? "តំបន់គោលដៅ" : "Where We Do"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/programs">
            {isKhmer ? "កាងារពួកយើង" : "Our Works"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/resources">
            {isKhmer ? "ធនធាន" : "Resources"}
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/network">
            {isKhmer ? "បណ្តាញសមាជិក" : "Network Members"}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {!loading && user && (
            <>
              <Link
                href="/dashboard"
                className="hidden md:inline-block px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-secondary-blue hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Dashboard"}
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
            {isKhmer ? "ទាក់ទងមកពួកយើង" : "Contact Us"}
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
                <span>{isKhmer ? "យើងជានរណា" : "Who We Are"}</span>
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
                    {isKhmer ? "កាងារពួកយើង" : "History"}
                  </Link>
                  <Link 
                    href="/about#about-us" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "អំពីពួកយើង" : "About Us"}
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
                  {impactSectionInNav && (
                    <Link
                      href="/about#our-impact"
                      className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {isKhmer ? "ផលជះរបស់យើង" : "Our Impact"}
                    </Link>
                  )}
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
                    {isKhmer ? "ក្រុមពួកយើង" : "Our Team"}
                  </Link>
                  <Link 
                    href="/about#our-partner" 
                    className="text-gray-600 hover:text-secondary-blue py-1 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {isKhmer ? "ម្ចាស់ជំនួយ និងអង្គការដៃគូរ" : "Our Donor and Partner"}
                  </Link>
                </div>
              )}
            </div>
            
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/where-we-do">
              {isKhmer ? "តំបន់គោលដៅ" : "Where We Do"}
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/programs">
              {isKhmer ? "កាងារពួកយើង" : "Our Works"}
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/resources">
              {isKhmer ? "ធនធាន" : "Resources"}
            </Link>
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/about#partners">
              {isKhmer ? "ម្ចាស់ជំនួយ និងអង្គការដៃគូរ" : "Our Donor and Partner"}
            </Link> */}
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/network">
              {isKhmer ? "សមាជិកបណ្តាញ" : "Network Members"}
            </Link> */}
            {/* <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/report">
              Report Case
            </Link> */}
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/contact">
              {isKhmer ? "ទាក់ទងមកពួកយើង" : "Contact Us"}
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
                    {isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Dashboard"}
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
