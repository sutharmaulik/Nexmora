import { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description: "SS & MS fabrication, CNC cutting and bending, sheet metal, plate rolling, welding and powder coating services.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
