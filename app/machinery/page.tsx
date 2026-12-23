import type { Metadata } from "next";
import { MachineryPage } from "@/components/pages/MachineryPage";

export const metadata: Metadata = {
  title: "Machinery & Infrastructure",
  description: "CNC cutting, press brake bending, plate rolling, welding and powder coating equipment used in our fabrication work.",
  alternates: { canonical: "/machinery" },
};

export default function Page() {
  return <MachineryPage />;
}
