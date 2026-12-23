import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DEFAI Scope — Institutional DeFi × AI Research & Intelligence",
    template: "%s | DEFAI Scope",
  },
  description:
    "Independent investment theses, frontier AI benchmarks, on-chain capital flows, and B2B Scope Decks at the intersection of DeFi and Artificial Intelligence.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--ds-bg-primary)] text-[var(--ds-cream-primary)] antialiased selection:bg-[var(--ds-purple-primary)] selection:text-[var(--ds-cream-primary)]">
        {children}
      </body>
    </html>
  );
}
