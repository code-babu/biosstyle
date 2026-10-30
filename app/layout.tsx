import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "sonner";
import { FaWhatsapp } from "react-icons/fa6";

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
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.biosstyle.com/#website",
                  url: "https://www.biosstyle.com",
                  name: "BiosStyle",
                  description:
                    "Discover 10,000+ curated Instagram bios, aesthetic captions, stylish usernames, and HD profile picture DPs.",
                  publisher: {
                    "@id": "https://www.biosstyle.com/#organization",
                  },
                },
                {
                  "@type": "Organization",
                  "@id": "https://www.biosstyle.com/#organization",
                  name: "BiosStyle",
                  url: "https://www.biosstyle.com",
                  logo: "https://www.biosstyle.com/logo/transparent-logo.png",
                  foundingDate: "2024",
                  founder: {
                    "@type": "Person",
                    name: "Rohan K.",
                    jobTitle: "Founder & Lead Curator",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "Customer Support",
                    email: "contact@biosstyle.com",
                  },
                  sameAs: [
                    "https://www.pinterest.com/biosstyle",
                    "https://www.instagram.com/biosstyle",
                  ],
                },
              ],
            }),
          }}
        />

        {/* ── Google AdSense (Auto Ads) ─────────────────────────── */}
        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1846137430180625"
          crossOrigin="anonymous"
          strategy="afterInteractive"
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
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yll7uzpau5");`}
        </Script>

        {/* ── OneSignal Web Push ──────────────────────────────── */}
        <Script id="onesignal-init" strategy="lazyOnload">
          {`if (typeof window !== "undefined" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
            var s = document.createElement("script");
            s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
            s.defer = true;
            document.head.appendChild(s);

            window.OneSignalDeferred = window.OneSignalDeferred || [];
            OneSignalDeferred.push(async function(OneSignal) {
              await OneSignal.init({
                appId: "4046ab9e-73ee-4aac-a8c0-ff7544db0066",
                safari_web_id: "web.onesignal.auto.02fb3e7d-913a-4c9d-837c-ed1a77b6978e",
                notifyButton: {
                  enable: false,
                },
              });
            });
          }`}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <Toaster position="bottom-right" richColors />
          <a
            href="https://whatsapp.com/channel/0029VbEecG11CYoRfIaC0R0h"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join our WhatsApp Channel"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
          >
            <FaWhatsapp className="h-8 w-8" />
          </a>
        </ThemeProvider>
      </body>
    </html>
  );
}
