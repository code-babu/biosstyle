import dynamic from "next/dynamic";
import { pageMetadata, buildStyles } from "./data";
import type { Quote } from "@/data/quotes-in-hindi-for-instagram-bio";

const QuotesClient = dynamic(() => import("./BioPageClient"), { ssr: false });

export const metadata = {
    title: pageMetadata.title,
    description: pageMetadata.description,
    keywords: pageMetadata.keywords,
     alternates: {
        canonical: pageMetadata.canonical,
      },
};

export default function QuotesInHindiForInstagramBio() {
    return <QuotesClient />;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function QuoteCard({
    quote,
    copied,
    onCopy,
    styles: s,
}: {
    quote: Quote;
    copied: boolean;
    onCopy: () => void;
    styles: ReturnType<typeof buildStyles>;
}) {
    return (
        <article
            className="quote-card"
            style={s.quoteCard}
            itemScope
            itemType="https://schema.org/Quotation"
        >
            <span style={s.quoteMark} aria-hidden>"</span>
            <p style={s.quoteHindi} itemProp="text" lang="hi">
                {quote.hindi}
            </p>
            <p style={s.quoteEnglish}>{quote.english}</p>
            <div style={s.quoteFooter}>
                <span style={s.catBadge(quote.category)}>{quote.category}</span>
                <button
                    className="copy-btn"
                    style={s.copyBtn(copied)}
                    onClick={onCopy}
                    aria-label={`Copy quote: ${quote.hindi}`}
                >
                    {copied ? (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            Copy
                        </>
                    )}
                </button>
            </div>
        </article>
    );
}