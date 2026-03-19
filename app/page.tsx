import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";
import MetricCounter from "@/components/MetricCounter";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero
        title="Empowering Communities, Creating Lasting Change"
        subtitle="Join us in building a better future through education, healthcare, and sustainable development programs that transform lives across the globe."
        primaryCTA={{ text: "Donate Now", href: "/donate" }}
        secondaryCTA={{ text: "Become a Volunteer", href: "/volunteer" }}
      />

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <MetricCounter
              value="50K"
              suffix="+"
              label="Lives Impacted"
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              }
            />
            <MetricCounter
              value="120"
              suffix="+"
              label="Active Programs"
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
            />
            <MetricCounter
              value="35"
              label="Countries"
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
            />
            <MetricCounter
              value="5K"
              suffix="+"
              label="Volunteers"
              icon={
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Programs"
            title="Making a Difference Worldwide"
            subtitle="We focus on sustainable, community-driven initiatives that address the root causes of poverty and inequality."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              title="Education for All"
              description="Building schools, training teachers, and providing scholarships to ensure every child has access to quality education."
              badge="Active"
              badgeColor="green"
              link="/programs/education"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>15 Countries</span>
                </div>
              }
            />
            <Card
              title="Healthcare Access"
              description="Mobile clinics, vaccination drives, and health awareness programs bringing medical care to underserved communities."
              badge="Active"
              badgeColor="blue"
              link="/programs/healthcare"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>22 Countries</span>
                </div>
              }
            />
            <Card
              title="Clean Water Initiative"
              description="Installing wells, water purification systems, and sanitation facilities to provide safe drinking water."
              badge="Active"
              badgeColor="primary"
              link="/programs/water"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>18 Countries</span>
                </div>
              }
            />
            <Card
              title="Women's Empowerment"
              description="Vocational training, microfinance programs, and leadership development for women entrepreneurs."
              badge="Active"
              badgeColor="orange"
              link="/programs/women"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>12 Countries</span>
                </div>
              }
            />
            <Card
              title="Emergency Relief"
              description="Rapid response to natural disasters and humanitarian crises, providing food, shelter, and medical aid."
              badge="Urgent"
              badgeColor="red"
              link="/programs/relief"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Global</span>
                </div>
              }
            />
            <Card
              title="Environmental Conservation"
              description="Reforestation, renewable energy projects, and climate change adaptation programs for sustainable futures."
              badge="Active"
              badgeColor="green"
              link="/programs/environment"
              footer={
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>20 Countries</span>
                </div>
              }
            />
          </div>
          <div className="text-center mt-12">
            <Link
              href="/programs"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Latest News" title="Stories of Impact" subtitle="Read about the lives we're transforming." />
          <div className="grid md:grid-cols-3 gap-8">
            <Card
              title="New School Opens in Rural Kenya"
              description="Thanks to our donors, 300 children now have access to quality education in their community."
              badge="March 15, 2026"
              badgeColor="blue"
              link="/news/kenya-school"
            />
            <Card
              title="Clean Water for 5,000 Families"
              description="Our latest well installation project brings safe drinking water to remote villages in Bangladesh."
              badge="March 10, 2026"
              badgeColor="blue"
              link="/news/bangladesh-water"
            />
            <Card
              title="Women's Co-op Success Story"
              description="Meet the entrepreneurs who tripled their income through our microfinance and training programs."
              badge="March 5, 2026"
              badgeColor="blue"
              link="/news/womens-coop"
            />
          </div>
          <div className="text-center mt-12">
            <Link
              href="/news"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Read All Stories
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Be Part of the Change</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Your support can transform lives. Whether through donations, volunteering, or spreading awareness, every action counts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Make a Donation
            </Link>
            <Link
              href="/volunteer"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Volunteer With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
