"use client";

import { useState } from "react";
import type { DPItem } from "@/data/dp-data";

interface MasonryGalleryProps {
    items: DPItem[];
    title: string;
    headingId?: string;
    galleryLabel?: string;
    countText?: React.ReactNode;
    onDownload: (url: string, label: string) => Promise<void>;
    containerClass?: string;
    sectionClass?: string;
}

export default function MasonryGallery({
    items,
    title,
    headingId = "dp-gallery-heading",
    galleryLabel = "DP image gallery",
    countText,
    onDownload,
    containerClass = "dp-container dp-gallery-section",
    sectionClass = "dp-page",
}: MasonryGalleryProps) {
    const [copied, setCopied] = useState<string | null>(null);

    const copyQuote = (quote: string, id: string) => {
        navigator.clipboard.writeText(quote);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <section
            className={containerClass}
            aria-labelledby={headingId}
        >
            <h2 id={headingId} className="dp-section-title">
                {title}
            </h2>

            {countText && (
                <p className="dp-filters__count" aria-live="polite">
                    {countText}
                </p>
            )}

            <div
                id="dp-gallery-grid"
                className="dp-masonry"
                role="list"
                aria-label={galleryLabel}
            >
                {items.map((dp) => (
                    <article
                        key={dp.id}
                        className="dp-card"
                        role="listitem"
                        aria-label={dp.label}
                    >
                        <div className={`dp-card__img-wrap ${dp.h}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={dp.url}
                                alt={dp.alt}
                                loading="lazy"
                                decoding="async"
                                className="dp-card__img"
                                width={600}
                                height={800}
                            />

                            {/* Quote overlay */}
                            {dp.quote && (
                                <div className="dp-card__quote-overlay" aria-hidden>
                                    <p className="dp-card__quote-text">"{dp.quote}"</p>
                                </div>
                            )}

                            {/* New badge */}
                            {dp.isNew && (
                                <span className="dp-card__new-badge" aria-label="New">
                                    NEW
                                </span>
                            )}

                            {/* Hover actions */}
                            <div
                                className="dp-card__actions"
                                role="group"
                                aria-label={`Actions for ${dp.label}`}
                            >
                                <button
                                    className="dp-card__btn dp-card__btn--download"
                                    onClick={() => onDownload(dp.url, dp.label)}
                                    aria-label={`Download ${dp.label} dp for instagram`}
                                    title="Download DP"
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden
                                    >
                                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    Download
                                </button>

                                {dp.quote && (
                                    <button
                                        className="dp-card__btn dp-card__btn--copy"
                                        onClick={() => copyQuote(dp.quote!, dp.id)}
                                        aria-label={`Copy quote: ${dp.quote}`}
                                        title="Copy quote"
                                    >
                                        {copied === dp.id ? "✓ Copied" : "Copy Quote"}
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="dp-card__footer">
                            <span className="dp-card__label">{dp.label}</span>
                            <span className="dp-card__keyword">{dp.keyword}</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
