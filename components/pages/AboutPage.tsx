"use client";

import { useTeam } from "@/hooks/useTeam";
import { COMPANY_ABOUT } from "@/data/content";
import Image from "next/image";
import { useSettings } from "@/hooks/useSettings";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function AboutPage() {
  const { settings } = useSettings();
  const about = settings.about || {};
  const team = useTeam();

  const sections = [
    { title: "About Our Company", content: about.overview || COMPANY_ABOUT.join("\n\n") },
    { title: "Mission", content: about.mission },
    { title: "Vision", content: about.vision },
    { title: "Infrastructure", content: about.infrastructure },
    { title: "Factory Information", content: about.factoryInfo },
    { title: "Manufacturing Capabilities", content: about.capabilities },
  ];

  return (
    <>
      <PageHero title="About Us" subtitle={settings.tagline} />
      <section className="section-padding">
        <div className="container-custom space-y-16">
          {sections.map(
            (s) =>
              s.content && (
                <AnimatedSection key={s.title}>
                  <SectionTitle title={s.title} centered={false} />
                  <p className="max-w-3xl whitespace-pre-line leading-relaxed text-gray-400">{s.content}</p>
                </AnimatedSection>
              )
          )}

          <AnimatedSection>
            <SectionTitle title="Our Team" />
            <div className="grid gap-6 sm:grid-cols-2 mx-auto max-w-2xl">
              {team.map((m) => (
                <div key={m.name} className="card-industrial p-6 text-center">
                  <div className="relative mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#1e3a63] text-2xl font-bold text-[#7db4ff]">
                    {m.imageUrl ? (
                      <Image src={m.imageUrl} alt={m.name} fill className="object-cover" />
                    ) : (
                      m.name.charAt(0)
                    )}
                  </div>
                  <h3 className="font-semibold">{m.name}</h3>
                  {m.role && <p className="text-sm text-gray-400">{m.role}</p>}
                  {m.phone && (
                    <a href={`tel:${m.tel}`} className="text-sm text-[#7db4ff] hover:underline">
                      {m.phone}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
