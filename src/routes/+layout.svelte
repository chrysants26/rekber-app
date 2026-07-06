<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { auth } from '$lib/stores/auth.js';

  let { children } = $props();

  onMount(() => {
    // Initialize auth state from stored token
    // This will try to refresh the token if it exists
    // If no token exists, it will just set authenticated to false
    try {
      auth.initialize();
    } catch (e) {
      console.error('[LAYOUT] Auth initialization error:', e);
    }
  });
</script>

<div class="min-h-screen flex flex-col overscroll-none">
  {@render children()}
</div>
