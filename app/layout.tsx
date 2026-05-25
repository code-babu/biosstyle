import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "BiosStyle - Instagram Bio Search Engine",
  description:
    "Discover the best Instagram bios with BiosStyle, the ultimate search engine for creative and unique bio ideas. Find inspiration for your profile and stand out on Instagram!",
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
        <Script
          id="onesignal-sdk"
          src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
          strategy="beforeInteractive"
        />
        <Script id="onesignal-init" strategy="beforeInteractive">
          {`if (typeof window !== 'undefined' && ['www.biosstyle.com','biosstyle.com'].includes(window.location.hostname)) {
            window.OneSignalDeferred = window.OneSignalDeferred || [];
            OneSignalDeferred.push(async function(OneSignal) {
              await OneSignal.init({
                appId: "8a8cc25e-829b-4e8c-b928-b45d3f833b19",
                safari_web_id: "web.onesignal.auto.379e9ba9-232a-4433-a939-20e3e6310530",
                notifyButton: {
                  enable: true,
                },
              });
            });
          }`}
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
