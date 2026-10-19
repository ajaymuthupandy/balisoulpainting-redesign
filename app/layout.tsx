import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Bali Soul Painting – Meditation & Art Class Experience Ubud",
  description:
    "Guided meditation, intuitive painting, immersive music and a personal intuitive reading in Ubud Centre. 5.0 rating, 90+ five-star reviews. No artistic skills needed.",
  openGraph: {
    title: "Bali Soul Painting – Unique Experience in Ubud",
    description:
      "Meditation, intuitive pour painting, music and a personal reading. Take your artwork home.",
    images: ["/images/logo.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.variable}>
      <body>{children}</body>
    </html>
  );
}
