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
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-yellow-100 text-yellow-800' },
    payment_confirmed: { label: 'Pembayaran Dikonfirmasi', color: 'bg-blue-100 text-blue-800' },
    item_shipped: { label: 'Barang Dikirim', color: 'bg-purple-100 text-purple-800' },
    item_received: { label: 'Barang Diterima', color: 'bg-indigo-100 text-indigo-800' },
    completed: { label: 'Selesai', color: 'bg-green-100 text-green-800' },
    disputed: { label: 'Sengketa', color: 'bg-red-100 text-red-800' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-100 text-gray-800' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-100 text-orange-800' }
  };
</script>

<div role="button" tabindex="0" class="rounded-lg border bg-[var(--card)] p-4 hover:shadow-md transition-shadow cursor-pointer" onclick={() => onAction?.(transaction.id)} onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') onAction?.(transaction.id); }}>
  <div class="flex items-start justify-between">
    <div class="flex-1">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-xs font-mono text-[var(--muted-foreground)]">{transaction.id}</span>
        <span class={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', statusConfig[transaction.status].color)}>
          {statusConfig[transaction.status].label}
        </span>
      </div>
      <h3 class="font-semibold text-[var(--foreground)]">{transaction.title}</h3>
      <p class="text-sm text-[var(--muted-foreground)] mt-1">
        {transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>
    </div>
    <div class="text-right">
      <p class="text-lg font-bold text-[var(--foreground)]">{formatCurrency(transaction.amount)}</p>
    </div>
  </div>
</div>
