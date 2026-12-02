import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taprobane Legacy | The Resplendent Isle — Interactive 3D Experience",
  description:
    "Explore Sri Lanka’s sacred heritage, untamed wildlife, and emerald highlands through an interactive 3D relief map, AI cinematic documentaries, and bespoke inbound travel curation.",
  icons: {
    icon: "/images/Logo.png",
    apple: "/images/Logo.png",
  },
  openGraph: {
    title: "Taprobane Legacy | The Resplendent Isle",
    description:
      "An interactive 3D journey through Sri Lanka’s 9 iconic regions, cultural heritage, and wildlife documentaries.",
    siteName: "Taprobane Legacy",
    images: [
      {
        url: "/images/Logo.png",
        width: 800,
        height: 800,
        alt: "Taprobane Legacy Emblem",
      },
    ],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#07090E",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#07090E] text-slate-100 antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}