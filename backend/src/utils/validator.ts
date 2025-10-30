/**
 * JSON Schema validation sử dụng AJV
 * Validate response từ LLM có đúng format không
 */

import Ajv, { JSONSchemaType } from 'ajv';
import { LLMResponse, ContentIdea } from '../types';

const ajv = new Ajv();

// Schema cho 1 content idea
const contentIdeaSchema: JSONSchemaType<ContentIdea> = {
  type: 'object',
  properties: {
    title: { type: 'string', minLength: 1 },
    description: { type: 'string', minLength: 1 },
    rationale: { type: 'string', minLength: 1 },
  },
  required: ['title', 'description', 'rationale'],
  additionalProperties: false,
};

// Schema cho response từ LLM (mảng 10 ideas)
const llmResponseSchema: JSONSchemaType<LLMResponse> = {
  type: 'object',
  properties: {
    ideas: {
      type: 'array',
      items: contentIdeaSchema,
      minItems: 10,
      maxItems: 10,
    },
  },
  required: ['ideas'],
  additionalProperties: false,
};

// Compile validator
export const validateLLMResponse = ajv.compile(llmResponseSchema);

/**
 * Parse và validate JSON từ LLM response
 * Trả về object nếu hợp lệ, throw error nếu không
 */
export function parseAndValidate(jsonString: string): LLMResponse {
  // Loại bỏ markdown code blocks nếu có
  let cleaned = jsonString.trim();

  // Xử lý nếu LLM trả về trong ```json ... ```
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/```\n?/g, '');
  }

  cleaned = cleaned.trim();

  // Parse JSON
  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch (error) {
    throw new Error(`Invalid JSON: ${error}`);
  }

  // Validate schema
  const valid = validateLLMResponse(parsed);

  if (!valid) {
    const errors = validateLLMResponse.errors;
    throw new Error(`Schema validation failed: ${JSON.stringify(errors, null, 2)}`);
  }

  return parsed as LLMResponse;
}
