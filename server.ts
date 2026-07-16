import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Ensure local fallback directories exist
const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const dbPath = path.join(dataDir, "db.json");

// Helper to read local database
function readDB() {
  try {
    if (!fs.existsSync(dbPath)) {
      return { products: [], orders: [], categories: [], settings: {} };
    }
    const data = fs.readFileSync(dbPath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database:", error);
    return { products: [], orders: [], categories: [], settings: {} };
  }
}

// Helper to write local database
function writeDB(data: any) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing database:", error);
  }
}

// Serve uploaded files locally
app.use("/uploads", express.static(uploadsDir));
app.use(express.static(path.join(process.cwd(), "public")));

// Supabase Client Setup (Lazy Initialization)
let supabaseInstance: any = null;
let isSupabaseConfigured = false;

function getSupabaseClient() {
  if (supabaseInstance) return supabaseInstance;

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey && supabaseUrl !== "https://your-project.supabase.co" && supabaseKey !== "your-anon-key") {
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseKey, {
        auth: {
          persistSession: false
        }
      });
      isSupabaseConfigured = true;
      console.log("[glasses.exe Server] Supabase client initialized successfully.");
      
      // Attempt background setup once initialized
      initSupabaseStorage();
      seedSupabaseIfNeeded();
    } catch (err) {
      console.error("[glasses.exe Server] Error creating Supabase client:", err);
    }
  } else {
    isSupabaseConfigured = false;
    console.warn("[glasses.exe Server] SUPABASE_URL and SUPABASE_ANON_KEY are not configured. Falling back to local db.json database.");
  }
  return supabaseInstance;
}

// Initialize Supabase Storage Buckets
async function initSupabaseStorage() {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured || !supabase) return;

  try {
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    if (listError) {
      console.warn("[glasses.exe Server] Error listing buckets:", listError.message);
      return;
    }

    const hasProductsBucket = buckets?.some((b: any) => b.name === "products");
    if (!hasProductsBucket) {
      console.log("[glasses.exe Server] Attempting to create 'products' bucket in Supabase storage...");
      const { error: createError } = await supabase.storage.createBucket("products", {
        public: true,
      });
      if (createError) {
        console.warn(
          "[glasses.exe Server] Could not auto-create 'products' bucket (possibly lack of permissions). Please ensure it is created manually in the Supabase console with public read access.",
          createError.message
        );
      } else {
        console.log("[glasses.exe Server] 'products' bucket created successfully with public permissions.");
      }
    }
  } catch (err: any) {
    console.warn("[glasses.exe Server] Background storage bucket check exception:", err.message);
  }
}

// Seed initial category and settings records into Supabase if empty
async function seedSupabaseIfNeeded() {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured || !supabase) return;

  try {
    // 1. Seed Categories
    const { data: catData, error: catError } = await supabase.from("categories").select("id");
    if (!catError && (!catData || catData.length === 0)) {
      console.log("[glasses.exe Server] Seeding initial categories into Supabase...");
      const initialCategories = [
        { id: "cat_classic", name: "Classic" },
        { id: "cat_luxury", name: "Luxury" },
        { id: "cat_blue_light", name: "Blue Light" },
        { id: "cat_sunglasses", name: "Sunglasses" },
        { id: "cat_new_arrival", name: "New Arrival" },
        { id: "cat_best_seller", name: "Best Seller" }
      ];
      await supabase.from("categories").insert(initialCategories);
    }

    // 2. Seed Settings
    const { data: setRes, error: setErr } = await supabase
      .from("settings")
      .select("id")
      .eq("id", "global")
      .maybeSingle();

    if (!setErr && !setRes) {
      console.log("[glasses.exe Server] Seeding initial brand settings into Supabase...");
      const defaultSettings = {
        id: "global",
        storeName: "glasses.exe",
        logo: "glasses.exe",
        whatsappNumber1: "0657537383",
        whatsappNumber2: "0644434782",
        instagramLink: "https://instagram.com/glasses.exe",
        tiktokLink: "https://tiktok.com/@glasses.exe",
        facebookLink: "https://facebook.com/glasses.exe",
        contactEmail: "tahasalhi220@gmail.com",
        storeAddress: "",
        footerText: "© 2026 glasses.exe. All rights reserved. Premium eyewear engineered for modern vision."
      };
      await supabase.from("settings").insert([defaultSettings]);
    }
  } catch (err: any) {
    console.warn("[glasses.exe Server] Background database seeding exception:", err.message);
  }
}

// Authentication Middleware
function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader === "Bearer glasses_token_2026" || req.query.token === "glasses_token_2026") {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized access" });
  }
}

// Ensure first lazy initialization on boot if credentials exist
getSupabaseClient();

// API Routes

// 1. Admin Login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const userStr = typeof username === "string" ? username.trim().toLowerCase() : "";
  const passStr = typeof password === "string" ? password.trim().toLowerCase() : "";

  if (userStr === "glasses.exemadfk" && passStr === "1234567890taha") {
    res.json({ token: "glasses_token_2026" });
  } else {
    res.status(401).json({ error: "Invalid username or password" });
  }
});

// 2. Products - GET all
app.get("/api/products", async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("createdAt", { ascending: false });
      if (error) throw error;
      res.json(data || []);
    } catch (err: any) {
      console.error("Supabase error fetching products:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    res.json(db.products || []);
  }
});

// GET by ID
app.get("/api/products/:id", async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", req.params.id)
        .single();
      if (error) {
        if (error.code === "PGRST116") {
          return res.status(404).json({ error: "Product not found" });
        }
        throw error;
      }
      res.json(data);
    } catch (err: any) {
      console.error("Supabase error fetching product:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const product = db.products.find((p: any) => p.id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  }
});

// Create product (Admin)
app.post("/api/products", requireAuth, async (req, res) => {
  const newProduct = req.body;
  
  // Enforce automatic pricing if not provided
  if (!newProduct.originalPrice) newProduct.originalPrice = 250;
  if (!newProduct.salePrice) newProduct.salePrice = 120;
  if (!newProduct.discount) {
    const orig = newProduct.originalPrice;
    const sale = newProduct.salePrice;
    newProduct.discount = orig > 0 ? Math.round(((orig - sale) / orig) * 100) : 52;
  }
  
  const id = `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const product = {
    id,
    colors: newProduct.colors || ["Classic Black"],
    sizes: newProduct.sizes || ["Standard"],
    images: newProduct.images || [],
    name: newProduct.name,
    description: newProduct.description,
    category: newProduct.category || "Classic",
    stock: newProduct.stock !== undefined ? newProduct.stock : 10,
    originalPrice: newProduct.originalPrice,
    salePrice: newProduct.salePrice,
    discount: newProduct.discount,
    isActive: newProduct.isActive !== undefined ? newProduct.isActive : true,
    isFeatured: newProduct.isFeatured !== undefined ? newProduct.isFeatured : false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .insert([product])
        .select()
        .single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (err: any) {
      console.error("Supabase error creating product:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    db.products.push(product);
    writeDB(db);
    res.status(201).json(product);
  }
});

// Edit product (Admin)
app.put("/api/products/:id", requireAuth, async (req, res) => {
  const updatedData = {
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .update(updatedData)
        .eq("id", req.params.id)
        .select()
        .single();
      if (error) throw error;
      res.json(data);
    } catch (err: any) {
      console.error("Supabase error updating product:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const index = db.products.findIndex((p: any) => p.id === req.params.id);
    if (index !== -1) {
      const updated = {
        ...db.products[index],
        ...req.body,
        updatedAt: new Date().toISOString()
      };
      db.products[index] = updated;
      writeDB(db);
      res.json(updated);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  }
});

// Duplicate product (Admin)
app.post("/api/products/duplicate/:id", requireAuth, async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: product, error: fetchErr } = await supabase
        .from("products")
        .select("*")
        .eq("id", req.params.id)
        .single();
      
      if (fetchErr || !product) {
        return res.status(404).json({ error: "Product to duplicate not found" });
      }

      const id = `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const duplicated = {
        ...product,
        id,
        name: `${product.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const { data: inserted, error: insertErr } = await supabase
        .from("products")
        .insert([duplicated])
        .select()
        .single();
      
      if (insertErr) throw insertErr;
      res.status(201).json(inserted);
    } catch (err: any) {
      console.error("Supabase error duplicating product:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const product = db.products.find((p: any) => p.id === req.params.id);
    if (product) {
      const id = `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const duplicated = {
        ...product,
        id,
        name: `${product.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.products.push(duplicated);
      writeDB(db);
      res.status(201).json(duplicated);
    } else {
      res.status(404).json({ error: "Product to duplicate not found" });
    }
  }
});

// Delete product (Admin)
app.delete("/api/products/:id", requireAuth, async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", req.params.id);
      if (error) throw error;
      res.json({ success: true });
    } catch (err: any) {
      console.error("Supabase error deleting product:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const filtered = db.products.filter((p: any) => p.id !== req.params.id);
    if (filtered.length !== db.products.length) {
      db.products = filtered;
      writeDB(db);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  }
});

// 3. Categories - GET all
app.get("/api/categories", async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true });
      if (error) throw error;
      res.json(data || []);
    } catch (err: any) {
      console.error("Supabase error fetching categories:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    res.json(db.categories || []);
  }
});

// Create category (Admin)
app.post("/api/categories", requireAuth, async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Category name is required" });
  }
  const id = `cat_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const category = { id, name };

  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("categories")
        .insert([category])
        .select()
        .single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (err: any) {
      console.error("Supabase error creating category:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    db.categories.push(category);
    writeDB(db);
    res.status(201).json(category);
  }
});

// Delete category (Admin)
app.delete("/api/categories/:id", requireAuth, async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", req.params.id);
      if (error) throw error;
      res.json({ success: true });
    } catch (err: any) {
      console.error("Supabase error deleting category:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const filtered = db.categories.filter((c: any) => c.id !== req.params.id);
    if (filtered.length !== db.categories.length) {
      db.categories = filtered;
      writeDB(db);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Category not found" });
    }
  }
});

// 4. Settings - GET all
app.get("/api/settings", async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .eq("id", "global")
        .single();
      
      if (error) {
        if (error.code === "PGRST116") {
          const defaultSettings = { id: "global" };
          const { data: inserted, error: insertErr } = await supabase
            .from("settings")
            .insert([defaultSettings])
            .select()
            .single();
          if (insertErr) throw insertErr;
          return res.json(inserted);
        }
        throw error;
      }
      res.json(data);
    } catch (err: any) {
      console.error("Supabase error fetching settings:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    res.json(db.settings || {});
  }
});

// Update Settings (Admin)
app.put("/api/settings", requireAuth, async (req, res) => {
  const payload = req.body;

  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("settings")
        .upsert({ id: "global", ...payload })
        .select()
        .single();
      if (error) throw error;
      res.json(data);
    } catch (err: any) {
      console.error("Supabase error updating settings:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    db.settings = {
      ...db.settings,
      ...payload
    };
    writeDB(db);
    res.json(db.settings);
  }
});

// 5. Orders - Create (Public)
app.post("/api/orders", async (req, res) => {
  const newOrder = req.body;
  const id = `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const order = {
    id,
    status: "Pending",
    createdAt: new Date().toISOString(),
    ...newOrder
  };

  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      // Decrement stock in Supabase first
      if (order.productId) {
        const { data: pData, error: pError } = await supabase
          .from("products")
          .select("stock")
          .eq("id", order.productId)
          .single();
        
        if (!pError && pData) {
          const newStock = Math.max(0, (pData.stock || 0) - (order.quantity || 1));
          await supabase
            .from("products")
            .update({ stock: newStock, updatedAt: new Date().toISOString() })
            .eq("id", order.productId);
        }
      }

      const { data, error } = await supabase
        .from("orders")
        .insert([order])
        .select()
        .single();
      
      if (error) throw error;
      res.status(201).json(order); // Return consistent format
    } catch (err: any) {
      console.error("Supabase error creating order:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const productIndex = db.products.findIndex((p: any) => p.id === order.productId);
    if (productIndex !== -1) {
      const p = db.products[productIndex];
      p.stock = Math.max(0, p.stock - (order.quantity || 1));
      p.updatedAt = new Date().toISOString();
    }

    db.orders.push(order);
    writeDB(db);
    res.status(201).json(order);
  }
});

// GET all orders (Admin)
app.get("/api/orders", requireAuth, async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("createdAt", { ascending: false });
      if (error) throw error;
      res.json(data || []);
    } catch (err: any) {
      console.error("Supabase error fetching orders:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    res.json(db.orders || []);
  }
});

// Update Order Status / Details (Admin / WhatsApp completions)
app.put("/api/orders/:id/status", requireAuth, async (req, res) => {
  const { status, selectedWhatsAppNumber } = req.body;

  const updatePayload: any = {};
  if (status !== undefined) updatePayload.status = status;
  if (selectedWhatsAppNumber !== undefined) updatePayload.selectedWhatsAppNumber = selectedWhatsAppNumber;

  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("orders")
        .update(updatePayload)
        .eq("id", req.params.id)
        .select()
        .single();
      if (error) throw error;
      res.json(data);
    } catch (err: any) {
      console.error("Supabase error updating order status:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const index = db.orders.findIndex((o: any) => o.id === req.params.id);
    if (index !== -1) {
      if (status !== undefined) db.orders[index].status = status;
      if (selectedWhatsAppNumber !== undefined) db.orders[index].selectedWhatsAppNumber = selectedWhatsAppNumber;
      writeDB(db);
      res.json(db.orders[index]);
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  }
});

// 6. Stats - GET (Admin)
app.get("/api/stats", requireAuth, async (req, res) => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured && supabase) {
    try {
      const [pRes, oRes] = await Promise.all([
        supabase.from("products").select("stock,createdAt"),
        supabase.from("orders").select("id")
      ]);

      if (pRes.error) throw pRes.error;
      if (oRes.error) throw oRes.error;

      const products = pRes.data || [];
      const orders = oRes.data || [];

      const totalProducts = products.length;
      const totalOrders = orders.length;
      const productsInStock = products.filter((p: any) => p.stock > 0).length;
      const outOfStock = products.filter((p: any) => p.stock === 0).length;

      const twoWeeksAgo = new Date();
      twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
      const newestProductsCount = products.filter((p: any) => {
        return new Date(p.createdAt) >= twoWeeksAgo;
      }).length;

      res.json({
        totalProducts,
        totalOrders,
        productsInStock,
        outOfStock,
        newestProductsCount
      });
    } catch (err: any) {
      console.error("Supabase error fetching stats:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    const db = readDB();
    const products = db.products || [];
    const orders = db.orders || [];

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const productsInStock = products.filter((p: any) => p.stock > 0).length;
    const outOfStock = products.filter((p: any) => p.stock === 0).length;

    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    const newestProductsCount = products.filter((p: any) => {
      return new Date(p.createdAt) >= twoWeeksAgo;
    }).length;

    res.json({
      totalProducts,
      totalOrders,
      productsInStock,
      outOfStock,
      newestProductsCount
    });
  }
});

// 7. Base64 Upload (Admin) -> Uploads to Supabase Storage if configured
app.post("/api/upload", requireAuth, async (req, res) => {
  const { name, data } = req.body;
  if (!name || !data) {
    return res.status(400).json({ error: "Missing name or data payload" });
  }
  try {
    const base64Data = data.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    const ext = path.extname(name) || ".jpg";
    const filename = `upload_${Date.now()}_${Math.random().toString(36).substring(2, 7)}${ext}`;

    let contentType = "image/jpeg";
    if (ext.toLowerCase() === ".png") contentType = "image/png";
    else if (ext.toLowerCase() === ".webp") contentType = "image/webp";
    else if (ext.toLowerCase() === ".gif") contentType = "image/gif";

    const supabase = getSupabaseClient();
    if (isSupabaseConfigured && supabase) {
      // Upload to Supabase Storage bucket
      const { data: uploadResult, error: uploadErr } = await supabase.storage
        .from("products")
        .upload(filename, buffer, {
          contentType,
          upsert: true
        });
      
      if (uploadErr) {
        console.error("Supabase storage upload failed:", uploadErr);
        throw uploadErr;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("products")
        .getPublicUrl(filename);
      
      res.json({ url: publicUrl });
    } else {
      // Fallback local write
      const filepath = path.join(uploadsDir, filename);
      fs.writeFileSync(filepath, buffer);
      res.json({ url: `/uploads/${filename}` });
    }
  } catch (err: any) {
    console.error("Upload handler error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET Supabase Configuration
app.get("/api/supabase-config", (req, res) => {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
  res.json({
    supabaseUrl,
    supabaseAnonKey,
  });
});

// Vite Setup for Development / Production Fallback
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[glasses.exe Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
