"use client";

import Image from "next/image";
import { where } from "firebase/firestore";
import { Users } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { PageHero } from "@/components/ui/PageHero";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import type { Department } from "@/utils/types";

export function DepartmentsPage() {
  const { data: departments, loading } = useFirestoreCollection<Department>(
    COLLECTIONS.departments,
    [where("status", "==", "active")]
  );

  return (
    <>
      <PageHero title="Departments" subtitle="Our organizational structure" />
      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <LoadingSpinner />
          ) : departments.length === 0 ? (
            <p className="text-center text-gray-400">Departments will appear here once added by admin.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {departments.map((d, i) => (
                <AnimatedSection key={d.id} delay={i * 0.05}>
                  <div className="card-industrial overflow-hidden lg:flex">
                    {d.imageUrl && (
                      <div className="relative h-48 w-full lg:h-auto lg:w-64 shrink-0">
                        <Image src={d.imageUrl} alt={d.title} fill className="object-cover" />
                      </div>
                    )}
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-[#7db4ff]">{d.title}</h2>
                      <p className="mt-3 text-gray-400">{d.description}</p>
                      {d.staffInfo && (
                        <div className="mt-4 flex items-start gap-2 rounded-lg bg-[#071426] p-4">
                          <Users className="mt-0.5 h-5 w-5 text-[#7db4ff]" />
                          <p className="text-sm text-gray-300">{d.staffInfo}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
