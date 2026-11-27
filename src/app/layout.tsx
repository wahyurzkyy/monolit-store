import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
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
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-bone"
        >
          Lewati ke konten
        </a>
        <div id="konten">{children}</div>
      </body>
    </html>
  );
}
