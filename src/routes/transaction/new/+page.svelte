<script lang="ts">
  import { goto } from '$app/navigation';
  import Header from '$lib/components/header.svelte';
  import { transactions, currentUser, users } from '$lib/stores/index.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);

  let title = $state('');
  let description = $state('');
  let amount = $state(0);
  let category = $state('Elektronik');
  let sellerEmail = $state('');

  let categories = ['Elektronik', 'Fashion', 'Gaming', 'Kendaraan', 'Properti', 'Lainnya'];

  let seller = $derived(users.find(u => u.email === sellerEmail));
  let isValid = $derived(title && description && amount > 0 && seller);

  function handleSubmit() {
    if (!isValid) return;

    const transactionId = transactions.addTransaction({
      title,
      description,
      amount,
      buyerId: $currentUser.id,
      sellerId: seller!.id,
      status: 'waiting_payment',
      paymentDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      category
    });

    goto(`/transaction/${transactionId}`);
  }
</script>

<svelte:head>
  <title>Transaksi Baru - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="container mx-auto px-4 py-8 max-w-2xl">
  <div class="mb-6">
    <a href="/transaction" class="text-sm text-[var(--primary)] hover:underline">← Kembali</a>
  </div>

  <div class="bg-[var(--card)] border rounded-xl p-6">
    <h1 class="text-2xl font-bold mb-6">Buat Transaksi Baru</h1>

    <form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-6">
      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium mb-2">Judul Transaksi</label>
        <input
          id="title"
          type="text"
          bind:value={title}
          placeholder="Contoh: iPhone 15 Pro Max 256GB"
          class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          required
        />
      </div>

      <!-- Description -->
      <div>
        <label for="description" class="block text-sm font-medium mb-2">Deskripsi</label>
        <textarea
          id="description"
          bind:value={description}
          placeholder="Jelaskan detail barang yang akan ditransaksikan..."
          rows="4"
          class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          required
        ></textarea>
      </div>

      <!-- Amount & Category -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="amount" class="block text-sm font-medium mb-2">Harga (Rp)</label>
          <input
            id="amount"
            type="number"
            bind:value={amount}
            min="10000"
            placeholder="0"
            class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            required
          />
        </div>
        <div>
          <label for="category" class="block text-sm font-medium mb-2">Kategori</label>
          <select
            id="category"
            bind:value={category}
            class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          >
            {#each categories as cat}
              <option value={cat}>{cat}</option>
            {/each}
          </select>
        </div>
      </div>

      <!-- Seller Email -->
      <div>
        <label for="seller" class="block text-sm font-medium mb-2">Email Penjual</label>
        <input
          id="seller"
          type="email"
          bind:value={sellerEmail}
          placeholder="email@penjual.com"
          class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          required
        />
        {#if sellerEmail && !seller}
          <p class="text-sm text-[var(--destructive)] mt-1">Email tidak ditemukan dalam sistem</p>
        {/if}
        {#if seller}
          <div class="flex items-center gap-2 mt-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div class="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
              <span class="text-green-500 font-medium text-sm">{seller.name.charAt(0)}</span>
            </div>
            <div>
              <p class="text-sm font-medium">{seller.name}</p>
              <p class="text-xs text-[var(--muted-foreground)]">Terverifikasi ✓</p>
            </div>
          </div>
        {/if}
      </div>

      <!-- Summary -->
      <div class="bg-[var(--secondary)] rounded-lg p-4">
        <h3 class="font-medium mb-3">Ringkasan</h3>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-[var(--muted-foreground)]">Harga Barang</span>
            <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-[var(--muted-foreground)]">Biaya Layanan (2%)</span>
            <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount * 0.02)}</span>
          </div>
          <div class="flex justify-between font-semibold pt-2 border-t">
            <span>Total yang Dibayarkan</span>
            <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount * 1.02)}</span>
          </div>
        </div>
      </div>

      <!-- Submit -->
      <button
        type="submit"
        disabled={!isValid}
        class="w-full bg-[var(--primary)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Buat Transaksi
      </button>
    </form>
  </div>

  <!-- Info -->
  <div class="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
    <div class="flex gap-3">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-blue-500 shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="16" x2="12" y2="12"/>
        <line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
      <div class="text-sm">
        <p class="font-medium text-blue-800 dark:text-blue-200">Bagaimana cara kerjanya?</p>
        <p class="text-blue-700 dark:text-blue-300 mt-1">
          Setelah transaksi dibuat, penjual akan menerima notifikasi. Pembeli perlu melakukan pembayaran dalam 3 hari. Setelah pembayaran dikonfirmasi, penjual dapat mengirim barang.
        </p>
      </div>
    </div>
  </div>
</main>
