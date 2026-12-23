"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import { GALLERY_CATEGORIES } from "@/utils/types";
import type { GalleryItem } from "@/utils/types";

export default function AdminGalleryPage() {
  return (
    <CrudManager<GalleryItem>
      collection={COLLECTIONS.gallery}
      title="Gallery Item"
      storagePath="gallery"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: [...GALLERY_CATEGORIES],
          required: true,
        },
        { name: "imageUrl", label: "Image", type: "file", required: true },
      ]}
    />
  );
}
