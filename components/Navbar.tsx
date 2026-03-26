"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import LogoImage from "@/public/logo.png";
import Image from "next/image";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });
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

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link className="flex items-center gap-3" href="/">
          <Image src={LogoImage} alt="CCYMCR Logo" width={100} height={100} />
        </Link>

        <nav className="hidden lg:flex gap-6 items-center">
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/about">
            About Us
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/programs">
            Programs
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/impact">
            Our Impact
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/news">
            News
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/events">
            Events
          </Link>
          <Link className="text-gray-700 hover:text-secondary-blue transition-colors" href="/gallery">
            Gallery
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {!loading && user && (
            <>
              <Link
                href="/dashboard"
                className="hidden md:inline-block px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-secondary-blue hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                Dashboard
              </Link>
              <button
                onClick={handleSignOut}
                className="hidden md:inline-block px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Sign Out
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
            href="/donate"
          >
            Donate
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
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/about">
              About Us
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/programs">
              Our Works
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/impact">
              Our Impact
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/news">
              News
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/events">
              Events
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/gallery">
              Gallery
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/about#partners">
              Partners
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/network">
              Network
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/report">
              Report Case
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/contact">
              Contact
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/faq">
              FAQs
            </Link>
            <Link className="text-gray-700 hover:text-secondary-blue py-2" href="/reports">
              Annual Reports
            </Link>
            <div className="border-t border-gray-200 pt-3 mt-3">
              {user && (
                <>
                  <Link className="text-gray-700 hover:text-secondary-blue py-2 block" href="/dashboard">
                    Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-gray-700 hover:text-secondary-blue py-2 block text-left w-full"
                  >
                    Sign Out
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
