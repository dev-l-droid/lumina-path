import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina Path - Global Fortune Hub | Tarot, Fortune Cookie & Destiny",
  description:
    "Explore your future with Lumina Path. We provide professional Tarot readings and mysterious Fortune Cookies in 14 languages including Korean, English, and Japanese. Discover your path today.",
  keywords:
    "tarot, fortune cookie, fortune telling, global fortune, destiny, horoscope, online tarot, free fortune, 루미나패스, 타로, 포춘쿠키, 운세, 글로벌 운세",
  openGraph: {
    title: "Lumina Path - Global Fortune Hub",
    description: "Discover your path with our mysterious fortune services.",
    url: "https://luminapath.com",
    siteName: "Lumina Path",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Path",
    description: "Explore your future with mystery.",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Lumina Path",
              url: "https://luminapath.com",
              description:
                "Global Fortune Hub offering Tarot and Fortune Cookies in 14 languages.",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://luminapath.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LanguageProvider>
          <Navbar />
          <div className="main-wrapper">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
