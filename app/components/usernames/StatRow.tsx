import { tokens } from "./token";
import { makeGradText } from "./PageWrapper";



export interface Stat { n: string; l: string }
export default function StatRow({ stats, grad }: { stats: Stat[]; grad: string }) {
    return (
        <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
            {stats.map(({ n, l }) => (
                <div key={l} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: tokens.displayFont, fontSize: "1.55rem", fontWeight: 900, ...makeGradText(grad) }}>{n}</div>
                    <div style={{ color: tokens.dimText, fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.04em" }}>{l}</div>
                </div>
            ))}
        </div>
    );
}