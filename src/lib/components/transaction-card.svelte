<script lang="ts">
  import { cn, formatCurrency } from '$lib/utils/index.js';
  import type { TransactionStatus } from '$lib/stores/index.js';

  let { transaction, onAction }: {
    transaction: {
      id: string;
      title: string;
      amount: number;
      status: TransactionStatus;
      createdAt: Date;
    };
    onAction?: (id: string) => void;
  } = $props();

  const statusConfig: Record<TransactionStatus, { label: string; color: string }> = {
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-amber-50 text-amber-700 border border-amber-200' },
    payment_confirmed: { label: 'Pembayaran Dikonfirmasi', color: 'bg-blue-50 text-blue-700 border border-blue-200' },
    item_shipped: { label: 'Barang Dikirim', color: 'bg-purple-50 text-purple-700 border border-purple-200' },
    item_received: { label: 'Barang Diterima', color: 'bg-indigo-50 text-indigo-700 border border-indigo-200' },
    completed: { label: 'Selesai', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    disputed: { label: 'Sengketa', color: 'bg-red-50 text-red-700 border border-red-200' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-50 text-gray-600 border border-gray-200' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-50 text-orange-700 border border-orange-200' }
  };
</script>

<div role="button" tabindex="0"
  class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 card-hover cursor-pointer"
  onclick={() => onAction?.(transaction.id)}
  onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') onAction?.(transaction.id); }}>
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-4">
      <div class="w-11 h-11 rounded-xl bg-[var(--muted)] flex items-center justify-center shrink-0">
        {#if transaction.status === 'completed'}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        {:else if transaction.status === 'disputed'}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        {:else}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--muted-foreground)" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
        {/if}
      </div>
      <div>
        <div class="flex items-center gap-2 mb-0.5">
          <span class="text-xs font-mono text-[var(--muted-foreground)]">{transaction.id}</span>
        </div>
        <h3 class="font-semibold text-[var(--foreground)]">{transaction.title}</h3>
        <p class="text-sm text-[var(--muted-foreground)] mt-0.5">
          {transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <span class={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium', statusConfig[transaction.status].color)}>
        {statusConfig[transaction.status].label}
      </span>
      <p class="text-lg font-bold text-[var(--foreground)] w-36 text-right">{formatCurrency(transaction.amount)}</p>
    </div>
  </div>
</div>
