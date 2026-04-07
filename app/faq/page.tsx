"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import FadeInSection from "@/components/FadeInSection";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "general", label: "General" },
    { id: "donations", label: "Donations" },
    { id: "volunteer", label: "Volunteering" },
    { id: "programs", label: "Programs" },
    { id: "impact", label: "Impact" },
  ];

  const faqs = [
    {
      category: "general",
      question: "What does CCYMCR do?",
      answer:
        "CCYMCR is a global non-profit organization working to address poverty and inequality through sustainable programs in education, healthcare, water access, women's empowerment, and environmental conservation. We partner with local communities in 35 countries to create lasting positive change.",
    },
    {
      category: "general",
      question: "Where do you operate?",
      answer:
        "We currently operate in 35 countries across Africa, Asia, Latin America, and the Middle East. Our programs are community-driven and implemented in partnership with local organizations who understand the unique needs and cultural context of each region.",
    },
    {
      category: "general",
      question: "How is CCYMCR funded?",
      answer:
        "We're funded through individual donations, corporate partnerships, foundation grants, and institutional funding from organizations like the UN and World Bank. We maintain a 95% program efficiency ratio, meaning 95 cents of every dollar goes directly to programs.",
    },
    {
      category: "donations",
      question: "How much of my donation goes to programs?",
      answer:
        "95% of your donation goes directly to programs. Only 5% covers essential administrative costs, including financial audits, transparency reporting, and operational infrastructure. This is well above industry standards and reflects our commitment to efficiency.",
    },
    {
      category: "donations",
      question: "Are donations tax-deductible?",
      answer:
        "Yes! CCYMCR is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the fullest extent permitted by law. You'll receive a receipt for tax purposes after every donation. Our Tax ID is XX-XXXXXXX.",
    },
    {
      category: "donations",
      question: "Can I donate to a specific program or country?",
      answer:
        "Absolutely! When making a donation, you can designate it for a specific program (like education or healthcare) or a specific country. You can also choose to make an unrestricted donation, which allows us to direct funds where they're needed most urgently.",
    },
    {
      category: "donations",
      question: "Do you accept non-monetary donations?",
      answer:
        "Yes, we accept in-kind donations including medical supplies, educational materials, technology equipment, and professional services. Please contact our partnerships team at partners@ngoimpact.org to discuss specific donation opportunities and logistics.",
    },
    {
      category: "volunteer",
      question: "Do I need previous experience to volunteer?",
      answer:
        "Not for most volunteer roles! We welcome volunteers of all backgrounds and experience levels. For specialized positions (medical professionals, teachers, engineers), relevant qualifications are required. We provide comprehensive training and support for all volunteers.",
    },
    {
      category: "volunteer",
      question: "Can I volunteer remotely?",
      answer:
        "Yes! We have many virtual volunteer opportunities including social media management, content creation, translation, online tutoring, research, graphic design, and administrative support. Remote roles offer flexible hours and can be done from anywhere.",
    },
    {
      category: "volunteer",
      question: "Do you cover volunteer expenses?",
      answer:
        "For on-site volunteers, we typically provide accommodation and meals, but travel costs are usually the volunteer's responsibility. We can help with fundraising strategies, and some grants may be available for longer-term commitments (6+ months).",
    },
    {
      category: "volunteer",
      question: "How long is the minimum volunteer commitment?",
      answer:
        "It varies by role. Remote volunteers can commit as little as 5-10 hours per week with no minimum duration. On-site volunteers typically commit to 1-12 months depending on the program. Longer commitments allow for deeper impact and better integration with communities.",
    },
    {
      category: "programs",
      question: "How do you choose which communities to work with?",
      answer:
        "We work with communities that request our partnership and demonstrate readiness for collaboration. We prioritize areas with the greatest need, existing local leadership, and community commitment to sustainability. All programs are co-designed with community members.",
    },
    {
      category: "programs",
      question: "How long do your programs run?",
      answer:
        "Most programs are designed for long-term sustainability, typically 3-5 years initially with potential for extension. Our goal is always to transition programs to full local ownership, ensuring they continue benefiting communities long after our direct involvement ends.",
    },
    {
      category: "programs",
      question: "Do you work with local organizations?",
      answer:
        "Yes, partnership is central to our approach. We work with local NGOs, community groups, government agencies, and schools. 85% of our program leadership comes from the communities we serve, ensuring local expertise guides our work and cultural context is respected.",
    },
    {
      category: "impact",
      question: "How do you measure impact?",
      answer:
        "We use both quantitative metrics (number of beneficiaries, schools built, patients treated) and qualitative assessments (community feedback, case studies, beneficiary surveys). All programs have clear goals and regular evaluations. We publish comprehensive impact reports annually.",
    },
    {
      category: "impact",
      question: "Can I see the impact of my specific donation?",
      answer:
        "Yes! Donors receive regular updates about the programs they support, including impact stories, photos, and data on outcomes achieved. For larger donations, we can arrange site visits and direct communication with program beneficiaries (where culturally appropriate).",
    },
    {
      category: "impact",
      question: "What's your success rate?",
      answer:
        "Our programs show an 85-90% success rate in meeting their stated objectives. We define success not just by outputs (wells built, students enrolled) but by sustainable outcomes (improved health, increased literacy, economic advancement). We're transparent about both successes and challenges.",
    },
    {
      category: "general",
      question: "How can I stay updated on your work?",
      answer:
        "Subscribe to our monthly newsletter, follow us on social media (Facebook, Twitter, Instagram, LinkedIn), or check our News section regularly. We share impact stories, program updates, volunteer testimonials, and opportunities to get involved.",
    },
    {
      category: "general",
      question: "Do you accept corporate partnerships?",
      answer:
        "Absolutely! We partner with companies of all sizes through financial sponsorships, in-kind donations, employee volunteer programs, and matching gift initiatives. Corporate partnerships can be customized to align with your CSR goals. Contact partners@ngoimpact.org to learn more.",
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <FadeInSection>
      <Hero
        variant="centered"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our work, donations, volunteering, and impact."
      />
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative mb-8">
            <input
              type="text"
              placeholder="Search questions..."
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                  activeCategory === category.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredFaqs.length}</span> questions
            </p>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <details key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-100 group">
                <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                  <span className="pr-8">{faq.question}</span>
                  <svg
                    className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-gray-600">No questions found matching your search.</p>
            </div>
          )}
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Need More Help?" title="Still Have Questions?" subtitle="We're here to help." />
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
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
              <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 text-sm mb-4">General inquiries and support</p>
              <a href="mailto:info@ngoimpact.org" className="text-secondary-blue font-semibold hover:underline">
                info@ngoimpact.org
              </a>
            </div>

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
              <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 text-sm mb-4">Mon-Fri 9AM-6PM EST</p>
              <a href="tel:+12125551234" className="text-secondary-blue font-semibold hover:underline">
                +1 (212) 555-1234
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Contact Form</h3>
              <p className="text-gray-600 text-sm mb-4">Send us a detailed message</p>
              <a href="/contact" className="text-secondary-blue font-semibold hover:underline">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
      </FadeInSection>
    </>
  );
}
