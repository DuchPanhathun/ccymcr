"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import FadeInSection from "@/components/FadeInSection";

export default function ReportPage() {
  const [formData, setFormData] = useState({
    reporterName: "",
    reporterEmail: "",
    reporterPhone: "",
    anonymous: false,
    incidentType: "",
    location: "",
    date: "",
    description: "",
    witnessDetails: "",
    evidence: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [caseRef, setCaseRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCaseRef(`RC-${Date.now()}`);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-2xl shadow-lg">
          <div className="w-20 h-20 rounded-full bg-secondary-green/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-secondary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Report Submitted Successfully</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thank you for bringing this to our attention. Your report has been received and will be reviewed by our team within 24
            hours. If you provided contact information, we will reach out if we need additional details.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Case Reference Number: <span className="font-mono font-semibold text-gray-900">{caseRef}</span>
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <FadeInSection>
      <Hero
        variant="centered"
        title="Report a Case"
        subtitle="Help us maintain our standards of integrity, safety, and accountability. All reports are treated seriously and confidentially."
      />
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6">
          <div className="bg-secondary-blue/5 border border-secondary-blue/20 rounded-2xl p-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-blue/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-secondary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">What You Can Report</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Misconduct by staff, volunteers, or partners</li>
                  <li>• Safety concerns or violations</li>
                  <li>• Financial irregularities or fraud</li>
                  <li>• Discrimination or harassment</li>
                  <li>• Program implementation concerns</li>
                  <li>• Any behavior inconsistent with our values</li>
                </ul>
              </div>
            </div>
          </div>

          <SectionHeading align="left" eyebrow="Secure Form" title="Submit Your Report" />

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="mb-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.anonymous}
                  onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                  className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-secondary-blue"
                />
                <span className="font-semibold text-gray-900">Submit this report anonymously</span>
              </label>
              <p className="text-sm text-gray-500 mt-2 ml-8">
                Your identity will be protected. However, providing contact details helps us follow up if needed.
              </p>
            </div>

            {!formData.anonymous && (
              <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4">Your Contact Information (Optional)</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={formData.reporterName}
                      onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.reporterEmail}
                        onChange={(e) => setFormData({ ...formData, reporterEmail: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.reporterPhone}
                        onChange={(e) => setFormData({ ...formData, reporterPhone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Type of Incident *</label>
              <select
                required
                value={formData.incidentType}
                onChange={(e) => setFormData({ ...formData, incidentType: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
              >
                <option value="">Select incident type</option>
                <option value="misconduct">Staff/Volunteer Misconduct</option>
                <option value="safety">Safety Concern</option>
                <option value="financial">Financial Irregularity</option>
                <option value="discrimination">Discrimination or Harassment</option>
                <option value="program">Program Implementation Issue</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location of Incident *</label>
                <input
                  type="text"
                  required
                  placeholder="City, Country or Program Site"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Incident</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description of Incident *</label>
              <textarea
                required
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Please provide as much detail as possible: What happened? Who was involved? When did it occur? Were there any witnesses?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">Be as specific as possible. Include names, dates, and locations if known.</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Witness Information (Optional)</label>
              <textarea
                rows={3}
                value={formData.witnessDetails}
                onChange={(e) => setFormData({ ...formData, witnessDetails: e.target.value })}
                placeholder="Names and contact details of any witnesses, if applicable"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
              />
            </div>

            <div className="mb-8">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={formData.evidence}
                  onChange={(e) => setFormData({ ...formData, evidence: e.target.checked })}
                  className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-secondary-blue"
                />
                <div>
                  <span className="font-semibold text-gray-900">I have evidence (documents, photos, etc.)</span>
                  <p className="text-sm text-gray-500 mt-1">
                    If checked, our team will contact you about securely submitting evidence.
                  </p>
                </div>
              </label>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h4 className="font-bold text-gray-900 mb-2">Confidentiality & Process</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All reports are treated confidentially and reviewed by our ethics committee</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>We will investigate thoroughly and take appropriate action</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>No retaliation against whistleblowers - your safety is our priority</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Initial review within 24 hours, full investigation within 30 days</span>
                </li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-lg"
            >
              Submit Secure Report
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              All submissions are encrypted and stored securely
            </p>
          </form>
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Alternative Options" title="Other Ways to Report" />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Phone Hotline</h3>
              <p className="text-gray-600 text-sm mb-3">24/7 confidential hotline</p>
              <a href="tel:+1-800-NGO-REPORT" className="text-secondary-blue font-semibold">
                +1-800-NGO-REPORT
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600 text-sm mb-3">Secure email inbox</p>
              <a href="mailto:ethics@ngoimpact.org" className="text-secondary-blue font-semibold">
                ethics@ngoimpact.org
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Mail</h3>
              <p className="text-gray-600 text-sm mb-3">Confidential postal address</p>
              <p className="text-sm text-gray-700">
                Ethics Committee
                <br />
                PO Box 12345
                <br />
                New York, NY 10001
              </p>
            </div>
          </div>
        </div>
      </section>
      </FadeInSection>
    </>
  );
}
