import AdminNavbar from "@/components/layout/navbar/AdminNavbar";
import { getUser } from "@/data/actions/admin/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const claims = await getUser();
  return (
    <>
      <AdminNavbar email={claims?.email} />
      {children}
    </>
  );
}
