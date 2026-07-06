import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { verifyAccessToken } from "$lib/server/jwt.js";
import { transactions } from "$lib/stores/index.js";
import { get } from "svelte/store";
import { validateOrigin } from "$lib/utils/csrf.js";

// Allowed origins
const ALLOWED_ORIGINS = [
  process.env.APP_URL || "http://localhost:5173",
  "http://localhost:3000",
];

// Middleware to verify JWT and get user
function getUserFromRequest(
  request: Request,
): { userId: string; role: string } | null {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyAccessToken(token);
  if (!payload) {
    return null;
  }

  return { userId: payload.userId, role: payload.role };
}

// Valid status transitions
const validTransitions: Record<
  string,
  { buyer?: string[]; seller?: string[]; admin?: string[] }
> = {
  waiting_payment: {
    buyer: ["cancelled"],
    seller: ["cancelled"],
  },
  payment_confirmed: {
    buyer: ["item_received", "disputed", "cancelled"],
    seller: ["item_shipped"],
  },
  item_shipped: {
    buyer: ["item_received", "disputed"],
    seller: [],
  },
  item_received: {
    buyer: ["completed", "disputed"],
    seller: [],
  },
  completed: {
    buyer: [],
    seller: [],
    admin: ["refunded"],
  },
  disputed: {
    buyer: [],
    seller: [],
    admin: ["completed", "refunded", "cancelled"],
  },
};

// Action to status mapping
const actionToStatus: Record<string, string> = {
  confirm_payment: "payment_confirmed",
  ship_item: "item_shipped",
  confirm_received: "item_received",
  release_funds: "completed",
  dispute: "disputed",
  cancel: "cancelled",
};

// POST /api/transactions/[id]/action - Perform transaction action
export const POST: RequestHandler = async ({ params, request }) => {
  try {
    // CSRF Protection: Validate origin
    if (!validateOrigin(request, ALLOWED_ORIGINS)) {
      return json({ error: "Origin tidak valid" }, { status: 403 });
    }

    const user = getUserFromRequest(request);
    if (!user) {
      return json({ error: "Unauthorized" }, { status: 401 });
    }

    const { action, notes } = await request.json();

    if (!action || !actionToStatus[action]) {
      return json({ error: "Aksi tidak valid" }, { status: 400 });
    }

    const allTransactions = get(transactions);
    const transaction = allTransactions.find((t) => t.id === params.id);

    if (!transaction) {
      return json({ error: "Transaksi tidak ditemukan" }, { status: 404 });
    }

    // Determine user role in this transaction
    const isBuyer = transaction.buyerId === user.userId;
    const isSeller = transaction.sellerId === user.userId;
    const isAdmin = user.role === "admin";

    if (!isBuyer && !isSeller && !isAdmin) {
      return json({ error: "Akses ditolak" }, { status: 403 });
    }

    const userRole = isBuyer ? "buyer" : isSeller ? "seller" : "admin";
    const targetStatus = actionToStatus[action];

    // Check if transition is valid
    const allowedTransitions =
      validTransitions[transaction.status]?.[userRole] || [];
    if (!allowedTransitions.includes(targetStatus)) {
      return json(
        { error: "Aksi tidak diizinkan untuk status saat ini" },
        { status: 403 },
      );
    }

    // Validate notes for dispute
    if (action === "dispute" && (!notes || notes.trim().length < 10)) {
      return json(
        { error: "Alasan sengketa harus diisi minimal 10 karakter" },
        { status: 400 },
      );
    }

    // Perform the action
    const updates: Record<string, any> = { status: targetStatus };
    if (notes) {
      updates.notes = notes;
    }
    if (action === "ship_item") {
      updates.shippingProof = "Bukti pengiriman telah diunggah";
    }

    transactions.updateTransaction(params.id, updates);

    return json({ success: true, status: targetStatus });
  } catch (error) {
    return json({ error: "Internal server error" }, { status: 500 });
  }
};
