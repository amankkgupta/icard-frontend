import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SignInForm from "./SignInForm";

export const metadata: Metadata = { title: "Sign in | VCard" };

export default function SignInPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-indigo-50 px-4 py-10 text-slate-900">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to VCard
        </Link>
        <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="mb-6 text-3xl font-bold tracking-tight">Sign in</h1>
          <SignInForm />
        </div>
      </div>
    </main>
  );
}
