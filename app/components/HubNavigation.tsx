

import Link from "next/link";

type HubLink = {
    label: string;
    href: string;
    description: string;
    emoji: string;
    color: string; // for gradient accent
};

const hubLinks: HubLink[] = [
    {
        label: "Instagram Bios",
        href: "/bios/",
        description: "Unique bios for girls, boys, attitude, and more",
        emoji: "📝",
        color: "#ff4fd8",
    },
    {
        label: "Instagram Captions",
        href: "/captions/",
        description: "Aesthetic, self-love, and attitude captions",
        emoji: "✍️",
        color: "#06b6d4",
    },
    {
        label: "Instagram Usernames",
        href: "/usernames/",
        description: "Cool handles and unique username ideas",
        emoji: "👤",
        color: "#8b5cf6",
    },
    {
        label: "Instagram DPs",
        href: "/dp/",
        description: "Profile pictures for every mood and style",
        emoji: "📸",
        color: "#ff4fd8",
    },
];

export function HubNavigationFooter() {
    return (
        <section className="bg-gradient-to-b from-white/0 to-white/3 border-t border-white/7 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {hubLinks.map((hub) => (
                        <Link
                            key={hub.href}
                            href={hub.href}
                            className="group flex flex-col p-4 rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15 transition-all duration-200"
                        >
                            <span className="text-2xl mb-2">{hub.emoji}</span>
                            <h3 className="font-semibold text-white text-sm group-hover:text-white/90 transition-colors">
                                {hub.label}
                            </h3>
                            <p className="text-xs text-white/50 leading-relaxed mt-1">{hub.description}</p>
                            <span className="text-xs font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: hub.color }}>
                                Explore →
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

/**
 * Compact Hub Navigation (for header or sidebar)
 * Use this in navigation bars or sidebars for quick access
 */
export function HubNavigationCompact() {
    return (
        <nav aria-label="Main content hubs" className="flex flex-wrap gap-2">
            {hubLinks.map((hub) => (
                <Link
                    key={hub.href}
                    href={hub.href}
                    className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 backdrop-blur-sm"
                >
                    {hub.emoji} {hub.label}
                </Link>
            ))}
        </nav>
    );
}

/**
 * Minimal Hub Links (for footers or sidebars)
 * Just links, no descriptions
 */
export function HubLinksMinimal() {
    return (
        <div className="flex flex-wrap gap-4 text-sm">
            {hubLinks.map((hub) => (
                <Link
                    key={hub.href}
                    href={hub.href}
                    className="text-white/60 hover:text-white transition-colors font-medium"
                >
                    {hub.label}
                </Link>
            ))}
        </div>
    );
}
