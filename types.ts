export interface StrategyItem {
  title: string;
  description: string;
}

export interface StrategyCategory {
  id: string;
  title: string;
  subtitle: string;
  colorClass: string;
  iconName: 'Search' | 'Share2' | 'Award' | 'TrendingUp';
  items: StrategyItem[];
}

export interface ImprovementItem {
  title: string;
  description: string;
  iconName: 'UserCheck' | 'ShieldCheck' | 'Star' | 'Search' | 'Key' | 'BookOpen' | 'MessageCircle' | 'Headphones';
}

export interface RoadmapStep {
  month: string;
  phase: string;
  tasks: string[];
}