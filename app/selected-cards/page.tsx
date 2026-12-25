
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  LoaderCircle,
  CreditCard,
  Trash2,
  ShoppingCart,
} from "lucide-react";

import VCard from "../../component/VCard";

import {
  useSelectedCards,
} from "../../component/SelectedCardsContext";

import {
  PRICE_PER_CARD,
  calculateTotal,
  formatPrice,
} from "../../component/cardPricing";

import { toPng } from "html-to-image";
import { PDFDocument } from "pdf-lib";

import "./selected-cards.css";

export default function SelectedCardsPage() {
  const { selection, saveSelection } =
    useSelectedCards();

  const cardsRef = useRef<HTMLDivElement>(null);

  const [downloading, setDownloading] =
    useState(false);

  const [error, setError] = useState("");

  // Remove a card from the shopping cart
  const handleRemoveCard = (cardId: number) => {
    if (!selection || downloading) return;

    const updatedCards = selection.cards.filter(
      (card) => card.id !== cardId
    );

    saveSelection(
      selection.details,
      updatedCards
    );
  };

  // Generate and download PDF
  const handleDownloadPDF = async () => {
    if (
      !cardsRef.current ||
      !selection ||
      downloading
    ) {
      return;
    }

    setDownloading(true);
    setError("");

    try {
      const cardElements =
        cardsRef.current.querySelectorAll<HTMLElement>(
          "[data-pdf-card] .generated-card"
        );

      if (
        cardElements.length !== selection.cards.length
      ) {
        throw new Error(
          "Unable to find all selected cards."
        );
      }

      const pdfDoc = await PDFDocument.create();

      pdfDoc.setTitle("My Personalized V-Cards");

      await document.fonts.ready;

      for (let i = 0; i < cardElements.length; i++) {
        const card = cardElements[i];

        await Promise.all(
          Array.from(
            card.querySelectorAll("img")
          ).map((image) => image.decode())
        );

        const imageData = await toPng(card, {
          pixelRatio: 3,
        });

        const embeddedImage =
          await pdfDoc.embedPng(imageData);

        const isHorizontal =
          selection.cards[i].orientation ===
          "horizontal";

        const pageWidth = isHorizontal
          ? 841.89
          : 595.28;

        const pageHeight = isHorizontal
          ? 595.28
          : 841.89;

        const page = pdfDoc.addPage([
          pageWidth,
          pageHeight,
        ]);

        const margin = 32;

        const scale = Math.min(
          (pageWidth - margin * 2) /
            embeddedImage.width,

          (pageHeight - margin * 2) /
            embeddedImage.height
        );

        const imageWidth =
          embeddedImage.width * scale;

        const imageHeight =
          embeddedImage.height * scale;

        page.drawImage(embeddedImage, {
          x: (pageWidth - imageWidth) / 2,
          y: (pageHeight - imageHeight) / 2,
          width: imageWidth,
          height: imageHeight,
        });
      }

      const pdfBytes = await pdfDoc.save();

      const buffer = new ArrayBuffer(pdfBytes.length);

      new Uint8Array(buffer).set(pdfBytes);

      const blob = new Blob([buffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "my-vcards.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

    } catch (err) {
      console.error("PDF generation failed:", err);

      setError(
        "Unable to generate your PDF. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  // Empty Cart
  if (!selection || selection.cards.length === 0) {
    return (
      <main className="flex min-h-screen flex-col
      items-center justify-center bg-slate-50 p-6">

        <ShoppingCart
          size={65}
          className="mb-5 text-indigo-600"
        />

        <h1 className="text-3xl font-bold text-slate-900">
          Your Cart Is Empty
        </h1>

        <p className="mt-3 text-center text-slate-500">
          Create your V-Cards and select your
          favorite designs first.
        </p>

        <Link
          href="/create"
          className="mt-7 rounded-xl bg-indigo-600
          px-6 py-3 font-semibold text-white
          hover:bg-indigo-700"
        >
          Explore Card Designs
        </Link>

      </main>
    );
  }

  // Calculate selected cards and total amount
  const totalCards = selection.cards.length;

  const totalAmount = calculateTotal(totalCards);

  const verticalCount = selection.cards.filter(
    (card) => card.orientation === "vertical"
  ).length;

  const horizontalCount = selection.cards.filter(
    (card) => card.orientation === "horizontal"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl
        items-center justify-between gap-4 px-6 py-5">

          <Link
            href="/create"
            className="flex items-center gap-2
            font-semibold text-indigo-600"
          >
            <ArrowLeft size={20} />
            Back to Generator
          </Link>

          <h2 className="text-xl font-bold text-slate-900">
            VCard.
          </h2>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12">

        {/* Page Heading */}

        <div className="mb-10 text-center">

          <ShoppingCart
            size={42}
            className="mx-auto mb-4 text-indigo-600"
          />

          <h1 className="text-3xl font-extrabold
          text-slate-900 sm:text-4xl">
            Your Shopping Cart
          </h1>

          <p className="mt-3 text-slate-500">
            Review your selected V-Cards before checkout.
          </p>

        </div>

        {/* Selection Statistics */}

        <div className="mb-10 grid grid-cols-3 gap-3
        rounded-2xl border border-slate-200
        bg-white p-5 shadow-sm">

          <div className="text-center">
            <h3 className="text-3xl font-bold text-indigo-600">
              {totalCards}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Selected Cards
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-indigo-600">
              {verticalCount}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Vertical
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-indigo-600">
              {horizontalCount}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Horizontal
            </p>
          </div>

        </div>

        {/* Selected Cards */}

        <div
          ref={cardsRef}
          className="selected-cards-grid"
        >

          {selection.cards.map((template) => (
            <article
              key={template.id}
              className="selected-card-item"
            >

              <div className="selected-card-scroll">

                <div
                  data-pdf-card
                  className={`selected-card-preview ${template.orientation}`}
                >

                  <VCard
                    details={selection.details}
                    template={template}
                  />

                </div>

              </div>

              {/* Card Information and Price */}

              <div className="flex items-center
              justify-between gap-3 px-2 pt-4">

                <div>
                  <h3 className="font-bold text-slate-900">
                    {template.name}
                  </h3>

                  <p className="mt-1 text-sm capitalize
                  text-slate-500">
                    {template.orientation} Card
                  </p>
                </div>

                <div className="text-right">

                  <p className="text-lg font-bold
                  text-indigo-600">
                    {formatPrice(PRICE_PER_CARD)}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveCard(template.id)
                    }
                    disabled={downloading}
                    className="mt-2 inline-flex items-center
                    gap-1 rounded-md px-2 py-1 text-xs
                    font-semibold text-red-600
                    hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>

                </div>
              </div>

            </article>
          ))}

        </div>

        {/* Order Summary */}

        <div className="mx-auto mt-12 max-w-xl
        rounded-2xl border border-slate-200
        bg-white p-7 shadow-lg">

          <div className="flex items-center gap-3">
            <FileText
              size={24}
              className="text-indigo-600"
            />

            <h2 className="text-xl font-bold text-slate-900">
              Order Summary
            </h2>
          </div>

          <div className="my-6 space-y-4">

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">
                Selected Cards
              </span>

              <strong>{totalCards}</strong>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">
                Price per Card
              </span>

              <strong>
                {formatPrice(PRICE_PER_CARD)}
              </strong>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-500">
                Subtotal
              </span>

              <strong>
                {formatPrice(totalAmount)}
              </strong>
            </div>

            <div className="border-t border-slate-200 pt-5">

              <div className="flex items-center justify-between">

                <span className="text-lg font-bold">
                  Total Payable
                </span>

                <span className="text-3xl font-extrabold
                text-indigo-600">
                  {formatPrice(totalAmount)}
                </span>

              </div>
            </div>

          </div>

          {/* Checkout Button */}

          {!downloading && (
            <Link
              href="/checkout"
              className="flex w-full items-center
              justify-center gap-3 rounded-xl
              bg-indigo-600 px-6 py-4 font-semibold
              text-white hover:bg-indigo-700"
            >
              <CreditCard size={20} />
              Proceed to Checkout
              <ArrowRight size={18} />
            </Link>
          )}

          {/* Temporary Test PDF Download */}

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="mt-4 flex w-full items-center
            justify-center gap-3 rounded-xl
            border border-indigo-200 bg-indigo-50
            px-6 py-4 font-semibold text-indigo-700
            hover:bg-indigo-100
            disabled:cursor-not-allowed disabled:opacity-60"
          >

            {downloading ? (
              <>
                <LoaderCircle
                  size={21}
                  className="animate-spin"
                />
                Generating PDF...
              </>
            ) : (
              <>
                <Download size={21} />
                Download Test PDF
              </>
            )}

          </button>

          <p className="mt-4 text-center
          text-xs text-slate-500">
            Test downloads are available until
            payment integration is completed.
          </p>

        </div>
      </div>
    </main>
  );
}
