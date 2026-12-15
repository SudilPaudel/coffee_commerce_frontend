"use client";

import { AdminShell } from "../../../components/AdminShell";
import { CollectionAdmin } from "../../../components/CollectionAdmin";

export default function CouponsAdmin() {
  return (
    <AdminShell>
      <CollectionAdmin
        title="Promotions"
        endpoint="/api/admin/coupons"
        createDefaults={{ code: "", type: "percent", value: 10, minOrder: 0, active: true }}
        fields={[
          { key: "code", label: "Code" },
          { key: "type", label: "Type" },
          { key: "value", label: "Value", type: "number" },
          { key: "minOrder", label: "Minimum order", type: "number" },
          { key: "active", label: "Active", type: "checkbox" },
        ]}
      />
    </AdminShell>
  );
}
