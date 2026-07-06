import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { verifyAccessToken } from "$lib/server/jwt.js";
import { transactions } from "$lib/stores/index.js";
import { get } from "svelte/store";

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

// GET /api/transactions - Get user's transactions
export const GET: RequestHandler = async ({ request }) => {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get transactions where user is buyer or seller
    const allTransactions = get(transactions);
    const userTransactions = allTransactions.filter(
      (t) => t.buyerId === user.userId || t.sellerId === user.userId,
    );

    return json({ transactions: userTransactions });
  } catch (error) {
    return json({ error: "Internal server error" }, { status: 500 });
  }
};

// POST /api/transactions - Create new transaction
export const POST: RequestHandler = async ({ request }) => {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, description, amount, sellerId, category } =
      await request.json();

    // Input validation
    if (!title || !description || !amount || !sellerId || !category) {
      return json({ error: "Semua field harus diisi" }, { status: 400 });
    }

    // Sanitize inputs (WEB-009)
    const sanitizedTitle = title.replace(/<[^>]*>/g, "").trim();
    const sanitizedDescription = description.replace(/<[^>]*>/g, "").trim();

    if (sanitizedTitle.length < 3 || sanitizedTitle.length > 200) {
      return json(
        { error: "Judul harus antara 3-200 karakter" },
        { status: 400 },
      );
    }

    if (
      sanitizedDescription.length < 10 ||
      sanitizedDescription.length > 2000
    ) {
      return json(
        { error: "Deskripsi harus antara 10-2000 karakter" },
        { status: 400 },
      );
    }

    if (amount < 10000 || amount > 10000000000) {
      return json({ error: "Jumlah tidak valid" }, { status: 400 });
    }

    // SEC-003 FIX: Prevent self-transaction
    if (sellerId === user.userId) {
      return json(
        { error: "Tidak bisa membuat transaksi dengan diri sendiri" },
        { status: 400 },
      );
    }

    // Create transaction
    const transactionId = transactions.addTransaction({
      title: sanitizedTitle,
      description: sanitizedDescription,
      amount,
      buyerId: user.userId,
      sellerId,
      status: "waiting_payment",
      paymentDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      category,
    });

    return json({ transactionId }, { status: 201 });
  } catch (error) {
    return json({ error: "Internal server error" }, { status: 500 });
  }
};
