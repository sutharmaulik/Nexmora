"use client";

import { useState, useMemo, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { where } from "firebase/firestore";
import { Search } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestore";
import { COLLECTIONS } from "@/services/firestore";
import { PageHero } from "@/components/ui/PageHero";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PRODUCT_CATEGORIES } from "@/utils/types";
import type { Product } from "@/utils/types";

function ProductsContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [category, setCategory] = useState<string>("All");
  const [selected, setSelected] = useState<(Product & { id: string }) | null>(null);

  const { data: products, loading } = useFirestoreCollection<Product>(COLLECTIONS.products, [
    where("status", "==", "active"),
  ]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, category, searchQuery]);

  return (
    <>
      <PageHero title="Our Products" subtitle="Industrial furniture & metal products" />
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-8 flex flex-wrap gap-2">
            {["All", ...PRODUCT_CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-[#2563eb] text-white"
                    : "bg-[#0d2140] text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {searchQuery && (
            <p className="mb-4 flex items-center gap-2 text-gray-400">
              <Search className="h-4 w-4" /> Results for &quot;{searchQuery}&quot;
            </p>
          )}

          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400">No products found.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="card-industrial overflow-hidden text-left"
                >
                  {p.imageUrl ? (
                    <div className="relative aspect-square bg-[#102a4f]">
                      <Image
                        src={p.imageUrl}
                        alt={p.title}
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-square items-center justify-center bg-[#102a4f] text-xs text-gray-600">
                      No image
                    </div>
                  )}
                  <div className="p-4">
                    <span className="text-xs text-[#7db4ff]">{p.category}</span>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">{p.description}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="card-industrial max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-bold">{selected.title}</h2>
              <button onClick={() => setSelected(null)} aria-label="Close" className="text-2xl leading-none text-gray-400 hover:text-white">×</button>
            </div>
            {selected.imageUrl && (
              <div className="relative mt-4 h-[50vh] rounded-lg bg-[#102a4f]">
                <Image src={selected.imageUrl} alt={selected.title} fill className="object-contain" unoptimized />
              </div>
            )}
            <p className="mt-2 text-gray-400">{selected.description}</p>
            {selected.specifications && (
              <div className="mt-4">
                <h3 className="font-semibold text-[#7db4ff]">Specifications</h3>
                <dl className="mt-2 space-y-1 text-sm">
                  {Object.entries(selected.specifications).map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-[#1e3a63] py-1">
                      <dt className="text-gray-500">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div className="mt-6">
              <InquiryForm
                type="product"
                relatedId={selected.id}
                relatedTitle={selected.title}
                defaultSubject={`Inquiry: ${selected.title}`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function ProductsPage() {
  return (
    <Suspense fallback={<LoadingSpinner className="min-h-screen" />}>
      <ProductsContent />
    </Suspense>
  );
}
