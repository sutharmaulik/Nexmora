"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { TEAM } from "@/data/content";
import { COLLECTIONS } from "@/services/firestore";
import type { TeamMember } from "@/utils/types";

export default function AdminTeamPage() {
  return (
    <CrudManager<TeamMember>
      collection={COLLECTIONS.team}
      title="Team Member"
      storagePath="team"
      starters={TEAM.map((m, i) => ({ ...m, description: "", order: i + 1 }))}
      fields={[
        { name: "title", label: "Name", required: true },
        { name: "role", label: "Job Title" },
        { name: "phone", label: "Phone (with country code, e.g. +91 96386 55738)" },
        { name: "order", label: "Order", type: "number" },
        { name: "imageUrl", label: "Photo", type: "file" },
      ]}
    />
  );
}
