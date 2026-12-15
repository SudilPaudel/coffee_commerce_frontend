"use client";

import { AdminShell } from "../../../components/AdminShell";
import { CollectionAdmin } from "../../../components/CollectionAdmin";

export default function PagesAdmin() {
  return (
    <AdminShell>
      <CollectionAdmin
        title="Pages"
        endpoint="/api/admin/pages"
        createDefaults={{ title: "", slug: "", body: "", status: "published" }}
        fields={[
          { key: "title", label: "Title" },
          { key: "slug", label: "Slug" },
          { key: "body", label: "Body", type: "textarea" },
          { key: "status", label: "Status" },
        ]}
      />
    </AdminShell>
  );
}
