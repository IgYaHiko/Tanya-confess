import AdminGuard from "@/components/admin/AdminGuard";
import AdminActivity from "@/components/admin/AdminActivity";

export default function ActivityPage() {
  return (
    <AdminGuard>
      <AdminActivity />
    </AdminGuard>
  );
}