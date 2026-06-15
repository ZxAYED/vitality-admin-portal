import { AdminContentManagementView } from "@/components/features/admin/content/AdminContentManagementView";
import {
  adminGuides,
  adminSoundscapes,
} from "@/data/admin-content-data";

export default function AdminContentsPage() {
  return (
    <AdminContentManagementView
      initialGuides={adminGuides}
      initialSoundscapes={adminSoundscapes}
    />
  );
}
