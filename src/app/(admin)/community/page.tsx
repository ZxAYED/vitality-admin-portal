import { AdminCommunityManagementView } from "@/components/features/admin/community/AdminCommunityManagementView";
import {
  adminLiveSessions,
  adminMasterGroups,
  adminMicroGroups,
} from "@/data/admin-community-data";

export default function CommunityPage() {
  return (
    <AdminCommunityManagementView
      initialMasterGroups={adminMasterGroups}
      initialMicroGroups={adminMicroGroups}
      initialLiveSessions={adminLiveSessions}
    />
  );
}
