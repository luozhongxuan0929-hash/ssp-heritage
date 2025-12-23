import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SSP Heritage",
  description: "Sham Shui Po heritage exhibition website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
