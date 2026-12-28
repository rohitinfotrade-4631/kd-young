import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  Category,
  Enquiry,
  GalleryItem,
  MenuItem,
  Offer,
  Order,
  Review,
  SiteSettings,
} from "./types";

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), "kdyoung-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "kdyoung.db");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SqliteDb = any;
let dbInstance: SqliteDb | null = null;

export function getDb(): SqliteDb {
  if (dbInstance) return dbInstance;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  initSchema(db);
  seedDatabase(db);
  dbInstance = db;
  return db;
}

function initSchema(db: SqliteDb) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT DEFAULT '',
      price REAL NOT NULL,
      sizes_json TEXT DEFAULT '[]',
      dietary TEXT DEFAULT 'veg',
      image_url TEXT NOT NULL,
      badge TEXT DEFAULT '',
      is_featured INTEGER DEFAULT 0,
      is_bestseller INTEGER DEFAULT 0,
      is_available INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      description TEXT DEFAULT '',
      offer_price REAL NOT NULL,
      original_price REAL NOT NULL,
      image_url TEXT NOT NULL,
      badge TEXT DEFAULT '',
      expires_at TEXT DEFAULT '',
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      media_type TEXT DEFAULT 'image',
      media_url TEXT NOT NULL,
      thumbnail_url TEXT DEFAULT '',
      is_featured INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      rating INTEGER DEFAULT 5,
      relative_date TEXT DEFAULT '',
      comment TEXT NOT NULL,
      order_type TEXT DEFAULT '',
      price_per_person TEXT DEFAULT '',
      food_score INTEGER DEFAULT 5,
      service_score INTEGER DEFAULT 5,
      atmosphere_score INTEGER DEFAULT 5,
      source_url TEXT DEFAULT '',
      is_visible INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_code TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      order_type TEXT NOT NULL,
      delivery_address TEXT DEFAULT '',
      instructions TEXT DEFAULT '',
      items_json TEXT NOT NULL,
      total_amount REAL NOT NULL,
      order_channel TEXT DEFAULT 'online',
      status TEXT DEFAULT 'pending',
      payment_status TEXT DEFAULT 'unpaid',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      status TEXT DEFAULT 'new',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function seedDatabase(db: SqliteDb) {
  const existingSettings = db
    .prepare("SELECT COUNT(*) as cnt FROM site_settings")
    .get() as { cnt: number };

  if (existingSettings.cnt === 0) {
    const defaultSettings: SiteSettings = {
      business_name: "KD YOUNG CAFE & RESTAURANT",
      tagline: "Nihal Singh Wala's Premier Dining & Cafe Destination",
      hero_headline: "Good Food. Great Moments. Unforgettable Experiences.",
      hero_subheadline:
        "Discover delicious food, refreshing drinks and a welcoming atmosphere at KD Young Cafe & Restaurant.",
      hero_media_url: "/images/real/interior-seating.jpg",
      hero_media_type: "image",
      welcome_title: "A Warm Culinary Haven in Nihal Singh Wala",
      welcome_description:
        "Step into KD Young Cafe & Restaurant — where warm golden-yellow booth seating, handcrafted wooden partitions, and vibrant geometric art meet freshly prepared burgers, artisan pizzas, tandoori specials, barista coffee, and celebration cakes.",
      address:
        "H7QM+8GG, Guru Gobind Colony, Nihal Singh Wala, Punjab 142055, India",
      phone: "+91 98885 72828",
      whatsapp_number: "919888572828",
      opening_hours: "9:30 AM – 9:30 PM (Daily)",
      google_maps_url: "https://maps.app.goo.gl/aWNUiCgGoi8pZp7i7?g_st=iw",
      rating: "4.9",
      review_count: "86",
      instagram_url: "https://www.instagram.com/",
      facebook_url: "https://www.facebook.com/",
      seo_title:
        "KD YOUNG CAFE & RESTAURANT | Best Cafe & Restaurant in Nihal Singh Wala, Punjab",
      seo_description:
        "Visit KD Young Cafe & Restaurant in Guru Gobind Colony, Nihal Singh Wala, Punjab. Enjoy freshly made burgers, pizzas, shakes, cakes, tandoori chaap & gym lover meals. Rated 4.9★ on Google.",
      primary_color: "#064B32",
      accent_color: "#E9A900",
    };

    const insertSetting = db.prepare(
      "INSERT INTO site_settings (key, value) VALUES (?, ?)"
    );
    for (const [k, v] of Object.entries(defaultSettings)) {
      insertSetting.run(k, String(v));
    }
  }

  const existingCats = db
    .prepare("SELECT COUNT(*) as cnt FROM categories")
    .get() as { cnt: number };

  if (existingCats.cnt === 0) {
    const categories = [
      {
        slug: "burgers",
        name: "Burgers",
        description: "Crafted veg, paneer, chicken & loaded cheese burgers.",
        sort_order: 1,
      },
      {
        slug: "pizza",
        name: "Pizza",
        description: "Stone-baked veg, paneer, chicken, tandoori & Italian pizzas.",
        sort_order: 2,
      },
      {
        slug: "sandwiches-wraps",
        name: "Sandwiches & Wraps",
        description: "Freshly grilled sandwiches and stuffed tortillas.",
        sort_order: 3,
      },
      {
        slug: "fried-chicken",
        name: "Fried Chicken & Chicken Specials",
        description: "Crispy fried chicken, strips, nuggets, popcorn & wings.",
        sort_order: 4,
      },
      {
        slug: "pasta-garlic-bread",
        name: "Pasta & Garlic Bread",
        description: "Rich creamy, red, and mix-sauce pastas with warm garlic bread.",
        sort_order: 5,
      },
      {
        slug: "chaap-tandoori",
        name: "Chaap & Tandoori",
        description: "Smoky tandoori chaap, malai cream chaap & tikka specialties.",
        sort_order: 6,
      },
      {
        slug: "main-course-dinner",
        name: "Main Course & Dinner",
        description: "Freshly baked naan, stuffed naan & hearty dinner plates.",
        sort_order: 7,
      },
      {
        slug: "snacks-fries",
        name: "Snacks & Fries",
        description: "Crispy plain, masala, cheesy & loaded fries.",
        sort_order: 8,
      },
      {
        slug: "beverages",
        name: "Beverages",
        description: "Espresso, cappuccino, cold coffee, mojitos & Oreo shakes.",
        sort_order: 9,
      },
      {
        slug: "desserts-bakery",
        name: "Desserts & Bakery",
        description: "Fresh celebration cakes, pastries & ice cream treats.",
        sort_order: 10,
      },
      {
        slug: "gym-lover-food",
        name: "Gym Lover Food",
        description: "High-protein air-fried & clean fitness meal options.",
        sort_order: 11,
      },
    ];

    const insertCat = db.prepare(
      "INSERT INTO categories (slug, name, description, sort_order) VALUES (?, ?, ?, ?)"
    );
    for (const c of categories) {
      insertCat.run(c.slug, c.name, c.description, c.sort_order);
    }

    const catRows = db
      .prepare("SELECT id, slug FROM categories")
      .all() as { id: number; slug: string }[];
    const catMap = Object.fromEntries(catRows.map((r) => [r.slug, r.id]));

    const items = [
      // Burgers
      {
        cat: "burgers",
        name: "Classic Veg Crispy Burger",
        slug: "classic-veg-crispy-burger",
        description: "Golden herb-crusted vegetable patty with crisp lettuce, house dressing & toasted sesame bun.",
        price: 90,
        sizes: [{ label: "Single", price: 90 }, { label: "Double Patty", price: 140 }],
        dietary: "veg",
        image: "/images/food/burger.jpg",
        badge: "Popular",
        featured: 0,
        bestseller: 1,
      },
      {
        cat: "burgers",
        name: "Royal Paneer Makhani Burger",
        slug: "royal-paneer-makhani-burger",
        description: "Spiced grilled paneer slab glazed in creamy makhani sauce with melted cheddar.",
        price: 150,
        sizes: [{ label: "Single", price: 150 }, { label: "Loaded Cheese", price: 185 }],
        dietary: "veg",
        image: "/images/food/paneer-burger.jpg",
        badge: "Chef's Pick",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "burgers",
        name: "KD Crispy Chicken Burger",
        slug: "kd-crispy-chicken-burger",
        description: "Buttermilk-marinated crispy chicken fillet, signature garlic aioli & pickled crunch.",
        price: 165,
        sizes: [{ label: "Single", price: 165 }, { label: "Double Fillet", price: 225 }],
        dietary: "non-veg",
        image: "/images/food/chicken-burger.jpg",
        badge: "Best Seller",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "burgers",
        name: "Double Cheese Melt Burger",
        slug: "double-cheese-melt-burger",
        description: "Double cheddar melt with caramelized onions and smoky chipotle mayo.",
        price: 140,
        sizes: [{ label: "Veg", price: 140 }, { label: "Chicken", price: 185 }],
        dietary: "veg",
        image: "/images/food/cheese-burger.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Pizza
      {
        cat: "pizza",
        name: "Farmhouse Veg Delight Pizza",
        slug: "farmhouse-veg-delight-pizza",
        description: "Crisp bell peppers, sweet corn, red onions, olives & 100% mozzarella on hand-stretched dough.",
        price: 220,
        sizes: [{ label: "Regular (7\")", price: 220 }, { label: "Medium (10\")", price: 360 }, { label: "Large (12\")", price: 490 }],
        dietary: "veg",
        image: "/images/food/pizza.jpg",
        badge: "Best Seller",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "pizza",
        name: "Tandoori Paneer Tikka Pizza",
        slug: "tandoori-paneer-tikka-pizza",
        description: "Charred tandoori paneer cubes, smoky makhani base, red paprika & molten cheese.",
        price: 260,
        sizes: [{ label: "Regular (7\")", price: 260 }, { label: "Medium (10\")", price: 410 }, { label: "Large (12\")", price: 540 }],
        dietary: "veg",
        image: "/images/food/tandoori-pizza.jpg",
        badge: "Signature",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "pizza",
        name: "Smoky Chicken Tikka Pizza",
        slug: "smoky-chicken-tikka-pizza",
        description: "Roast chicken tikka, jalapeños, roasted garlic & herb-infused mozzarella.",
        price: 290,
        sizes: [{ label: "Regular (7\")", price: 290 }, { label: "Medium (10\")", price: 450 }, { label: "Large (12\")", price: 590 }],
        dietary: "non-veg",
        image: "/images/food/pizza.jpg",
        badge: "Popular",
        featured: 0,
        bestseller: 1,
      },
      {
        cat: "pizza",
        name: "Classic Italian Margherita",
        slug: "classic-italian-margherita",
        description: "San Marzano-style tomato sauce, fresh basil leaves & rich mozzarella.",
        price: 180,
        sizes: [{ label: "Regular (7\")", price: 180 }, { label: "Medium (10\")", price: 310 }, { label: "Large (12\")", price: 420 }],
        dietary: "veg",
        image: "/images/food/margherita-pizza.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Sandwiches & Wraps
      {
        cat: "sandwiches-wraps",
        name: "KD Cheesy Sizzler Sandwich & Fries",
        slug: "kd-cheesy-sizzler-sandwich-fries",
        description: "Our signature molten-cheese stuffed grilled sandwich served sizzling hot with golden fries.",
        price: 210,
        sizes: [{ label: "Regular Platter", price: 210 }],
        dietary: "veg",
        image: "/images/real/cheesy-sizzler.jpg",
        badge: "House Favorite",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "sandwiches-wraps",
        name: "Grilled Paneer Tikka Sandwich",
        slug: "grilled-paneer-tikka-sandwich",
        description: "Triple-layered toasted sandwich packed with spiced paneer, mint chutney & cheese.",
        price: 145,
        sizes: [{ label: "Regular", price: 145 }],
        dietary: "veg",
        image: "/images/food/sandwich-wrap.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      {
        cat: "sandwiches-wraps",
        name: "Crispy Chicken Peri-Peri Wrap",
        slug: "crispy-chicken-peri-peri-wrap",
        description: "Warm tortilla rolled with crispy chicken strips, lettuce, peri-peri mayo & cheddar.",
        price: 160,
        sizes: [{ label: "Single", price: 160 }, { label: "Jumbo", price: 210 }],
        dietary: "non-veg",
        image: "/images/food/chicken-wrap.jpg",
        badge: "Best Seller",
        featured: 0,
        bestseller: 1,
      },
      // Fried Chicken
      {
        cat: "fried-chicken",
        name: "Golden Crispy Fried Chicken",
        slug: "golden-crispy-fried-chicken",
        description: "Crunchy, juicy spice-rubbed fried chicken served with house garlic dip.",
        price: 240,
        sizes: [{ label: "2 Pcs", price: 240 }, { label: "4 Pcs", price: 450 }, { label: "8 Pcs Bucket", price: 850 }],
        dietary: "non-veg",
        image: "/images/food/fried-chicken.jpg",
        badge: "Best Seller",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "fried-chicken",
        name: "Crispy Chicken Strips & Popcorn",
        slug: "crispy-chicken-strips-popcorn",
        description: "Tender boneless chicken strips and bite-sized popcorn chicken.",
        price: 185,
        sizes: [{ label: "Strips (5 Pcs)", price: 185 }, { label: "Popcorn Large", price: 195 }],
        dietary: "non-veg",
        image: "/images/food/fried-chicken.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      {
        cat: "fried-chicken",
        name: "BBQ Glazed Chicken Wings",
        slug: "bbq-glazed-chicken-wings",
        description: "Slow-roasted & tossed in smoky BBQ or hot peri-peri glaze.",
        price: 210,
        sizes: [{ label: "6 Pcs", price: 210 }, { label: "12 Pcs", price: 390 }],
        dietary: "non-veg",
        image: "/images/food/chicken-wings.jpg",
        badge: "Chef's Pick",
        featured: 0,
        bestseller: 1,
      },
      // Pasta & Garlic Bread
      {
        cat: "pasta-garlic-bread",
        name: "Creamy Alfredo White Sauce Pasta",
        slug: "creamy-alfredo-white-sauce-pasta",
        description: "Penne tossed in velvety parmesan cream sauce with broccoli, sweet corn, olives & garlic bread.",
        price: 195,
        sizes: [{ label: "Veg", price: 195 }, { label: "Chicken", price: 240 }],
        dietary: "veg",
        image: "/images/food/alfredo-pasta.jpg",
        badge: "Popular",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "pasta-garlic-bread",
        name: "Pink Mix Sauce Penne Pasta",
        slug: "pink-mix-sauce-penne-pasta",
        description: "Perfect balance of tangy arrabbiata and rich alfredo topped with mozzarella.",
        price: 210,
        sizes: [{ label: "Veg", price: 210 }, { label: "Chicken", price: 255 }],
        dietary: "veg",
        image: "/images/food/pasta.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Chaap & Tandoori
      {
        cat: "chaap-tandoori",
        name: "Malai Cream Soya Chaap",
        slug: "malai-cream-soya-chaap",
        description: "Char-grilled soya chaap marinated in cashew cream, cardamom & butter, served with mint chutney.",
        price: 190,
        sizes: [{ label: "Half", price: 190 }, { label: "Full", price: 320 }],
        dietary: "veg",
        image: "/images/food/tandoori-chaap.jpg",
        badge: "Signature",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "chaap-tandoori",
        name: "Paneer Tikka Tandoori Platter",
        slug: "paneer-tikka-tandoori-platter",
        description: "Smoky tandoor-roasted cottage cheese with bell peppers, onions & chaat masala.",
        price: 230,
        sizes: [{ label: "Full", price: 230 }],
        dietary: "veg",
        image: "/images/food/tandoori-chaap.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Main Course & Dinner
      {
        cat: "main-course-dinner",
        name: "Stuffed Paneer & Butter Naan Combo",
        slug: "stuffed-paneer-butter-naan-combo",
        description: "Clay-oven baked butter naan or stuffed paneer/chicken naan served with rich house gravy.",
        price: 240,
        sizes: [{ label: "Veg Paneer Naan", price: 240 }, { label: "Chicken Naan", price: 280 }],
        dietary: "veg",
        image: "/images/food/naan-dinner.jpg",
        badge: "Dinner Special",
        featured: 0,
        bestseller: 1,
      },
      // Snacks & Fries
      {
        cat: "snacks-fries",
        name: "Loaded Cheese & Jalapeño Fries",
        slug: "loaded-cheese-jalapeno-fries",
        description: "Crispy golden fries drizzled with warm cheddar sauce, peri-peri dust & jalapeños.",
        price: 145,
        sizes: [{ label: "Plain", price: 90 }, { label: "Masala", price: 110 }, { label: "Loaded Cheese", price: 145 }],
        dietary: "veg",
        image: "/images/food/fries.jpg",
        badge: "Best Seller",
        featured: 0,
        bestseller: 1,
      },
      // Beverages
      {
        cat: "beverages",
        name: "KD Signature Oreo Cream Shake",
        slug: "kd-signature-oreo-cream-shake",
        description: "Thick Belgian chocolate & crushed Oreo shake crowned with whipped cream and cookie crumble.",
        price: 150,
        sizes: [{ label: "Tall Glass", price: 150 }],
        dietary: "veg",
        image: "/images/real/oreo-shakes.jpg",
        badge: "House Favorite",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "beverages",
        name: "Artisan Cappuccino & Cold Coffee",
        slug: "artisan-cappuccino-cold-coffee",
        description: "Freshly pulled espresso with velvety micro-foam or chilled blended iced coffee.",
        price: 120,
        sizes: [{ label: "Hot Cappuccino", price: 120 }, { label: "Classic Cold Coffee", price: 140 }],
        dietary: "veg",
        image: "/images/food/coffee.jpg",
        badge: "Popular",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "beverages",
        name: "Virgin Mint Mojito",
        slug: "virgin-mint-mojito",
        description: "Crisp muddled garden mint, fresh lime & sparkling fizz over crushed ice.",
        price: 110,
        sizes: [{ label: "Regular", price: 110 }],
        dietary: "veg",
        image: "/images/food/mint-mojito.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Desserts & Bakery
      {
        cat: "desserts-bakery",
        name: "Chocolate Drip & Red Velvet Cakes",
        slug: "chocolate-drip-red-velvet-cakes",
        description: "Freshly baked celebration cakes & rich cream pastries from our live bakery counter.",
        price: 450,
        sizes: [{ label: "Pastry Slice", price: 95 }, { label: "Half Kg Cake", price: 450 }, { label: "1 Kg Cake", price: 850 }],
        dietary: "veg",
        image: "/images/real/cakes-closeup.jpg",
        badge: "Fresh Bakery",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "desserts-bakery",
        name: "Assorted Celebration Cake Box",
        slug: "assorted-celebration-cake-box",
        description: "Custom birthday & celebration cakes prepared fresh daily in our bakery display.",
        price: 500,
        sizes: [{ label: "Half Kg", price: 500 }, { label: "1 Kg", price: 950 }],
        dietary: "veg",
        image: "/images/real/cakes-display.jpg",
        badge: "",
        featured: 0,
        bestseller: 0,
      },
      // Gym Lover Food
      {
        cat: "gym-lover-food",
        name: "Air-Fried High-Protein Chicken Bowl",
        slug: "air-fried-high-protein-chicken-bowl",
        description: "Zero-excess-oil air-fried herb chicken breast with sautéed veggies, sweet corn & clean macros.",
        price: 240,
        sizes: [{ label: "250g Protein Bowl", price: 240 }, { label: "Double Protein", price: 340 }],
        dietary: "non-veg",
        image: "/images/food/gym-bowl.jpg",
        badge: "Air-Fried • High Protein",
        featured: 1,
        bestseller: 1,
      },
      {
        cat: "gym-lover-food",
        name: "Air-Fried Paneer & Quinoa Power Salad",
        slug: "air-fried-paneer-quinoa-power-salad",
        description: "Grilled low-fat paneer cubes, crunchy greens, chickpeas & light lemon-herb dressing.",
        price: 210,
        sizes: [{ label: "Regular Bowl", price: 210 }],
        dietary: "veg",
        image: "/images/food/gym-bowl.jpg",
        badge: "Clean Macros",
        featured: 0,
        bestseller: 0,
      },
    ];

    const insertItem = db.prepare(`
      INSERT INTO menu_items (category_id, name, slug, description, price, sizes_json, dietary, image_url, badge, is_featured, is_bestseller, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    for (const item of items) {
      insertItem.run(
        catMap[item.cat],
        item.name,
        item.slug,
        item.description,
        item.price,
        JSON.stringify(item.sizes),
        item.dietary,
        item.image,
        item.badge,
        item.featured,
        item.bestseller
      );
    }
  }

  const existingOffers = db
    .prepare("SELECT COUNT(*) as cnt FROM offers")
    .get() as { cnt: number };
  if (existingOffers.cnt === 0) {
    const insertOffer = db.prepare(`
      INSERT INTO offers (title, subtitle, description, offer_price, original_price, image_url, badge, expires_at, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    insertOffer.run(
      "KD Signature Shake & Sizzler Duo",
      "House Favorite Combo",
      "1 Cheesy Sizzler Sandwich & Fries paired with 1 Signature Oreo Cream Shake.",
      299,
      360,
      "/images/real/oreo-shakes.jpg",
      "Save ₹61",
      "2026-12-31"
    );
    insertOffer.run(
      "Weekend Family Pizza Feast",
      "Pizza + Garlic Bread + 2 Mojitos",
      "1 Medium Tandoori Paneer or Chicken Pizza, 4 pcs Garlic Bread & 2 Virgin Mint Mojitos.",
      549,
      690,
      "/images/food/pizza.jpg",
      "Best Value",
      "2026-12-31"
    );
    insertOffer.run(
      "Crispy Burger & Loaded Fries Meal",
      "Burger + Cheese Fries + Cold Coffee",
      "Choice of Paneer Makhani or Crispy Chicken Burger with Loaded Fries & Classic Cold Coffee.",
      349,
      435,
      "/images/food/burger.jpg",
      "Combo Deal",
      "2026-12-31"
    );
  }

  const existingGallery = db
    .prepare("SELECT COUNT(*) as cnt FROM gallery_items")
    .get() as { cnt: number };
  if (existingGallery.cnt === 0) {
    const insertGal = db.prepare(`
      INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, is_featured, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const gallerySeed = [
      ["KD Young Cafe Exterior & Illuminated Signage", "Exterior", "image", "/images/real/exterior-facade.jpg", "/images/real/exterior-facade.jpg", 1, 1],
      ["Yellow Leather Booths, Golden Partitions & Geometric Wall", "Interior", "image", "/images/real/interior-seating.jpg", "/images/real/interior-seating.jpg", 1, 2],
      ["Signature Oreo Cream Shakes", "Drinks", "image", "/images/real/oreo-shakes.jpg", "/images/real/oreo-shakes.jpg", 1, 3],
      ["Cheesy Sizzler Sandwich & Golden Fries", "Food", "image", "/images/real/cheesy-sizzler.jpg", "/images/real/cheesy-sizzler.jpg", 1, 4],
      ["Chocolate Drip & Red Velvet Celebration Cakes", "Desserts", "image", "/images/real/cakes-closeup.jpg", "/images/real/cakes-closeup.jpg", 1, 5],
      ["Fresh Bakery & Cake Display Counter", "Desserts", "image", "/images/real/cakes-display.jpg", "/images/real/cakes-display.jpg", 1, 6],
      ["KD Young Entrance Arch & Menu Pillars", "Exterior", "image", "/images/real/exterior-arch.jpg", "/images/real/exterior-arch.jpg", 0, 7],
      ["KD Young Building & Outdoor Approach", "Exterior", "image", "/images/real/exterior-building.jpg", "/images/real/exterior-building.jpg", 0, 8],
      ["Stone-Baked Tandoori & Italian Pizzas", "Pizza", "image", "/images/food/pizza.jpg", "/images/food/pizza.jpg", 0, 9],
      ["Gourmet Burgers", "Burgers", "image", "/images/food/burger.jpg", "/images/food/burger.jpg", 0, 10],
      ["Crispy Fried Chicken Specials", "Chicken Specials", "image", "/images/food/fried-chicken.jpg", "/images/food/fried-chicken.jpg", 0, 11],
    ];
    for (const g of gallerySeed) {
      insertGal.run(...g);
    }
  }

  const existingReviews = db
    .prepare("SELECT COUNT(*) as cnt FROM reviews")
    .get() as { cnt: number };
  if (existingReviews.cnt === 0) {
    const insertRev = db.prepare(`
      INSERT INTO reviews (author_name, rating, relative_date, comment, order_type, price_per_person, food_score, service_score, atmosphere_score, source_url, is_visible)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    const mapsUrl = "https://maps.app.goo.gl/aWNUiCgGoi8pZp7i7?g_st=iw";
    insertRev.run(
      "Amandeep Kaur",
      5,
      "3 months ago",
      "Everything was absolutely amazing! The food was delicious, fresh, and arrived perfectly on time. Even with the delivery, everything was still hot and tasted wonderful. I would definitely give you 5 stars and will be visiting/ordering again soon!",
      "Delivery",
      "₹1,400–1,600",
      5,
      5,
      5,
      mapsUrl
    );
    insertRev.run(
      "Manveer Dhaliwal",
      5,
      "2 months ago",
      "I came in on Friday night for my dinner, the food was lovely and all the staff were very friendly. The young lad who served me was very polite and I got my food super fast. I would definitely recommend coming here.",
      "Dine in",
      "",
      5,
      5,
      5,
      mapsUrl
    );
    insertRev.run(
      "Aditya Sharma",
      5,
      "2 months ago",
      "Never have a bad experience. Food is always hot, and tasty, plenty of it. Always served with a smile no matter how busy they are.",
      "Take out",
      "₹600–800",
      5,
      5,
      5,
      mapsUrl
    );
    insertRev.run(
      "Rati Ram",
      5,
      "6 months ago",
      "I tried this place for the first time and I'm so happy! A new café and restaurant with top-quality food and great service. The staff are lovely, friendly, and welcoming. Thank you, Mr. KD, for such a wonderful experience.",
      "Dine in",
      "₹1,200–1,400",
      5,
      5,
      5,
      mapsUrl
    );
    insertRev.run(
      "Aman Thind",
      5,
      "7 months ago",
      "Great experience. The atmosphere is lovely with a great choice of music. Thoroughly enjoyed it. The food was very delicious, and the staff was incredibly friendly. Will definitely be coming back for more!",
      "Dine in",
      "₹200–400",
      5,
      5,
      5,
      mapsUrl
    );
  }
}

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as { key: string; value: string }[];
  const record: Record<string, string> = {};
  for (const r of rows) {
    record[r.key] = r.value;
  }
  return record as unknown as SiteSettings;
}

function plainRows<T>(rows: unknown[]): T[] {
  return rows.map((row) => ({ ...(row as Record<string, unknown>) }) as T);
}

export function getCategories(onlyActive = true): Category[] {
  const db = getDb();
  const sql = onlyActive
    ? "SELECT * FROM categories WHERE is_active = 1 ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM categories ORDER BY sort_order ASC, id ASC";
  return plainRows<Category>(db.prepare(sql).all());
}

export function getMenuItems(onlyAvailable = true): MenuItem[] {
  const db = getDb();
  const where = onlyAvailable ? "WHERE m.is_available = 1" : "";
  return plainRows<MenuItem>(
    db
      .prepare(
        `SELECT m.*, c.name as category_name, c.slug as category_slug
       FROM menu_items m
       JOIN categories c ON m.category_id = c.id
       ${where}
       ORDER BY c.sort_order ASC, m.is_featured DESC, m.id ASC`
      )
      .all()
  );
}

export function getOffers(onlyActive = true): Offer[] {
  const db = getDb();
  const sql = onlyActive
    ? "SELECT * FROM offers WHERE is_active = 1 ORDER BY id DESC"
    : "SELECT * FROM offers ORDER BY id DESC";
  return plainRows<Offer>(db.prepare(sql).all());
}

export function getGalleryItems(): GalleryItem[] {
  const db = getDb();
  return plainRows<GalleryItem>(
    db
      .prepare("SELECT * FROM gallery_items ORDER BY sort_order ASC, id DESC")
      .all()
  );
}

export function getReviews(onlyVisible = true): Review[] {
  const db = getDb();
  const sql = onlyVisible
    ? "SELECT * FROM reviews WHERE is_visible = 1 ORDER BY id ASC"
    : "SELECT * FROM reviews ORDER BY id ASC";
  return plainRows<Review>(db.prepare(sql).all());
}

export function getOrders(): Order[] {
  const db = getDb();
  return plainRows<Order>(
    db.prepare("SELECT * FROM orders ORDER BY id DESC").all()
  );
}

export function getEnquiries(): Enquiry[] {
  const db = getDb();
  return plainRows<Enquiry>(
    db.prepare("SELECT * FROM enquiries ORDER BY id DESC").all()
  );
}
