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
            <div class={cn('h-1 flex-1 transition-colors', isActive ? 'bg-[var(--primary)]' : 'bg-[var(--border)]')}></div>
          {/if}
          <div class={cn(
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors shrink-0',
            isCurrent ? 'bg-[var(--primary)] text-white ring-4 ring-[var(--primary)]/20' :
            isActive ? 'bg-[var(--primary)] text-white' :
            'bg-[var(--secondary)] text-[var(--muted-foreground)]'
          )}>
            {index + 1}
          </div>
          {#if index < steps.length - 1}
            <div class={cn('h-1 flex-1 transition-colors', isActive && statusOrder[steps[index + 1].status] <= currentIndex ? 'bg-[var(--primary)]' : 'bg-[var(--border)]')}></div>
          {/if}
        </div>
        <span class={cn('text-xs mt-2 text-center', isActive ? 'text-[var(--foreground)] font-medium' : 'text-[var(--muted-foreground)]')}>
          {step.label}
        </span>
      </div>
    {/each}
  </div>
</div>
