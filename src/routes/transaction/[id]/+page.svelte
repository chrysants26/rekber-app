<script lang="ts">
  import { page } from '$app/stores';
  import Header from '$lib/components/header.svelte';
  import ProgressSteps from '$lib/components/progress-steps.svelte';
  import { transactions, users, currentUser } from '$lib/stores/index.js';
  import { formatCurrency } from '$lib/utils/index.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);
  let showConfirmModal = $state(false);
  let confirmAction = $state('');
  let notes = $state('');

  let transactionId = $derived($page.params.id);
  let transaction = $derived($transactions.find(t => t.id === transactionId));

  let buyer = $derived(transaction ? users.find(u => u.id === transaction.buyerId) : null);
  let seller = $derived(transaction ? users.find(u => u.id === transaction.sellerId) : null);
  let isBuyer = $derived(transaction?.buyerId === $currentUser.id);
  let isSeller = $derived(transaction?.sellerId === $currentUser.id);

  const statusConfig: Record<string, { label: string; color: string; description: string }> = {
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-amber-50 text-amber-700 border border-amber-200', description: 'Pembeli perlu melakukan pembayaran sebelum batas waktu.' },
    payment_confirmed: { label: 'Pembayaran Dikonfirmasi', color: 'bg-blue-50 text-blue-700 border border-blue-200', description: 'Pembayaran telah diterima. Penjual dapat mengirim barang.' },
    item_shipped: { label: 'Barang Dikirim', color: 'bg-purple-50 text-purple-700 border border-purple-200', description: 'Penjual telah mengirim barang. Menunggu konfirmasi penerimaan.' },
    item_received: { label: 'Barang Diterima', color: 'bg-indigo-50 text-indigo-700 border border-indigo-200', description: 'Pembeli telah menerima barang. Dana siap dicairkan.' },
    completed: { label: 'Selesai', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', description: 'Transaksi berhasil diselesaikan. Dana telah dicairkan ke penjual.' },
    disputed: { label: 'Sengketa', color: 'bg-red-50 text-red-700 border border-red-200', description: 'Transaksi dalam proses mediasi oleh admin.' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-50 text-gray-600 border border-gray-200', description: 'Transaksi telah dibatalkan. Dana dikembalikan ke pembeli.' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-50 text-orange-700 border border-orange-200', description: 'Dana telah dikembalikan ke pembeli.' }
  };

  function handleConfirmAction() {
    if (!transaction) return;
    if (confirmAction === 'confirm_payment') {
      transactions.updateTransaction(transaction.id, { status: 'payment_confirmed' });
    } else if (confirmAction === 'ship_item') {
      transactions.updateTransaction(transaction.id, { status: 'item_shipped', shippingProof: 'Bukti pengiriman telah diunggah' });
    } else if (confirmAction === 'confirm_received') {
      transactions.updateTransaction(transaction.id, { status: 'item_received' });
    } else if (confirmAction === 'release_funds') {
      transactions.updateTransaction(transaction.id, { status: 'completed' });
    } else if (confirmAction === 'dispute') {
      transactions.updateTransaction(transaction.id, { status: 'disputed', notes });
    } else if (confirmAction === 'cancel') {
      transactions.updateTransaction(transaction.id, { status: 'cancelled' });
    }
    showConfirmModal = false;
    confirmAction = '';
    notes = '';
  }

  function openConfirmModal(action: string) {
    confirmAction = action;
    showConfirmModal = true;
  }
</script>

<svelte:head>
  <title>{transaction?.title || 'Detail Transaksi'} - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<main class="max-w-7xl mx-auto px-6 py-8">
  {#if transaction}
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-[var(--muted-foreground)] mb-6">
      <a href="/transaction" class="hover:text-[var(--foreground)] transition-colors">Transaksi</a>
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
      <span class="text-[var(--foreground)] font-medium">{transaction.id}</span>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Status Card -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h1 class="text-2xl font-bold tracking-tight">{transaction.title}</h1>
              <p class="text-[var(--muted-foreground)] mt-1 font-mono text-sm">{transaction.id}</p>
            </div>
            <span class="inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium {statusConfig[transaction.status]?.color || ''}">
              {statusConfig[transaction.status]?.label || transaction.status}
            </span>
          </div>

          <ProgressSteps currentStatus={transaction.status} />

          <div class="mt-6 p-4 bg-[var(--muted)] rounded-xl">
            <p class="text-sm text-[var(--muted-foreground)] leading-relaxed">
              {statusConfig[transaction.status]?.description || ''}
            </p>
          </div>
        </div>

        <!-- Details -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
          <h2 class="text-lg font-semibold mb-5">Detail Transaksi</h2>
          <div class="space-y-0">
            {#each [
              { label: 'Deskripsi', value: transaction.description },
              { label: 'Kategori', value: transaction.category, badge: true },
              { label: 'Tanggal Dibuat', value: transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) },
              { label: 'Terakhir Diperbarui', value: transaction.updatedAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }
            ] as item}
              <div class="flex justify-between py-3.5 border-b border-[var(--border)]/50 last:border-0">
                <span class="text-[var(--muted-foreground)]">{item.label}</span>
                {#if item.badge}
                  <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-[var(--muted)] text-[var(--foreground)]">{item.value}</span>
                {:else}
                  <span class="text-right max-w-[60%] font-medium">{item.value}</span>
                {/if}
              </div>
            {/each}
            <div class="flex justify-between py-3.5">
              <span class="text-[var(--muted-foreground)]">Batas Pembayaran</span>
              <span class="text-[var(--destructive)] font-medium">
                {transaction.paymentDeadline.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        <!-- Timeline -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
          <h2 class="text-lg font-semibold mb-5">Riwayat</h2>
          <div class="space-y-0">
            <div class="flex gap-4">
              <div class="relative flex flex-col items-center">
                <div class="w-3 h-3 rounded-full bg-[var(--primary)] ring-4 ring-[var(--primary)]/10 z-10"></div>
                <div class="w-px flex-1 bg-[var(--border)]"></div>
              </div>
              <div class="pb-6">
                <p class="font-medium text-[var(--foreground)]">Transaksi dibuat</p>
                <p class="text-sm text-[var(--muted-foreground)] mt-0.5">{transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            {#if transaction.status !== 'waiting_payment'}
              <div class="flex gap-4">
                <div class="relative flex flex-col items-center">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)] ring-4 ring-[var(--primary)]/10 z-10"></div>
                  <div class="w-px flex-1 bg-[var(--border)]"></div>
                </div>
                <div class="pb-6">
                  <p class="font-medium text-[var(--foreground)]">Pembayaran dikonfirmasi</p>
                  <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Dana masuk ke rekening escrow</p>
                </div>
              </div>
            {/if}
            {#if ['item_shipped', 'item_received', 'completed'].includes(transaction.status)}
              <div class="flex gap-4">
                <div class="relative flex flex-col items-center">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)] ring-4 ring-[var(--primary)]/10 z-10"></div>
                  <div class="w-px flex-1 bg-[var(--border)]"></div>
                </div>
                <div class="pb-6">
                  <p class="font-medium text-[var(--foreground)]">Barang dikirim</p>
                  <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Penjual telah mengirim barang</p>
                </div>
              </div>
            {/if}
            {#if ['item_received', 'completed'].includes(transaction.status)}
              <div class="flex gap-4">
                <div class="relative flex flex-col items-center">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)] ring-4 ring-[var(--primary)]/10 z-10"></div>
                  <div class="w-px flex-1 bg-[var(--border)]"></div>
                </div>
                <div class="pb-6">
                  <p class="font-medium text-[var(--foreground)]">Barang diterima</p>
                  <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Pembeli mengonfirmasi penerimaan</p>
                </div>
              </div>
            {/if}
            {#if transaction.status === 'completed'}
              <div class="flex gap-4">
                <div class="w-3 h-3 rounded-full bg-[var(--success)] ring-4 ring-[var(--success)]/10"></div>
                <div>
                  <p class="font-medium text-[var(--foreground)]">Transaksi selesai</p>
                  <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Dana telah dicairkan ke penjual</p>
                </div>
              </div>
            {/if}
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Amount Card -->
        <div class="bg-gradient-to-br from-[var(--primary)] to-[oklch(0.3_0.15_270)] rounded-2xl p-6 text-white">
          <p class="text-white/70 text-sm">Nilai Transaksi</p>
          <p class="text-3xl font-bold mt-1 tracking-tight">{formatCurrency(transaction.amount)}</p>
          <div class="mt-4 pt-4 border-t border-white/15">
            <p class="text-sm text-white/70">Biaya Layanan (2%)</p>
            <p class="font-medium">{formatCurrency(transaction.amount * 0.02)}</p>
          </div>
          <div class="pt-3">
            <p class="text-sm text-white/70">Total Dana di Escrow</p>
            <p class="text-xl font-bold">{formatCurrency(transaction.amount * 1.02)}</p>
          </div>
        </div>

        <!-- Parties -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
          <h3 class="font-semibold mb-4">Pihak Terlibat</h3>
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <span class="text-blue-500 font-semibold text-sm">B</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium">{buyer?.name || 'N/A'}</p>
                <p class="text-xs text-[var(--muted-foreground)]">Pembeli</p>
              </div>
              {#if buyer?.verified}
                <span class="text-[var(--success)] text-xs font-medium flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Terverifikasi
                </span>
              {/if}
            </div>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <span class="text-purple-500 font-semibold text-sm">S</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium">{seller?.name || 'N/A'}</p>
                <p class="text-xs text-[var(--muted-foreground)]">Penjual</p>
              </div>
              {#if seller?.verified}
                <span class="text-[var(--success)] text-xs font-medium flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Terverifikasi
                </span>
              {/if}
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
          <h3 class="font-semibold mb-4">Aksi</h3>
          <div class="space-y-3">
            {#if transaction.status === 'waiting_payment' && isBuyer}
              <button onclick={() => openConfirmModal('confirm_payment')} class="w-full bg-[var(--foreground)] text-[var(--background)] py-3 rounded-xl font-semibold hover:bg-[var(--foreground)]/90 transition-all shadow-sm">
                Konfirmasi Pembayaran
              </button>
            {/if}
            {#if transaction.status === 'payment_confirmed' && isSeller}
              <button onclick={() => openConfirmModal('ship_item')} class="w-full bg-[var(--foreground)] text-[var(--background)] py-3 rounded-xl font-semibold hover:bg-[var(--foreground)]/90 transition-all shadow-sm">
                Konfirmasi Pengiriman
              </button>
            {/if}
            {#if transaction.status === 'item_shipped' && isBuyer}
              <button onclick={() => openConfirmModal('confirm_received')} class="w-full bg-[var(--foreground)] text-[var(--background)] py-3 rounded-xl font-semibold hover:bg-[var(--foreground)]/90 transition-all shadow-sm">
                Konfirmasi Penerimaan
              </button>
            {/if}
            {#if transaction.status === 'item_received' && isBuyer}
              <button onclick={() => openConfirmModal('release_funds')} class="w-full bg-[var(--success)] text-white py-3 rounded-xl font-semibold hover:bg-[var(--success)]/90 transition-all shadow-sm">
                Cairkan Dana ke Penjual
              </button>
            {/if}
            {#if !['completed', 'cancelled', 'refunded', 'disputed'].includes(transaction.status)}
              <button onclick={() => openConfirmModal('dispute')} class="w-full bg-[var(--muted)] text-[var(--foreground)] py-3 rounded-xl font-semibold hover:bg-[var(--muted)]/80 transition-all">
                Ajukan Sengketa
              </button>
              <button onclick={() => openConfirmModal('cancel')} class="w-full border border-[var(--destructive)]/30 text-[var(--destructive)] py-3 rounded-xl font-semibold hover:bg-[var(--destructive)]/5 transition-all">
                Batalkan Transaksi
              </button>
            {/if}
          </div>
        </div>
      </div>
    </div>
  {:else}
    <div class="text-center py-24">
      <div class="w-16 h-16 bg-[var(--muted)] rounded-2xl flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-[var(--muted-foreground)]">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
        </svg>
      </div>
      <h1 class="text-2xl font-bold mb-2">Transaksi Tidak Ditemukan</h1>
      <p class="text-[var(--muted-foreground)]">Transaksi dengan ID {transactionId} tidak ditemukan.</p>
      <a href="/transaction" class="inline-flex items-center gap-2 mt-6 text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        Kembali ke daftar transaksi
      </a>
    </div>
  {/if}
</main>

<!-- Confirm Modal -->
{#if showConfirmModal}
  <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 w-full max-w-md shadow-2xl animate-scale-in">
      <h3 class="text-xl font-semibold mb-2">Konfirmasi Aksi</h3>
      <p class="text-[var(--muted-foreground)] mb-5 leading-relaxed">
        {#if confirmAction === 'confirm_payment'}
          Anda yakin telah melakukan pembayaran?
        {:else if confirmAction === 'ship_item'}
          Anda yakin telah mengirim barang?
        {:else if confirmAction === 'confirm_received'}
          Anda yakin telah menerima barang?
        {:else if confirmAction === 'release_funds'}
          Anda yakin ingin mencairkan dana ke penjual?
        {:else if confirmAction === 'dispute'}
          Jelaskan masalah Anda:
        {:else if confirmAction === 'cancel'}
          Anda yakin ingin membatalkan transaksi ini?
        {/if}
      </p>
      {#if confirmAction === 'dispute'}
        <textarea bind:value={notes} class="w-full p-3 border border-[var(--input)] rounded-xl bg-[var(--background)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] mb-4" rows="3" placeholder="Tuliskan keluhan Anda..."></textarea>
      {/if}
      <div class="flex gap-3 justify-end">
        <button onclick={() => showConfirmModal = false} class="px-5 py-2.5 border border-[var(--border)] rounded-xl hover:bg-[var(--accent)] transition-all font-medium text-[var(--foreground)]">
          Batal
        </button>
        <button onclick={handleConfirmAction} class="px-5 py-2.5 bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:bg-[var(--foreground)]/90 transition-all font-medium shadow-sm">
          Ya, Konfirmasi
        </button>
      </div>
    </div>
  </div>
{/if}
