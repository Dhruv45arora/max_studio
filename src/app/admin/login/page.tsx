import type { Metadata } from "next";
import { loginAdmin } from "@/actions/admin";

export const metadata: Metadata = {
  title: "Admin login | Madox Studioz",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return (
    <section className="page-gutter py-16">
      <h1 className="display text-5xl">Admin</h1>
      <form action={loginAdmin} className="admin-shell mt-8 max-w-md space-y-4">
        <label className="block">
          Email
          <input type="email" name="email" required />
        </label>
        <label className="block">
          Password
          <input type="password" name="password" required />
        </label>
        {params.error ? <p className="text-tally">Those credentials were not accepted.</p> : null}
        <button type="submit" className="border border-pine bg-pine px-4 py-2 text-mist">
          Sign in
        </button>
      </form>
    </section>
  );
}
