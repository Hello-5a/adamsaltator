import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adamsaltator",
  description: "A carbon-fibre diamond with a disco soul",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
