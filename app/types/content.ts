export type AccentColor = "pink" | "purple" | "cyan" | "mixed" | "amber" | "emerald";

export type StatItem = {
  label: string;
  value: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type TipItem = {
  title: string;
  text: string;
  icon?: string;
};

export type RelatedPage = {
  title: string;
  href: string;
  emoji?: string;
  description?: string;
  badge?: string;
};

export type ContentItem = {
  id: string | number;
  text: string;
  tags?: string[];
  category?: string;
  vibe?: string;
  translation?: string;
  meaning?: string;
  author?: string;
  isOneWord?: boolean;
  isShort?: boolean;
  language?: "English" | "Hindi" | "Hinglish" | "Nepali" | string;
};

export type ContentCategory = {
  id: string;
  title: string;
  description?: string;
  emoji?: string;
  accent?: AccentColor;
  items: ContentItem[];
};

export type SeoIntroSection = {
  title?: string;
  badge?: string;
  paragraphs: string[];
};

export type ComparisonTableData = {
  badge?: string;
  title: string;
  subtitle?: string;
  columns: { key: string; label: string; align?: "left" | "center" | "right" }[];
  rows: Record<string, string>[];
};

export type FeaturedSnippetItem = {
  question: string;
  directAnswer: string;
  keyPoints?: string[];
};

export type ContextualSiloItem = {
  title: string;
  href: string;
  emoji: string;
  badge?: string;
  description: string;
  ctaText?: string;
};

export type ContextualSiloSection = {
  badge?: string;
  title: string;
  description?: string;
  items: ContextualSiloItem[];
};

export type CollectionPageData = {
  meta: {
    title: string;
    description: string;
    canonical: string;
    keywords?: string[];
    lastModified?: string;
    parentPage?: { name: string; url: string };
  };
  hero: {
    badge: string;
    titlePrimary: string;
    titleSecondary: string;
    subheading: string;
    stats: StatItem[];
  };
  categories: ContentCategory[];
  tips?: TipItem[];
  faqs: FaqItem[];
  relatedPages: RelatedPage[];
  siloTeaser?: ContextualSiloSection;
  seoIntro?: SeoIntroSection;
  comparisonTable?: ComparisonTableData;
  featuredSnippets?: FeaturedSnippetItem[];
  contentType?: "bio" | "caption" | "username";
  accentColor?: AccentColor;
};
