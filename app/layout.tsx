import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // ── Core Title & Description ──────────────────────────────────────────────
  title: "BiosStyle – Instagram Bio, Captions & Username Ideas",
  description:
    "Find the best Instagram bios for girls and boys, stylish captions, unique usernames, attitude bios, and aesthetic DPs. BiosStyle is your #1 source for creative Instagram profile ideas.",

  // ── Canonical & Base URL ──────────────────────────────────────────────────
  metadataBase: new URL("https://www.biosstyle.com"),
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-96x96.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.biosstyle.com",
    siteName: "BiosStyle",
    title: "BiosStyle – Instagram Bio, Captions & Username Ideas",
    description:
      "Discover thousands of Instagram bios for girls and boys, stylish captions, unique usernames, aesthetic DPs, and attitude bios. Copy, paste, and stand out!",
  },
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
  other: {
    "p:domain_verify": "f921ba7012b4e7a9978fb211b5fec86f",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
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
                  urlTemplate: "https://www.biosstyle.com/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-1R4F6CTD4C"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-1R4F6CTD4C');`}
        </Script>

        {/* Monetag Ads (Deferred to user interaction or idle callback to protect Core Web Vitals LCP/INP) */}
        <Script id="monetag-ad-init" strategy="afterInteractive">
          {`
            (function() {
              var loaded = false;
              function loadMonetag() {
                if (loaded) return;
                loaded = true;
                removeListeners();
                var s = document.createElement('script');
                s.src = 'https://quge5.com/88/tag.min.js';
                s.setAttribute('data-zone', '272214');
                s.setAttribute('data-cfasync', 'false');
                s.async = true;
                document.head.appendChild(s);
              }
              var events = ['scroll', 'touchstart', 'click', 'keydown'];
              function onInteract() {
                loadMonetag();
              }
              function removeListeners() {
                events.forEach(function(e) {
                  window.removeEventListener(e, onInteract, { passive: true });
                });
              }
              events.forEach(function(e) {
                window.addEventListener(e, onInteract, { passive: true, once: true });
              });
              if ('requestIdleCallback' in window) {
                requestIdleCallback(function() {
                  setTimeout(loadMonetag, 3500);
                }, { timeout: 5000 });
              } else {
                setTimeout(loadMonetag, 4000);
              }
            })();
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
