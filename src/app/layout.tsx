import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKS + ThinQ ON Scene Generator",
  description: "Internal scene generator for SKS appliance experiences.",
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
