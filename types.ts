
export interface ReviewAnalysis {
  sentimentTrend: Array<{ date: string; score: number; count: number }>;
  topKeywords: Array<{ text: string; size: number; sentiment: 'positive' | 'negative' | 'neutral' }>;
  executiveSummary: {
    overview: string;
    actionableItems: Array<{
      title: string;
      description: string;
      priority: 'high' | 'medium' | 'low';
    }>;
  };
  rawStats: {
    totalReviews: number;
    averageScore: number;
    positivityRate: number;
  };
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  isThinking?: boolean;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
