import * as React from "react"
import { useMemo, useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  RefreshCw,
  Copy,
  Shuffle,
  Check,
} from "lucide-react"
import { toast } from "sonner"
import {
  USERNAMES,
  USERNAME_CATEGORIES,
} from "@/data/content"

type Username = {
  name: string
  category: string
}

const shuffle = (arr: Username[]): Username[] => {
  const a = [...arr]

  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
  }

  return a
}

const StylishUsernames: React.FC = () => {
  const [cat, setCat] = useState<string>("all")
  const [seed, setSeed] = useState<number>(0)
  const [copied, setCopied] = useState<string | null>(null)
  const [list, setList] = useState<Username[]>([])
  const [isHydrated, setIsHydrated] = useState<boolean>(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated) return

    const filtered =
      cat === "all"
        ? USERNAMES
        : USERNAMES.filter((u: Username) => u.category === cat)

    setList(shuffle(filtered).slice(0, 12))
  }, [cat, seed, isHydrated])

  const copy = async (name: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(name)
      setCopied(name)
      toast.success(`Username ${name} copied`)

      setTimeout(() => setCopied(null), 1200)
    } catch {
      toast.error("Could not copy")
    }
  }

  return (
    <section
      data-testid="stylish-usernames"
      className="relative py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
              Unique IDs
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
              Stylish{" "}
              <span className="text-gradient-neon">
                Instagram Usernames
              </span>
            </h2>

            <p className="mt-3 text-sm text-zinc-400 max-w-xl">
              Aesthetic Instagram usernames, anime IDs, attitude tags
              and stylish Instagram names — grab one before it's taken.
            </p>
          </div>

          <button
            data-testid="username-randomize"
            onClick={() => setSeed((s) => s + 1)}
            className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neon-gradient text-white text-sm font-semibold shadow-[0_0_20px_rgba(255,79,216,0.35)] hover:scale-[1.03] transition-transform"
          >
            <Shuffle className="w-4 h-4" />
            Randomize
          </button>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {USERNAME_CATEGORIES.map((k: string) => (
            <button
              key={k}
              data-testid={`username-cat-${k}`}
              onClick={() => setCat(k)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${cat === k
                  ? "bg-white text-black border-white"
                  : "glass text-zinc-300 hover:border-fuchsia-500/30"
                }`}
            >
              {k}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {list.map((u: Username, i: number) => (
            <motion.button
              key={`${u.name}-${seed}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: i * 0.03,
              }}
              data-testid={`username-card-${i}`}
              onClick={() => copy(u.name)}
              className="group text-left rounded-xl glass p-4 hover:border-fuchsia-500/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-zinc-100 truncate">
                  @{u.name}
                </span>

                {copied === u.name ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-zinc-500 group-hover:text-fuchsia-400 transition-colors" />
                )}
              </div>

              <div className="mt-2 text-[10px] uppercase tracking-wider text-zinc-500">
                {u.category}
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
          <RefreshCw className="w-3 h-3" />
          <span>
            Tap any username to copy. Refresh for a fresh batch of
            unique Instagram usernames.
          </span>
        </div>
      </div>
    </section>
  )
}

export default StylishUsernames