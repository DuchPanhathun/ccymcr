import { createClient } from "@/lib/supabase/server";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import NetworkMembersList from "@/components/NetworkMembersList";
import type { NetworkMember } from "@/types/network";

export default async function NetworkPage() {
  const supabase = await createClient();

  const { data: networkMembers } = await supabase
    .from("network_members")
    .select("*")
    .order("name", { ascending: true });

  const members: NetworkMember[] = (networkMembers || []).map((member: any) => ({
    ...member,
    province: member.province || member.region || 'Unknown',
    member_type: member.member_type || 'network-member'
  }));

  const networkMembersList = members.filter((m) => m.member_type === 'network-member');
  const childYouthClubsList = members.filter((m) => m.member_type === 'child-youth-club');

  const networkProvinces = ["all", ...new Set(networkMembersList.map((m) => m.province))].sort();
  const networkCategories = ["all", ...new Set(networkMembersList.map((m) => m.category))].sort();

  const clubProvinces = ["all", ...new Set(childYouthClubsList.map((m) => m.province))].sort();
  const clubCategories = ["all", ...new Set(childYouthClubsList.map((m) => m.category))].sort();

  return (
    <>
      <NetworkMembersList 
        members={networkMembersList} 
        provinces={networkProvinces} 
        categories={networkCategories}
        memberType="network-member"
        eyebrow="Our Partners"
        title="Network Members"
        subtitle="Local organizations working together to create lasting impact in their communities."
      />

      <NetworkMembersList 
        members={childYouthClubsList} 
        provinces={clubProvinces} 
        categories={clubCategories}
        memberType="child-youth-club"
        eyebrow="Youth Leadership"
        title="Child & Youth Clubs"
        subtitle="Empowering young leaders to drive change and advocate for children's rights in their communities."
      />

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Join Our Network"
            title="Become a Network Member"
            subtitle="Local organizations making a difference can join our global network for support, resources, and collaboration."
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Benefits of Membership</h3>
                <ul className="space-y-3">
                  {[
                    "Access to funding opportunities",
                    "Technical assistance and training",
                    "Best practice sharing",
                    "Global network connections",
                    "Joint advocacy initiatives",
                    "Resource sharing platform",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Membership Criteria</h3>
                <ul className="space-y-3">
                  {[
                    "Registered non-profit organization",
                    "Operating for at least 2 years",
                    "Aligned mission and values",
                    "Demonstrated community impact",
                    "Financial transparency",
                    "Commitment to collaboration",
                  ].map((criteria, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Join?</h3>
              <p className="text-gray-600 mb-6">
                Apply to become a network member and join organizations working together for global impact.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                Apply for Membership
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
