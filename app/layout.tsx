import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Risk Monitor — Early Warning for Payment Account Risks",
  description: "Monitor transaction patterns, dispute rates, and account health metrics. Get alerted before Stripe suspends your account."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2e98d81a-7283-48a8-9cf4-d54baf90488a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
