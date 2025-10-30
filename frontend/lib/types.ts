// Types cho frontend (giống backend)

export interface ContentIdea {
  title: string;
  description: string;
  rationale: string;
}

export interface SavedIdea extends ContentIdea {
  id: number;
  persona: string;
  industry: string;
  created_at: string;
}

export interface GenerateIdeasRequest {
  persona: string;
  industry: string;
  model?: string;
  temperature?: number;
}

export interface GenerateIdeasResponse {
  success: boolean;
  ideas: SavedIdea[];
  message?: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
}
