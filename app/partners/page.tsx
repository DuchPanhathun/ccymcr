import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export default function PartnersPage() {
  const partnerTiers = [
    {
      tier: "Platinum Partners",
      description: "$100,000+ annual contribution",
      partners: ["Global Tech Corp", "International Foundation", "Healthcare Systems Inc", "Energy Solutions Ltd"],
    },
    {
      tier: "Gold Partners",
      description: "$50,000 - $99,999 annual contribution",
      partners: [
        "Regional Bank Group",
        "Manufacturing Alliance",
        "Education Network",
        "Agricultural Co-op",
        "Retail Chain International",
        "Investment Partners LLC",
      ],
    },
    {
      tier: "Silver Partners",
      description: "$25,000 - $49,999 annual contribution",
      partners: [
        "Local Business Association",
        "Professional Services Firm",
        "Media Group",
        "Transportation Company",
        "Food & Beverage Corp",
        "Construction Partners",
        "Technology Startups Network",
        "Healthcare Providers Group",
      ],
    },
  ];

  const institutionalPartners = [
    "United Nations Development Programme",
    "World Health Organization",
    "Regional Development Banks",
    "Government Aid Agencies",
    "International Education Consortium",
    "Global Water Initiative",
  ];

  return (
    <>
      <Hero
        variant="centered"
        title="Our Partners & Sponsors"
        subtitle="Working together to create lasting impact. Our partners provide essential funding, expertise, and resources that amplify our reach."
        primaryCTA={{ text: "Become a Partner", href: "#become-partner" }}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Corporate Partners"
            title="Companies Making a Difference"
            subtitle="Organizations committed to social responsibility and global impact."
          />

          {partnerTiers.map((tier, index) => (
            <div key={index} className="mb-16 last:mb-0">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">{index === 0 ? "💎" : index === 1 ? "🥇" : "🥈"}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{tier.tier}</h3>
                  <p className="text-gray-600 text-sm">{tier.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {tier.partners.map((partner, idx) => (
                  <div
                    key={idx}
                    className="aspect-video rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center p-6 hover:border-primary hover:shadow-md transition-all"
                  >
                    <span className="text-gray-700 font-semibold text-center text-sm">{partner}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Institutional Partners"
            title="Global Organizations"
            subtitle="Collaborating with international institutions for maximum impact."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {institutionalPartners.map((partner, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                </div>
                <h3 className="text-center font-bold text-gray-900">{partner}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="become-partner" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Partnership Opportunities"
            title="Become a Partner"
            subtitle="Join leading organizations supporting our mission."
          />
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Financial Partnership</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Provide funding for specific programs or general operations. Flexible commitment terms available.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Tax-deductible contributions</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Recognition in materials</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Impact reporting</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Strategic Partnership</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Leverage your expertise, technology, or services to enhance program effectiveness.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>In-kind donations</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Technical expertise</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Pro-bono services</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Employee Engagement</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Build team culture through corporate volunteering and matching gift programs.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Volunteer programs</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Matching gifts</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Team building events</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-3xl mx-auto bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Partner With Us?</h3>
            <p className="text-gray-600 mb-6">
              Let&apos;s discuss how we can work together to create lasting impact. Our partnerships team will connect with you to
              explore opportunities.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Contact Partnerships Team
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Benefits" title="Why Partner With Us?" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Proven Impact",
                description: "20+ years of measurable results across 35 countries",
              },
              {
                title: "Transparency",
                description: "Annual audits, detailed reporting, and 95% program efficiency",
              },
              {
                title: "Brand Alignment",
                description: "Associate with a trusted, respected global organization",
              },
              {
                title: "Engagement",
                description: "Meaningful involvement opportunities for your team and customers",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
