<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { isAuthenticated } from '$lib/stores/auth.js';
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';

  let { children } = $props();
  let isLoggedIn = $derived($isAuthenticated);

  onMount(() => {
    if (!isLoggedIn && browser) {
      goto('/auth/login');
    }
  });
</script>

{#if isLoggedIn}
  {@render children()}
{:else}
  <div class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <div class="animate-spin h-8 w-8 border-4 border-[var(--primary)] border-t-transparent rounded-full mx-auto"></div>
      <p class="mt-4 text-[var(--muted-foreground)]">Memuat...</p>
    </div>
  </div>
{/if}
