import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Partner Directory",
  description: "Discord Server Directory",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
