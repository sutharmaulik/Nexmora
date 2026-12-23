"use client";

import Image from "next/image";
import Link from "next/link";
import { where } from "firebase/firestore";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { DEFAULT_MACHINERY } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Blueprint, type BlueprintKind } from "@/components/ui/Blueprint";
import { CtaBand } from "@/components/ui/CtaBand";
import type { Machine } from "@/utils/types";

const ON_REQUEST = "Confirmed with quotation";

function specRows(m: Machine): [string, string][] {
  const extra = (m.specifications || "")
    .split("\n")
    .map((line) => line.split(/:(.*)/).map((p) => p?.trim()))
    .filter(([k, v]) => k && v)
    .map(([k, v]) => [k, v] as [string, string]);
  return [
    ["Capacity", m.capacity || ON_REQUEST],
    ["Working size", m.workingSize || ON_REQUEST],
    ["Materials", m.materials || ON_REQUEST],
    ...extra,
  ];
}

export function MachineryPage() {
  const { data } = useFirestoreCollection<Machine>(COLLECTIONS.machinery, [
    where("status", "==", "active"),
  ]);
  const machines: (Machine & { id: string; art?: BlueprintKind })[] = data.length
    ? [...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : DEFAULT_MACHINERY;

  return (
    <>
      <PageHero title="Machinery & Infrastructure" subtitle="The equipment and processes behind our fabrication work." />

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle eyebrow="Equipment" title="Machines & Workstations" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {machines.map((m) => (
              <AnimatedSection key={m.id}>
                <article className="card-industrial flex h-full flex-col overflow-hidden">
                  <div className="relative h-48">
                    {m.imageUrl ? (
                      <Image src={m.imageUrl} alt={m.title} fill className="object-cover" />
                    ) : (
                      <Blueprint kind={m.art ?? "machining"} className="absolute inset-0" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold">{m.title}</h3>
                    <p className="mt-2 text-sm text-gray-400">{m.description}</p>
                    <dl className="mt-4 text-sm">
                      {specRows(m).map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 border-t border-[#1e3a63] py-2">
                          <dt className="text-gray-400">{k}</dt>
                          <dd className="text-right text-gray-100">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container-custom max-w-3xl text-center">
          <SectionTitle title="Check your part against our capacity" subtitle="Send us the material, thickness, overall size and quantity. We will confirm feasibility before quoting." />
          <Link href="/contact#rfq" className="btn-primary">Send Requirement</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
