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
    "cuelinks-verification": "VERIFY-CL-CJMBXZVC",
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
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yll7uzpau5");`}
        </Script>

        {/* ── Google AdSense ─────────────────────────────────── */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1846137430180625"
          crossOrigin="anonymous"
        />

        {/* ── OneSignal Web Push ──────────────────────────────── */}
        <Script id="onesignal-init" strategy="afterInteractive">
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
                  enable: true,
                },
              });
            });
          }`}
        </Script>

        {/* ── Cuelinks (Auto-Affiliate for 1000+ Indian stores) ── */}
        {/* TODO: Replace XXXXXXXX with your Cuelinks publisher ID */}
        {/* Sign up at https://www.cuelinks.com — one script monetizes all outbound links */}
        <Script id="cuelinks-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,s){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://cdn.cuelinks.com/js/cuelinks.js";
            t.setAttribute("data-clid","XXXXXXXX");
            s=l.getElementsByTagName(r)[0];s.parentNode.insertBefore(t,s);
          })(window, document, "cuelinks", "script");`}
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
