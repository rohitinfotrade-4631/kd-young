export interface SiteSettings {
  business_name: string;
  tagline: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_media_url: string;
  hero_media_type: "image" | "video";
  welcome_title: string;
  welcome_description: string;
  address: string;
  phone: string;
  whatsapp_number: string;
  opening_hours: string;
  google_maps_url: string;
  rating: string;
  review_count: string;
  instagram_url: string;
  facebook_url: string;
  seo_title: string;
  seo_description: string;
  primary_color: string;
  accent_color: string;
}

export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
  is_active: number;
}

export interface MenuSize {
  label: string;
  price: number;
}

export interface MenuItem {
  id: number;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  sizes_json: string;
  dietary: "veg" | "non-veg";
  image_url: string;
  badge: string;
  is_featured: number;
  is_bestseller: number;
  is_available: number;
  created_at: string;
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  offer_price: number;
  original_price: number;
  image_url: string;
  badge: string;
  expires_at: string;
  is_active: number;
  created_at: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url: string;
  is_featured: number;
  sort_order: number;
  created_at: string;
}

export interface Review {
  id: number;
  author_name: string;
  rating: number;
  relative_date: string;
  comment: string;
  order_type: string;
  price_per_person: string;
  food_score: number;
  service_score: number;
  atmosphere_score: number;
  source_url: string;
  is_visible: number;
  created_at: string;
}

export interface OrderItemPayload {
  id: number;
  name: string;
  size?: string;
  price: number;
  quantity: number;
  dietary: "veg" | "non-veg";
}

export interface Order {
  id: number;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  order_type: "dine-in" | "pickup" | "delivery";
  delivery_address: string;
  instructions: string;
  items_json: string;
  total_amount: number;
  order_channel: "online" | "whatsapp";
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled";
  payment_status: "unpaid" | "paid_counter" | "paid_online";
  created_at: string;
}

export interface Enquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "resolved";
  created_at: string;
}
