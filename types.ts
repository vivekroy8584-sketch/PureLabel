
export interface IngredientInsight {
  category: string;
  title: string;
  explanation: string;
  impact: 'positive' | 'negative' | 'neutral' | 'caution';
}

export interface TradeOff {
  benefit: string;
  cost: string;
}

export interface Uncertainty {
  item: string;
  reason: string;
  suggestion: string;
}

export interface SimpleTranslation {
  original: string;
  simpleName: string;
  purpose: string;
}

export interface AnalysisResult {
  productName: string;
  verdict: string;
  summary: string;
  insights: IngredientInsight[];
  tradeoffs: TradeOff[];
  uncertainties: Uncertainty[];
  translations: SimpleTranslation[];
}

export type AppState = 'idle' | 'analyzing' | 'result' | 'error';
