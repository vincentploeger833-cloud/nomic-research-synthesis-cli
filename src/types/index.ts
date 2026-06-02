/**
 * Core type definitions for Research Synthesis CLI
 */

// Dataset types
export interface Dissertation {
  id: string;
  title: string;
  author: string;
  year: number;
  abstract: string;
  keywords: string[];
  content: string;
  url?: string;
  embedding?: number[];
}

export interface Translation {
  id: string;
  source_lang: string;
  target_lang: string;
  source_text: string;
  target_text: string;
  domain: string;
  embedding?: number[];
}

export interface ResearchEvent {
  id: string;
  title: string;
  date: Date;
  description: string;
  tags: string[];
  relatedThreads: string[];
}

// Context and threading
export interface ResearchThread {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  status: 'active' | 'paused' | 'completed';
  variables: Variable[];
  sources: Reference[];
  notes: string[];
  connections: ThreadConnection[];
}

export interface Variable {
  id: string;
  name: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  relatedConcepts: string[];
  observations: string[];
}

export interface Reference {
  sourceType: 'dissertation' | 'translation' | 'event' | 'custom';
  sourceId: string;
  title: string;
  relevance: number; // 0-100
  quote?: string;
  notes: string;
}

export interface ThreadConnection {
  targetThreadId: string;
  connectionType: 'related' | 'supports' | 'contradicts' | 'expands';
  description: string;
}

// Search and analysis
export interface SearchQuery {
  text: string;
  datasets: ('dissertations' | 'translations' | 'events')[];
  filters?: SearchFilters;
  limit?: number;
}

export interface SearchFilters {
  yearRange?: [number, number];
  keywords?: string[];
  authors?: string[];
  tags?: string[];
}

export interface SearchResult {
  resultType: 'dissertation' | 'translation' | 'event';
  item: Dissertation | Translation | ResearchEvent;
  relevanceScore: number;
  matchedFields: string[];
}

export interface AnalysisResult {
  threadId: string;
  patterns: Pattern[];
  connections: Relationship[];
  synthesis: string;
  variables: Variable[];
  confidence: number;
}

export interface Pattern {
  description: string;
  frequency: number;
  examples: string[];
  relevance: number;
}

export interface Relationship {
  source: string;
  target: string;
  type: 'related' | 'causal' | 'correlative' | 'oppositional';
  strength: number; // 0-100
  evidence: string[];
}

// Session management
export interface SessionState {
  id: string;
  createdAt: Date;
  lastModified: Date;
  activeThreads: string[];
  recentSearches: SearchQuery[];
  context: Map<string, any>;
}

// Report generation
export interface SynthesisReport {
  id: string;
  title: string;
  createdAt: Date;
  threadIds: string[];
  sections: ReportSection[];
  summary: string;
  keyFindings: string[];
  recommendations: string[];
  variables: Variable[];
}

export interface ReportSection {
  title: string;
  content: string;
  subsections: ReportSection[];
  references: Reference[];
  visualizations?: string[];
}

// Command types
export interface Command {
  name: string;
  description: string;
  aliases: string[];
  execute(args: string[]): Promise<void>;
  help(): string;
}

export interface MenuOption {
  name: string;
  description: string;
  category: string;
  action: string;
}

// API response types
export interface NomicEmbeddingResponse {
  embeddings: number[][];
  model: string;
}

export interface NomicSearchResponse {
  results: {
    id: string;
    score: number;
  }[];
}

// Error types
export class ResearchSynthesisError extends Error {
  constructor(
    message: string,
    public code: string,
    public context?: any
  ) {
    super(message);
    this.name = 'ResearchSynthesisError';
  }
}