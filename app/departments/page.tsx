import { Metadata } from "next";
import { DepartmentsPage } from "@/components/pages/DepartmentsPage";

export const metadata: Metadata = {
  title: "Departments",
  description: "Explore our production, design, quality, fabrication, and CNC departments.",
  alternates: { canonical: "/departments" },
};

export default function Page() {
  return <DepartmentsPage />;
}
