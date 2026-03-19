import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export default function ReportsPage() {
  const annualReports = [
    {
      year: 2025,
      title: "2025 Annual Report",
      description: "Record-breaking year with 50,000+ lives impacted across 35 countries. Major expansion in education and healthcare programs.",
      highlights: ["50,000+ direct beneficiaries", "120+ active programs", "95% program efficiency", "$25M raised"],
      pdfSize: "4.2 MB",
    },
    {
      year: 2024,
      title: "2024 Annual Report",
      description: "Significant growth in women's empowerment and clean water initiatives. Launched programs in 5 new countries.",
      highlights: ["42,000+ direct beneficiaries", "105+ active programs", "94% program efficiency", "$21M raised"],
      pdfSize: "3.8 MB",
    },
    {
      year: 2023,
      title: "2023 Annual Report",
      description: "Focus on post-pandemic recovery and education access. Major partnership announcements with tech companies.",
      highlights: ["38,000+ direct beneficiaries", "95+ active programs", "93% program efficiency", "$18M raised"],
      pdfSize: "3.5 MB",
    },
    {
      year: 2022,
      title: "2022 Annual Report",
      description: "Continued adaptation to global challenges. Emergency response to multiple humanitarian crises.",
      highlights: ["35,000+ direct beneficiaries", "88+ active programs", "92% program efficiency", "$16M raised"],
      pdfSize: "3.2 MB",
    },
    {
      year: 2021,
      title: "2021 Annual Report",
      description: "Resilience and innovation during pandemic challenges. Virtual program expansion and remote volunteer engagement.",
      highlights: ["32,000+ direct beneficiaries", "82+ active programs", "91% program efficiency", "$14M raised"],
      pdfSize: "3.0 MB",
    },
  ];

  const financialDocuments = [
    {
      title: "2025 Financial Statements (Audited)",
      description: "Complete financial overview including balance sheet, income statement, and cash flow analysis.",
      date: "March 2026",
      type: "Financial",
    },
    {
      title: "2025 Form 990 (Tax Return)",
      description: "IRS Form 990 providing detailed financial and operational information.",
      date: "February 2026",
      type: "Tax",
    },
    {
      title: "Third-Party Audit Report 2025",
      description: "Independent audit by certified public accounting firm verifying financial practices.",
      date: "February 2026",
      type: "Audit",
    },
    {
      title: "Program Impact Report 2025",
      description: "Comprehensive analysis of program outcomes, beneficiary data, and impact metrics.",
      date: "January 2026",
      type: "Impact",
    },
  ];

  return (
    <>
      <Hero
        variant="centered"
        title="Annual Reports & Transparency"
        subtitle="Complete transparency in our operations, finances, and impact. Download detailed reports and audited financial statements."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Annual Reports"
            title="Our Impact, Year by Year"
            subtitle="Comprehensive reports detailing our programs, finances, and outcomes."
          />

          <div className="space-y-8">
            {annualReports.map((report, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="grid md:grid-cols-3 gap-8 p-8">
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl font-bold text-primary">{report.year}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{report.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{report.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                      {report.highlights.map((highlight, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                          <p className="text-sm text-gray-600 leading-relaxed">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center gap-4">
                    <button className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download PDF
                    </button>
                    <p className="text-center text-sm text-gray-500">{report.pdfSize}</p>
                    <button className="text-secondary-blue font-medium text-sm hover:underline">View Online →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Financial Documents"
            title="Financial Transparency"
            subtitle="Audited financial statements, tax returns, and third-party audit reports."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {financialDocuments.map((doc, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs">{doc.type}</span>
                      <span className="text-sm text-gray-500">{doc.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{doc.description}</p>
                  </div>
                </div>
                <button className="w-full mt-4 px-6 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="By the Numbers" title="Financial Overview 2025" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-8 border border-primary/20 text-center">
              <div className="text-4xl font-extrabold text-primary mb-2">$25M</div>
              <div className="text-lg font-semibold text-gray-900 mb-1">Total Revenue</div>
              <p className="text-sm text-gray-600">15% increase from 2024</p>
            </div>
            <div className="bg-gradient-to-br from-secondary-blue/5 to-secondary-blue/10 rounded-xl p-8 border border-secondary-blue/20 text-center">
              <div className="text-4xl font-extrabold text-secondary-blue mb-2">$23.75M</div>
              <div className="text-lg font-semibold text-gray-900 mb-1">Program Expenses</div>
              <p className="text-sm text-gray-600">95% of total expenses</p>
            </div>
            <div className="bg-gradient-to-br from-secondary-green/5 to-secondary-green/10 rounded-xl p-8 border border-secondary-green/20 text-center">
              <div className="text-4xl font-extrabold text-secondary-green mb-2">$1.25M</div>
              <div className="text-lg font-semibold text-gray-900 mb-1">Admin Costs</div>
              <p className="text-sm text-gray-600">5% of total expenses</p>
            </div>
            <div className="bg-gradient-to-br from-secondary-orange/5 to-secondary-orange/10 rounded-xl p-8 border border-secondary-orange/20 text-center">
              <div className="text-4xl font-extrabold text-secondary-orange mb-2">$8M</div>
              <div className="text-lg font-semibold text-gray-900 mb-1">Net Assets</div>
              <p className="text-sm text-gray-600">Strong financial position</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Revenue Sources 2025</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { source: "Individual Donations", percentage: "42%", amount: "$10.5M" },
                { source: "Corporate Partnerships", percentage: "28%", amount: "$7M" },
                { source: "Foundation Grants", percentage: "20%", amount: "$5M" },
                { source: "Institutional Funding", percentage: "10%", amount: "$2.5M" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{item.percentage}</div>
                  <div className="font-semibold text-gray-900 mb-1">{item.source}</div>
                  <div className="text-sm text-gray-600">{item.amount}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Program Allocation 2025</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { program: "Education", percentage: "28%" },
                { program: "Healthcare", percentage: "25%" },
                { program: "Water & Sanitation", percentage: "18%" },
                { program: "Economic Development", percentage: "15%" },
                { program: "Emergency Relief", percentage: "10%" },
                { program: "Environment", percentage: "4%" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{item.percentage}</div>
                  <div className="text-sm text-gray-700">{item.program}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Certifications" title="Third-Party Ratings & Recognition" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                organization: "Charity Navigator",
                rating: "4-Star Rating",
                description: "Highest rating for financial health and accountability",
              },
              {
                organization: "GuideStar",
                rating: "Platinum Seal",
                description: "Recognized for transparency and impact reporting",
              },
              {
                organization: "BBB Wise Giving Alliance",
                rating: "Accredited",
                description: "Meets all 20 standards for charity accountability",
              },
              {
                organization: "Global NGO Transparency",
                rating: "Top 10 Ranking",
                description: "Ranked among most transparent organizations globally",
              },
            ].map((cert, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{cert.organization}</h3>
                <p className="text-primary font-semibold mb-2">{cert.rating}</p>
                <p className="text-sm text-gray-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Request Paper Copies</h2>
          <p className="text-lg text-gray-600 mb-8">
            Need a printed copy of our annual report or financial statements? We&apos;re happy to mail them to you free of charge.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
          >
            Request Paper Copy
          </a>
        </div>
      </section>
    </>
  );
}
