export interface Criterion {
  id: string;
  name: string;
  requiredValue: string;
  description: string;
  status: 'pending' | 'matched' | 'issue';
}

export interface ExtractedValue {
  criterionId: string;
  value: string;
  confidence: number;
  source: string;
  page?: number;
  snippet?: string;
}

export interface EvaluationResult {
  eligible: 'eligible' | 'not_eligible' | 'needs_review';
  confidence: number;
  explanation: string;
  mismatches: Array<{
    criterion: string;
    required: string;
    extracted: string;
  }>;
}

export interface AuditStep {
  id: string;
  title: string;
  timestamp: Date;
  status: 'complete' | 'current' | 'pending';
}
