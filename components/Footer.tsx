"use client";

import Link from "next/link";
import Image from "next/image";
import LogoImage from "@/public/logo.png";
import { useSiteLanguage } from "@/lib/useSiteLanguage";

export default function Footer() {
  const language = useSiteLanguage();
  const isKhmer = language === "km";

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src={LogoImage} alt="CCYMCR Logo" width={100} height={100} unoptimized />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              {isKhmer ? "សមាគមចលនាកុមារនិងយុវជនកម្ពុជាដើម្បីសិទ្ធិកុមារ (ចលនាកុមារ) ជាបណ្តាញ ដែលដឹកនាំដោយយុវជននិងកុមារ ធ្វើការរួមគ្នាដើម្បីលើកកម្ពស់សិទ្ធិកុមារនៅកម្ពុជា។" : "CCYMCR is a Youth- and Child-led Network working to promote Child Rights in Cambodia."}
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1ERy55qGM8/?mibextid=wwXIfr"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a> */}
              <a
                href="https://t.me/+shmmdpTEMShiZTM1"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                aria-label="Telegram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{isKhmer ? "តំណភ្ជាប់រហ័ស" : "Quick Links"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  {isKhmer ? "យើងជានរណា" : "Who We Are"}
                </Link>
              </li>
              <li>
                <Link href="/about#our-story" className="hover:text-primary transition-colors">
                  {isKhmer ? "ប្រវត្តិស្ថាប័ន" : "History"}
                </Link>
              </li>
              <li>
                <Link href="/about#about-us" className="hover:text-primary transition-colors">
                  {isKhmer ? "អំពីពួកយើង" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/about#our-team" className="hover:text-primary transition-colors">
                  {isKhmer ? "ក្រុមពួកយើង" : "Our Team"}
                </Link>
              </li>
              <li>
                <Link href="/about#our-partner" className="hover:text-primary transition-colors">
                  {isKhmer ? "ម្ចាស់ជំនួយ និងអង្គការដៃគូរ" : "Our Donor and Partner"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{isKhmer ? "ចូលរួម" : "Get Involved"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/where-we-do" className="hover:text-primary transition-colors">
                  {isKhmer ? "តំបន់គោលដៅ" : "Where We Do"}
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-primary transition-colors">
                  {isKhmer ? "កាងារពួកយើង" : "Our Works"}
                </Link>
              </li>
              <li>
                <Link href="/network" className="hover:text-primary transition-colors">
                  {isKhmer ? "បណ្តាញសមាជិក" : "Network Members"}
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-primary transition-colors">
                  {isKhmer ? "រាយការណ៍ករណី" : "Report Case"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{isKhmer ? "ធនធាន" : "Resources"}</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link href="/resources" className="hover:text-primary transition-colors">
                  {isKhmer ? "ព័ត៌មាន ព្រឹត្តិការណ៍ និងកម្រងរូបភាព" : "News, Events & Gallery"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors">
                  {isKhmer ? "សំណួរដែលគេសួរញឹកញាប់" : "FAQs"}
                </Link>
              </li>
              <li>
                <Link href="/reports" className="hover:text-primary transition-colors">
                  {isKhmer ? "របាយការណ៍ប្រចាំឆ្នាំ" : "Annual Reports"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  {isKhmer ? "ទាក់ទងមកពួកយើង" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2026 CCYMCR. {isKhmer ? "រក្សាសិទ្ធិគ្រប់យ៉ាង។" : "All rights reserved."}</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                {isKhmer ? "គោលការណ៍ឯកជនភាព" : "Privacy Policy"}
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                {isKhmer ? "លក្ខខណ្ឌនៃសេវាកម្ម" : "Terms of Service"}
              </Link>
              <Link href="/resources" className="hover:text-primary transition-colors">
                {isKhmer ? "របាយការណ៍ប្រចាំឆ្នាំ" : "Annual Reports"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
