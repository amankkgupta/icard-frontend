
"use client";

import Link from "next/link";

import {
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  UserRound,
  Mail,
  Info,
} from "lucide-react";

import {
  useSelectedCards,
} from "../../component/SelectedCardsContext";

import {
  PRICE_PER_CARD,
  calculateTotal,
  formatPrice,
} from "../../component/cardPricing";

export default function CheckoutPage() {
  const { selection } = useSelectedCards();

  // Handle empty checkout
  if (!selection || selection.cards.length === 0) {
    return (
      <main className="flex min-h-screen flex-col
      items-center justify-center bg-slate-50 p-6">

        <ShoppingBag
          size={60}
          className="mb-5 text-indigo-600"
        />

        <h1 className="text-3xl font-bold text-slate-900">
          No Items to Checkout
        </h1>

        <p className="mt-3 text-center text-slate-500">
          Please select your preferred card designs first.
        </p>

        <Link
          href="/create"
          className="mt-6 rounded-xl bg-indigo-600
          px-6 py-3 font-semibold text-white
          hover:bg-indigo-700"
        >
          Create Your Cards
        </Link>

      </main>
    );
  }

  const totalCards = selection.cards.length;

  const totalAmount = calculateTotal(totalCards);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl
        items-center justify-between gap-4 px-6 py-5">

          <Link
            href="/selected-cards"
            className="flex items-center gap-2
            font-semibold text-indigo-600"
          >
            <ArrowLeft size={20} />
            Back to Cart
          </Link>

          <h2 className="text-xl font-bold text-slate-900">
            VCard.
          </h2>

        </div>
      </header>

      {/* Main Checkout Content */}

      <div className="mx-auto max-w-6xl px-5 py-12">

        <div className="mb-10">

          <h1 className="text-3xl font-extrabold
          text-slate-900 sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-3 text-slate-500">
            Review your order before making a payment.
          </p>

        </div>

        <div className="grid items-start gap-8
        lg:grid-cols-[1.4fr_1fr]">

          {/* Left Column */}

          <div className="space-y-6">

            {/* Customer Information */}

            <section className="rounded-2xl border
            border-slate-200 bg-white p-6 shadow-sm">

              <h2 className="mb-6 text-xl font-bold">
                Customer Information
              </h2>

              <div className="space-y-5">

                <div className="flex items-center gap-4">

                  <div className="rounded-xl
                  bg-indigo-50 p-3 text-indigo-600">
                    <UserRound size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Full Name
                    </p>

                    <p className="break-words
                    font-semibold">
                      {selection.details.name}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="rounded-xl
                  bg-indigo-50 p-3 text-indigo-600">
                    <Mail size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Email Address
                    </p>

                    <p className="break-words
                    font-semibold">
                      {selection.details.email}
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* Ordered Cards */}

            <section className="rounded-2xl border
            border-slate-200 bg-white p-6 shadow-sm">

              <h2 className="mb-6 text-xl font-bold">
                Ordered Cards ({totalCards})
              </h2>

              <div className="space-y-4">

                {selection.cards.map((card) => (
                  <div
                    key={card.id}
                    className="flex items-center
                    justify-between gap-4 border-b
                    border-slate-100 pb-4"
                  >

                    <div className="flex min-w-0
                    items-center gap-4">

                      <div
                        className="flex h-14 w-14 shrink-0
                        items-center justify-center
                        rounded-xl"
                        style={{
                          background: card.background,
                          color: card.text,
                        }}
                      >
                        <CreditCard size={27} />
                      </div>

                      <div className="min-w-0">

                        <h3 className="font-semibold">
                          {card.name}
                        </h3>

                        <p className="text-sm capitalize
                        text-slate-500">
                          {card.orientation} Card
                        </p>

                      </div>
                    </div>

                    <strong className="shrink-0
                    text-indigo-600">
                      {formatPrice(PRICE_PER_CARD)}
                    </strong>

                  </div>
                ))}

              </div>

              <Link
                href="/selected-cards"
                className="mt-5 inline-flex text-sm
                font-semibold text-indigo-600"
              >
                Edit Selected Cards
              </Link>

            </section>

          </div>

          {/* Right Column */}

          <section className="rounded-2xl
          border border-slate-200 bg-white
          p-7 shadow-sm lg:sticky lg:top-6">

            <h2 className="mb-6 text-xl font-bold">
              Payment Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Total Cards
                </span>

                <strong>{totalCards}</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Price per Card
                </span>

                <strong>
                  {formatPrice(PRICE_PER_CARD)}
                </strong>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Subtotal
                </span>

                <strong>
                  {formatPrice(totalAmount)}
                </strong>
              </div>

              <div className="border-t
              border-slate-200 pt-5">

                <div className="flex items-center
                justify-between gap-2">

                  <h3 className="text-lg font-bold">
                    Total Amount
                  </h3>

                  <span className="text-3xl font-bold
                  text-indigo-600">
                    {formatPrice(totalAmount)}
                  </span>

                </div>

              </div>

            </div>

            {/* Payment Integration Status */}

            <div className="mt-7 flex items-start
            gap-3 rounded-xl border border-indigo-200
            bg-indigo-50 p-4">

              <Info
                size={21}
                className="shrink-0 text-indigo-600"
              />

              <div>
                <h3 className="text-sm font-semibold
                text-indigo-900">
                  Online Payment Coming Soon
                </h3>

                <p className="mt-2 text-xs leading-6
                text-indigo-700">
                  Payment integration is not yet available.
                  No payment will be collected at this stage.
                </p>
              </div>

            </div>

            <Link
              href="/selected-cards"
              className="mt-5 flex w-full items-center
              justify-center gap-2 rounded-xl
              bg-indigo-600 px-5 py-4 font-semibold
              text-white hover:bg-indigo-700"
            >
              <ArrowLeft size={18} />
              Return to Cart
            </Link>

          </section>

        </div>
      </div>
    </main>
  );
}
