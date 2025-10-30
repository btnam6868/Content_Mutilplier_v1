/**
 * API Client để gọi backend
 */

import {
  GenerateIdeasRequest,
  GenerateIdeasResponse,
  ErrorResponse,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

/**
 * Generate ideas từ backend API
 */
export async function generateIdeas(
  request: GenerateIdeasRequest
): Promise<GenerateIdeasResponse> {
  const response = await fetch(`${API_URL}/api/ideas/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error: ErrorResponse = await response.json();
    throw new Error(error.message || 'Failed to generate ideas');
  }

  const data: GenerateIdeasResponse = await response.json();
  return data;
}

/**
 * Lấy danh sách providers có sẵn
 */
export async function getAvailableProviders(): Promise<string[]> {
  try {
    const response = await fetch(`${API_URL}/api/ideas/providers`);

    if (!response.ok) {
      throw new Error('Failed to fetch providers');
    }

    const data = await response.json();
    return data.providers || [];
  } catch (error) {
    console.error('Error fetching providers:', error);
    return [];
  }
}

/**
 * Health check
 */
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
}
