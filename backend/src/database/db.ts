// Database connection và queries
import { Pool } from 'pg';
import { SavedIdea, ContentIdea } from '../types';

// Tạo connection pool đến PostgreSQL
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test connection
export async function testConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✅ Database connected successfully');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// Lưu nhiều ý tưởng vào database
export async function saveIdeas(
  ideas: ContentIdea[],
  persona: string,
  industry: string
): Promise<SavedIdea[]> {
  const client = await pool.connect();

  try {
    const savedIdeas: SavedIdea[] = [];

    for (const idea of ideas) {
      const result = await client.query<SavedIdea>(
        `INSERT INTO ideas (persona, industry, title, description, rationale)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [persona, industry, idea.title, idea.description, idea.rationale]
      );

      savedIdeas.push(result.rows[0]);
    }

    console.log(`✅ Saved ${savedIdeas.length} ideas to database`);
    return savedIdeas;

  } catch (error) {
    console.error('❌ Error saving ideas:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Lấy tất cả ý tưởng (cho testing)
export async function getAllIdeas(): Promise<SavedIdea[]> {
  const result = await pool.query<SavedIdea>(
    'SELECT * FROM ideas ORDER BY created_at DESC LIMIT 100'
  );
  return result.rows;
}

// Lấy ý tưởng theo persona và industry
export async function getIdeasByFilter(
  persona?: string,
  industry?: string
): Promise<SavedIdea[]> {
  let query = 'SELECT * FROM ideas WHERE 1=1';
  const params: string[] = [];

  if (persona) {
    params.push(persona);
    query += ` AND persona = $${params.length}`;
  }

  if (industry) {
    params.push(industry);
    query += ` AND industry = $${params.length}`;
  }

  query += ' ORDER BY created_at DESC LIMIT 50';

  const result = await pool.query<SavedIdea>(query, params);
  return result.rows;
}
