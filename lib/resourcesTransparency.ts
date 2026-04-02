/** Shapes match `resources_transparency_page.content` JSON and API responses. */

export type TransparencyMetricAccent =
  | "primary"
  | "secondary-blue"
  | "secondary-green"
  | "secondary-orange";

export interface TransparencyFinancialMetric {
  value: string;
  label: string;
  sublabel: string;
  accent: TransparencyMetricAccent;
}

export interface TransparencyRevenueSource {
  source: string;
  percentage: string;
  amount: string;
}

export interface TransparencyProgramSlice {
  program: string;
  percentage: string;
}

export interface TransparencyCertification {
  organization: string;
  rating: string;
  description: string;
}

export interface TransparencySectionLabels {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  eyebrow_km?: string | null;
  title_km?: string | null;
  subtitle_km?: string | null;
}

export interface TransparencyPageContent {
  hero_title: string;
  hero_subtitle: string;
  hero_title_km?: string | null;
  hero_subtitle_km?: string | null;
  annual_section: TransparencySectionLabels;
  financial_docs_section: TransparencySectionLabels;
  overview_section: TransparencySectionLabels;
  financial_metrics: TransparencyFinancialMetric[];
  revenue_heading: string;
  revenue_sources: TransparencyRevenueSource[];
  program_heading: string;
  program_allocation: TransparencyProgramSlice[];
  certifications_section: Pick<TransparencySectionLabels, "eyebrow" | "title" | "eyebrow_km" | "title_km">;
  certifications: TransparencyCertification[];
  paper_copy: {
    title: string;
    body: string;
    cta_label: string;
    cta_href: string;
    title_km?: string | null;
    body_km?: string | null;
    cta_label_km?: string | null;
  };
}

export interface AnnualReportRow {
  id: string;
  year: number;
  title: string;
  description: string;
  highlights: string[];
  pdf_url: string | null;
  pdf_size: string | null;
  online_url: string | null;
  display_order: number;
  title_km?: string | null;
  description_km?: string | null;
  highlights_km?: string[] | null;
}

export interface FinancialDocumentRow {
  id: string;
  title: string;
  description: string;
  date_label: string;
  doc_type: string;
  file_url: string | null;
  display_order: number;
  title_km?: string | null;
  description_km?: string | null;
}

/** Fallback when `resources_transparency_page` has no row (e.g. migration not applied). */
export const DEFAULT_TRANSPARENCY_PAGE: TransparencyPageContent = {
  hero_title: "Annual Reports & Transparency",
  hero_subtitle:
    "Complete transparency in our operations, finances, and impact. Download detailed reports and audited financial statements.",
  hero_title_km: null,
  hero_subtitle_km: null,
  annual_section: {
    eyebrow: "Annual Reports",
    title: "Our Impact, Year by Year",
    subtitle: "Comprehensive reports detailing our programs, finances, and outcomes.",
    eyebrow_km: "របាយការណ៍ប្រចាំឆ្នាំ",
    title_km: "ផលប៉ះពាល់របស់យើង ឆ្នាំជាប់ឆ្នាំ",
    subtitle_km:
      "របាយការណ៍លម្អិតអំពីកម្មវិធី ហិរញ្ញវត្ថុ និងលទ្ធផលរបស់យើង។",
  },
  financial_docs_section: {
    eyebrow: "Financial Documents",
    title: "Financial Transparency",
    subtitle: "Audited financial statements, tax returns, and third-party audit reports.",
    eyebrow_km: "ឯកសារហិរញ្ញវត្ថុ",
    title_km: "តម្លាភាពហិរញ្ញវត្ថុ",
    subtitle_km:
      "របាយការណ៍ហិរញ្ញវត្ថុដែលបានសរសើរ ទម្រង់ពន្ធប្រចាំឆ្នាំ និងរបាយការណ៍សរសើរពីភាគីទីបី។",
  },
  overview_section: {
    eyebrow: "By the Numbers",
    title: "Financial Overview 2025",
  },
  financial_metrics: [
    { value: "$25M", label: "Total Revenue", sublabel: "15% increase from 2024", accent: "primary" },
    { value: "$23.75M", label: "Program Expenses", sublabel: "95% of total expenses", accent: "secondary-blue" },
    { value: "$1.25M", label: "Admin Costs", sublabel: "5% of total expenses", accent: "secondary-green" },
    { value: "$8M", label: "Net Assets", sublabel: "Strong financial position", accent: "secondary-orange" },
  ],
  revenue_heading: "Revenue Sources 2025",
  revenue_sources: [
    { source: "Individual Donations", percentage: "42%", amount: "$10.5M" },
    { source: "Corporate Partnerships", percentage: "28%", amount: "$7M" },
    { source: "Foundation Grants", percentage: "20%", amount: "$5M" },
    { source: "Institutional Funding", percentage: "10%", amount: "$2.5M" },
  ],
  program_heading: "Program Allocation 2025",
  program_allocation: [
    { program: "Education", percentage: "28%" },
    { program: "Healthcare", percentage: "25%" },
    { program: "Water & Sanitation", percentage: "18%" },
    { program: "Economic Development", percentage: "15%" },
    { program: "Emergency Relief", percentage: "10%" },
    { program: "Environment", percentage: "4%" },
  ],
  certifications_section: {
    eyebrow: "Certifications",
    title: "Third-Party Ratings & Recognition",
  },
  certifications: [
    {
      organization: "Charity Navigator",
      rating: "4-Star Rating",
      description: "Highest rating for financial health and accountability",
    },
    {
      organization: "GuideStar",
      rating: "Platinum Seal",
      description: "Recognized for transparency and impact reporting",
    },
    {
      organization: "BBB Wise Giving Alliance",
      rating: "Accredited",
      description: "Meets all 20 standards for charity accountability",
    },
    {
      organization: "Global NGO Transparency",
      rating: "Top 10 Ranking",
      description: "Ranked among most transparent organizations globally",
    },
  ],
  paper_copy: {
    title: "Request Paper Copies",
    body: "Need a printed copy of our annual report or financial statements? We're happy to mail them to you free of charge.",
    cta_label: "Request Paper Copy",
    cta_href: "/contact",
  },
};

export function metricAccentClasses(accent: TransparencyMetricAccent): {
  card: string;
  value: string;
} {
  switch (accent) {
    case "secondary-blue":
      return {
        card: "from-secondary-blue/5 to-secondary-blue/10 border-secondary-blue/20",
        value: "text-secondary-blue",
      };
    case "secondary-green":
      return {
        card: "from-secondary-green/5 to-secondary-green/10 border-secondary-green/20",
        value: "text-secondary-green",
      };
    case "secondary-orange":
      return {
        card: "from-secondary-orange/5 to-secondary-orange/10 border-secondary-orange/20",
        value: "text-secondary-orange",
      };
    case "primary":
    default:
      return {
        card: "from-primary/5 to-primary/10 border-primary/20",
        value: "text-primary",
      };
  }
}
