import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eaash · A coastal homestay in Udupi",
  description:
    "Five minutes from the Arabian Sea. Coconut palms, peacocks, birdsong. A slow stay on the Karnataka coast — Eaash, House No 142, Udupi.",
  openGraph: {
    title: "Eaash · A coastal homestay in Udupi",
    description: "Five minutes from the sea. A slow stay in the coastal thickets of Udupi.",
    images: ["/logo.png"],
  },
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col grain">{children}</body>
    </html>
  );
}
