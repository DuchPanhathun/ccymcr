import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Executive Director",
      bio: "20+ years in international development and humanitarian work",
      image: "",
      socials: { linkedin: "#", twitter: "#", email: "sarah@ngoimpact.org" },
    },
    {
      name: "Michael Chen",
      role: "Programs Director",
      bio: "Expert in sustainable development and community engagement",
      image: "",
      socials: { linkedin: "#", twitter: "#", email: "michael@ngoimpact.org" },
    },
    {
      name: "Amina Patel",
      role: "Finance Director",
      bio: "Former CFO at global non-profits, ensuring financial transparency",
      image: "",
      socials: { linkedin: "#", email: "amina@ngoimpact.org" },
    },
    {
      name: "David Martinez",
      role: "Communications Director",
      bio: "Award-winning journalist and storyteller amplifying impact stories",
      image: "",
      socials: { linkedin: "#", twitter: "#", email: "david@ngoimpact.org" },
    },
    {
      name: "Fatima Okafor",
      role: "Regional Director - Africa",
      bio: "Leading grassroots initiatives across 15 African nations",
      image: "",
      socials: { linkedin: "#", email: "fatima@ngoimpact.org" },
    },
    {
      name: "James Williams",
      role: "Regional Director - Asia Pacific",
      bio: "Building partnerships and scaling programs in 12 countries",
      image: "",
      socials: { linkedin: "#", email: "james@ngoimpact.org" },
    },
  ];

  return (
    <>
      <Hero
        variant="centered"
        title="About NGO Impact"
        subtitle="We believe in the power of communities to create lasting change. Since 2005, we've partnered with local leaders, volunteers, and donors to address the world's most pressing challenges."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <SectionHeading align="left" eyebrow="Our Story" title="Building a Better Future Together" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 2005, NGO Impact began with a simple mission: to empower communities through sustainable programs that
                address the root causes of poverty and inequality.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                What started as a small education initiative in rural Kenya has grown into a global movement, working across 35
                countries with over 5,000 dedicated volunteers and staff members.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our approach is built on partnership and respect. We work alongside local communities, listening to their needs and
                co-creating solutions that are culturally appropriate, environmentally sustainable, and economically viable.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-xl" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="p-8 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                Community-driven solutions that respect local knowledge and culture while bringing proven methodologies and resources.
              </p>
            </div>
            <div className="p-8 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
              <p className="text-gray-600 leading-relaxed">
                Integrity, transparency, respect, sustainability, and empowerment guide every decision we make and every program we
                implement.
              </p>
            </div>
            <div className="p-8 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Impact</h3>
              <p className="text-gray-600 leading-relaxed">
                Over 50,000 lives directly impacted through 120+ active programs, with ripple effects reaching millions more in
                communities worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Our Team" title="Meet the People Making It Happen" subtitle="Dedicated professionals working around the clock to create positive change." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary-green/20" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3 text-sm">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex gap-3">
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                        aria-label="LinkedIn"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                        aria-label="Twitter"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                        </svg>
                      </a>
                    )}
                    {member.socials.email && (
                      <a
                        href={`mailto:${member.socials.email}`}
                        className="text-gray-400 hover:text-secondary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-blue rounded"
                        aria-label="Email"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Timeline"
            title="Our Journey"
            subtitle="Key milestones in our mission to create lasting change."
          />
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { year: "2005", title: "Founded", description: "Started with one school in rural Kenya serving 50 students" },
                {
                  year: "2010",
                  title: "Expanded Globally",
                  description: "Launched programs in 5 countries across Africa and Asia",
                },
                {
                  year: "2015",
                  title: "10,000 Lives",
                  description: "Reached milestone of 10,000 lives directly impacted",
                },
                {
                  year: "2020",
                  title: "COVID Response",
                  description: "Mobilized emergency relief for pandemic-affected communities",
                },
                {
                  year: "2025",
                  title: "50,000+ Impact",
                  description: "Celebrated 50,000+ lives transformed across 35 countries",
                },
                { year: "2026", title: "Looking Forward", description: "Ambitious plans to double our reach by 2030" },
              ].map((milestone, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center flex-shrink-0">
                      {milestone.year}
                    </div>
                    {index < 5 && <div className="w-0.5 h-full bg-primary/20 mt-2" />}
                  </div>
                  <div className="pb-8 flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
