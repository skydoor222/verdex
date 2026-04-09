import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verdex — Trust Infrastructure for AI Agents",
  description:
    "The neutral trust layer for the AI economy. Real-time reliability scores and automated SLA enforcement for every agent-to-service interaction.",
  openGraph: {
    title: "Verdex — Trust Infrastructure for AI Agents",
    description:
      "Real-time trust scores and automated SLA enforcement for AI agent ecosystems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
