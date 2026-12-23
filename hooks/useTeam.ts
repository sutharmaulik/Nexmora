"use client";

import { where } from "firebase/firestore";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { TEAM } from "@/data/content";
import type { TeamMember } from "@/utils/types";

function telLink(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `+91${digits}` : `+${digits}`;
}

/** Team from Admin → Team; the built-in list shows until at least one active member exists. */
export function useTeam() {
  const { data } = useFirestoreCollection<TeamMember>(COLLECTIONS.team, [
    where("status", "==", "active"),
  ]);
  const members = data.length
    ? [...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : TEAM;

  return members.map((m) => ({
    name: m.title,
    role: m.role,
    phone: m.phone,
    imageUrl: m.imageUrl,
    tel: m.phone ? telLink(m.phone) : "",
  }));
}
