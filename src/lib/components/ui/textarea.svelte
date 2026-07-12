<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import { cn } from '$lib/utils/index.js';

  let {
    class: className = '',
    value = $bindable(),
    ...restProps
  }: HTMLTextareaAttributes & {
    value?: string;
  } = $props();
</script>

<textarea
  bind:value
  class={cn(
    'flex min-h-[80px] w-full rounded-xl border border-[var(--input)] bg-[var(--background)] px-4 py-3 text-sm ring-offset-[var(--background)] placeholder:text-[var(--muted-foreground)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all resize-none',
    className
  )}
  {...restProps}
/>
