import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getCategories,
  getEnquiries,
  getGalleryItems,
  getMenuItems,
  getOffers,
  getOrders,
  getReviews,
  getSiteSettings,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const settings = getSiteSettings();
  const categories = getCategories(false);
  const menuItems = getMenuItems(false);
  const offers = getOffers(false);
  const gallery = getGalleryItems();
  const reviews = getReviews(false);
  const orders = getOrders();
  const enquiries = getEnquiries();

  return (
    <AdminDashboardClient
      initialSettings={settings}
      initialCategories={categories}
      initialMenuItems={menuItems}
      initialOffers={offers}
      initialGallery={gallery}
      initialReviews={reviews}
      initialOrders={orders}
      initialEnquiries={enquiries}
    />
  );
}
