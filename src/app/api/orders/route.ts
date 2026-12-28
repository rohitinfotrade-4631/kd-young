import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDb, getOrders } from "@/lib/db";
import type { OrderItemPayload } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getOrders());
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      customer_name: string;
      customer_phone: string;
      order_type: "dine-in" | "pickup" | "delivery";
      delivery_address?: string;
      instructions?: string;
      items: OrderItemPayload[];
      order_channel?: "online" | "whatsapp";
    };

    if (
      !body.customer_name?.trim() ||
      !body.customer_phone?.trim() ||
      !Array.isArray(body.items) ||
      body.items.length === 0
    ) {
      return NextResponse.json(
        { error: "Name, phone, and at least one item are required." },
        { status: 400 }
      );
    }

    const total = body.items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );
    const code = `KDY-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const res = getDb()
      .prepare(
        `INSERT INTO orders (order_code, customer_name, customer_phone, order_type, delivery_address, instructions, items_json, total_amount, order_channel, status, payment_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'unpaid')`
      )
      .run(
        code,
        body.customer_name.trim(),
        body.customer_phone.trim(),
        body.order_type || "pickup",
        body.delivery_address?.trim() || "",
        body.instructions?.trim() || "",
        JSON.stringify(body.items),
        total,
        body.order_channel || "online"
      );

    return NextResponse.json({
      ok: true,
      id: res.lastInsertRowid,
      order_code: code,
      total_amount: total,
      payment_status: "unpaid",
    });
  } catch (err) {
    console.error("Order creation error:", err);
    return NextResponse.json(
      { error: "Failed to submit order" },
      { status: 500 }
    );
  }
}
