import EditableNetworkMemberDetail from "@/components/EditableNetworkMemberDetail";

export default async function NetworkMemberDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <EditableNetworkMemberDetail slug={id} />;
}
