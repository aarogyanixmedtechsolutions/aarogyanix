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

export interface ProductFeature {
  title: string;
  detail: string;
}

export interface ProductModelSpec {
  model: string;
  specifications: Record<string, string>;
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
  keyMetrics: { label: string; value: string }[];
  features?: ProductFeature[];
  specifications: Record<string, string>;
  modelSpecs?: ProductModelSpec[];
  certifications?: string[];
  discrepancies?: string[];
}
