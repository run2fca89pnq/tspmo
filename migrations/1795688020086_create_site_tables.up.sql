-- Migration: create_site_tables
-- Created: 2026-11-26T10:13:40.087Z

-- Write your migration SQL here
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE desserts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id)
);
