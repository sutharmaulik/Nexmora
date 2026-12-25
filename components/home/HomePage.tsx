"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import { where } from "firebase/firestore";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { useSettings } from "@/hooks/useSettings";
import { COLLECTIONS } from "@/services/firestore";
import { CAPABILITIES, COMPANY_ABOUT, DEFAULT_MACHINERY, DEFAULT_SERVICE_CONTENT, INDUSTRIES } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { Blueprint, type BlueprintKind } from "@/components/ui/Blueprint";
import { CtaBand } from "@/components/ui/CtaBand";
import type { Service, Product, Project, Testimonial } from "@/utils/types";

const PROCESS = [
  { title: "Enquiry & Drawing", desc: "Share drawings, samples or a description of the requirement." },
  { title: "Design & Quotation", desc: "CAD development, material selection and a clear quotation." },
  { title: "Fabrication", desc: "Precision cutting, bending, rolling and welding." },
  { title: "Finishing", desc: "Grinding, polishing and powder coating." },
  { title: "Inspection & Dispatch", desc: "Quality check, packing and delivery." },
];

export function HomePage() {
  const { settings } = useSettings();
  const { data: liveServices } = useFirestoreCollection<Service>(COLLECTIONS.services, [
    where("status", "==", "active"),
  ]);
  const { data: products } = useFirestoreCollection<Product>(COLLECTIONS.products, [
    where("status", "==", "active"),
    where("featured", "==", true),
  ]);
  const { data: projects } = useFirestoreCollection<Project>(COLLECTIONS.projects, [
    where("status", "==", "active"),
    where("featured", "==", true),
  ]);
  const { data: testimonials } = useFirestoreCollection<Testimonial>(COLLECTIONS.testimonials, [
    where("status", "==", "active"),
  ]);

  const services: (Service & { id: string; art?: BlueprintKind })[] = liveServices.length
    ? liveServices
    : DEFAULT_SERVICE_CONTENT;

  const whyItems = settings.about?.whyChooseUs || [
    "Advanced CNC & Fabrication Technology",
    "Premium Quality SS & MS Materials",
    "On-Time Project Delivery",
    "Custom Design & Development",
    "Competitive Industrial Pricing",
    "Experienced Engineering Team",
  ];

  return (
    <>
      <section
        className={`relative flex min-h-[92vh] items-center bg-cover bg-center px-4 pb-16 pt-32 md:px-8 lg:px-12 ${settings.heroImageUrl ? "" : "blueprint-grid"}`}
        style={
          settings.heroImageUrl
            ? { backgroundImage: `linear-gradient(90deg, rgba(7,20,38,0.95) 0%, rgba(7,20,38,0.82) 55%, rgba(7,20,38,0.55) 100%), url(${settings.heroImageUrl})` }
            : undefined
        }
      >
        <div className="container-custom flex w-full items-center gap-10">
          <div className="max-w-3xl border-l-4 border-[#3b82f6] pl-5 md:pl-8">
            <p className="eyebrow">{settings.companyName} · Industrial Manufacturing</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] md:text-6xl lg:text-7xl">
              {settings.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-300">
              {settings.about?.overview ||
                "Custom metal chairs, grills, gates, railings, furniture and structures — laser cutting, laser welding, pipe bending and powder coating under one roof."}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact#rfq" className="btn-primary">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-outline">Our Services</Link>
            </div>
          </div>
          {!settings.heroImageUrl && (
            <Blueprint kind="rolling" className="hidden h-96 flex-1 rounded-md border border-[#1e3a63] lg:flex" />
          )}
        </div>
      </section>

      <section aria-label="Core capabilities" className="border-y border-[#1e3a63] bg-[#0a1b33] px-4 py-5 md:px-8 lg:px-12">
        <ul className="container-custom flex flex-wrap justify-center gap-x-8 gap-y-2 font-semibold uppercase tracking-wide text-gray-300">
          {CAPABILITIES.map((c) => (
            <li key={c} className="flex items-center gap-2 text-sm">
              <span className="h-1.5 w-1.5 bg-[#5aa2ff]" /> {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-padding">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle centered={false} eyebrow="Who we are" title="About Our Company" subtitle="Custom metal fabrication, established 2026" />
            {(settings.about?.overview ? [settings.about.overview] : COMPANY_ABOUT.slice(0, 3)).map((text) => (
              <p key={text} className="mb-4 text-gray-400">{text}</p>
            ))}
            <Link href="/about" className="btn-outline mt-2">Learn More</Link>
          </div>
          <Blueprint kind="design" className="h-64 rounded-md border border-[#1e3a63] md:h-80" />
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container-custom">
          <SectionTitle eyebrow="What we do" title="Our Services" subtitle="Comprehensive manufacturing solutions" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <AnimatedSection key={s.id}>
                <Link href={`/services#${s.id}`} className="card-industrial group flex h-full flex-col overflow-hidden">
                  <div className="relative h-44">
                    {s.imageUrl ? (
                      <Image src={s.imageUrl} alt={s.title} fill className="object-cover" />
                    ) : (
                      <Blueprint kind={s.art ?? "fabrication"} className="absolute inset-0" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold group-hover:text-[#7db4ff]">{s.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-gray-400">{s.description}</p>
                    <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-[#7db4ff]">
                      Details <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle eyebrow="Infrastructure" title="Machinery & Capabilities" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEFAULT_MACHINERY.map((m) => (
              <li key={m.id} className="card-industrial border-l-4 border-l-[#3b82f6] p-5">
                <h3 className="text-lg font-bold">{m.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{m.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link href="/machinery" className="btn-outline">Machinery & Specifications</Link>
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container-custom">
          <SectionTitle eyebrow="How we work" title="Manufacturing Process" subtitle="From concept to completion" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#3b82f6] pt-4">
                <span className="font-mono text-sm text-gray-400">0{i + 1}</span>
                <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <SectionTitle title="Featured Products" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.slice(0, 4).map((p) => (
                <Link key={p.id} href="/products" className="card-industrial overflow-hidden">
                  {p.imageUrl && (
                    <div className="relative aspect-square bg-[#102a4f]">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-contain" />
                    </div>
                  )}
                  <div className="p-4">
                    <span className="text-xs text-[#7db4ff]">{p.category}</span>
                    <h3 className="font-semibold">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <SectionTitle title="Completed Projects" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((p) => (
                <Link key={p.id} href="/projects" className="card-industrial overflow-hidden">
                  {p.imageUrl && (
                    <div className="relative h-52">
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover" />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold">{p.title}</h3>
                    {p.clientName && <p className="text-sm text-gray-400">Client: {p.clientName}</p>}
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/projects" className="btn-outline">All Projects</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="Why Choose Us" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-md border border-[#1e3a63] p-4">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7db4ff]" />
                <span className="text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((x) => (
              <div key={x.title}>
                <h3 className="text-lg font-bold text-[#7db4ff]">{x.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section-padding section-alt">
          <div className="container-custom">
            <SectionTitle title="Testimonials" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <AnimatedSection key={t.id} className="card-industrial p-6">
                  <p className="italic text-gray-400">&ldquo;{t.description}&rdquo;</p>
                  <p className="mt-4 font-semibold text-[#7db4ff]">{t.author}</p>
                  {t.role && <p className="text-sm text-gray-400">{t.role}</p>}
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding section-alt">
        <div className="container-custom max-w-2xl">
          <SectionTitle title="Contact Us" subtitle="Get in touch for your next project" />
          <InquiryForm />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
