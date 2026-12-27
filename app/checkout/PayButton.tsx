"use client";

import Link from "next/link";
import { useActionState } from "react";
import { calculateTotal, formatPrice } from "../../component/cardPricing";
import { startCheckout } from "./actions";

export default function PayButton({ cardCount }: { cardCount: number }) {
  const [state, pay, pending] = useActionState(startCheckout.bind(null, cardCount), {});

  return (
    <form action={pay} className="mt-7">
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-indigo-600 px-5 py-4 font-semibold text-white hover:bg-indigo-700 disabled:opacity-70"
      >
        {pending ? "Opening PhonePe…" : `Pay ${formatPrice(calculateTotal(cardCount))}`}
      </button>
      {state.message && (
        <p role="status" className="mt-3 text-sm text-slate-700">
          {state.message}{" "}
          {state.signIn && (
            <Link href="/signin" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              Sign in (opens in a new tab)
            </Link>
          )}
        </p>
      )}
    </form>
  );
}
