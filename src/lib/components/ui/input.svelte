<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cn } from '$lib/utils/index.js';

  let {
    class: className = '',
    type = 'text',
    value = $bindable(),
    ...restProps
  }: HTMLInputAttributes & {
    value?: string | number;
  } = $props();
</script>

<input
  {type}
  bind:value
  class={cn(
    'flex h-11 w-full rounded-xl border border-[var(--input)] bg-[var(--background)] px-4 py-2 text-sm ring-offset-[var(--background)] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[var(--muted-foreground)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all',
    className
  )}
  {...restProps}
/>
