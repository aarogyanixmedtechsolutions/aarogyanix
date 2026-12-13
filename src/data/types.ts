export type DepartmentId = "monitoring-diagnostics" | "nicu" | "ot" | "icu";

export interface Department {
  id: DepartmentId;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  highlights: string[];
  accentColor: string;
  groups: string[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  department: DepartmentId;
  category: string;
  series: string;
  tagline: string;
  image: string;
  featured?: boolean;
  sources: string[];
  keyMetrics: { label: string; value: string }[];
  specifications: Record<string, string>;
  certifications?: string[];
  discrepancies?: string[];
}
