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
      paymentDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      category
    });
    goto(`/transaction/${transactionId}`);
  }

  function formatRupiah(val: number): string {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  }
</script>

<svelte:head>
  <title>Transaksi Baru - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="max-w-2xl mx-auto px-6 py-8">
  <div class="mb-6">
    <a href="/transaction" class="inline-flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
      Kembali
    </a>
  </div>

  <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8">
    <h1 class="text-2xl font-bold mb-1 tracking-tight">Buat Transaksi Baru</h1>
    <p class="text-[var(--muted-foreground)] mb-8">Isi detail transaksi untuk memulai escrow</p>

    <form onsubmit={(e) => { e.preventDefault(); handleSubmit(); }} class="space-y-6">
      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium mb-2">Judul Transaksi</label>
        <input id="title" type="text" bind:value={title} placeholder="Contoh: iPhone 15 Pro Max 256GB"
          class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all" required />
      </div>

      <!-- Description -->
      <div>
        <label for="description" class="block text-sm font-medium mb-2">Deskripsi</label>
        <textarea id="description" bind:value={description} placeholder="Jelaskan detail barang yang akan ditransaksikan..." rows="4"
          class="w-full px-4 py-3 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all resize-none" required></textarea>
      </div>

      <!-- Amount & Category -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="amount" class="block text-sm font-medium mb-2">Harga (Rp)</label>
          <input id="amount" type="number" bind:value={amount} min="10000" placeholder="0"
            class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all" required />
        </div>
        <div>
          <label for="category" class="block text-sm font-medium mb-2">Kategori</label>
          <select id="category" bind:value={category}
            class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] transition-all cursor-pointer">
            {#each categories as cat}
              <option value={cat}>{cat}</option>
            {/each}
          </select>
        </div>
      </div>

      <!-- Seller Email -->
      <div>
        <label for="seller" class="block text-sm font-medium mb-2">Email Penjual</label>
        <input id="seller" type="email" bind:value={sellerEmail} placeholder="email@penjual.com"
          class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all" required />
        {#if sellerEmail && !seller}
          <p class="text-sm text-[var(--destructive)] mt-2 flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            Email tidak ditemukan dalam sistem
          </p>
        {/if}
        {#if seller}
          <div class="flex items-center gap-3 mt-3 p-3 bg-[var(--success)]/5 border border-[var(--success)]/20 rounded-xl animate-scale-in">
            <div class="w-9 h-9 rounded-xl bg-[var(--success)]/10 flex items-center justify-center">
              <span class="text-[var(--success)] font-semibold text-sm">{seller.name.charAt(0)}</span>
            </div>
            <div>
              <p class="text-sm font-medium">{seller.name}</p>
              <p class="text-xs text-[var(--success)] flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                Terverifikasi
              </p>
            </div>
          </div>
        {/if}
      </div>

      <!-- Summary -->
      <div class="bg-[var(--muted)] rounded-xl p-5">
        <h3 class="font-medium mb-4">Ringkasan</h3>
        <div class="space-y-2.5 text-sm">
          <div class="flex justify-between">
            <span class="text-[var(--muted-foreground)]">Harga Barang</span>
            <span class="font-medium">{formatRupiah(amount)}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-[var(--muted-foreground)]">Biaya Layanan (2%)</span>
            <span class="font-medium">{formatRupiah(amount * 0.02)}</span>
          </div>
          <div class="flex justify-between font-semibold pt-3 border-t border-[var(--border)]">
            <span>Total yang Dibayarkan</span>
            <span>{formatRupiah(amount * 1.02)}</span>
          </div>
        </div>
      </div>

      <!-- Submit -->
      <button type="submit" disabled={!isValid}
        class="w-full h-12 bg-[var(--foreground)] text-[var(--background)] py-3 rounded-xl font-semibold hover:bg-[var(--foreground)]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md">
        Buat Transaksi
      </button>
    </form>
  </div>

  <!-- Info -->
  <div class="mt-6 bg-[var(--primary)]/5 border border-[var(--primary)]/10 rounded-2xl p-5">
    <div class="flex gap-3">
      <div class="w-8 h-8 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
      </div>
      <div class="text-sm">
        <p class="font-medium text-[var(--foreground)]">Bagaimana cara kerjanya?</p>
        <p class="text-[var(--muted-foreground)] mt-1 leading-relaxed">
          Setelah transaksi dibuat, penjual akan menerima notifikasi. Pembeli perlu melakukan pembayaran dalam 3 hari. Setelah pembayaran dikonfirmasi, penjual dapat mengirim barang.
        </p>
      </div>
    </div>
  </div>
</main>
