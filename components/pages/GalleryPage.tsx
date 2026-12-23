"use client";

import { useState } from "react";
import Image from "next/image";
import { where } from "firebase/firestore";
import { X } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { PageHero } from "@/components/ui/PageHero";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { GALLERY_CATEGORIES } from "@/utils/types";
import type { GalleryItem } from "@/utils/types";

export function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem & { id: string } | null>(null);

  const constraints = [where("status", "==", "active")];
  const { data: items, loading } = useFirestoreCollection<GalleryItem>(
    COLLECTIONS.gallery,
    constraints
  );

  const filtered =
    category === "All" ? items : items.filter((i) => i.category === category);

  return (
    <>
      <PageHero title="Gallery" subtitle="Our work in pictures" />
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-8 flex flex-wrap gap-2">
            {["All", ...GALLERY_CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm ${
                  category === cat ? "bg-[#2563eb] text-white" : "bg-[#0d2140] text-gray-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400">No gallery images yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setLightbox(item)}
                  className="group relative aspect-square overflow-hidden rounded-xl"
                >
                  <Image
                    src={item.imageUrl || item.imageUrls?.[0] || ""}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="text-left">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-gray-400">{item.category}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button aria-label="Close" className="absolute right-4 top-4 text-white" onClick={() => setLightbox(null)}>
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox.imageUrl || lightbox.imageUrls?.[0] || ""}
              alt={lightbox.title}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto rounded-lg object-contain"
            />
            <p className="mt-4 text-center text-lg font-semibold">{lightbox.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
