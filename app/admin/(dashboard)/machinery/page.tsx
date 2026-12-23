"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import type { Machine } from "@/utils/types";

export default function AdminMachineryPage() {
  return (
    <CrudManager<Machine>
      collection={COLLECTIONS.machinery}
      title="Machine"
      storagePath="machinery"
      fields={[
        { name: "title", label: "Machine Name", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "capacity", label: "Working Capacity (e.g. tonnage, power)" },
        { name: "workingSize", label: "Working Size / Thickness" },
        { name: "materials", label: "Materials" },
        { name: "specifications", label: "Other specs, one per line as Label: value", type: "textarea" },
        { name: "order", label: "Order", type: "number" },
        { name: "imageUrl", label: "Image", type: "file" },
      ]}
    />
  );
}
