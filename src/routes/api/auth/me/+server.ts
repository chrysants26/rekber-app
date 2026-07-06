import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { verifyAccessToken } from '$lib/server/jwt.js';
import { authStore } from '$lib/server/users.js';

export const GET: RequestHandler = async ({ request }) => {
  try {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader?.startsWith('Bearer ')) {
      return json({ error: 'Token tidak ditemukan' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyAccessToken(token);

    if (!payload) {
      return json({ error: 'Token tidak valid atau expired' }, { status: 401 });
    }

    const user = authStore.findUserById(payload.userId);

    if (!user) {
      return json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return json({ user: userWithoutPassword });
  } catch (error) {
    return json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
};
