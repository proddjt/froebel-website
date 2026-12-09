import { Suspense } from "react";

import AdminNavbar from "@/components/layout/navbar/AdminNavbar";
import { getUser } from "@/data/actions/admin/auth";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getGeneralInfo } from "@/data/general-info";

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
  const { data, error } = await getGeneralInfo(DEFAULT_LOCALE);

  if (error !== null || !data) {
    console.error(error);
  }

  return <AdminNavbar email={claims?.email} name={data?.identity.legalName} />;
}
