"""Re-seed the database with sample data."""
from db import get_connection, seed_db

conn = get_connection()
conn.execute("DELETE FROM images")
conn.commit()
seed_db(conn)
conn.close()
print("Seed complete.")
