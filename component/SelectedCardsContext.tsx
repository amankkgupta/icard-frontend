
"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { UserDetails } from "./VCardForm";
import type { CardTemplate } from "./VCard";

interface CardSelection {
  details: UserDetails;
  cards: CardTemplate[];
}

interface SelectedCardsContextType {
  selection: CardSelection | null;
  saveSelection: (
    details: UserDetails,
    cards: CardTemplate[]
  ) => void;
  clearSelection: () => void;
}

const SelectedCardsContext =
  createContext<SelectedCardsContextType | null>(null);

export function SelectedCardsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [selection, setSelection] =
    useState<CardSelection | null>(null);

  const saveSelection = (
    details: UserDetails,
    cards: CardTemplate[]
  ) => {
    setSelection({
      details,
      cards,
    });
  };

  return (
    <SelectedCardsContext.Provider
      value={{
        selection,
        saveSelection,
        clearSelection: () => setSelection(null),
      }}
    >
      {children}
    </SelectedCardsContext.Provider>
  );
}

export function useSelectedCards() {
  const context = useContext(SelectedCardsContext);

  if (!context) {
    throw new Error(
      "useSelectedCards must be used inside SelectedCardsProvider"
    );
  }

  return context;
}
