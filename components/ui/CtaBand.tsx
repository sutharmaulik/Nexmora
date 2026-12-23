"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

export function CtaBand({
  title = "Have a drawing, sample or idea?",
  text = "Share your requirement and our team will review it and prepare a quotation.",
}: {
  title?: string;
  text?: string;
}) {
  const { settings } = useSettings();
  return (
    <section className="border-y border-[#1e3a63] bg-[#123a75] px-4 py-12 text-white md:px-8 lg:px-12">
      <div className="container-custom flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl font-medium">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#rfq" className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-[#0b3d86] hover:bg-gray-200">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-2 rounded-md border-2 border-white px-6 py-3 font-semibold hover:bg-white hover:text-[#0b3d86]">
            <Phone className="h-4 w-4" /> {settings.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
