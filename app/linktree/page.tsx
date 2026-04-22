import type { Metadata } from "next";
import EditableLinktree from "@/components/EditableLinktree";

export const metadata: Metadata = {
  title: "Links | CCYMCR",
  description: "Find all our social media and contact links in one place.",
};

export default function LinktreePage() {
  return <EditableLinktree />;
}
