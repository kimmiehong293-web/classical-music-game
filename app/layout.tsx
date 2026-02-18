import type { Metadata } from "next";
import { Baloo_2, Quicksand } from "next/font/google";
import "./globals.css";

/**
 * Typography for Little Music Connoisseur
 *
 * Baloo 2: Playful, rounded display font for headings
 * - Friendly and approachable for children
 * - Strong visual impact for titles
 *
 * Quicksand: Soft, geometric sans-serif for body text
 * - Excellent readability
 * - Modern yet warm feel
 */
const baloo = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Little Music Connoisseur",
  description: "Discover beautiful piano music by listening",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${baloo.variable} ${quicksand.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
