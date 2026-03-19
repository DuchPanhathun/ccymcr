import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import MetricCounter from "@/components/MetricCounter";

export default function MissionPage() {
  return (
    <>
      <Hero
        variant="centered"
        title="Our Mission & Vision"
        subtitle="Building a world where every person has the opportunity to thrive, and every community has the resources to create lasting positive change."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="flex flex-col justify-center">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4 self-start">
                Our Mission
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                Empowering Communities Through Action
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                We work alongside local communities to address the root causes of poverty and inequality through sustainable,
                community-driven programs in education, healthcare, water access, and economic empowerment.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our mission is to provide resources, training, and support that enable communities to build their own solutions and
                create lasting change that benefits current and future generations.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-xl" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary-blue/20 to-primary/20 shadow-xl order-2 md:order-1" />
            <div className="flex flex-col justify-center order-1 md:order-2">
              <div className="inline-block px-4 py-1.5 rounded-full bg-secondary-blue/10 text-secondary-blue font-semibold text-sm mb-4 self-start">
                Our Vision
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                A World of Opportunity for All
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                We envision a world where poverty and inequality are relics of the past, where every child has access to quality
                education, every family has clean water and healthcare, and every community has the tools to build a prosperous
                future.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                A world where local leaders are empowered to drive change, where innovation meets tradition, and where sustainable
                development creates opportunities for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Core Values"
            title="What Guides Our Work"
            subtitle="Our values shape every decision we make and every program we implement."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-primary">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-600 leading-relaxed">
                We operate with complete transparency and accountability, ensuring every donation is used effectively and every
                promise is kept.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-secondary-green">
              <div className="w-12 h-12 rounded-lg bg-secondary-green/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Respect</h3>
              <p className="text-gray-600 leading-relaxed">
                We honor local cultures, traditions, and knowledge, working as partners rather than imposing external solutions.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-secondary-blue">
              <div className="w-12 h-12 rounded-lg bg-secondary-blue/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Empowerment</h3>
              <p className="text-gray-600 leading-relaxed">
                We provide tools and training that enable communities to solve their own challenges and build sustainable futures.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-secondary-orange">
              <div className="w-12 h-12 rounded-lg bg-secondary-orange/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-600 leading-relaxed">
                Every program is designed for long-term impact, considering environmental, economic, and social sustainability.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-primary">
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
              <h3 className="text-xl font-bold text-gray-900 mb-3">Collaboration</h3>
              <p className="text-gray-600 leading-relaxed">
                We build strong partnerships with local organizations, governments, and international allies to maximize impact.
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-xl border-t-4 border-secondary-green">
              <div className="w-12 h-12 rounded-lg bg-secondary-green/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We strive for the highest standards in everything we do, continuously learning and improving our approaches.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Commitment"
            title="How We Measure Success"
            subtitle="We hold ourselves accountable to the communities we serve."
          />
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <MetricCounter value="95" suffix="%" label="Funds to Programs" />
            <MetricCounter value="100" suffix="%" label="Financial Transparency" />
            <MetricCounter value="85" suffix="%" label="Community Leadership" />
            <MetricCounter value="90" suffix="%" label="Satisfaction Rate" />
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We maintain rigorous financial accountability, with 95% of donations going directly to programs. All financial
              reports are publicly available, and we undergo annual third-party audits.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Most importantly, 85% of our program leadership comes from the communities we serve, ensuring that local voices
              guide our work and local expertise drives our impact.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Join Us in Our Mission</h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-95">
            Whether through donations, volunteering, or spreading awareness, you can be part of creating lasting change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block px-8 py-3.5 rounded-lg bg-white text-primary font-semibold shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              Support Our Mission
            </a>
            <a
              href="/programs"
              className="inline-block px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
            >
              See Our Programs
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
