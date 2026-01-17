

export interface GitHubLanguage {
  name: string;
  percentage: number;
  color: string;
}

export interface GitHubAnalysisResult {
  repository: string;
  owner: string;
  name: string;
  description: string | null;
  languages: GitHubLanguage[];
  hasReadme: boolean;
  qualityScore: number;
  stars: number;
  forks: number;
  openIssues: number;
  lastUpdate: string;
  license: string | null;
  url: string;
  createdAt: string;
  analyzedAt: string;
}

export interface DocumentParseResult {
  valuation: number;
  marketSize: number;
  burnRate: number;
  fileName: string;
  fileSize: number;
  parsedAt: string;
  confidence: number;
  extractedText?: string;
}

export interface ExcelAnalysisResult {
  fileName: string;
  sheets: string[];
  totalRows: number;
  totalColumns: number;
  revenueData?: {
    month: string;
    revenue: number;
  }[];
  userData?: {
    month: string;
    users: number;
  }[];
  summary: string;
  analyzedAt: string;
}

export interface DataIngestionState {
  github: {
    isAnalyzing: boolean;
    result: GitHubAnalysisResult | null;
    error: string | null;
  };
  document: {
    isParsing: boolean;
    result: DocumentParseResult | null;
    error: string | null;
  };
  excel: {
    isProcessing: boolean;
    result: ExcelAnalysisResult | null;
    error: string | null;
  };
}

export interface AnalysisProgress {
  stage: string;
  progress: number;
  message: string;
}
