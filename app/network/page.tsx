import { createClient } from "@/lib/supabase/server";
import NetworkPageContent from "@/components/NetworkPageContent";
import FadeInSection from "@/components/FadeInSection";
import type { NetworkMember } from "@/types/network";

export default async function NetworkPage() {
  const supabase = await createClient();

  const { data: networkMembers } = await supabase
    .from("network_members")
    .select("*")
    .order("name", { ascending: true });

  const members: NetworkMember[] = (networkMembers || []).map((member: Record<string, unknown>) => ({
    ...member,
    province: (member.province as string) || (member.region as string) || "Unknown",
    member_type: (member.member_type as string) || "network-member",
  })) as NetworkMember[];

  const networkMembersList = members.filter((m) => m.member_type === "network-member");
  const childYouthClubsList = members.filter((m) => m.member_type === "child-youth-club");

  const networkProvinces = ["all", ...new Set(networkMembersList.map((m) => m.province))].sort();
  const networkCategories = ["all", ...new Set(networkMembersList.map((m) => m.category))].sort();

  const clubProvinces = ["all", ...new Set(childYouthClubsList.map((m) => m.province))].sort();
  const clubCategories = ["all", ...new Set(childYouthClubsList.map((m) => m.category))].sort();

  return (
    <FadeInSection>
    <NetworkPageContent
      networkMembersList={networkMembersList}
      networkProvinces={networkProvinces}
      networkCategories={networkCategories}
      childYouthClubsList={childYouthClubsList}
      clubProvinces={clubProvinces}
      clubCategories={clubCategories}
    />
    </FadeInSection>
  );
}
