"use client";

import Image from "next/image";
import Link from "next/link";
import { where } from "firebase/firestore";
import { CheckCircle } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { DEFAULT_SERVICE_CONTENT } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { Blueprint, type BlueprintKind } from "@/components/ui/Blueprint";
import { CtaBand } from "@/components/ui/CtaBand";
import type { Service } from "@/utils/types";

export function ServicesPage() {
  const { data } = useFirestoreCollection<Service>(COLLECTIONS.services, [
    where("status", "==", "active"),
  ]);
  const services: (Service & { id: string; art?: BlueprintKind })[] = data.length
    ? [...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : DEFAULT_SERVICE_CONTENT;

  return (
    <>
      <PageHero title="Our Services" subtitle="Metal fabrication, CNC cutting and bending, plate rolling, welding, powder coating and custom manufacturing." />

      <nav aria-label="Services on this page" className="border-b border-[#1e3a63] bg-[#0a1b33] px-4 py-4 md:px-8 lg:px-12">
        <ul className="container-custom flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-md border border-[#1e3a63] px-3 py-1.5 text-sm text-gray-300 hover:border-[#3b82f6] hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section-padding">
        <div className="container-custom space-y-10">
          {services.map((service, i) => {
            const image = service.imageUrl || service.imageUrls?.[0];
            return (
              <AnimatedSection key={service.id}>
                <article id={service.id} className="card-industrial grid overflow-hidden lg:grid-cols-2">
                  <div className={`relative min-h-60 ${i % 2 ? "lg:order-last" : ""}`}>
                    {image ? (
                      <Image src={image} alt={service.title} fill className="object-cover" />
                    ) : (
                      <Blueprint kind={service.art ?? "fabrication"} className="absolute inset-0" />
                    )}
                  </div>
                  <div className="p-6 md:p-10">
                    <h2 className="text-2xl font-bold md:text-3xl">{service.title}</h2>
                    <p className="mt-4 text-gray-400">{service.description}</p>
                    {service.processDetails && (
                      <div className="mt-6">
                        <h3 className="eyebrow">Process</h3>
                        <p className="mt-2 text-sm text-gray-300">{service.processDetails}</p>
                      </div>
                    )}
                    {service.benefits && service.benefits.length > 0 && (
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-gray-300">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7db4ff]" /> {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}#rfq`} className="btn-primary mt-8">
                      Request a Quote
                    </Link>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container-custom max-w-2xl">
          <SectionTitle title="Service Inquiry" subtitle="Ask us about any process or requirement." />
          <InquiryForm type="service" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
