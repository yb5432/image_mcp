-- Create images table
CREATE TABLE IF NOT EXISTS images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user TEXT NOT NULL,
    type TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT
);

-- Seed data: animals
INSERT INTO images (user, type, url, description) VALUES ('admin', 'animal', 'https://images.unsplash.com/photo-1474511320723-9a56873867b5', 'A red fox in the wild');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'animal', 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f', 'Sea turtle swimming underwater');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'animal', 'https://images.unsplash.com/photo-1484406566174-2da7dd0d5e20', 'Golden retriever in a park');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'animal', 'https://images.unsplash.com/photo-1425082661507-6af0db74ab1c', 'Bald eagle soaring through sky');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'animal', 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46', 'Panda eating bamboo');

-- Seed data: landscape
INSERT INTO images (user, type, url, description) VALUES ('admin', 'landscape', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb', 'Yosemite valley at sunrise');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'landscape', 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05', 'Foggy forest path');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'landscape', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e', 'Sunlight filtering through trees');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'landscape', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e', 'Mountain lake reflection');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'landscape', 'https://images.unsplash.com/photo-1426604966848-d7adac402bff', 'Rolling green hills');

-- Seed data: food
INSERT INTO images (user, type, url, description) VALUES ('admin', 'food', 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445', 'Stack of pancakes with berries');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'food', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38', 'Margherita pizza fresh from oven');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'food', 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe', 'Colorful vegetable salad bowl');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'food', 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327', 'Gourmet burger with fries');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'food', 'https://images.unsplash.com/photo-1551024601-bec78aea704b', 'Chocolate donuts with sprinkles');

-- Seed data: architecture
INSERT INTO images (user, type, url, description) VALUES ('admin', 'architecture', 'https://images.unsplash.com/photo-1431576901776-e539bd916ba2', 'Modern glass skyscraper');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'architecture', 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8', 'Gothic cathedral interior');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'architecture', 'https://images.unsplash.com/photo-1486718448742-163732cd1544', 'Colorful building facades');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'architecture', 'https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a', 'Geometric staircase pattern');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'architecture', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742', 'Ancient Roman columns');

-- Seed data: people
INSERT INTO images (user, type, url, description) VALUES ('admin', 'people', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330', 'Woman smiling at camera');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'people', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d', 'Man with beard portrait');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'people', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac', 'Group of friends laughing');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'people', 'https://images.unsplash.com/photo-1517841905240-472988babdf9', 'Street fashion portrait');
INSERT INTO images (user, type, url, description) VALUES ('admin', 'people', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1', 'Professional headshot');
