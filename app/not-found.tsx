import Link from "next/link";
import { Sparkles, Image as ImageIcon, MessageSquare, Wrench, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  const hubs = [
    {
      title: "Instagram Bios",
      description: "1,000+ attitude, aesthetic, cute & stylish bios ready to copy.",
      href: "/bios",
      icon: Sparkles,
      color: "from-pink-500/20 to-purple-500/20 text-pink-400 border-pink-500/30",
    },
    {
      title: "Instagram Captions",
      description: "Trending captions for selfies, couples, girls, reels & photo dumps.",
      href: "/captions",
      icon: MessageSquare,
      color: "from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30",
    },
    {
      title: "Aesthetic DP Gallery",
      description: "Download 1080p HD profile pictures, avatars & matching couple DPs.",
      href: "/dp",
      icon: ImageIcon,
      color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
    },
    {
      title: "Free Instagram Tools",
      description: "Download reels, stories, video clips & extract MP3 audio in HD.",
      href: "/tools",
      icon: Wrench,
      color: "from-amber-500/20 to-pink-500/20 text-amber-400 border-amber-500/30",
    },
  ];

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
            404 Error
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            Page Not Found
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-md mx-auto">
            The link you followed may be broken, or the page has been moved. Explore our most
            popular collections below:
          </p>
        </div>

        {/* Category Quick Hubs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <Link
                key={hub.href}
                href={hub.href}
                className={`p-4 rounded-2xl bg-zinc-900/60 border ${hub.color} hover:bg-zinc-800/80 transition-all duration-200 group flex items-start gap-3.5`}
              >
                <div className="p-2.5 rounded-xl bg-zinc-800/80 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-100 group-hover:text-white flex items-center gap-1">
                    {hub.title}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{hub.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Back Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-medium text-sm hover:opacity-95 transition-opacity shadow-lg shadow-fuchsia-500/20"
          >
            <Home className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800/80 text-zinc-300 hover:text-white border border-zinc-700 font-medium text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Search BiosStyle
          </Link>
        </div>
      </div>
    </main>
  );
}
