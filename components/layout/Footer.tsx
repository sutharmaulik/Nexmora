"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { useTeam } from "@/hooks/useTeam";
import { useSettings } from "@/hooks/useSettings";

const footerLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/machinery", label: "Machinery" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/departments", label: "Departments" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const { settings } = useSettings();
  const team = useTeam();
  const social = settings.socialMedia || {};

  return (
    <footer className="border-t border-[#1e3a63] bg-[#071426]">
      <div className="section-padding container-custom">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 inline-block rounded-md bg-white p-3">
              <Image
                src={settings.logoUrl || "/logo-full.jpg"}
                alt={settings.companyName}
                width={200}
                height={113}
                className="h-auto w-48 object-contain"
              />
            </div>
            <h3 className="font-bold text-white">{settings.companyName}</h3>
            <p className="mb-3 text-sm text-gray-500">{settings.tagline}</p>
            <p className="text-sm text-gray-400">
              {settings.about?.overview
                ? `${settings.about.overview.slice(0, 150)}…`
                : "Custom metal fabrication: laser cutting, laser welding, pipe bending, powder coating and made-to-order metal products."}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-[#7db4ff]">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-[#7db4ff]">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="whitespace-pre-line">{settings.address}</li>
              {team.filter((m) => m.phone).map((m) => (
                <li key={m.tel}>
                  <a href={`tel:${m.tel}`} className="hover:text-white">{m.name}: {m.phone}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
              </li>
              <li>{settings.businessHours}</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-[#7db4ff]">Follow Us</h4>
            <div className="flex gap-3">
              {social.facebook && (
                <a href={social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#0d2140] p-2 text-gray-400 hover:text-[#7db4ff]">
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#0d2140] p-2 text-gray-400 hover:text-[#7db4ff]">
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {social.linkedin && (
                <a href={social.linkedin} aria-label="Linkedin" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#0d2140] p-2 text-gray-400 hover:text-[#7db4ff]">
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {social.twitter && (
                <a href={social.twitter} aria-label="Twitter" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#0d2140] p-2 text-gray-400 hover:text-[#7db4ff]">
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {social.youtube && (
                <a href={social.youtube} aria-label="Youtube" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#0d2140] p-2 text-gray-400 hover:text-[#7db4ff]">
                  <Youtube className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#1e3a63] pt-8 text-sm text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <Link href="/admin/login" className="hover:text-[#7db4ff]">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
