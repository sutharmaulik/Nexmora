"use client";

import { CrudManager } from "@/components/admin/CrudManager";
import { COLLECTIONS } from "@/services/firestore";
import type { Project } from "@/utils/types";

export default function AdminProjectsPage() {
  return (
    <CrudManager<Project>
      collection={COLLECTIONS.projects}
      title="Project"
      storagePath="projects"
      fields={[
        { name: "title", label: "Project Title", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "category", label: "Category (e.g. Plate Rolling)" },
        { name: "material", label: "Material" },
        { name: "dimensions", label: "Dimensions / Capacity" },
        { name: "applications", label: "Applications" },
        { name: "clientName", label: "Client Name" },
        { name: "completionDate", label: "Completion Date" },
        { name: "featured", label: "Featured", type: "checkbox" },
        { name: "imageUrl", label: "Main Image", type: "file" },
        { name: "beforeImageUrl", label: "Before Image", type: "file" },
        { name: "afterImageUrl", label: "After Image", type: "file" },
      ]}
    />
  );
}
