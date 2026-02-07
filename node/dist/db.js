import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, "..", "images.db");
const SEED_PATH = path.resolve(__dirname, "..", "..", "seed.sql");
export function getDb() {
    const db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    // Create table if not exists
    db.exec(`
    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user TEXT NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      description TEXT
    )
  `);
    return db;
}
export function seedDb(db) {
    const count = db.prepare("SELECT COUNT(*) as cnt FROM images").get();
    if (count.cnt === 0 && fs.existsSync(SEED_PATH)) {
        const sql = fs.readFileSync(SEED_PATH, "utf-8");
        db.exec(sql);
        console.log("Database seeded successfully.");
    }
}
export function getRandomImageByType(db, type) {
    return db
        .prepare("SELECT * FROM images WHERE type = ? ORDER BY RANDOM() LIMIT 1")
        .get(type);
}
export function getAvailableTypes(db) {
    const rows = db
        .prepare("SELECT DISTINCT type FROM images ORDER BY type")
        .all();
    return rows.map((r) => r.type);
}
export function addImage(db, user, type, url, description) {
    const result = db
        .prepare("INSERT INTO images (user, type, url, description) VALUES (?, ?, ?, ?)")
        .run(user, type, url, description);
    return Number(result.lastInsertRowid);
}
