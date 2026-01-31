import { app } from 'electron';
import path from 'path';
import fs from 'fs';
import Database from 'better-sqlite3';
import { runMigrations } from './migrator'; // Import the runner

let db: Database.Database | null = null;

export function initDatabase() {
  const userDataPath = app.getPath('userData');
  const dbPath = path.join(userDataPath, 'app.db'); // Generic app.db
  
  if (!fs.existsSync(userDataPath)) {
    fs.mkdirSync(userDataPath, { recursive: true });
  }

  try {
    db = new Database(dbPath, { verbose: console.log });
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');

    // --- RUN MIGRATIONS HERE ---
    runMigrations(db);
    
    // Seed Admin (Optional: You can move this to a migration file too using INSERT statements)
    // seedDefaultUser(db); 

    console.log('[DB] Database initialized successfully.');
    return db;
  } catch (error) {
    console.error('[DB] Failed to initialize:', error);
    throw error;
  }
}

export function getDb() {
  if (!db) throw new Error('Database not initialized.');
  return db;
}
