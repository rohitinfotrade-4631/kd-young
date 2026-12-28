"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
    whatsappNumber,
  } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState<"dine-in" | "pickup" | "delivery">(
    "pickup"
  );
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<{
    order_code: string;
    total_amount: number;
    channel: string;
  } | null>(null);

  if (!isOpen) return null;

  const validateForm = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim() || phone.trim().length < 8)
      return "Please enter a valid contact phone number.";
    if (orderType === "delivery" && !address.trim())
      return "Please enter your delivery address in Nihal Singh Wala.";
    return "";
  };

  const buildWhatsAppUrl = (orderCode?: string) => {
    const lines = [
      `*KD YOUNG CAFE & RESTAURANT*`,
      orderCode ? `Order Ref: ${orderCode}` : `New Order Request`,
      `------------------------`,
      `*Customer:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Service:* ${
        orderType === "dine-in"
          ? "Dine-In"
          : orderType === "pickup"
          ? "Kerbside Pickup"
          : "No-Contact Delivery"
      }`,
      address.trim() ? `*Address / Table:* ${address.trim()}` : null,
      `------------------------`,
      `*Items:*`,
      ...items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name}${i.size ? ` (${i.size})` : ""} x${
            i.quantity
          } — ₹${i.price * i.quantity}`
      ),
      `------------------------`,
      `*Total Amount:* ₹${subtotal}`,
      instructions.trim() ? `*Instructions:* ${instructions.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanWa}?text=${encodeURIComponent(lines)}`;
  };

  const submitOrder = async (channel: "online" | "whatsapp") => {
    setError("");
    const errMsg = validateForm();
    if (errMsg) {
      setError(errMsg);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          customer_phone: phone,
          order_type: orderType,
          delivery_address: address,
          instructions,
          order_channel: channel,
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            size: i.size,
            price: i.price,
            quantity: i.quantity,
            dietary: i.dietary,
          })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        order_code?: string;
        total_amount?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not place order. Please try again.");
        setSubmitting(false);
        return;
      }

      if (channel === "whatsapp") {
        const waUrl = buildWhatsAppUrl(data.order_code);
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      setConfirmedOrder({
        order_code: data.order_code || "KDY-ORDER",
        total_amount: data.total_amount || subtotal,
        channel,
      });
      clearCart();
    } catch {
      setError("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1D1A17]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
    >
      <div className="relative flex h-full w-full max-w-md flex-col bg-[#FAF6F0] text-[#26221E] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#1D1A17] px-6 py-5 text-[#F5ECE0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E0A12E]" />
            <h2 className="font-display text-2xl font-medium">Your Order</h2>
          </div>
          <button
            onClick={() => {
              setConfirmedOrder(null);
              closeCart();
            }}
            className="rounded-full p-1.5 text-[#F5ECE0]/80 hover:bg-white/10 hover:text-white transition"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="rounded-2xl bg-[#F5ECE0] border border-[#E0A12E]/35 p-6 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#C86D2D]" />
              <div>
                <p className="font-script text-xl text-[#C86D2D]">
                  Order Received
                </p>
                <h3 className="font-display text-3xl font-semibold text-[#26221E] mt-1">
                  {confirmedOrder.order_code}
                </h3>
              </div>
              <p className="text-sm text-[#5E564F] leading-relaxed">
                Thank you, <span className="font-semibold text-[#26221E]">{name}</span>! Your
                order totaling{" "}
                <span className="font-semibold text-[#C86D2D]">
                  ₹{confirmedOrder.total_amount}
                </span>{" "}
                has been logged with our kitchen.
              </p>
              <div className="rounded-xl bg-[#FFFDF9] p-3 text-xs text-[#5E564F]">
                Payment Status: <strong>Pay on Pickup / Delivery / Counter</strong>
              </div>
              <button
                onClick={() => {
                  setConfirmedOrder(null);
                  closeCart();
                }}
                className="w-full rounded-full bg-[#26221E] py-3 text-xs font-semibold text-[#F5ECE0] hover:bg-[#C86D2D] transition"
              >
                Continue Exploring Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingBag className="mx-auto h-12 w-12 text-[#E0A12E]" />
              <p className="font-display text-2xl text-[#26221E]">
                Your order bag is empty
              </p>
              <p className="text-sm text-[#5E564F]">
                Explore our handcrafted burgers, pizzas, shakes &amp; tandoori
                specialties.
              </p>
              <button
                onClick={closeCart}
                className="inline-block rounded-full bg-[#26221E] px-6 py-2.5 text-xs font-semibold text-[#F5ECE0] hover:bg-[#C86D2D] transition"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 rounded-2xl bg-[#FFFDF9] p-3 border border-[#E0A12E]/25 shadow-xs"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${
                            item.dietary === "veg"
                              ? "bg-emerald-600"
                              : "bg-red-600"
                          }`}
                        />
                        <h4 className="font-display text-base font-medium truncate">
                          {item.name}
                        </h4>
                      </div>
                      {item.size && (
                        <p className="text-xs text-[#5E564F]">{item.size}</p>
                      )}
                      <p className="text-sm font-semibold text-[#C86D2D] mt-1">
                        ₹{(item.price * item.quantity).toFixed(0)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQty(item.key, -1)}
                        className="h-7 w-7 rounded-full flex items-center justify-center bg-[#F5ECE0] hover:bg-[#26221E] hover:text-[#F5ECE0] transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.key, 1)}
                        className="h-7 w-7 rounded-full flex items-center justify-center bg-[#F5ECE0] hover:bg-[#26221E] hover:text-[#F5ECE0] transition"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="ml-1 p-1 text-[#5E564F] hover:text-red-700"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details Form */}
              <div className="space-y-3 border-t border-[#E0A12E]/25 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C86D2D]">
                  Guest &amp; Service Details
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "dine-in", label: "Dine-In" },
                      { id: "pickup", label: "Pickup" },
                      { id: "delivery", label: "Delivery" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOrderType(opt.id)}
                      className={`rounded-full py-2 text-xs font-semibold transition ${
                        orderType === opt.id
                          ? "bg-[#26221E] text-[#F5ECE0]"
                          : "bg-[#F5ECE0] text-[#5E564F] hover:bg-[#E0A12E]/30"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-full border border-[#E0A12E]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm focus:border-[#C86D2D] focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-full border border-[#E0A12E]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm focus:border-[#C86D2D] focus:outline-none"
                />
                {orderType !== "pickup" && (
                  <input
                    type="text"
                    placeholder={
                      orderType === "dine-in"
                        ? "Table Number or Arrival Time (optional)"
                        : "Delivery Address in Nihal Singh Wala *"
                    }
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-full border border-[#E0A12E]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm focus:border-[#C86D2D] focus:outline-none"
                  />
                )}
                <textarea
                  rows={2}
                  placeholder="Special cooking instructions (spice level, no onion, etc.)"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full rounded-2xl border border-[#E0A12E]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm focus:border-[#C86D2D] focus:outline-none"
                />
                {error && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-[#E0A12E]/25 bg-[#F5ECE0] px-6 py-4 space-y-3">
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Order Total</span>
              <span className="font-display text-2xl text-[#C86D2D]">
                ₹{subtotal.toFixed(0)}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitOrder("whatsapp")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26221E] py-3.5 text-xs font-semibold text-[#F5ECE0] shadow-sm hover:bg-[#C86D2D] transition disabled:opacity-60"
              >
                <MessageCircle className="h-4 w-4 text-[#E0A12E]" />
                {submitting ? "Sending..." : "Order via WhatsApp"}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitOrder("online")}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C86D2D] bg-[#FFFDF9] py-3 text-xs font-semibold text-[#26221E] hover:bg-[#E0A12E]/25 transition disabled:opacity-60"
              >
                Place Online Order (Pay at Counter / Delivery)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
