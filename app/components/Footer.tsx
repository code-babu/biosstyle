import * as React from "react";
import Link from "next/link";
import Image from "next/image";

const slug = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Bios — unchanged
const TRENDING_BIOS: [string, string][] = [
  ["Instagram Bio for Girls", "/bios/instagram-bio-for-girls"],
  ["Instagram Bio for Boys", "/bios/instagram-bio-for-boys"],
  ["Attitude Bio for Boys", "/bios/instagram-bio-for-boys-attitude"],
  ["Attitude Bio for Girls", "/bios/instagram-bio-for-girls-attitude"],
  ["Attitude & Swag Bio for Girls", "/bios/swag-attitude-bio-for-instagram-for-girl"],
  ["Instagram Bio Shayari Hindi", "/bios/instagram-bio-shayari-hindi"],
  ["Quotes in Hindi for Instagram Bio", "/bios/quotes-in-hindi-for-instagram-bio"],
  ["Sad Bio in Hindi", "/bios/sad-bio-instagram-in-hindi"],
  ["Nepali Bio for Instagram", "/bios/nepali-bio-for-instagram"],
  ["Instagram Stylish Bio", "/bios/instagram-stylish-bio"],
];

// Captions
const POPULAR_CAPTIONS: [string, string][] = [
  ["Captions for Girls", "/captions/instagram-captions-for-girls"],
  ["Attitude Captions", "/captions/instagram-captions-for-girls-attitude"],
  ["Boys Attitude Captions", "/captions/attitude-captions-for-instagram-for-boy"],
  ["Saree Captions", "/captions/saree-captions-for-instagram"],
  ["Traditional Captions", "/captions/instagram-captions-for-girls-traditional"],
  ["Comments in Hindi", "/captions/comments-for-instagram-in-hindi"],
  ["Self Love Captions", "/captions/self-love-captions-for-instagram"],
  ["Self Love for Girls", "/captions/self-love-captions-for-instagram-for-girl"],
  ["Self Love in Hindi", "/captions/self-love-captions-in-hindi-for-instagram"],
  ["Hashtag Captions", "/captions/hashtag-caption-for-instagram"],
  ["Aesthetic Captions", "/captions/aesthetic-captions-for-instagram"],
  ["Nature Captions", "/captions/nature-captions-for-instagram"],
  ["Couple Instagram Captions", "/captions/instagram-captions-for-couples"],
];

// Usernames — explicit hrefs matching live routes
const STYLISH_USERNAMES: [string, string][] = [
  ["Username for Girls", "/usernames/instagram-username-for-girls"],
  ["Usernames for Boys", "/usernames/instagram-usernames-for-boys"],
  ["Fake Account Names", "/usernames/instagram-fake-account-names"],
  ["Hindi Attitude (Girls)", "/usernames/attitude-names-for-instagram-for-girl-in-hindi"],
  ["Aesthetic Usernames", "/usernames/aesthetic-instagram-usernames"],
  ["Attitude Usernames", "/usernames/attitude-instagram-usernames"],
  ["Stylish Usernames", "/usernames/stylish-instagram-usernames"],
  ["Unique Usernames", "/usernames/unique-instagram-usernames"],
  ["Sad Usernames", "/usernames/sad-instagram-usernames"],
  ["Self-Love Usernames", "/usernames/self-love-instagram-usernames"],
];

// DP — explicit hrefs matching live routes
const DP_LINKS: [string, string][] = [
  ["Aesthetic DP", "/dp/aesthetic-dp-for-instagram"],
  ["Best DP for Girls", "/dp/best-dp-for-instagram-for-girls"],
  ["Boys DP for Instagram", "/dp/instagram-dp-for-boys"],
  ["Couple DP", "/dp/couple-dp-for-instagram"],
  ["Cute DP", "/dp/instagram-cute-dp"],
  ["Hijab DP", "/dp/instagram-hijab-dp"],
  ["Love DP", "/dp/love-dp-for-instagram"],
  ["Sad DP", "/dp/sad-dp-for-instagram"],
];

// Explore & Info links replacing tool downloader links
const QUICK_LINKS: [string, string][] = [
  ["Creator Blog", "/blog"],
  ["About BiosStyle", "/about"],
  ["Contact Us", "/contact"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Service", "/terms-and-conditions"],
  ["Disclaimer", "/disclaimer"],
  ["Trending Bios", "/bios"],
];

const Footer: React.FC = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative pt-16 pb-10 border-t border-border bg-card/50 text-foreground"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-neon-gradient flex items-center justify-center">
                <div data-testid="logo-link" className="flex items-center gap-2 shrink-0 group">
                  <div className="relative w-8 h-8 rounded-xl bg-neon-gradient flex items-center justify-center shadow-[0_0_20px_rgba(255,79,216,0.5)] group-hover:scale-110 transition-transform">
                    <Image
                      src="/logo/transparent-logo.png"
                      alt="BiosStyle — Trending Instagram Bios & DP Logo"
                      width={32}
                      height={32}
                    />
                  </div>
                </div>
              </div>
              <span className="font-display font-extrabold text-xl text-foreground">
                Bios<span className="text-gradient-neon">Style</span>
              </span>
            </Link>

            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Trending Instagram bios, captions, usernames, fonts & DP — built for fast-scrolling
              Gen-Z creators.
            </p>
          </div>

          {/* Trending Bios */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-3">
              Trending Bios
            </h4>
            <ul className="space-y-2">
              {TRENDING_BIOS.map(([label, href]) => (
                <li key={`${href}-${label}`}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${slug(label)}`}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Captions */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-3">
              Popular Captions
            </h4>
            <ul className="space-y-2">
              {POPULAR_CAPTIONS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${slug(label)}`}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stylish Usernames */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-3">
              Stylish Usernames
            </h4>
            <ul className="space-y-2">
              {STYLISH_USERNAMES.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${slug(label)}`}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DP */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-3">
              DP Collection
            </h4>
            <ul className="space-y-2">
              {DP_LINKS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${slug(label)}`}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${slug(label)}`}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} biosstyle. All trademarks belong to their respective
            owners. Not affiliated with Instagram.
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/search" className="hover:text-foreground transition-colors">
              Search
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
