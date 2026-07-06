import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { verifyAccessToken } from '$lib/server/jwt.js';
import { transactions } from '$lib/stores/index.js';
import { get } from 'svelte/store';

// Middleware to verify JWT and get user
function getUserFromRequest(request: Request): { userId: string; role: string } | null {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyAccessToken(token);
  if (!payload) {
    return null;
  }

  return { userId: payload.userId, role: payload.role };
}

// GET /api/transactions/[id] - Get single transaction
export const GET: RequestHandler = async ({ params, request }) => {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return json({ error: 'Unauthorized' }, { status: 401 });
    }

    const allTransactions = get(transactions);
    const transaction = allTransactions.find(t => t.id === params.id);

    if (!transaction) {
      return json({ error: 'Transaksi tidak ditemukan' }, { status: 404 });
    }

    // WEB-005 FIX: Server-side authorization check
    const isBuyer = transaction.buyerId === user.userId;
    const isSeller = transaction.sellerId === user.userId;
    const isAdmin = user.role === 'admin';

    if (!isBuyer && !isSeller && !isAdmin) {
      return json({ error: 'Akses ditolak' }, { status: 403 });
    }

    return json({
      transaction,
      userRole: isBuyer ? 'buyer' : isSeller ? 'seller' : 'admin'
    });
  } catch (error) {
    return json({ error: 'Internal server error' }, { status: 500 });
  }
};
