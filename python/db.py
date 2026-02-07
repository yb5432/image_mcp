import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "images.db")
SEED_PATH = os.path.join(BASE_DIR, "..", "seed.sql")


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("""
        CREATE TABLE IF NOT EXISTS images (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user TEXT NOT NULL,
            type TEXT NOT NULL,
            url TEXT NOT NULL,
            description TEXT
        )
    """)
    conn.commit()
    return conn


def seed_db(conn: sqlite3.Connection) -> None:
    cursor = conn.execute("SELECT COUNT(*) as cnt FROM images")
    count = cursor.fetchone()[0]
    if count == 0 and os.path.exists(SEED_PATH):
        with open(SEED_PATH, "r", encoding="utf-8") as f:
            sql = f.read()
        conn.executescript(sql)
        print("Database seeded successfully.")


def get_random_image_by_type(conn: sqlite3.Connection, image_type: str) -> dict | None:
    cursor = conn.execute(
        "SELECT * FROM images WHERE type = ? ORDER BY RANDOM() LIMIT 1",
        (image_type,),
    )
    row = cursor.fetchone()
    if row is None:
        return None
    return {
        "id": row["id"],
        "user": row["user"],
        "type": row["type"],
        "url": row["url"],
        "description": row["description"],
    }


def get_available_types(conn: sqlite3.Connection) -> list[str]:
    cursor = conn.execute("SELECT DISTINCT type FROM images ORDER BY type")
    return [row["type"] for row in cursor.fetchall()]


def add_image(
    conn: sqlite3.Connection,
    user: str,
    image_type: str,
    url: str,
    description: str | None,
) -> int:
    cursor = conn.execute(
        "INSERT INTO images (user, type, url, description) VALUES (?, ?, ?, ?)",
        (user, image_type, url, description),
    )
    conn.commit()
    return cursor.lastrowid  # type: ignore
