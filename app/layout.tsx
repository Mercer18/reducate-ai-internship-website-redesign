import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University | Future-Ready Learning",
  description:
    "A modern university landing page redesign focused on future-ready programs, experiential learning, and campus life.",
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

