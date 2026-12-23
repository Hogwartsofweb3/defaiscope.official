export type ResearchCategory =
  | "Market Theses"
  | "Deep Dives"
  | "Scope Decks"
  | "AI & Compute"
  | "On-Chain / Tokenomics"
  | "Emerging Markets / Africa";

export interface ResearchArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ResearchCategory;
  tags: string[];
  keyTakeaways: string[];
  readTimeMinutes: number;
  authorName: string;
  authorHandle: string;
  publishedAt: string;
  featured: boolean;
  content: string;
}

export interface ScopeDeck {
  id: string;
  slug: string;
  title: string;
  protocolName: string;
  summary: string;
  isRedactedPreview: boolean;
  pdfUrl?: string;
  publishedAt: string;
}

export interface PartnerLeadPayload {
  protocolName: string;
  websiteUrl: string;
  sector: string;
  deliverable:
    | "Standalone Full Scope Deck"
    | "Monthly Research & Account Ops Retainer"
    | "Co-Sponsored Research Bounty + X Space"
    | "Emerging Markets Data Brief";
  timeline: string;
  contactName: string;
  contactEmail: string;
  telegramHandle?: string;
  notes?: string;
}
