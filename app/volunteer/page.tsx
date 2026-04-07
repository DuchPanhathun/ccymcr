"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";
import FadeInSection from "@/components/FadeInSection";

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    skills: [] as string[],
    availability: "",
    experience: "",
    motivation: "",
  });

  const volunteerRoles = [
    {
      title: "Field Volunteer",
      description: "Work directly with communities on education, healthcare, or water projects in rural areas.",
      commitment: "3-12 months",
      location: "On-site (various countries)",
    },
    {
      title: "Virtual Volunteer",
      description: "Support from anywhere: social media, content creation, research, or online tutoring.",
      commitment: "Flexible",
      location: "Remote",
    },
    {
      title: "Medical Professional",
      description: "Doctors, nurses, and healthcare workers for mobile clinics and health awareness programs.",
      commitment: "2-6 months",
      location: "On-site",
    },
    {
      title: "Teacher / Educator",
      description: "Teach in our schools, train local teachers, or develop educational materials.",
      commitment: "6-12 months",
      location: "On-site",
    },
    {
      title: "Technical Expert",
      description: "Engineers, IT specialists, or tradespeople for infrastructure and technology projects.",
      commitment: "1-6 months",
      location: "On-site / Hybrid",
    },
    {
      title: "Fundraising & Events",
      description: "Help organize fundraising campaigns, events, and community engagement activities.",
      commitment: "Flexible",
      location: "Remote / On-site",
    },
  ];

  const skillOptions = [
    "Teaching / Education",
    "Healthcare / Medicine",
    "Engineering / Construction",
    "IT / Technology",
    "Marketing / Communications",
    "Fundraising",
    "Project Management",
    "Languages",
    "Agriculture",
    "Finance / Accounting",
    "Legal",
    "Other",
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your interest! We'll review your application and be in touch soon.");
  };

  return (
    <>
      <FadeInSection>
      <Hero
        variant="centered"
        title="Volunteer With Us"
        subtitle="Join our global community of volunteers making a real difference. Whether on the ground or from home, your time and skills can change lives."
        primaryCTA={{ text: "Apply Now", href: "#apply" }}
      />
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Opportunities"
            title="Volunteer Roles"
            subtitle="Find the opportunity that matches your skills and availability."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {volunteerRoles.map((role, index) => (
              <Card
                key={index}
                title={role.title}
                description={role.description}
                footer={
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{role.commitment}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{role.location}</span>
                    </div>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Testimonials"
            title="Volunteer Stories"
            subtitle="Hear from people who've volunteered with us."
          />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary-green/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Emma Rodriguez</h4>
                  <p className="text-sm text-gray-600">Teacher, Peru 2024</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">
                Teaching in rural Peru was life-changing. The kids were so eager to learn, and seeing their progress over six
                months made every challenge worth it. I came to give, but I received so much more.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary-blue/20 to-primary/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Dr. James Okonkwo</h4>
                  <p className="text-sm text-gray-600">Physician, Nigeria 2023</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">
                Running the mobile clinic in remote villages showed me medicine at its purest. We saved lives with basic care.
                The gratitude and resilience of the communities inspired me every day.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary-orange/20 to-secondary-green/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Li Wei</h4>
                  <p className="text-sm text-gray-600">Virtual Volunteer, China 2025</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">
                As a remote volunteer, I helped with social media and translation. It&apos;s amazing how much impact you can have from
                home. I&apos;m now part of a global community working toward the same goals.
              </p>
            </div>
          </div>
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section id="apply" className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Application"
            title="Apply to Volunteer"
            subtitle="Fill out the form below and we'll match you with the right opportunity."
          />

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Country *</label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Skills & Expertise (select all that apply) *</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {skillOptions.map((skill) => (
                  <label key={skill} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.skills.includes(skill)}
                      onChange={() => handleSkillToggle(skill)}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-secondary-blue"
                    />
                    <span className="text-sm text-gray-700">{skill}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Availability *</label>
              <select
                required
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue text-gray-900"
              >
                <option value="">Select availability</option>
                <option value="1-3-months">1-3 months</option>
                <option value="3-6-months">3-6 months</option>
                <option value="6-12-months">6-12 months</option>
                <option value="12-months-plus">12+ months</option>
                <option value="flexible">Flexible (remote)</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Relevant Experience (optional but helpful)
              </label>
              <textarea
                rows={4}
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="Tell us about your relevant work or volunteer experience..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Why do you want to volunteer with us? *</label>
              <textarea
                rows={4}
                required
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                placeholder="Share your motivation and what you hope to contribute..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-blue resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-lg"
            >
              Submit Application
            </button>

            <p className="text-sm text-gray-500 text-center mt-4">
              We&apos;ll review your application and contact you within 1-2 weeks to discuss next steps.
            </p>
          </form>
        </div>
      </section>
      </FadeInSection>

      <FadeInSection>
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="FAQ" title="Common Questions" />
          <div className="max-w-3xl mx-auto space-y-4">
            <details className="bg-white rounded-xl p-6 shadow-md group">
              <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                Do I need previous volunteer experience?
                <svg
                  className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                No prior volunteer experience is required for many roles. We provide training and support. However, specialized
                roles (medical, teaching) do require relevant qualifications and experience.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-md group">
              <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                Do you cover volunteer expenses?
                <svg
                  className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                For on-site volunteers, we typically cover accommodation and meals, but travel costs are usually the volunteer&apos;s
                responsibility. We can help with fundraising and some grants may be available for longer commitments.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-md group">
              <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                Can I volunteer remotely?
                <svg
                  className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Yes! We have many virtual volunteer opportunities including social media management, content creation, translation,
                online tutoring, research, and administrative support. These roles offer flexible hours.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-md group">
              <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                What&apos;s the application process?
                <svg
                  className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-600 mt-4 leading-relaxed">
                After submitting your application, we&apos;ll review it within 1-2 weeks. If there&apos;s a good match, we&apos;ll schedule an
                interview (video call). Successful applicants receive training materials and pre-departure orientation before
                starting.
              </p>
            </details>
          </div>
        </div>
      </section>
      </FadeInSection>
    </>
  );
}
