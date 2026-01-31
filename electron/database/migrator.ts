import fs from 'fs';
import path from 'path';
import { Database } from 'better-sqlite3';
import { app } from 'electron';

export function runMigrations(db: Database) {
  console.log('[Migrations] Checking for pending migrations...');

  // 1. Create the tracking table if it doesn't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL UNIQUE,
      applied_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 2. Resolve the migrations directory path
  // In dev: ./electron/database/migrations
  // In prod: resources/app/electron/database/migrations (depends on build config)
  const isDev = process.env.NODE_ENV === 'development';
  
  let migrationsDir = path.join(__dirname, 'migrations');
  
  // Fallback for Dev environment if __dirname points to dist/electron/...
  if (isDev && !fs.existsSync(migrationsDir)) {
    migrationsDir = path.join(process.cwd(), 'electron', 'database', 'migrations');
  }

  if (!fs.existsSync(migrationsDir)) {
    console.warn(`[Migrations] Directory not found at: ${migrationsDir}`);
    return;
  }

  // 3. Get list of files and sorted them (001, 002, etc.)
  const files = fs.readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort();

  // 4. Get list of already applied migrations from DB
  const getAppliedQuery = db.prepare('SELECT filename FROM _migrations');
  const appliedRows = getAppliedQuery.all() as { filename: string }[];
  const appliedSet = new Set(appliedRows.map(r => r.filename));

  // 5. Run pending migrations in a Transaction
  const runTransaction = db.transaction(() => {
    for (const file of files) {
      if (!appliedSet.has(file)) {
        console.log(`[Migrations] Applying: ${file}`);
        
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf-8');

        // Run the SQL
        db.exec(sql);

        // Mark as applied
        db.prepare('INSERT INTO _migrations (filename) VALUES (?)').run(file);
      }
    }
  });

  try {
    runTransaction();
    console.log('[Migrations] Database is up to date.');
  } catch (error) {
    console.error('[Migrations] FAILED:', error);
    throw error; // Stop app startup if DB is corrupt
  }
}