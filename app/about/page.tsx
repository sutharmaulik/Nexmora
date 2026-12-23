import { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description: "Custom metal fabrication company established in 2026: metal chairs, grills, gates, railings, furniture and custom structures.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutPage />;
}
