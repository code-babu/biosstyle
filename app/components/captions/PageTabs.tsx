"use client";

interface PageTabsProps {
    categories: Array<{
        id: string;
        emoji: string;
        title: string;
    }>;
    activeTab: string | "all" | null;
    onTabChange: (id: string | "all" | null) => void;
    accentColor?: string;
    showAllButton?: boolean;
}

export function PageTabs({
    categories,
    activeTab,
    onTabChange,
    accentColor = "#8b5cf6",
    showAllButton = true,
}: PageTabsProps) {
    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.45rem",
            overflowX: "auto",
            paddingBottom: "0.5rem",
            marginBottom: "1.5rem",
            scrollbarWidth: "none",
        }}>
            {showAllButton && (
                <button
                    onClick={() => onTabChange("all")}
                    style={{
                        background: activeTab === "all" ? `linear-gradient(135deg, ${accentColor}, rgba(255,79,216,0.7))` : "rgba(255,255,255,0.05)",
                        border: activeTab === "all" ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)",
                        borderRadius: "999px",
                        color: activeTab === null ? "#fff" : "#80809a",
                        cursor: "pointer",
                        fontSize: "0.79rem",
                        fontWeight: 600,
                        padding: "0.46rem 1.05rem",
                        whiteSpace: "nowrap",
                        transition: "all 0.18s",
                    }}
                >
                    All
                </button>
            )}
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onTabChange(activeTab === cat.id ? null : cat.id)}
                    style={{
                        background: activeTab === cat.id ? `linear-gradient(135deg, ${accentColor}, rgba(255,79,216,0.7))` : "rgba(255,255,255,0.05)",
                        border: activeTab === cat.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)",
                        borderRadius: "999px",
                        color: activeTab === cat.id ? "#fff" : "#80809a",
                        cursor: "pointer",
                        fontSize: "0.79rem",
                        fontWeight: 600,
                        padding: "0.46rem 1.05rem",
                        whiteSpace: "nowrap",
                        transition: "all 0.18s",
                    }}
                >
                    {cat.emoji} {cat.title}
                </button>
            ))}
        </div>
    );
}
