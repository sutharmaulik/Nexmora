import { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a quote for fabrication, CNC, welding, powder coating or custom metal work.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
