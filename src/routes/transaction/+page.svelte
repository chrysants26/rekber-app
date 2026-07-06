<script lang="ts">
  import Header from '$lib/components/header.svelte';
  import TransactionCard from '$lib/components/transaction-card.svelte';
  import { transactions } from '$lib/stores/index.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);

  let searchQuery = $state('');
  let statusFilter = $state('all');
  let sortBy = $state('newest');

  let filteredTransactions = $derived(
    $transactions
      .filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return b.createdAt.getTime() - a.createdAt.getTime();
        if (sortBy === 'oldest') return a.createdAt.getTime() - b.createdAt.getTime();
        if (sortBy === 'highest') return b.amount - a.amount;
        return a.amount - b.amount;
      })
  );

  function handleTransactionClick(id: string) {
    window.location.href = `/transaction/${id}`;
  }
</script>

<svelte:head>
  <title>Transaksi - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="container mx-auto px-4 py-8">
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
    <div>
      <h1 class="text-3xl font-bold">Daftar Transaksi</h1>
      <p class="text-[var(--muted-foreground)] mt-1">Kelola semua transaksi escrow Anda</p>
    </div>
    <a href="/transaction/new" class="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14"/>
      </svg>
      Transaksi Baru
    </a>
  </div>

  <!-- Filters -->
  <div class="bg-[var(--card)] border rounded-xl p-4 mb-6">
    <div class="flex flex-col md:flex-row gap-4">
      <div class="flex-1">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            bind:value={searchQuery}
            placeholder="Cari transaksi..."
            class="w-full pl-10 pr-4 py-2 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
      </div>
      <select bind:value={statusFilter} class="px-4 py-2 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
        <option value="all">Semua Status</option>
        <option value="waiting_payment">Menunggu Pembayaran</option>
        <option value="payment_confirmed">Dikonfirmasi</option>
        <option value="item_shipped">Dikirim</option>
        <option value="item_received">Diterima</option>
        <option value="completed">Selesai</option>
        <option value="disputed">Sengketa</option>
        <option value="cancelled">Dibatalkan</option>
      </select>
      <select bind:value={sortBy} class="px-4 py-2 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
        <option value="newest">Terbaru</option>
        <option value="oldest">Terlama</option>
        <option value="highest">Harga Tertinggi</option>
        <option value="lowest">Harga Terendah</option>
      </select>
    </div>
  </div>

  <!-- Transaction List -->
  <div class="space-y-4">
    {#each filteredTransactions as transaction (transaction.id)}
      <TransactionCard {transaction} onAction={handleTransactionClick} />
    {/each}
    {#if filteredTransactions.length === 0}
      <div class="bg-[var(--card)] border rounded-xl p-12 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="mx-auto text-[var(--muted-foreground)] mb-4">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
        <p class="text-[var(--muted-foreground)] text-lg">Tidak ada transaksi ditemukan</p>
        <a href="/transaction/new" class="inline-flex items-center gap-2 mt-4 text-[var(--primary)] hover:underline">
          Buat transaksi baru →
        </a>
      </div>
    {/if}
  </div>
</main>
