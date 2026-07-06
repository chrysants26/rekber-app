import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { authStore } from '$lib/server/users.js';

export const POST: RequestHandler = async ({ cookies }) => {
  try {
    const refreshToken = cookies.get('refreshToken');

    if (refreshToken) {
      authStore.logout(refreshToken);
    }

    cookies.delete('refreshToken', { path: '/' });

    return json({ message: 'Logout berhasil' });
  } catch (error) {
    return json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
};
