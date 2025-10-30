/**
 * Main Fastify Server
 * Entry point cho backend application
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import 'dotenv/config';
import { testConnection } from './database/db';
import { ideasRoutes } from './routes/ideas';

// Khởi tạo Fastify server
const fastify = Fastify({
  logger: {
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
      },
    },
  },
});

// Cấu hình CORS
fastify.register(cors, {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
});

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };
});

// Register ideas routes
fastify.register(ideasRoutes, { prefix: '/api/ideas' });

// Root endpoint
fastify.get('/', async (request, reply) => {
  return {
    message: 'Content Multiplier API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      generateIdeas: 'POST /api/ideas/generate',
      getIdeas: 'GET /api/ideas',
      getProviders: 'GET /api/ideas/providers',
    },
  };
});

// Start server
async function start() {
  try {
    console.log('\n🚀 Starting Content Multiplier Backend...\n');

    // Test database connection
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.error('❌ Cannot start server: Database connection failed');
      console.error('💡 Make sure PostgreSQL is running and DATABASE_URL is correct');
      process.exit(1);
    }

    // Start listening
    const port = parseInt(process.env.PORT || '3001');
    const host = process.env.HOST || '0.0.0.0';

    await fastify.listen({ port, host });

    console.log('\n✅ Server is running!');
    console.log(`📍 URL: http://localhost:${port}`);
    console.log(`🏥 Health: http://localhost:${port}/health`);
    console.log(`🧠 Generate Ideas: POST http://localhost:${port}/api/ideas/generate`);
    console.log('\n💡 Press CTRL+C to stop\n');

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏳ Shutting down gracefully...');
  await fastify.close();
  console.log('✅ Server closed');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⏳ Shutting down gracefully...');
  await fastify.close();
  console.log('✅ Server closed');
  process.exit(0);
});

// Start the server
start();
