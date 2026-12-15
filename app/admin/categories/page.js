"use client";

import { AdminShell } from "../../../components/AdminShell";
import { CollectionAdmin } from "../../../components/CollectionAdmin";

export default function CategoriesPage() {
  return (
    <AdminShell>
      <CollectionAdmin
        title="Categories"
        endpoint="/api/admin/categories"
        createDefaults={{ name: "", slug: "", description: "", image: "/images/cup.jpg", sort: 0 }}
        fields={[
          { key: "name", label: "Name" },
          { key: "slug", label: "Slug" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "image", label: "Image" },
          { key: "sort", label: "Sort", type: "number" },
        ]}
      />
    </AdminShell>
  );
}
