"use client";

import { FAQItem } from "@/components/captions/FAQItem";

interface PageFAQProps {
  faqs: Array<{
    q: string;
    a: string;
  }>;
  title?: string;
  subtitle?: string;
  defaultOpenIndex?: number;
}

export function PageFAQ({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Everything about these captions — answered.",
  defaultOpenIndex = 0,
}: PageFAQProps) {
  if (faqs.length === 0) return null;

  return (
    <section style={{ marginBottom: "4rem", maxWidth: "820px", margin: "0 auto 4rem", padding: "0 1.25rem" }}>
      <h2
        style={{
          fontFamily: "'Outfit', system-ui, sans-serif",
          fontSize: "1.8rem",
          fontWeight: 800,
          color: "#f0f0f8",
          margin: "0 0 0.5rem",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h2>
      <p style={{ color: "#70708a", fontSize: "0.88rem", margin: "0 0 1.5rem" }}>
        {subtitle}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        {faqs.map((faq, i) => (
          <FAQItem
            key={i}
            question={faq.q}
            answer={faq.a}
            defaultOpen={i === defaultOpenIndex}
          />
        ))}
      </div>
    </section>
  );
}
