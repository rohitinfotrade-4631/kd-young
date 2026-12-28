"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Printer,
  Settings,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  Upload,
  UtensilsCrossed,
} from "lucide-react";
import type {
  Category,
  Enquiry,
  GalleryItem,
  MenuItem,
  Offer,
  Order,
  OrderItemPayload,
  Review,
  SiteSettings,
} from "@/lib/types";

type TabId =
  | "dashboard"
  | "orders"
  | "menu"
  | "offers"
  | "gallery"
  | "cms"
  | "customers"
  | "reviews";

export function AdminDashboardClient({
  initialSettings,
  initialCategories,
  initialMenuItems,
  initialOffers,
  initialGallery,
  initialReviews,
  initialOrders,
  initialEnquiries,
}: {
  initialSettings: SiteSettings;
  initialCategories: Category[];
  initialMenuItems: MenuItem[];
  initialOffers: Offer[];
  initialGallery: GalleryItem[];
  initialReviews: Review[];
  initialOrders: Order[];
  initialEnquiries: Enquiry[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [toast, setToast] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const uploadFile = async (file: File): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) {
      notify("File upload failed");
      return null;
    }
    const data = (await res.json()) as { url: string };
    return data.url;
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // --- New Menu Item State ---
  const [newItem, setNewItem] = useState({
    category_id: categories[0]?.id || 1,
    name: "",
    description: "",
    price: "",
    dietary: "veg" as "veg" | "non-veg",
    image_url: "/images/food/burger.jpg",
    badge: "",
    is_featured: false,
    is_bestseller: false,
  });

  const createMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) return;
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newItem,
        price: Number(newItem.price),
        is_featured: newItem.is_featured ? 1 : 0,
        is_bestseller: newItem.is_bestseller ? 1 : 0,
      }),
    });
    if (res.ok) {
      const refreshed = (await (await fetch("/api/menu?all=1")).json()) as {
        categories: Category[];
        items: MenuItem[];
      };
      setMenuItems(refreshed.items);
      setCategories(refreshed.categories);
      setNewItem({ ...newItem, name: "", description: "", price: "", badge: "" });
      notify("Menu item added!");
    }
  };

  const toggleMenuItemField = async (
    id: number,
    field: "is_available" | "is_featured" | "is_bestseller",
    current: number
  ) => {
    const nextVal = current === 1 ? 0 : 1;
    await fetch(`/api/menu/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextVal }),
    });
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: nextVal } : m))
    );
    notify("Updated menu item");
  };

  const updateMenuPrice = async (id: number, price: number) => {
    await fetch(`/api/menu/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price }),
    });
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, price } : m))
    );
    notify("Price updated");
  };

  const deleteMenuItem = async (id: number) => {
    await fetch(`/api/menu/${id}`, { method: "DELETE" });
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
    notify("Menu item deleted");
  };

  // --- Orders ---
  const updateOrder = async (
    id: number,
    updates: { status?: string; payment_status?: string }
  ) => {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...updates } as Order : o))
    );
    notify("Order updated");
  };

  // --- Offers ---
  const [newOffer, setNewOffer] = useState({
    title: "",
    subtitle: "",
    description: "",
    offer_price: "",
    original_price: "",
    image_url: "/images/food/pizza.jpg",
    badge: "Combo Deal",
    expires_at: "2026-12-31",
  });

  const createOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOffer.title.trim() || !newOffer.offer_price) return;
    const res = await fetch("/api/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newOffer,
        offer_price: Number(newOffer.offer_price),
        original_price: Number(newOffer.original_price || newOffer.offer_price),
      }),
    });
    if (res.ok) {
      const list = (await (await fetch("/api/offers?all=1")).json()) as Offer[];
      setOffers(list);
      setNewOffer({
        ...newOffer,
        title: "",
        subtitle: "",
        description: "",
        offer_price: "",
        original_price: "",
      });
      notify("Offer created!");
    }
  };

  // --- Gallery ---
  const [newGallery, setNewGallery] = useState({
    title: "",
    category: "Food",
    media_type: "image" as "image" | "video",
    media_url: "/images/real/interior-seating.jpg",
  });

  const createGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGallery.title.trim() || !newGallery.media_url.trim()) return;
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newGallery),
    });
    if (res.ok) {
      const list = (await (await fetch("/api/gallery")).json()) as GalleryItem[];
      setGallery(list);
      setNewGallery({ ...newGallery, title: "" });
      notify("Gallery item added!");
    }
  };

  // --- CMS Settings ---
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      notify("Website CMS settings saved!");
    }
  };

  // --- Stats ---
  const todayStr = new Date().toISOString().slice(0, 10);
  const todaysOrders = orders.filter((o) => o.created_at.startsWith(todayStr));
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const monthlySales = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "orders", label: `Orders (${orders.length})`, icon: <ShoppingBag className="h-4 w-4" /> },
    { id: "menu", label: `Menu (${menuItems.length})`, icon: <UtensilsCrossed className="h-4 w-4" /> },
    { id: "offers", label: "Offers & Combos", icon: <Tag className="h-4 w-4" /> },
    { id: "gallery", label: "Gallery & Media", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "cms", label: "Website CMS", icon: <Settings className="h-4 w-4" /> },
    { id: "customers", label: "Customers & Enquiries", icon: <MessageSquare className="h-4 w-4" /> },
    { id: "reviews", label: "Reviews", icon: <Star className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F8F5ED] text-[#242820]">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#092D24] text-[#FFFDF8] shrink-0 flex flex-col justify-between border-r border-[#E9A900]/25 print:hidden">
        <div>
          <div className="p-6 border-b border-white/10">
            <p className="font-display text-2xl font-bold tracking-wider text-[#F5B82E]">
              KD YOUNG
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFFDF8]/70 mt-1">
              Admin Control Panel
            </p>
          </div>
          <nav className="p-3 space-y-1">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                  tab === n.id
                    ? "bg-[#E9A900] text-[#171A17]"
                    : "text-[#FFFDF8]/80 hover:bg-white/10"
                }`}
              >
                {n.icon}
                {n.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 border border-[#E9A900]/50 py-2 text-xs font-bold uppercase tracking-wider text-[#F5B82E] hover:bg-[#E9A900] hover:text-[#171A17] transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Site
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 py-2 text-xs text-[#FFFDF8]/70 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {toast && (
          <div className="fixed top-5 right-5 z-50 bg-[#064B32] text-[#FFFDF8] border border-[#E9A900] px-5 py-3 text-xs font-bold uppercase tracking-wider shadow-xl">
            {toast}
          </div>
        )}

        {/* 1. DASHBOARD */}
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-4xl font-bold text-[#242820]">
                Restaurant Overview
              </h1>
              <p className="text-sm text-[#242820]/70 mt-1">
                Live operational metrics for KD Young Cafe &amp; Restaurant
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Total Orders", value: orders.length },
                { label: "Today's Orders", value: todaysOrders.length },
                { label: "Pending Orders", value: pendingOrders.length },
                { label: "Completed Orders", value: completedOrders.length },
                { label: "Menu Products", value: menuItems.length },
                {
                  label: "Popular / Best Sellers",
                  value: menuItems.filter((m) => m.is_bestseller === 1).length,
                },
                { label: "Customer Enquiries", value: enquiries.length },
                { label: "Total Order Volume", value: `₹${monthlySales}` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#064B32]/15 bg-[#FFFDF8] p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#064B32]">
                    {stat.label}
                  </p>
                  <p className="font-display text-4xl font-bold text-[#242820] mt-2">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. ORDERS */}
        {tab === "orders" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-4xl font-bold">
                Order Management
              </h1>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-[#064B32] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#064B32] print:hidden"
              >
                <Printer className="h-4 w-4" />
                Print Orders
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="border border-[#064B32]/15 bg-[#FFFDF8] p-10 text-center text-sm text-[#242820]/70">
                No orders yet. Customer online &amp; WhatsApp orders will appear
                here immediately.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  let parsedItems: OrderItemPayload[] = [];
                  try {
                    parsedItems = JSON.parse(
                      order.items_json
                    ) as OrderItemPayload[];
                  } catch {
                    parsedItems = [];
                  }
                  return (
                    <div
                      key={order.id}
                      className="border border-[#064B32]/20 bg-[#FFFDF8] p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#064B32]/10 pb-4">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-widest text-[#064B32]">
                            {order.order_code} · {order.order_channel.toUpperCase()}
                          </span>
                          <h3 className="font-display text-2xl font-bold">
                            {order.customer_name} — {order.customer_phone}
                          </h3>
                          <p className="text-xs text-[#242820]/70">
                            Service: <strong className="uppercase">{order.order_type}</strong>
                            {order.delivery_address
                              ? ` · ${order.delivery_address}`
                              : ""}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-3xl font-bold text-[#064B32]">
                            ₹{order.total_amount}
                          </p>
                          <p className="text-[11px] text-[#242820]/60">
                            {order.created_at}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1 text-sm">
                        {parsedItems.map((it, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>
                              {it.name} {it.size ? `(${it.size})` : ""} ×{" "}
                              {it.quantity}
                            </span>
                            <span className="font-semibold">
                              ₹{it.price * it.quantity}
                            </span>
                          </div>
                        ))}
                        {order.instructions && (
                          <p className="text-xs italic text-[#064B32] pt-2">
                            Note: {order.instructions}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrder(order.id, { status: e.target.value })
                          }
                          className="border border-[#064B32]/25 bg-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <option value="pending">Pending</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <select
                          value={order.payment_status}
                          onChange={(e) =>
                            updateOrder(order.id, {
                              payment_status: e.target.value,
                            })
                          }
                          className="border border-[#064B32]/25 bg-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <option value="unpaid">Unpaid</option>
                          <option value="paid_counter">Paid at Counter</option>
                          <option value="paid_online">Paid Online</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 3. MENU MANAGEMENT */}
        {tab === "menu" && (
          <div className="space-y-8">
            <h1 className="font-display text-4xl font-bold">
              Menu Management
            </h1>

            {/* Add Product Form */}
            <form
              onSubmit={createMenuItem}
              className="border border-[#064B32]/20 bg-[#FFFDF8] p-6 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#064B32]">
                Add New Menu Product
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <select
                  value={newItem.category_id}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      category_id: Number(e.target.value),
                    })
                  }
                  className="border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Product Name *"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                  className="border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                  required
                />
                <input
                  type="number"
                  placeholder="Base Price (INR) *"
                  value={newItem.price}
                  onChange={(e) =>
                    setNewItem({ ...newItem, price: e.target.value })
                  }
                  className="border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                  required
                />
                <select
                  value={newItem.dietary}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      dietary: e.target.value as "veg" | "non-veg",
                    })
                  }
                  className="border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                >
                  <option value="veg">Veg</option>
                  <option value="non-veg">Non-Veg</option>
                </select>
                <input
                  type="text"
                  placeholder="Badge (e.g. Signature, Best Seller)"
                  value={newItem.badge}
                  onChange={(e) =>
                    setNewItem({ ...newItem, badge: e.target.value })
                  }
                  className="border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={newItem.image_url}
                    onChange={(e) =>
                      setNewItem({ ...newItem, image_url: e.target.value })
                    }
                    className="flex-1 border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
                  />
                  <label className="cursor-pointer border border-[#064B32] px-3 py-2 text-xs font-bold text-[#064B32] hover:bg-[#064B32] hover:text-white">
                    <Upload className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await uploadFile(file);
                        if (url) setNewItem({ ...newItem, image_url: url });
                      }}
                    />
                  </label>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Short description"
                value={newItem.description}
                onChange={(e) =>
                  setNewItem({ ...newItem, description: e.target.value })
                }
                className="w-full border border-[#064B32]/25 bg-white px-3 py-2 text-sm"
              />
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newItem.is_featured}
                    onChange={(e) =>
                      setNewItem({ ...newItem, is_featured: e.target.checked })
                    }
                  />
                  Featured on Homepage
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newItem.is_bestseller}
                    onChange={(e) =>
                      setNewItem({
                        ...newItem,
                        is_bestseller: e.target.checked,
                      })
                    }
                  />
                  Best Seller
                </label>
                <button
                  type="submit"
                  className="ml-auto inline-flex items-center gap-2 bg-[#064B32] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>
            </form>

            {/* Product List */}
            <div className="space-y-3">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 border border-[#064B32]/15 bg-[#FFFDF8] p-4"
                >
                  <div className="flex items-center gap-4 min-w-[240px]">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-14 w-14 object-cover border"
                    />
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-[#242820]/60">
                        {item.category_name} · {item.dietary.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold">₹</span>
                      <input
                        type="number"
                        defaultValue={item.price}
                        onBlur={(e) => {
                          const v = Number(e.target.value);
                          if (v > 0 && v !== item.price)
                            updateMenuPrice(item.id, v);
                        }}
                        className="w-20 border border-[#064B32]/25 px-2 py-1 text-sm font-semibold"
                      />
                    </div>
                    <button
                      onClick={() =>
                        toggleMenuItemField(
                          item.id,
                          "is_featured",
                          item.is_featured
                        )
                      }
                      className={`px-2.5 py-1 text-[11px] font-bold uppercase border ${
                        item.is_featured
                          ? "bg-[#E9A900] border-[#E9A900] text-[#171A17]"
                          : "border-[#064B32]/20 text-[#242820]/60"
                      }`}
                    >
                      Featured
                    </button>
                    <button
                      onClick={() =>
                        toggleMenuItemField(
                          item.id,
                          "is_available",
                          item.is_available
                        )
                      }
                      className={`px-2.5 py-1 text-[11px] font-bold uppercase border ${
                        item.is_available
                          ? "bg-[#064B32] border-[#064B32] text-white"
                          : "bg-red-100 border-red-300 text-red-800"
                      }`}
                    >
                      {item.is_available ? "Available" : "Disabled"}
                    </button>
                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      className="p-1.5 text-red-700 hover:bg-red-50"
                      aria-label="Delete item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. OFFERS */}
        {tab === "offers" && (
          <div className="space-y-8">
            <h1 className="font-display text-4xl font-bold">
              Offers &amp; Combo Management
            </h1>
            <form
              onSubmit={createOffer}
              className="border border-[#064B32]/20 bg-[#FFFDF8] p-6 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#064B32]">
                Create New Combo Offer
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Combo Title *"
                  value={newOffer.title}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, title: e.target.value })
                  }
                  className="border border-[#064B32]/25 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={newOffer.subtitle}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, subtitle: e.target.value })
                  }
                  className="border border-[#064B32]/25 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Offer Price (INR) *"
                  value={newOffer.offer_price}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, offer_price: e.target.value })
                  }
                  className="border border-[#064B32]/25 px-3 py-2 text-sm"
                  required
                />
                <input
                  type="number"
                  placeholder="Original Price (INR)"
                  value={newOffer.original_price}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, original_price: e.target.value })
                  }
                  className="border border-[#064B32]/25 px-3 py-2 text-sm"
                />
                <input
                  type="date"
                  value={newOffer.expires_at}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, expires_at: e.target.value })
                  }
                  className="border border-[#064B32]/25 px-3 py-2 text-sm"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newOffer.image_url}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, image_url: e.target.value })
                    }
                    className="flex-1 border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                  <label className="cursor-pointer border border-[#064B32] px-3 py-2 text-xs font-bold">
                    <Upload className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const u = await uploadFile(f);
                        if (u) setNewOffer({ ...newOffer, image_url: u });
                      }}
                    />
                  </label>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Offer details"
                value={newOffer.description}
                onChange={(e) =>
                  setNewOffer({ ...newOffer, description: e.target.value })
                }
                className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="bg-[#064B32] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
              >
                Publish Offer
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {offers.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between border border-[#064B32]/15 bg-[#FFFDF8] p-4"
                >
                  <div>
                    <p className="font-bold">{o.title}</p>
                    <p className="text-xs text-[#242820]/70">
                      ₹{o.offer_price} (was ₹{o.original_price}) · Expires{" "}
                      {o.expires_at || "No expiry"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={async () => {
                        const next = o.is_active ? 0 : 1;
                        await fetch(`/api/offers/${o.id}`, {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ is_active: next }),
                        });
                        setOffers((prev) =>
                          prev.map((x) =>
                            x.id === o.id ? { ...x, is_active: next } : x
                          )
                        );
                      }}
                      className={`px-3 py-1 text-xs font-bold uppercase ${
                        o.is_active
                          ? "bg-[#064B32] text-white"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {o.is_active ? "Active" : "Paused"}
                    </button>
                    <button
                      onClick={async () => {
                        await fetch(`/api/offers/${o.id}`, { method: "DELETE" });
                        setOffers((prev) => prev.filter((x) => x.id !== o.id));
                      }}
                      className="p-1.5 text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. GALLERY */}
        {tab === "gallery" && (
          <div className="space-y-8">
            <h1 className="font-display text-4xl font-bold">
              Gallery &amp; Media Manager
            </h1>
            <form
              onSubmit={createGalleryItem}
              className="border border-[#064B32]/20 bg-[#FFFDF8] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
            >
              <input
                type="text"
                placeholder="Photo / Video Title *"
                value={newGallery.title}
                onChange={(e) =>
                  setNewGallery({ ...newGallery, title: e.target.value })
                }
                className="border border-[#064B32]/25 px-3 py-2 text-sm"
                required
              />
              <select
                value={newGallery.category}
                onChange={(e) =>
                  setNewGallery({ ...newGallery, category: e.target.value })
                }
                className="border border-[#064B32]/25 px-3 py-2 text-sm"
              >
                {[
                  "Interior",
                  "Exterior",
                  "Food",
                  "Burgers",
                  "Pizza",
                  "Chicken Specials",
                  "Drinks",
                  "Desserts",
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Media URL"
                  value={newGallery.media_url}
                  onChange={(e) =>
                    setNewGallery({ ...newGallery, media_url: e.target.value })
                  }
                  className="flex-1 border border-[#064B32]/25 px-3 py-2 text-sm"
                />
                <label className="cursor-pointer border border-[#064B32] px-3 py-2 text-xs font-bold">
                  <Upload className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const isVid = f.type.startsWith("video/");
                      const u = await uploadFile(f);
                      if (u)
                        setNewGallery({
                          ...newGallery,
                          media_url: u,
                          media_type: isVid ? "video" : "image",
                        });
                    }}
                  />
                </label>
              </div>
              <button
                type="submit"
                className="bg-[#064B32] py-2.5 text-xs font-bold uppercase tracking-widest text-white"
              >
                Add to Gallery
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="border border-[#064B32]/15 bg-[#FFFDF8] overflow-hidden"
                >
                  <img
                    src={g.media_url}
                    alt={g.title}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{g.title}</p>
                      <p className="text-[11px] text-[#064B32]">{g.category}</p>
                    </div>
                    <button
                      onClick={async () => {
                        await fetch(`/api/gallery/${g.id}`, {
                          method: "DELETE",
                        });
                        setGallery((prev) => prev.filter((x) => x.id !== g.id));
                      }}
                      className="text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. WEBSITE CMS */}
        {tab === "cms" && (
          <form onSubmit={saveSettings} className="space-y-6 max-w-4xl">
            <h1 className="font-display text-4xl font-bold">
              Website CMS &amp; Settings
            </h1>
            <div className="border border-[#064B32]/20 bg-[#FFFDF8] p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={settings.business_name}
                    onChange={(e) =>
                      setSettings({ ...settings, business_name: e.target.value })
                    }
                    className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    value={settings.opening_hours}
                    onChange={(e) =>
                      setSettings({ ...settings, opening_hours: e.target.value })
                    }
                    className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsapp_number}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        whatsapp_number: e.target.value,
                      })
                    }
                    className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={settings.hero_headline}
                  onChange={(e) =>
                    setSettings({ ...settings, hero_headline: e.target.value })
                  }
                  className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={settings.hero_subheadline}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      hero_subheadline: e.target.value,
                    })
                  }
                  className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Hero Image / Video URL
                  </label>
                  <input
                    type="text"
                    value={settings.hero_media_url}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        hero_media_url: e.target.value,
                      })
                    }
                    className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                  />
                </div>
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 border border-[#064B32] px-4 py-2 text-xs font-bold uppercase text-[#064B32]">
                  <Upload className="h-4 w-4" />
                  Upload Hero Image / Video
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const isVid = f.type.startsWith("video/");
                      const u = await uploadFile(f);
                      if (u)
                        setSettings({
                          ...settings,
                          hero_media_url: u,
                          hero_media_type: isVid ? "video" : "image",
                        });
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                  className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  SEO Title
                </label>
                <input
                  type="text"
                  value={settings.seo_title}
                  onChange={(e) =>
                    setSettings({ ...settings, seo_title: e.target.value })
                  }
                  className="w-full border border-[#064B32]/25 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="bg-[#064B32] px-8 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#092D24]"
              >
                Save All CMS Changes
              </button>
            </div>
          </form>
        )}

        {/* 7. CUSTOMERS & ENQUIRIES */}
        {tab === "customers" && (
          <div className="space-y-8">
            <h1 className="font-display text-4xl font-bold">
              Customer Enquiries
            </h1>
            {enquiries.length === 0 ? (
              <div className="border border-[#064B32]/15 bg-[#FFFDF8] p-8 text-sm text-[#242820]/70">
                No customer enquiries yet.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="border border-[#064B32]/15 bg-[#FFFDF8] p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold">
                        {enq.name} · {enq.phone}
                      </p>
                      <p className="text-xs text-[#064B32] font-semibold">
                        {enq.subject}
                      </p>
                      <p className="text-sm mt-2">{enq.message}</p>
                    </div>
                    <button
                      onClick={async () => {
                        const next = enq.status === "new" ? "resolved" : "new";
                        await fetch("/api/enquiries", {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ id: enq.id, status: next }),
                        });
                        setEnquiries((prev) =>
                          prev.map((x) =>
                            x.id === enq.id ? { ...x, status: next } : x
                          )
                        );
                      }}
                      className={`px-3 py-1 text-xs font-bold uppercase ${
                        enq.status === "resolved"
                          ? "bg-[#064B32] text-white"
                          : "bg-[#E9A900] text-[#171A17]"
                      }`}
                    >
                      {enq.status}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 8. REVIEWS */}
        {tab === "reviews" && (
          <div className="space-y-6">
            <h1 className="font-display text-4xl font-bold">
              Reviews Management
            </h1>
            <div className="space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="border border-[#064B32]/15 bg-[#FFFDF8] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-bold">
                      {rev.author_name} · {rev.rating}★ ({rev.relative_date})
                    </p>
                    <p className="text-sm text-[#242820]/80 mt-1">
                      {rev.comment}
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      const next = rev.is_visible ? 0 : 1;
                      await fetch(`/api/reviews/${rev.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ is_visible: next }),
                      });
                      setReviews((prev) =>
                        prev.map((r) =>
                          r.id === rev.id ? { ...r, is_visible: next } : r
                        )
                      );
                    }}
                    className={`px-3 py-1 text-xs font-bold uppercase shrink-0 ${
                      rev.is_visible
                        ? "bg-[#064B32] text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {rev.is_visible ? "Visible" : "Hidden"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
