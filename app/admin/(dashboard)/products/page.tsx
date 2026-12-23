"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import { PRODUCT_CATEGORIES } from "@/utils/types";
import type { Product } from "@/utils/types";

export default function AdminProductsPage() {
  return (
    <CrudManager<Product>
      collection={COLLECTIONS.products}
      title="Product"
      storagePath="products"
      fields={[
        { name: "title", label: "Product Name", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: [...PRODUCT_CATEGORIES],
          required: true,
        },
        { name: "specifications", label: "Specifications (JSON)", type: "json" },
        { name: "featured", label: "Featured on Home", type: "checkbox" },
        { name: "imageUrl", label: "Image", type: "file" },
      ]}
    />
  );
}
