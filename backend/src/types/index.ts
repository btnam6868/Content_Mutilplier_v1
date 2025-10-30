// Types cho toàn bộ backend

// Các AI provider được hỗ trợ
export type AIProvider = 'openai' | 'anthropic' | 'gemini' | 'deepseek';

// Request body cho endpoint generate ideas
export interface GenerateIdeasRequest {
  persona: string;
  industry: string;
  model?: string;
  temperature?: number;
  provider?: AIProvider;
}

// Schema cho 1 ý tưởng content
export interface ContentIdea {
  title: string;
  description: string;
  rationale: string;
}

// Response từ LLM (mảng 10 ý tưởng)
export interface LLMResponse {
  ideas: ContentIdea[];
}

// Ý tưởng đã lưu vào database
export interface SavedIdea extends ContentIdea {
  id: number;
  persona: string;
  industry: string;
  created_at: Date;
}

// Config cho LLM Client
export interface LLMConfig {
  model: string;
  temperature: number;
  maxTokens?: number;
}

// Response từ API endpoint
export interface GenerateIdeasResponse {
  success: boolean;
  ideas: SavedIdea[];
  message?: string;
}

// Error response
export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
}
