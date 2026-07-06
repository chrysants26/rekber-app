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
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-yellow-100 text-yellow-800' },
    payment_confirmed: { label: 'Dikonfirmasi', color: 'bg-blue-100 text-blue-800' },
    item_shipped: { label: 'Dikirim', color: 'bg-purple-100 text-purple-800' },
    item_received: { label: 'Diterima', color: 'bg-indigo-100 text-indigo-800' },
    completed: { label: 'Selesai', color: 'bg-green-100 text-green-800' },
    disputed: { label: 'Sengketa', color: 'bg-red-100 text-red-800' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-100 text-gray-800' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-100 text-orange-800' }
  };
</script>

<svelte:head>
  <title>Dashboard - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="container mx-auto px-4 py-8">
  <!-- Welcome -->
  <div class="mb-8">
    <h1 class="text-3xl font-bold">Selamat Datang, {user.name}! 👋</h1>
    <p class="text-[var(--muted-foreground)] mt-1">Kelola transaksi Anda dari dashboard ini.</p>
  </div>

  <!-- Stats Cards -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-[var(--card)] border rounded-xl p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-[var(--muted-foreground)]">Total Transaksi</p>
          <p class="text-2xl font-bold mt-1">{stats.total}</p>
        </div>
        <div class="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--primary)]">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="bg-[var(--card)] border rounded-xl p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-[var(--muted-foreground)]">Transaksi Aktif</p>
          <p class="text-2xl font-bold mt-1">{stats.active}</p>
        </div>
        <div class="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-blue-500">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="bg-[var(--card)] border rounded-xl p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-[var(--muted-foreground)]">Berhasil</p>
          <p class="text-2xl font-bold mt-1">{stats.completed}</p>
        </div>
        <div class="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-green-500">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="bg-[var(--card)] border rounded-xl p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-[var(--muted-foreground)]">Total Nilai</p>
          <p class="text-2xl font-bold mt-1">{formatCurrency(stats.totalAmount)}</p>
        </div>
        <div class="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-purple-500">
            <line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        </div>
      </div>
    </div>
  </div>

  <!-- Quick Actions -->
  <div class="grid md:grid-cols-3 gap-4 mb-8">
    <a href="/transaction" class="bg-[var(--primary)] text-white rounded-xl p-6 hover:bg-[var(--primary)]/90 transition-colors">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold">Buat Transaksi Baru</p>
          <p class="text-sm text-white/80">Mulai transaksi escrow</p>
        </div>
      </div>
    </a>
    <a href="/transaction" class="bg-[var(--card)] border rounded-xl p-6 hover:shadow-md transition-shadow">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-blue-500">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold">Cari Transaksi</p>
          <p class="text-sm text-[var(--muted-foreground)]">Cari berdasarkan ID</p>
        </div>
      </div>
    </a>
    <a href="/dashboard" class="bg-[var(--card)] border rounded-xl p-6 hover:shadow-md transition-shadow">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-green-500">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold">Bantuan</p>
          <p class="text-sm text-[var(--muted-foreground)]">FAQ & panduan</p>
        </div>
      </div>
    </a>
  </div>

  <!-- Recent Transactions -->
  <div class="bg-[var(--card)] border rounded-xl">
    <div class="flex items-center justify-between p-6 border-b">
      <h2 class="text-xl font-semibold">Transaksi Terbaru</h2>
      <a href="/transaction" class="text-sm text-[var(--primary)] hover:underline">Lihat Semua →</a>
    </div>
    <div class="divide-y">
      {#each userTransactions.slice(0, 5) as transaction}
        <a href="/transaction/{transaction.id}" class="block p-4 hover:bg-[var(--accent)] transition-colors">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-[var(--secondary)] flex items-center justify-center">
                <span class="text-lg">
                  {#if transaction.status === 'completed'}✓{:else if transaction.status === 'disputed'}⚠{:else}📦{/if}
                </span>
              </div>
              <div>
                <p class="font-medium">{transaction.title}</p>
                <p class="text-sm text-[var(--muted-foreground)]">{transaction.id}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="font-semibold">{formatCurrency(transaction.amount)}</p>
              <span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium {statusConfig[transaction.status]?.color || 'bg-gray-100'}">
                {statusConfig[transaction.status]?.label || transaction.status}
              </span>
            </div>
          </div>
        </a>
      {/each}
      {#if userTransactions.length === 0}
        <div class="p-8 text-center text-[var(--muted-foreground)]">
          <p>Belum ada transaksi.</p>
        </div>
      {/if}
    </div>
  </div>
</main>
