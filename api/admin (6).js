// api/admin.js
// Combines what used to be two separate files (admin-orders.js + mark-otc-paid.js)
// into one, to stay under Vercel Hobby's 12-serverless-function limit.
//
// GET  /api/admin        → returns all orders (for the dashboard)
// POST /api/admin        → { orderId, paid } → marks an order's OTC payout as paid/unpaid
//
// Both require the x-admin-key header matching ADMIN_API_KEY.

import { supabase } from "../lib/supabase.js";

export default async function handler(req, res) {
  const providedKey = req.headers["x-admin-key"];
  if (!providedKey || providedKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    // ── Customer reviews: GET /api/admin?report=reviews (all, newest first)
    if (req.query && req.query.report === "reviews") {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select("id, product_name, name, rating, comment, approved, created_at")
          .order("created_at", { ascending: false });
        if (error) throw error;
        return res.status(200).json(data || []);
      } catch (err) {
        console.error("Reviews fetch error:", err);
        return res.status(500).json({ error: "Failed to fetch reviews" });
      }
    }
    // ── Website analytics (unique visitors, daily breakdown, referrers) ──
    // GET /api/admin?report=views — separate from the orders list below.
    if (req.query && req.query.report === "views") {
      try {
        const { data, error } = await supabase
          .from("page_views")
          .select("visitor_id, referrer, created_at");
        if (error) throw error;
        const rows = data || [];

        const totalViews = rows.length;
        const uniqueVisitors = new Set(rows.map(r => r.visitor_id)).size;

        // Daily breakdown — last 30 days with any activity, newest first
        const dayMap = {};
        rows.forEach(r => {
          const day = new Date(r.created_at).toISOString().slice(0, 10);
          if (!dayMap[day]) dayMap[day] = { views: 0, visitors: new Set() };
          dayMap[day].views++;
          dayMap[day].visitors.add(r.visitor_id);
        });
        const daily = Object.entries(dayMap)
          .map(([day, v]) => ({ day, views: v.views, uniqueVisitors: v.visitors.size }))
          .sort((a, b) => b.day.localeCompare(a.day))
          .slice(0, 30);

        // Referrers — grouped by hostname (falls back to "Direct / Unknown")
        const refMap = {};
        rows.forEach(r => {
          let source = "Direct / Unknown";
          if (r.referrer) {
            try { source = new URL(r.referrer).hostname.replace(/^www\./, ""); }
            catch { source = r.referrer; }
          }
          refMap[source] = (refMap[source] || 0) + 1;
        });
        const referrers = Object.entries(refMap)
          .map(([source, count]) => ({ source, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 15);

        return res.status(200).json({ totalViews, uniqueVisitors, daily, referrers });
      } catch (err) {
        console.error("Analytics fetch error:", err);
        return res.status(500).json({ error: "Failed to fetch analytics" });
      }
    }

    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return res.status(200).json(data || []);
    } catch (err) {
      console.error("Admin orders fetch error:", err);
      return res.status(500).json({ error: "Failed to fetch orders" });
    }
  }

  if (req.method === "POST") {
    // ── Review moderation: POST { reviewId, action: "approve" | "unapprove" | "delete" }
    if (req.body && req.body.reviewId !== undefined) {
      try {
        const id = Number(req.body.reviewId);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Bad reviewId" });
        if (req.body.action === "delete") {
          const { error } = await supabase.from("reviews").delete().eq("id", id);
          if (error) throw error;
        } else {
          const { error } = await supabase.from("reviews").update({ approved: req.body.action === "approve" }).eq("id", id);
          if (error) throw error;
        }
        return res.status(200).json({ success: true });
      } catch (err) {
        console.error("Review update error:", err);
        return res.status(500).json({ error: "Failed to update review" });
      }
    }

    try {
      const { orderId, paid } = req.body;
      if (!orderId) return res.status(400).json({ error: "Missing orderId" });

      const { error } = await supabase
        .from("orders")
        .update({ otc_paid: Boolean(paid) })
        .eq("order_id", orderId);
      if (error) throw error;

      return res.status(200).json({ success: true });
    } catch (err) {
      console.error("Mark OTC paid error:", err);
      return res.status(500).json({ error: "Failed to update" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
