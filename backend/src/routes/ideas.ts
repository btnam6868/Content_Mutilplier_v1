/**
 * API Routes cho Ideas
 */

import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { IdeaGenerator } from '../services/idea-generator';
import { saveIdeas, getIdeasByFilter } from '../database/db';
import {
  GenerateIdeasRequest,
  GenerateIdeasResponse,
  ErrorResponse,
} from '../types';

// Khởi tạo idea generator (singleton)
const ideaGenerator = new IdeaGenerator();

export async function ideasRoutes(fastify: FastifyInstance) {
  /**
   * POST /api/ideas/generate
   * Generate 10 content ideas bằng AI
   */
  fastify.post<{
    Body: GenerateIdeasRequest;
    Reply: GenerateIdeasResponse | ErrorResponse;
  }>(
    '/generate',
    {
      schema: {
        body: {
          type: 'object',
          required: ['persona', 'industry'],
          properties: {
            persona: { type: 'string', minLength: 1 },
            industry: { type: 'string', minLength: 1 },
            model: { type: 'string' },
            temperature: { type: 'number', minimum: 0, maximum: 2 },
          },
        },
      },
    },
    async (request, reply) => {
      const { persona, industry, model, temperature } = request.body;

      // Sử dụng default values nếu không được provide
      const selectedModel = model || process.env.DEFAULT_MODEL || 'gpt-4o-mini';
      const selectedTemp = temperature ?? parseFloat(process.env.DEFAULT_TEMPERATURE || '0.7');

      try {
        console.log('\n=== NEW REQUEST ===');
        console.log(`Persona: ${persona}`);
        console.log(`Industry: ${industry}`);
        console.log(`Model: ${selectedModel}`);
        console.log(`Temperature: ${selectedTemp}`);

        // 1. Generate ideas từ AI (với retry logic)
        const ideas = await ideaGenerator.generateIdeas(
          persona,
          industry,
          selectedModel,
          selectedTemp
        );

        // 2. Lưu vào database
        const savedIdeas = await saveIdeas(ideas, persona, industry);

        // 3. Return response
        return reply.code(200).send({
          success: true,
          ideas: savedIdeas,
          message: `Successfully generated ${savedIdeas.length} ideas`,
        });

      } catch (error) {
        console.error('❌ Error generating ideas:', error);

        const errorMessage = error instanceof Error ? error.message : 'Unknown error';

        return reply.code(500).send({
          success: false,
          error: 'GENERATION_FAILED',
          message: errorMessage,
        });
      }
    }
  );

  /**
   * GET /api/ideas
   * Lấy ideas đã lưu (có thể filter theo persona/industry)
   */
  fastify.get<{
    Querystring: { persona?: string; industry?: string };
  }>('/api/ideas', async (request, reply) => {
    try {
      const { persona, industry } = request.query;

      const ideas = await getIdeasByFilter(persona, industry);

      return reply.code(200).send({
        success: true,
        ideas,
        count: ideas.length,
      });

    } catch (error) {
      console.error('❌ Error fetching ideas:', error);

      return reply.code(500).send({
        success: false,
        error: 'FETCH_FAILED',
        message: 'Failed to fetch ideas from database',
      });
    }
  });

  /**
   * GET /api/ideas/providers
   * Lấy danh sách AI providers có sẵn
   */
  fastify.get('/providers', async (request, reply) => {
    try {
      const providers = ideaGenerator.getAvailableProviders();

      return reply.code(200).send({
        success: true,
        providers,
        message: `${providers.length} provider(s) available`,
      });

    } catch (error) {
      console.error('❌ Error fetching providers:', error);

      return reply.code(500).send({
        success: false,
        error: 'PROVIDERS_FAILED',
        message: 'Failed to fetch available providers',
      });
    }
  });
}
