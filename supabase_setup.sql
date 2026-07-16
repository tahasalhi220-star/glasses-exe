-- GLASSES.EXE SUPABASE PROVISIONING SCRIPT
-- Copy and execute this script inside your Supabase SQL Editor to provision all tables.

-- 1. Create Products Table
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  stock INTEGER DEFAULT 0,
  "originalPrice" NUMERIC DEFAULT 250,
  "salePrice" NUMERIC DEFAULT 120,
  discount NUMERIC DEFAULT 52,
  colors JSONB DEFAULT '[]'::jsonb,
  sizes JSONB DEFAULT '[]'::jsonb,
  images JSONB DEFAULT '[]'::jsonb,
  "isActive" BOOLEAN DEFAULT true,
  "isFeatured" BOOLEAN DEFAULT false,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable row-level security (optional, can be kept disabled or open for simplicity)
ALTER TABLE products DISABLE ROW LEVEL SECURITY;

-- 2. Create Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  status TEXT DEFAULT 'Pending',
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "customerName" TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  quantity INTEGER DEFAULT 1,
  notes TEXT,
  "productId" TEXT REFERENCES products(id) ON DELETE SET NULL,
  "productName" TEXT,
  "totalPrice" NUMERIC,
  "selectedWhatsAppNumber" TEXT
);

ALTER TABLE orders DISABLE ROW LEVEL SECURITY;

-- 3. Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

ALTER TABLE categories DISABLE ROW LEVEL SECURITY;

-- 4. Create Settings Table
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  "storeName" TEXT DEFAULT 'glasses.exe',
  logo TEXT DEFAULT 'glasses.exe',
  "whatsappNumber1" TEXT DEFAULT '0657537383',
  "whatsappNumber2" TEXT DEFAULT '0644434782',
  "instagramLink" TEXT DEFAULT 'https://instagram.com/glasses.exe',
  "tiktokLink" TEXT DEFAULT 'https://tiktok.com/@glasses.exe',
  "facebookLink" TEXT DEFAULT 'https://facebook.com/glasses.exe',
  "contactEmail" TEXT DEFAULT 'tahasalhi220@gmail.com',
  "storeAddress" TEXT DEFAULT '',
  "footerText" TEXT DEFAULT '© 2026 glasses.exe. All rights reserved. Premium eyewear engineered for modern vision.'
);

ALTER TABLE settings DISABLE ROW LEVEL SECURITY;

-- Insert initial global settings row
INSERT INTO settings (id) VALUES ('global') ON CONFLICT (id) DO NOTHING;

-- Seed default category nodes
INSERT INTO categories (id, name) VALUES
  ('cat_classic', 'Classic'),
  ('cat_luxury', 'Luxury'),
  ('cat_blue_light', 'Blue Light'),
  ('cat_sunglasses', 'Sunglasses'),
  ('cat_new_arrival', 'New Arrival'),
  ('cat_best_seller', 'Best Seller')
ON CONFLICT (id) DO NOTHING;
