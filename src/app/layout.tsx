import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "WatchShop — Premium Watches for Every Moment",
  description:
    "Discover timeless style and unmatched quality. Premium watches, certified authentic, shipped worldwide with insurance.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
