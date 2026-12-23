"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import type { Department } from "@/utils/types";

export default function AdminDepartmentsPage() {
  return (
    <CrudManager<Department>
      collection={COLLECTIONS.departments}
      title="Department"
      storagePath="departments"
      fields={[
        { name: "title", label: "Department Name", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "staffInfo", label: "Staff Information", type: "textarea" },
        { name: "order", label: "Order", type: "number" },
        { name: "imageUrl", label: "Image", type: "file" },
      ]}
    />
  );
}
