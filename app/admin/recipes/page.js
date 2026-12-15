"use client";

import { AdminShell } from "../../../components/AdminShell";
import { CollectionAdmin } from "../../../components/CollectionAdmin";

export default function RecipesAdmin() {
  return (
    <AdminShell>
      <CollectionAdmin
        title="Recipes"
        endpoint="/api/admin/recipes"
        createDefaults={{ title: "", slug: "", excerpt: "", body: "", image: "/images/latte.jpg", appliance: "", status: "published" }}
        fields={[
          { key: "title", label: "Title" },
          { key: "slug", label: "Slug" },
          { key: "excerpt", label: "Excerpt", type: "textarea" },
          { key: "body", label: "Body", type: "textarea" },
          { key: "image", label: "Image" },
          { key: "appliance", label: "Appliance" },
          { key: "status", label: "Status" },
        ]}
      />
    </AdminShell>
  );
}
