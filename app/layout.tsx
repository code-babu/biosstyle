import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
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
  // ── Core Title & Description ──────────────────────────────────────────────
  title: {
    default: "BiosStyle – Instagram Bio, Captions & Username Ideas",
    template: "%s | BiosStyle",
  },
  description:
    "Find the best Instagram bios for girls and boys, stylish captions, unique usernames, attitude bios, and aesthetic DPs. BiosStyle is your #1 source for creative Instagram profile ideas.",

  // ── Canonical & Base URL ──────────────────────────────────────────────────
  metadataBase: new URL("https://www.biosstyle"),
  alternates: {
    canonical: "/",
  },


  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.biosstyle.com",
    siteName: "BiosStyle",
    title: "BiosStyle – Instagram Bio, Captions & Username Ideas",
    description:
      "Discover thousands of Instagram bios for girls and boys, stylish captions, unique usernames, aesthetic DPs, and attitude bios. Copy, paste, and stand out!",
    images: [
      {
        url: "/og-image/biosstyle-og-image.webp",
        width: 1200,
        height: 630,
        alt: "BiosStyle – Instagram Bio & Caption Ideas",
        type: "image/webp",
      },
    ],
  },


  // ── Robots & Indexing ─────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  applicationName: "BiosStyle",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  authors: [{ name: "BiosStyle", url: "https://www.biosstyle.com" }],
  creator: "BiosStyle",
  publisher: "BiosStyle",


  category: "social media, lifestyle, instagram tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "BiosStyle",
              url: "https://www.biosstyle.com",
              description:
                "Discover the best Instagram bios, captions, usernames and DP ideas for girls and boys.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate:
                    "https://www.biosstyle.com/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-SH9J4KXG8V"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-SH9J4KXG8V');`}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}