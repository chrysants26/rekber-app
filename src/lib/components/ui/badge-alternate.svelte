<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn } from '$lib/utils/index.js';

  let {
    class: className = '',
    variant = 'default',
    size = 'default',
    children,
    ...restProps
  }: HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
    size?: 'default' | 'sm' | 'lg';
    children?: Snippet;
  } = $props();

  const variants: Record<string, string> = {
    default: 'bg-[var(--primary)] text-[var(--primary-foreground)]',
    secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)]',
    destructive: 'bg-[var(--destructive)] text-[var(--destructive-foreground)]',
    outline: 'text-[var(--foreground)] border border-current'
  };

  const sizes: Record<string, string> = {
    default: '',
    sm: 'text-xs',
    lg: 'text-sm'
  };
</script>

<div
  class={cn(
    'inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors',
    variants[variant],
    sizes[size],
    className
  )}
  {...restProps}
>
  {@render children?.()}
</div>
