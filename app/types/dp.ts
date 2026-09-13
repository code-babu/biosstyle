import type {
  AccentColor,
  FaqItem,
  RelatedPage,
  StatItem,
  ComparisonTableData,
  FeaturedSnippetItem,
  ContextualSiloSection,
} from "./content";

export interface DPImageItem {
  id: string;
  url: string;
  label: string;
  alt: string;
  keyword: string;
  category?: string[];
  aspectRatio?: "square" | "portrait" | "tall";
  isNew?: boolean;
  isTrending?: boolean;
  quote?: string;
}

export interface DPGalleryCategory {
  id: string;
  label: string;
  emoji?: string;
  count?: number;
}

export interface DPGalleryPageData {
  meta: {
    title: string;
    description: string;
    keywords?: string[];
    canonical: string;
    lastModified?: string;
  };
  hero: {
    badge: string;
    titlePrimary: string;
    titleSecondary: string;
    subheading: string;
    stats: StatItem[];
  };
  categories?: DPGalleryCategory[];
  images: DPImageItem[];
  tips?: {
    icon: string;
    title: string;
    text: string;
  }[];
  comparisonTable?: ComparisonTableData;
  featuredSnippets?: FeaturedSnippetItem[];
  faqs: FaqItem[];
  relatedPages?: RelatedPage[];
  siloTeaser?: ContextualSiloSection;
  seoIntro: {
    title: string;
    paragraphs: string[];
  };
  accentColor?: AccentColor;
}
