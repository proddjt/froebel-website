import { Suspense } from "react";

import AdminNavbar from "@/components/layout/navbar/AdminNavbar";
import { getUser } from "@/data/actions/admin/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* getUser() reads cookies, so it must sit inside <Suspense> for the
          route shell to be prerendered (cacheComponents). The navbar without
          an email is the static fallback. */}
      <Suspense fallback={<AdminNavbar />}>
        <UserNavbar />
      </Suspense>
      {children}
    </>
  );
}

async function UserNavbar() {
  const claims = await getUser();
  return <AdminNavbar email={claims?.email} />;
}
