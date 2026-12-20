export interface AccentStyle {
  bar: string;
  dot: string;
  glow: string;
}

export interface ResourceItem {
  id: number;
  title: string;
  url: string;
  description: string;
  icon?: string;
  resourceName: string;
  resourceCategory: string;
}

export interface CategoryNode {
  id: number;
  name: string;
  slug: string;
  accent?: AccentStyle;
  resources: ResourceItem[];
  children: CategoryNode[];
}

export interface SiteStats {
  categories: number;
  resources: number;
}

export interface SiteConfig {
  name: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  logo: string;
  footer: string;
}

export interface SiteData {
  site: SiteConfig;
  stats: SiteStats;
  tree: CategoryNode[];
}
