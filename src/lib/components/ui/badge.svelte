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
    default: 'bg-[var(--foreground)] text-[var(--background)]',
    secondary: 'bg-[var(--muted)] text-[var(--foreground)]',
    destructive: 'bg-[var(--destructive)]/10 text-[var(--destructive)] border border-[var(--destructive)]/20',
    outline: 'text-[var(--foreground)] border border-[var(--border)]',
    success: 'bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20',
    warning: 'bg-[var(--warning)]/10 text-[var(--warning)] border border-[var(--warning)]/20'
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
