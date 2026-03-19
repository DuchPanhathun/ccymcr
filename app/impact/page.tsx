import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import MetricCounter from "@/components/MetricCounter";
import Card from "@/components/Card";

export default function ImpactPage() {
  return (
    <>
      <Hero
        variant="centered"
        title="Our Impact"
        subtitle="Measurable change in the lives of thousands. Real stories from the communities we serve."
        primaryCTA={{ text: "Support Our Work", href: "/donate" }}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="By The Numbers" title="Global Impact Metrics" subtitle="Our progress toward a better world." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <MetricCounter
              value="50K"
              suffix="+"
              label="Lives Directly Impacted"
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
              label="Countries Served"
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
              label="Active Volunteers"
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

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20">
              <div className="text-4xl font-extrabold text-primary mb-2">12,000+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Students Educated</div>
              <p className="text-gray-600 text-sm">
                Children gaining access to quality education through our schools, scholarships, and teacher training programs.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-secondary-blue/5 to-secondary-blue/10 rounded-xl border border-secondary-blue/20">
              <div className="text-4xl font-extrabold text-secondary-blue mb-2">25,000+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Patients Treated</div>
              <p className="text-gray-600 text-sm">
                Medical services delivered through mobile clinics, vaccination drives, and health awareness campaigns.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-secondary-green/5 to-secondary-green/10 rounded-xl border border-secondary-green/20">
              <div className="text-4xl font-extrabold text-secondary-green mb-2">50,000+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Access to Clean Water</div>
              <p className="text-gray-600 text-sm">
                Families now have safe drinking water through wells, purification systems, and sanitation facilities.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-secondary-orange/5 to-secondary-orange/10 rounded-xl border border-secondary-orange/20">
              <div className="text-4xl font-extrabold text-secondary-orange mb-2">8,000+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Women Empowered</div>
              <p className="text-gray-600 text-sm">
                Women receiving vocational training, microfinance support, and leadership development opportunities.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20">
              <div className="text-4xl font-extrabold text-primary mb-2">100K+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Emergency Relief Recipients</div>
              <p className="text-gray-600 text-sm">
                People supported during natural disasters and humanitarian crises with food, shelter, and medical care.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-secondary-green/5 to-secondary-green/10 rounded-xl border border-secondary-green/20">
              <div className="text-4xl font-extrabold text-secondary-green mb-2">2M+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Trees Planted</div>
              <p className="text-gray-600 text-sm">
                Environmental restoration through reforestation and climate change adaptation programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Success Stories"
            title="Real Change, Real People"
            subtitle="Meet some of the individuals and communities whose lives have been transformed."
          />
          <div className="space-y-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-xl" />
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
                  Education
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">From Student to Teacher</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  <strong className="text-gray-900">Amina, 24, Kenya</strong> — "I was one of the first students when the school
                  opened in 2010. Now I'm teaching the next generation in my own village. Education changed everything for me and
                  my family."
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Amina received a scholarship through our Education for All program, completed university, and returned to her
                  community as a certified teacher. She now leads literacy programs for adult women in her region.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-sm mb-4">
                  Healthcare
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">A Mother's Relief</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  <strong className="text-gray-900">Maria, 32, Guatemala</strong> — "The mobile clinic saved my daughter's life.
                  Before, the nearest hospital was two days away. Now we have regular checkups and vaccines for all our children."
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our mobile healthcare unit visits Maria's village monthly, providing prenatal care, vaccinations, and treatment
                  for common illnesses. Child mortality in the region has dropped by 40% since the program launched.
                </p>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary-blue/20 to-primary/20 shadow-xl order-1 md:order-2" />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary-orange/20 to-secondary-green/20 shadow-xl" />
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-orange/10 text-secondary-orange font-semibold text-sm mb-4">
                  Economic Empowerment
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Building a Business, Building Independence</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  <strong className="text-gray-900">Fatima, 38, Bangladesh</strong> — "The microfinance loan helped me start my
                  tailoring business. Now I employ five other women and my children are in school. I never imagined this would be
                  possible."
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Through our Women's Empowerment program, Fatima received training, a small business loan, and ongoing mentorship.
                  Her business has tripled its revenue in two years, and she's become a role model in her community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Community Impact"
            title="Before & After"
            subtitle="Visual proof of the transformation we create together."
          />
          <div className="grid md:grid-cols-2 gap-8">
            <Card
              title="Rural Kenya School"
              description="From a single classroom under a tree to a full primary school with 6 classrooms, library, computer lab, and 300 enrolled students."
              badge="2010 → 2025"
              badgeColor="green"
            />
            <Card
              title="Bangladesh Water Access"
              description="Village transformed from 3-hour water collection journeys to 12 community wells serving 5,000 families with clean drinking water."
              badge="2015 → 2025"
              badgeColor="blue"
            />
            <Card
              title="Women's Cooperative Peru"
              description="25 women trained in textile arts now run a profitable cooperative, exporting handicrafts globally and supporting 100+ families."
              badge="2018 → 2025"
              badgeColor="orange"
            />
            <Card
              title="Reforestation Uganda"
              description="500 acres of degraded land restored with 250,000 trees planted, providing income for 200 families through sustainable forestry."
              badge="2016 → 2025"
              badgeColor="green"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Your Support Creates This Impact</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Every donation, every volunteer hour, every act of support contributes to these life-changing results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Make a Donation
            </a>
            <a
              href="/volunteer"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Volunteer With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
