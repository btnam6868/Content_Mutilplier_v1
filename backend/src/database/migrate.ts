// Script để chạy database migration
import { readFileSync } from 'fs';
import { join } from 'path';
import { pool } from './db';

async function runMigration() {
  console.log('🚀 Running database migration...');

  try {
    // Đọc schema SQL
    const schemaPath = join(__dirname, 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf-8');

    // Chạy schema
    await pool.query(schema);

    console.log('✅ Migration completed successfully!');
    console.log('✅ Table "ideas" created with indexes');

  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Chạy migration
runMigration();
