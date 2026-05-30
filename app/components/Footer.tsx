import * as React from "react"
import Link from "next/link"
import Image from "next/image"

const slug = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

// Each entry: [label, explicit href] — explicit href avoids slug mismatches
const TRENDING_BIOS: [string, string][] = [
  ["Instagram Bio for Girls", "/bios/instagram-bio-for-girls/"],
  ["Instagram Bio for Boys", "/bios/instagram-bio-for-boys/"],
  ["Attitude Bio for Boys", "/bios/instagram-bio-for-boys-attitude/"],
  ["Attitude Bio for Girls", "/bios/instagram-bio-for-girls-attitude/"],
  ["Swag Attitude Bio for Girls", "/bios/swag-attitude-bio-for-instagram-for-girl/"],
  ["Instagram Bio Shayari Hindi", "/bios/instagram-bio-shayari-hindi/"],
  ["Quotes in Hindi for Instagram Bio", "/bios/quotes-in-hindi-for-instagram-bio/"],
  ["Sad Bio in Hindi", "/bios/sad-bio-instagram-in-hindi/"],
  ["Nepali Bio for Instagram", "/bios/nepali-bio-for-instagram/"],
  ["Instagram Stylish Bio", "/bios/instagram-stylish-bio/"],
]

// Other sections — hrefs kept as-is (not in scope for this update)
const OTHER_SECTIONS: Record<string, string[]> = {
  "Popular Captions": [
    "Instagram Captions",
    "Aesthetic Captions For Instagram",
    "Self Love Captions For Instagram",
    "Saree Captions For Instagram",
    "Captions For Instagram For Girls",
    "Best Friend Captions",
  ],
  "Stylish Usernames": [
    "Instagram Usernames",
    "Unique Instagram Username",
    "Instagram Usernames For Girls",
    "Instagram Usernames For Boys",
    "Stylish Instagram Names",
    "Aesthetic Instagram Usernames",
  ],
  "DP": [
    "Instagram DP For Girls",
    "Couple DP For Instagram",
    "Aesthetic DP For Instagram",
    "Black DP",
    "Anime DP",
  ],
}

const Footer: React.FC = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative pt-16 pb-10 border-t border-white/5 bg-[#070707]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-neon-gradient flex items-center justify-center">
                <div
                  data-testid="logo-link"
                  className="flex items-center gap-2 shrink-0 group"
                >
                  <div className="relative w-8 h-8 rounded-xl bg-neon-gradient flex items-center justify-center shadow-[0_0_20px_rgba(255,79,216,0.5)] group-hover:scale-110 transition-transform">
                    <Image src="/logo/transparent-logo.png" alt="BiosStyle Logo" width={32} height={32} />
                  </div>
                </div>
              </div>
              <span className="font-display font-extrabold text-xl">
                Bios<span className="text-gradient-neon">Style</span>
              </span>
            </Link>

            <p className="mt-4 text-sm text-zinc-400 max-w-xs">
              Trending Instagram bios, captions, usernames, fonts & DP
              — built for fast-scrolling Gen-Z creators.
            </p>
          </div>

          {/* Trending Bios — explicit hrefs matching live routes */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display font-semibold text-sm text-white mb-3">
              Trending Bios
            </h4>
            <ul className="space-y-2">
              {TRENDING_BIOS.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-testid={`footer-link-${href.replace(/\//g, "").replace("bios", "")}`}
                    className="text-xs text-zinc-400 hover:text-fuchsia-300 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other sections */}
          {Object.entries(OTHER_SECTIONS).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-sm text-white mb-3">
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map((it) => (
                  <li key={it}>
                    <Link
                      href={`/${slug(title.toLowerCase().split(" ")[0])}/${slug(it)}/`}
                      data-testid={`footer-link-${slug(it)}`}
                      className="text-xs text-zinc-400 hover:text-fuchsia-300 transition-colors"
                    >
                      {it}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} biosstyle. All trademarks
            belong to their respective owners. Not affiliated with
            Instagram.
          </p>

          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer