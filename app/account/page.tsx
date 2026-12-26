import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { profileCookie, sessionCookie } from "../signin/session";

export const metadata: Metadata = { title: "My Profile | VCard" };

function readProfile(value: string | undefined) {
  if (!value) return null;

  try {
    const profile = JSON.parse(value);
    return typeof profile?.email === "string"
      ? {
          email: profile.email,
          name: typeof profile.name === "string" ? profile.name : null,
        }
      : null;
  } catch {
    return null;
  }
}

async function AccountDetails() {
  const cookieStore = await cookies();
  if (!cookieStore.get(sessionCookie)?.value) redirect("/signin");

  const profile = readProfile(cookieStore.get(profileCookie)?.value);

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-4 text-3xl font-bold tracking-tight">My Profile</h1>
        {profile ? (
          <dl className="grid gap-4">
            {profile.name && (
              <div>
                <dt className="text-sm text-slate-600">Name</dt>
                <dd className="break-words font-semibold">{profile.name}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-slate-600">Email</dt>
              <dd className="break-words font-semibold">{profile.email}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-slate-600">
            <Link href="/signin" className="font-semibold text-indigo-700 underline">Sign in again</Link>
            {" "}to see your profile details.
          </p>
        )}
      </section>
      <section id="orders" className="scroll-mt-6 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-2 text-xl font-bold">Orders</h2>
        <p className="text-sm text-slate-600">Order history is currently unavailable.</p>
      </section>
    </div>
  );
}

export default function AccountPage() {
  return (
    <main className="min-h-dvh bg-indigo-50 px-4 py-10 text-slate-900">
      <div className="mx-auto w-full max-w-xl">
        <Link href="/" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to VCard
        </Link>
        <Suspense fallback={<p role="status">Loading account…</p>}>
          <AccountDetails />
        </Suspense>
      </div>
    </main>
  );
}
