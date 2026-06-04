import {tokens} from "./token";
export interface TabItem { id: string; label: string; emoji: string }
export default function CategoryTabs({ tabs, active, onSelect, grad }: { tabs: TabItem[]; active: string; onSelect: (id: string) => void; grad: string }) {
    return (
        <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto", paddingBottom: "0.5rem", marginBottom: "1.4rem", scrollbarWidth: "none" }}>
            {tabs.map((tab) => (
                <button key={tab.id} onClick={() => onSelect(tab.id)}
                    style={{
                        background: active === tab.id ? grad : "rgba(255,255,255,0.05)",
                        border: active === tab.id ? "1px solid transparent" : "1px solid rgba(255,255,255,0.09)",
                        borderRadius: "999px",
                        color: active === tab.id ? "#fff" : "#80809a",
                        cursor: "pointer", fontSize: "0.79rem", fontWeight: 600,
                        padding: "0.46rem 1.05rem", whiteSpace: "nowrap",
                        transition: "all 0.18s", fontFamily: tokens.bodyFont,
                    }}>
                    {tab.emoji} {tab.label}
                </button>
            ))}
        </div>
    );
}