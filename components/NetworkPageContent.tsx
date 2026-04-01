"use client";

import { useState, useEffect } from "react";
import NetworkMembersList from "@/components/NetworkMembersList";
import SectionHeading from "@/components/SectionHeading";
import type { NetworkMember } from "@/types/network";

type NetworkPageContentProps = {
  networkMembersList: NetworkMember[];
  networkProvinces: string[];
  networkCategories: string[];
  childYouthClubsList: NetworkMember[];
  clubProvinces: string[];
  clubCategories: string[];
};

export default function NetworkPageContent({
  networkMembersList,
  networkProvinces,
  networkCategories,
  childYouthClubsList,
  clubProvinces,
  clubCategories,
}: NetworkPageContentProps) {
  const [language, setLanguage] = useState<"en" | "km">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as "en" | "km") || "en";
    }
    return "en";
  });

  useEffect(() => {
    const handleLanguageChange = (e: CustomEvent) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange as EventListener);
    return () =>
      window.removeEventListener("languageChange", handleLanguageChange as EventListener);
  }, []);

  const isKhmer = language === "km";

  return (
    <>
      <NetworkMembersList
        members={networkMembersList}
        provinces={networkProvinces}
        categories={networkCategories}
        memberType="network-member"
        title={isKhmer ? "បណ្តាញសមាជិក" : "Network Members"}
        subtitle={
          isKhmer
            ? "អង្គការក្នុងស្រុកធ្វើការរួមគ្នាដើម្បីបង្កើតផលប៉ះពាល់យូរអង្វែងនៅក្នុងសហគមន៍របស់ពួកគេ។"
            : "Local organizations working together to create lasting impact in their communities."
        }
      />

      <NetworkMembersList
        members={childYouthClubsList}
        provinces={clubProvinces}
        categories={clubCategories}
        memberType="child-youth-club"
        title={isKhmer ? "ក្លឹបកុមារ និងយុវជន" : "Child & Youth Clubs"}
        subtitle={isKhmer ? "ផ្តល់អំណាចដល់អ្នកដឹកនាំវ័យក្មេង ដើម្បីជំរុញការផ្លាស់ប្តូរ និងតស៊ូមតិដើម្បីសិទ្ធិកុមារនៅក្នុងសហគមន៍របស់ពួកគេ។" : "Empowering young leaders to drive change and advocate for children's rights in their communities."}
      />

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            align="middle"
            eyebrow={isKhmer ? "ចូលរួមបណ្តាញរបស់យើង" : "Join Our Network"}
            title={isKhmer ? "ក្លាយជាសមាជិកបណ្តាញ" : "Become a Network Member"}
            subtitle={isKhmer ? "អង្គការក្នុងស្រុកដែលធ្វើការផ្លាស់ប្តូរអាចចូលរួមជាមួយបណ្តាញសកលរបស់យើងសម្រាប់ការគាំទ្រ ធនធាន និងកិច្ចសហការ។" : "Local organizations making a difference can join our global network for support, resources, and collaboration."}
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{isKhmer ? "អត្ថប្រយោជន៍នៃសមាជិកភាព" : "Benefits of Membership"}</h3>
                <ul className="space-y-3">
                  {[
                    isKhmer ? "ការទទួលបានឱកាសហិរញ្ញប្បទាន" : "Access to funding opportunities",
                    isKhmer ? "ជំនួយបច្ចេកទេស និងការបណ្តុះបណ្តាល" : "Technical assistance and training",
                    isKhmer ? "ការចែករំលែកការអនុវត្តល្អបំផុត" : "Best practice sharing",
                    isKhmer ? "ការតភ្ជាប់បណ្តាញសកល" : "Global network connections",
                    isKhmer ? "គំនិតផ្តួចផ្តើមតស៊ូមតិរួមគ្នា" : "Joint advocacy initiatives",
                    isKhmer ? "វេទិកាចែករំលែកធនធាន" : "Resource sharing platform",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{isKhmer ? "លក្ខណៈវិនិច្ឆ័យសមាជិកភាព" : "Membership Criteria"}</h3>
                <ul className="space-y-3">
                  {[
                    isKhmer ? "អង្គការមិនស្វែងរកប្រាក់ចំណេញដែលបានចុះបញ្ជី" : "Registered non-profit organization",
                    isKhmer ? "ដំណើរការយ៉ាងហោចណាស់ 2 ឆ្នាំ" : "Operating for at least 2 years",
                    isKhmer ? "បេសកកម្ម និងតម្លៃដែលស្របគ្នា" : "Aligned mission and values",
                    isKhmer ? "ផលប៉ះពាល់សហគមន៍ដែលបានបង្ហាញ" : "Demonstrated community impact",
                    isKhmer ? "តម្លាភាពហិរញ្ញវត្ថុ" : "Financial transparency",
                    isKhmer ? "ការប្តេជ្ញាចិត្តចំពោះកិច្ចសហការ" : "Commitment to collaboration",
                  ].map((criteria, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-600">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{isKhmer ? "ត្រៀមខ្លួនហើយឬនៅ?" : "Ready to Join?"}</h3>
              <p className="text-gray-600 mb-6">
                {isKhmer ? "ដាក់ពាក្យដើម្បីក្លាយជាសមាជិកបណ្តាញ និងចូលរួមជាមួយអង្គការនានាដែលធ្វើការជាមួយគ្នាសម្រាប់ផលប៉ះពាល់ជាសកល។" : "Apply to become a network member and join organizations working together for global impact."}
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {isKhmer ? "ដាក់ពាក្យស្នើសុំសមាជិកភាព" : "Apply for Membership"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
