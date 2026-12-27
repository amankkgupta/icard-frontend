"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function PaymentStatus() {
  const paymentId = useSearchParams().get("paymentId");
  const [message, setMessage] = useState("Checking payment…");
  const [signIn, setSignIn] = useState(false);

  useEffect(() => {
    if (!paymentId) return;

    const statusUrl = `/api/checkout/status?paymentId=${encodeURIComponent(paymentId)}`;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    async function checkPayment() {
      try {
        const response = await fetch(statusUrl, { cache: "no-store" });
        if (stopped) return;

        if (response.status === 401) {
          setSignIn(true);
          setMessage("Sign in to check your payment, then refresh this page.");
          return;
        }
        if (response.status === 404) {
          setMessage("Payment not found.");
          return;
        }
        if (!response.ok) throw new Error("Status request failed.");

        const payment = await response.json();
        if (stopped) return;

        if (payment.status === "COMPLETED" || payment.status === "FAILED") {
          setMessage(payment.status === "COMPLETED" ? "Payment successful." : "Payment failed.");
          return;
        }

        setMessage("Payment pending…");
      } catch {
        if (!stopped) setMessage("Could not check payment. Retrying…");
      }

      if (!stopped) timer = setTimeout(checkPayment, 5_000);
    }

    void checkPayment();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [paymentId]);

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Payment status</h1>
      <p role="status" className="mt-3 text-slate-600">
        {paymentId ? message : "Payment ID is missing."}
      </p>
      {signIn && (
        <Link href="/signin" target="_blank" rel="noopener noreferrer" className="mt-4 block text-indigo-700 underline">
          Sign in (opens in a new tab)
        </Link>
      )}
      <Link href="/" className="mt-4 block text-indigo-700 underline">Back to VCard</Link>
    </>
  );
}

export default function CheckoutResultPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-5">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <Suspense fallback={<p role="status">Checking payment…</p>}>
          <PaymentStatus />
        </Suspense>
      </section>
    </main>
  );
}
