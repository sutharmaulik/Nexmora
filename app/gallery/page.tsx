import { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse our fabrication, powder coating, CNC, and manufacturing gallery.",
  alternates: { canonical: "/gallery" },
};

export default function Page() {
  return <GalleryPage />;
}
