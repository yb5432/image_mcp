import { getDb, seedDb } from "./db.js";

const db = getDb();

// Force re-seed by clearing existing data
db.exec("DELETE FROM images");
seedDb(db);

console.log("Seed complete.");
db.close();
