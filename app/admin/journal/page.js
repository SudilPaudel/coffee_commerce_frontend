"use client";

import { AdminShell } from "../../../components/AdminShell";
import { CollectionAdmin } from "../../../components/CollectionAdmin";

export default function JournalAdmin() {
  return (
    <AdminShell>
      <CollectionAdmin
        title="Journal"
        endpoint="/api/admin/journal"
        createDefaults={{ title: "", slug: "", excerpt: "", body: "", image: "/images/beans.jpg", status: "published" }}
        fields={[
          { key: "title", label: "Title" },
          { key: "slug", label: "Slug" },
          { key: "excerpt", label: "Excerpt", type: "textarea" },
          { key: "body", label: "Body", type: "textarea" },
          { key: "image", label: "Image" },
          { key: "status", label: "Status" },
        ]}
      />
    </AdminShell>
  );
}
