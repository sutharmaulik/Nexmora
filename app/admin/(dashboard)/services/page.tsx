"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import type { Service } from "@/utils/types";

export default function AdminServicesPage() {
  return (
    <CrudManager<Service>
      collection={COLLECTIONS.services}
      title="Service"
      storagePath="services"
      fields={[
        { name: "title", label: "Service Name", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "processDetails", label: "Process Details", type: "textarea" },
        { name: "benefits", label: "Benefits (comma separated)" },
        { name: "order", label: "Order", type: "number" },
        { name: "imageUrl", label: "Image", type: "file" },
      ]}
      mapFromForm={(data) => ({
        ...data,
        benefits: typeof data.benefits === "string"
          ? (data.benefits as string).split(",").map((b) => b.trim()).filter(Boolean)
          : data.benefits,
      })}
      mapToForm={(item) => ({
        ...item,
        benefits: Array.isArray(item.benefits) ? item.benefits.join(", ") : "",
      })}
    />
  );
}
