import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Globalco AI Refund Assistant",
  description: "AI-powered refund support assistant built for Globalco assessment.",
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