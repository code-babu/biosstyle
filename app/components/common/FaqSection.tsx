"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import type { FaqItem, AccentColor } from "@/types/content";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  faqs: FaqItem[];
  title?: string;
  subtitle?: string;
  accent?: AccentColor;
  className?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about copying and using these ideas.",
  accent = "pink",
  className,
}) => {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className={cn("py-12 max-w-4xl mx-auto px-4", className)}>
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold text-fuchsia-300 mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>FAQ</span>
        </div>
        <h2
          id="faq-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2"
        >
          {title}
        </h2>
        {subtitle && <p className="text-sm text-zinc-400 max-w-lg mx-auto">{subtitle}</p>}
      </div>

      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`faq-${index}`}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 backdrop-blur-md transition-colors hover:border-white/20 data-[state=open]:border-fuchsia-500/30 data-[state=open]:bg-white/[0.05]"
          >
            <AccordionTrigger className="text-left font-display font-semibold text-base text-zinc-200 hover:text-white py-4 hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-zinc-400 leading-relaxed pb-4 pt-1">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
