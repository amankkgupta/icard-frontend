
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VCard Studio | Create Your V-Card",
  description: "Create personalized cards with 20 unique designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
