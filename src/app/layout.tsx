import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CartProvider } from "@/hooks/useCart";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MONOLIT — Premium Brutalist Streetwear",
    template: "%s — MONOLIT",
  },
  description:
    "MONOLIT adalah brand streetwear independen dengan siluet oversized dan boxy, bahan heavyweight, dan desain minimal yang tegas. DROP 01 tersedia.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "MONOLIT",
    title: "MONOLIT — Premium Brutalist Streetwear",
    description:
      "Siluet oversized dan boxy, bahan heavyweight, desain minimal yang tegas. DROP 01 tersedia.",
    images: ["/images/products/oversized/os-01-chaos-black.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${anton.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-bone"
        >
          Lewati ke konten
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "MONOLIT",
              url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
              description:
                "Brand streetwear independen dengan siluet oversized dan boxy, bahan heavyweight, dan desain minimal yang tegas.",
            }),
          }}
        />
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="konten">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
