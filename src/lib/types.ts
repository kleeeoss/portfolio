export type FlagshipId = 'lucid-ci' | 'ares' | 'leviathan' | 'syncnote';

export type TopSection =
  | 'overview'
  | 'systems'
  | 'architecture'
  | 'side-projects'
  | 'profile'
  | 'contact';

export interface BenchmarkRow {
  metric: string;
  value: string;
  methodology: string;
}

export interface FlagshipSystem {
  id: FlagshipId;
  index: string;
  name: string;
  subtitle: string;
  shortSummary: string;
  stripMetrics: [string, string, string];
  architectureSummary: string;
  designDecisions: string[];
  benchmarks: BenchmarkRow[];
  techStack: string[];
  githubUrl: string;
  deploymentScope: string;
}

export interface SideProject {
  id: string;
  name: string;
  category: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  highlight?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
}
