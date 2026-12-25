
import type { Metadata } from "next";
import "./globals.css";

import {
  SelectedCardsProvider,
} from "../component/SelectedCardsContext";

export const metadata: Metadata = {
  title: "VCard Studio | Create Your V-Card",
  description:
    "Create personalized digital identity cards with 20 unique designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SelectedCardsProvider>
          {children}
        </SelectedCardsProvider>
      </body>
    </html>
  );
}
