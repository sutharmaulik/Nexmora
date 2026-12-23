"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { where } from "firebase/firestore";
import { Calendar, User } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { formatDate } from "@/utils/helpers";
import { INDUSTRIES } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { CtaBand } from "@/components/ui/CtaBand";
import type { Project } from "@/utils/types";

export function ProjectsPage() {
  const { data: projects, loading } = useFirestoreCollection<Project>(COLLECTIONS.projects, [
    where("status", "==", "active"),
  ]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [category, setCategory] = useState("All");

  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))] as string[];
  const shown = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <>
      <PageHero title="Our Projects" subtitle="Fabrication and manufacturing work, with specifications and applications." />
      <section className="section-padding">
        <div className="container-custom">
          {categories.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              {["All", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`rounded-md px-4 py-2 text-sm font-medium ${category === c ? "bg-[#2563eb] text-white" : "bg-[#0d2140] text-gray-300 hover:text-white"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
          {loading ? (
            <LoadingSpinner />
          ) : projects.length === 0 ? (
            <div className="card-industrial mx-auto max-w-2xl p-8 text-center">
              <h2 className="text-2xl font-bold">Project case studies are being prepared</h2>
              <p className="mt-3 text-gray-400">Ask us for work samples relevant to your industry and requirement.</p>
              <Link href="/contact#rfq" className="btn-primary mt-6">Ask for Work Samples</Link>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {shown.map((p) => {
                const specs = [
                  ["Category", p.category],
                  ["Material", p.material],
                  ["Dimensions / Capacity", p.dimensions],
                  ["Applications", p.applications],
                ].filter(([, v]) => v);
                const long = (p.description?.length ?? 0) > 160;
                return (
                  <AnimatedSection key={p.id}>
                    <article className="card-industrial h-full overflow-hidden">
                      {p.imageUrl && (
                        <div className="relative h-64">
                          <Image src={p.imageUrl} alt={p.title} fill className="object-cover" />
                        </div>
                      )}
                      <div className="p-6">
                        <h2 className="text-2xl font-bold">{p.title}</h2>
                        <div className="mt-1 flex flex-wrap gap-4 text-sm text-gray-400">
                          {p.clientName && <span className="flex items-center gap-2"><User className="h-4 w-4" /> {p.clientName}</span>}
                          {p.completionDate && <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {formatDate(p.completionDate)}</span>}
                        </div>
                        <p className="mt-3 text-gray-400">
                          {!long || expanded === p.id ? p.description : `${p.description.slice(0, 160)}…`}
                        </p>
                        {long && (
                          <button onClick={() => setExpanded(expanded === p.id ? null : p.id)} aria-expanded={expanded === p.id} className="mt-2 text-sm text-[#7db4ff] hover:underline">
                            {expanded === p.id ? "Show Less" : "Read More"}
                          </button>
                        )}
                        {specs.length > 0 && (
                          <dl className="mt-4 text-sm">
                            {specs.map(([k, v]) => (
                              <div key={k} className="flex justify-between gap-4 border-t border-[#1e3a63] py-2">
                                <dt className="text-gray-400">{k}</dt>
                                <dd className="text-right">{v}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {(p.beforeImageUrl || p.afterImageUrl) && (
                          <div className="mt-4 grid grid-cols-2 gap-2">
                            {[["Before", p.beforeImageUrl], ["After", p.afterImageUrl]].map(([label, src]) =>
                              src ? (
                                <figure key={label}>
                                  <figcaption className="mb-1 text-xs text-gray-400">{label}</figcaption>
                                  <div className="relative h-32 overflow-hidden rounded-md">
                                    <Image src={src} alt={`${p.title} – ${label}`} fill className="object-cover" />
                                  </div>
                                </figure>
                              ) : null
                            )}
                          </div>
                        )}
                        <Link href={`/contact?service=${encodeURIComponent(p.title)}#rfq`} className="btn-outline mt-5">
                          Enquire About Similar Work
                        </Link>
                      </div>
                    </article>
                  </AnimatedSection>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container-custom">
          <SectionTitle eyebrow="Applications" title="What We Can Build For" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((x) => (
              <div key={x.title} className="card-industrial p-6">
                <h3 className="text-lg font-bold">{x.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
