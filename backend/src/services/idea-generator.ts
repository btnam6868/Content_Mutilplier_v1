/**
 * Idea Generator Service
 * Tích hợp LLMClient với validation và retry logic
 */

import { LLMClient } from './llm-client';
import { parseAndValidate } from '../utils/validator';
import { retryWithBackoff } from '../utils/retry';
import { ContentIdea } from '../types';

export class IdeaGenerator {
  private llmClient: LLMClient;

  constructor() {
    this.llmClient = new LLMClient();
  }

  /**
   * Generate prompt template từ persona và industry
   */
  private createPrompt(persona: string, industry: string): string {
    return `Generate 10 content ideas for a ${persona} in ${industry}. Format as JSON array with fields: title, description, rationale.

The response must be a valid JSON object with this exact structure:
{
  "ideas": [
    {
      "title": "Title of the content idea",
      "description": "Detailed description of what the content should cover",
      "rationale": "Why this idea would resonate with the target persona"
    }
  ]
}

Requirements:
- Generate exactly 10 ideas
- Each idea must have title, description, and rationale
- Make ideas specific and actionable for ${persona} in ${industry}
- Return ONLY the JSON object, no other text

JSON Response:`;
  }

  /**
   * Generate ideas với retry logic
   */
  async generateIdeas(
    persona: string,
    industry: string,
    model: string,
    temperature: number
  ): Promise<ContentIdea[]> {
    console.log(`🚀 Generating ideas for ${persona} in ${industry}`);

    const prompt = this.createPrompt(persona, industry);

    // Wrap generation + validation trong retry logic
    const result = await retryWithBackoff(async () => {
      // 1. Gọi LLM
      const rawResponse = await this.llmClient.generateCompletion(
        prompt,
        model,
        temperature
      );

      console.log('📝 Raw LLM response received');

      // 2. Parse và validate JSON
      const validated = parseAndValidate(rawResponse);

      console.log(`✅ Validation successful: ${validated.ideas.length} ideas`);

      return validated.ideas;
    }, 3, 1000); // Max 3 retries, 1s base delay

    return result;
  }

  /**
   * Lấy danh sách providers có sẵn
   */
  getAvailableProviders() {
    return this.llmClient.getAvailableProviders();
  }
}
