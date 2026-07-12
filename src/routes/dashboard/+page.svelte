<script lang="ts">
  import Header from '$lib/components/header.svelte';
  import { currentUser, transactions } from '$lib/stores/index.js';
  import { formatCurrency } from '$lib/utils/index.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);

  let user = $derived($currentUser);
  let userTransactions = $derived(
    $transactions.filter(t => t.buyerId === user.id || t.sellerId === user.id)
  );

  let stats = $derived({
    total: userTransactions.length,
    active: userTransactions.filter(t => !['completed', 'cancelled', 'refunded'].includes(t.status)).length,
    completed: userTransactions.filter(t => t.status === 'completed').length,
    totalAmount: userTransactions.reduce((sum, t) => sum + t.amount, 0)
  });

  const statusConfig: Record<string, { label: string; color: string }> = {
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-amber-50 text-amber-700 border border-amber-200' },
    payment_confirmed: { label: 'Dikonfirmasi', color: 'bg-blue-50 text-blue-700 border border-blue-200' },
    item_shipped: { label: 'Dikirim', color: 'bg-purple-50 text-purple-700 border border-purple-200' },
    item_received: { label: 'Diterima', color: 'bg-indigo-50 text-indigo-700 border border-indigo-200' },
    completed: { label: 'Selesai', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    disputed: { label: 'Sengketa', color: 'bg-red-50 text-red-700 border border-red-200' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-50 text-gray-600 border border-gray-200' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-50 text-orange-700 border border-orange-200' }
  };
</script>

<svelte:head>
  <title>Dashboard - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="max-w-7xl mx-auto px-6 py-8">
  <!-- Welcome -->
  <div class="mb-8">
    <h1 class="text-3xl font-bold tracking-tight">Selamat Datang, {user.name}!</h1>
    <p class="text-[var(--muted-foreground)] mt-1.5">Kelola transaksi Anda dari dashboard ini.</p>
  </div>

  <!-- Stats Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {#each [
      { label: 'Total Transaksi', value: stats.total, icon: 'doc', color: 'bg-[var(--primary)]/10 text-[var(--primary)]' },
      { label: 'Transaksi Aktif', value: stats.active, icon: 'clock', color: 'bg-blue-500/10 text-blue-500' },
      { label: 'Berhasil', value: stats.completed, icon: 'check', color: 'bg-emerald-500/10 text-emerald-500' },
      { label: 'Total Nilai', value: formatCurrency(stats.totalAmount), icon: 'money', color: 'bg-purple-500/10 text-purple-500' }
    ] as stat}
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 card-hover">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
            <p class="text-2xl font-bold mt-1.5 tracking-tight">{stat.value}</p>
          </div>
          <div class="w-11 h-11 rounded-xl {stat.color} flex items-center justify-center">
            {#if stat.icon === 'doc'}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            {:else if stat.icon === 'clock'}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {:else if stat.icon === 'check'}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            {:else}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            {/if}
          </div>
        </div>
      </div>
    {/each}
  </div>

  <!-- Quick Actions -->
  <div class="grid md:grid-cols-3 gap-4 mb-8">
    <a href="/transaction/new" class="group bg-gradient-to-br from-[var(--primary)] to-[oklch(0.3_0.15_270)] text-white rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--primary)]/20 hover:-translate-y-0.5">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center group-hover:bg-white/25 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold">Buat Transaksi Baru</p>
          <p class="text-sm text-white/70 mt-0.5">Mulai transaksi escrow</p>
        </div>
      </div>
    </a>
    <a href="/transaction" class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 card-hover">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold text-[var(--foreground)]">Cari Transaksi</p>
          <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Cari berdasarkan ID</p>
        </div>
      </div>
    </a>
    <a href="/" class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 card-hover">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold text-[var(--foreground)]">Bantuan</p>
          <p class="text-sm text-[var(--muted-foreground)] mt-0.5">FAQ & panduan</p>
        </div>
      </div>
    </a>
  </div>

  <!-- Recent Transactions -->
  <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden">
    <div class="flex items-center justify-between p-6 border-b border-[var(--border)]">
      <h2 class="text-lg font-semibold">Transaksi Terbaru</h2>
      <a href="/transaction" class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors flex items-center gap-1">
        Lihat Semua
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
      </a>
    </div>
    <div>
      {#each userTransactions.slice(0, 5) as transaction}
        <a href="/transaction/{transaction.id}" class="flex items-center justify-between p-4 mx-2 my-1 hover:bg-[var(--accent)] rounded-xl transition-colors group">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl bg-[var(--muted)] flex items-center justify-center group-hover:bg-[var(--primary)]/10 transition-colors">
              {#if transaction.status === 'completed'}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              {:else if transaction.status === 'disputed'}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              {:else}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--muted-foreground)" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              {/if}
            </div>
            <div>
              <p class="font-medium text-[var(--foreground)]">{transaction.title}</p>
              <p class="text-sm text-[var(--muted-foreground)]">{transaction.id}</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium {statusConfig[transaction.status]?.color || 'bg-gray-50 text-gray-600 border border-gray-200'}">
              {statusConfig[transaction.status]?.label || transaction.status}
            </span>
            <p class="font-semibold text-[var(--foreground)] w-32 text-right">{formatCurrency(transaction.amount)}</p>
          </div>
        </a>
      {/each}
      {#if userTransactions.length === 0}
        <div class="p-12 text-center">
          <div class="w-14 h-14 bg-[var(--muted)] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-[var(--muted-foreground)]">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
          <p class="text-[var(--muted-foreground)] font-medium">Belum ada transaksi</p>
          <p class="text-sm text-[var(--muted-foreground)]/60 mt-1">Mulai dengan membuat transaksi baru</p>
        </div>
      {/if}
    </div>
  </div>
</main>
