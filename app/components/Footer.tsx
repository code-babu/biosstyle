import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaGithub,
} from "react-icons/fa"

import { FOOTER_LINKS } from "@/data/content"

const slug = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

type FooterLinks = Record<string, string[]>

const socialIcons = [
  { Icon: FaInstagram, label: "Instagram" },
  { Icon: FaTwitter, label: "Twitter" },
  { Icon: FaYoutube, label: "YouTube" },
  { Icon: FaGithub, label: "GitHub" },
]

const Footer: React.FC = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative pt-16 pb-10 border-t border-white/5 bg-[#070707]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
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

            <div className="mt-5 flex items-center gap-2">
              {socialIcons.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  data-testid={`social-${label.toLowerCase()}`}
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center hover:border-fuchsia-500/40 hover:text-fuchsia-300 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS as FooterLinks).map(
            ([title, items]) => (
              <div key={title}>
                <h4 className="font-display font-semibold text-sm text-white mb-3">
                  {title}
                </h4>

                <ul className="space-y-2">
                  {items.map((it: string) => (
                    <li key={it}>
                      <Link
                        href={`/category/${slug(it)}`}
                        data-testid={`footer-link-${slug(it)}`}
                        className="text-xs text-zinc-400 hover:text-fuchsia-300 transition-colors"
                      >
                        {it}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} biosstyle. All trademarks
            belong to their respective owners. Not affiliated with
            Instagram.
          </p>

          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Terms
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer