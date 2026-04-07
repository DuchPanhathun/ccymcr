"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import FadeInSection from "@/components/FadeInSection";

export default function DonatePage() {
  const [donationType, setDonationType] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handleAmountClick = (value: number) => {
    setAmount(value);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount(null);
  };

  return (
    <>
      <FadeInSection>
      <Hero
        variant="centered"
        title="Support Our Mission"
        subtitle="Your generosity transforms lives. 95% of donations go directly to programs helping communities worldwide."
      />
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading align="left" eyebrow="Make a Difference" title="Choose Your Contribution" />

              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
                <div className="flex gap-4 mb-8">
                  <button
                    onClick={() => setDonationType("once")}
                    className={`flex-1 py-3 rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                      donationType === "once"
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    One-Time
                  </button>
                  <button
                    onClick={() => setDonationType("monthly")}
                    className={`flex-1 py-3 rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                      donationType === "monthly"
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Monthly
                  </button>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-4">Select Amount</label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => handleAmountClick(preset)}
                        className={`py-3 rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                          amount === preset
                            ? "bg-primary text-white shadow-md"
                            : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        ${preset}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Personal Information</label>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number (optional)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Dedication (optional)</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-700">
                    <option>No dedication</option>
                    <option>In honor of someone</option>
                    <option>In memory of someone</option>
                  </select>
                </div>

                <div className="mb-8">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-secondary-blue"
                    />
                    <span className="text-sm text-gray-600">
                      I would like to receive updates about the impact of my donation and news about CCYMCR programs.
                    </span>
                  </label>
                </div>

                <button className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-lg">
                  {donationType === "monthly" ? "Start Monthly Donation" : "Complete Donation"}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Secure payment processing. Your information is encrypted and protected.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Where Your Money Goes</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">95%</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Direct Program Funding</h4>
                      <p className="text-gray-600 text-sm">
                        Goes directly to education, healthcare, water access, and community development programs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-gray-600">5%</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Administrative Costs</h4>
                      <p className="text-gray-600 text-sm">
                        Covers essential operations, financial audits, and transparency reporting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What Your Donation Can Do</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$25</span>
                      <span className="text-gray-600"> — Provides school supplies for 5 students</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$50</span>
                      <span className="text-gray-600"> — Funds a month of mobile clinic services for a village</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$100</span>
                      <span className="text-gray-600"> — Provides clean water access for a family of 6</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$250</span>
                      <span className="text-gray-600"> — Sponsors a full year of education for one student</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$500</span>
                      <span className="text-gray-600"> — Provides microfinance training and loan for a woman entrepreneur</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-bold text-gray-900">$1,000</span>
                      <span className="text-gray-600"> — Builds a community well serving 50+ families</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-3">
                  <svg className="w-6 h-6 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Tax Deductible</h4>
                    <p className="text-gray-600 text-sm">
                      CCYMCR is a registered 501(c)(3) nonprofit. Your donation is tax-deductible to the fullest extent of the
                      law. Tax ID: XX-XXXXXXX
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-3">Other Ways to Give</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Bank Transfer / Wire Transfer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Donor-Advised Funds (DAF)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Stock Donations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Corporate Matching Gifts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Legacy Giving / Planned Giving</span>
                  </li>
                </ul>
                <a href="/contact" className="text-secondary-blue hover:underline text-sm font-medium mt-4 inline-block">
                  Contact us to learn more →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Transparency"
            title="Your Trust Matters"
            subtitle="We're committed to complete financial transparency and accountability."
          />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Annual Reports</h3>
              <p className="text-gray-600 text-sm mb-4">
                Detailed financial statements and program outcomes published yearly.
              </p>
              <a href="/reports" className="text-secondary-blue hover:underline text-sm font-medium">
                View Reports →
              </a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Third-Party Audits</h3>
              <p className="text-gray-600 text-sm mb-4">Independent auditors verify our financial practices annually.</p>
              <a href="/reports" className="text-secondary-blue hover:underline text-sm font-medium">
                View Audit Reports →
              </a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Impact Updates</h3>
              <p className="text-gray-600 text-sm mb-4">Regular updates on how your donations are making a difference.</p>
              <a href="/impact" className="text-secondary-blue hover:underline text-sm font-medium">
                See Our Impact →
              </a>
            </div>
          </div>
        </div>
      </section>
      </FadeInSection>
    </>
  );
}
