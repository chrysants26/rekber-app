<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { auth } from '$lib/stores/auth.js';
  import { page } from '$app/stores';

  onMount(async () => {
    const accessToken = $page.url.searchParams.get('accessToken');
    const expiresIn = $page.url.searchParams.get('expiresIn');

    if (accessToken && expiresIn) {
      await auth.initialize();
      goto('/dashboard');
    } else {
      goto('/auth/login');
    }
  });
</script>

<div class="min-h-screen flex items-center justify-center bg-[var(--background)]">
  <div class="text-center">
    <div class="w-12 h-12 border-4 border-[var(--foreground)] border-t-transparent rounded-full animate-spin mx-auto"></div>
    <p class="mt-4 text-[var(--muted-foreground)] font-medium">Memproses login Google...</p>
  </div>
</div>
