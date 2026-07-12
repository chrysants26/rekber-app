<script lang="ts">
  import { cn } from '$lib/utils/index.js';
  import type { TransactionStatus } from '$lib/stores/index.js';

  const steps: { status: TransactionStatus; label: string }[] = [
    { status: 'waiting_payment', label: 'Pembayaran' },
    { status: 'payment_confirmed', label: 'Dikonfirmasi' },
    { status: 'item_shipped', label: 'Dikirim' },
    { status: 'item_received', label: 'Diterima' },
    { status: 'completed', label: 'Selesai' }
  ];

  let { currentStatus }: { currentStatus: TransactionStatus } = $props();

  const statusOrder: Record<TransactionStatus, number> = {
    cancelled: -1,
    refunded: -1,
    disputed: -1,
    waiting_payment: 0,
    payment_confirmed: 1,
    item_shipped: 2,
    item_received: 3,
    completed: 4
  };

  const currentIndex = $derived(statusOrder[currentStatus] ?? -1);
</script>

<div class="w-full">
  <div class="flex items-center justify-between">
    {#each steps as step, index}
      {@const isActive = statusOrder[step.status] <= currentIndex}
      {@const isCurrent = step.status === currentStatus}
      <div class="flex flex-col items-center flex-1">
        <div class="flex items-center w-full">
          {#if index > 0}
            <div class={cn('h-1 flex-1 rounded-full transition-all duration-500', isActive ? 'bg-[var(--foreground)]' : 'bg-[var(--muted)]')}></div>
          {/if}
          <div class={cn(
            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 shrink-0',
            isCurrent ? 'bg-[var(--foreground)] text-[var(--background)] ring-4 ring-[var(--foreground)]/10' :
            isActive ? 'bg-[var(--foreground)] text-[var(--background)]' :
            'bg-[var(--muted)] text-[var(--muted-foreground)]'
          )}>
            {#if isActive && !isCurrent}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            {:else}
              {index + 1}
            {/if}
          </div>
          {#if index < steps.length - 1}
            <div class={cn('h-1 flex-1 rounded-full transition-all duration-500', isActive && statusOrder[steps[index + 1].status] <= currentIndex ? 'bg-[var(--foreground)]' : 'bg-[var(--muted)]')}></div>
          {/if}
        </div>
        <span class={cn('text-xs mt-2.5 text-center transition-colors', isActive ? 'text-[var(--foreground)] font-medium' : 'text-[var(--muted-foreground)]')}>
          {step.label}
        </span>
      </div>
    {/each}
  </div>
</div>
