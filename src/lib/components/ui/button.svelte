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
  }: HTMLAttributes<HTMLButtonElement> & {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    children?: Snippet;
  } = $props();

  const variants: Record<string, string> = {
    default: 'bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--foreground)]/90 shadow-sm',
    destructive: 'bg-[var(--destructive)] text-[var(--destructive-foreground)] hover:bg-[var(--destructive)]/90 shadow-sm',
    outline: 'border border-[var(--input)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
    secondary: 'bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted)]/80',
    ghost: 'hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]',
    link: 'text-[var(--primary)] underline-offset-4 hover:underline'
  };

  const sizes: Record<string, string> = {
    default: 'h-10 px-4 py-2 rounded-xl',
    sm: 'h-9 rounded-xl px-3',
    lg: 'h-12 rounded-xl px-8',
    icon: 'h-10 w-10 rounded-xl'
  };

  let combinedClass = $derived(
    cn(
      'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      variants[variant],
      sizes[size],
      className
    )
  );
</script>

<button class={combinedClass} {...restProps}>
  {@render children?.()}
</button>
