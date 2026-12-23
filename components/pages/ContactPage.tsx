"use client";

import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useTeam } from "@/hooks/useTeam";
import { useSettings } from "@/hooks/useSettings";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ContactPage() {
  const { settings } = useSettings();
  const team = useTeam();

  return (
    <>
      <PageHero title="Contact Us" subtitle="Request a quotation or talk to us about your project." />
      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-[2fr_3fr]">
          <AnimatedSection>
            <SectionTitle title="Get In Touch" centered={false} />
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-[#7db4ff]" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="whitespace-pre-line text-gray-400">{settings.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-[#7db4ff]" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  {team.filter((m) => m.phone).map((m) => (
                    <a key={m.tel} href={`tel:${m.tel}`} className="block text-gray-400 hover:text-white">
                      {m.name}: {m.phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-[#7db4ff]" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href={`mailto:${settings.email}`} className="text-gray-400 hover:text-white">
                    {settings.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-[#7db4ff]" />
                <div>
                  <h3 className="font-semibold">Business Hours</h3>
                  <p className="text-gray-400">{settings.businessHours}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div id="rfq" className="card-industrial p-6 md:p-8">
            <h2 className="text-2xl font-bold">Request a Quote (RFQ)</h2>
            <p className="mb-6 mt-2 text-gray-400">The more detail you share, the faster we can quote.</p>
            <InquiryForm rfq />
          </div>
        </div>

        {settings.mapEmbedUrl && (
          <div className="mt-12 overflow-hidden rounded-xl border border-[#1e3a63]">
            <iframe
              src={settings.mapEmbedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Company Location"
            />
          </div>
        )}
      </section>
    </>
  );
}
