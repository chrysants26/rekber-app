<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '$lib/utils/index.js';

  let {
    class: className = '',
    variant = 'default',
    children,
    ...restProps
  }: HTMLAttributes<HTMLSpanElement> & {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';
    children?: Snippet;
  } = $props();

  const variants: Record<string, string> = {
    default: 'bg-[var(--primary)] text-[var(--primary-foreground)]',
    secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)]',
    destructive: 'bg-[var(--destructive)] text-[var(--destructive-foreground)]',
    outline: 'text-[var(--foreground)] border border-current',
    success: 'bg-[var(--success)] text-white',
    warning: 'bg-[var(--warning)] text-black'
  };
</script>

<span
  class={cn(
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
    variants[variant],
    className
  )}
  {...restProps}
>
  {@render children?.()}
</span>
