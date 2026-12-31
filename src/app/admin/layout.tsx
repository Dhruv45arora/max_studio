import type { Metadata } from "next";
import Link from "next/link";
import { logoutAdmin } from "@/actions/admin";
import { readAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export const instant = false;

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/images", label: "Images" },
  { href: "/admin/blogs", label: "Blogs" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await readAdminSession();
  return (
    <div className="admin-shell page-gutter py-8">
      {session ? (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--frame)] pb-4">
          <nav className="flex flex-wrap gap-4 text-sm uppercase tracking-[0.14em]">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <form action={logoutAdmin}>
            <button type="submit" className="border border-[var(--frame)] px-3 py-1 text-sm">
              Sign out
            </button>
          </form>
        </div>
      ) : null}
      {children}
    </div>
  );
}
