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
    waiting_payment: { label: 'Menunggu Pembayaran', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', description: 'Pembeli perlu melakukan pembayaran sebelum batas waktu.' },
    payment_confirmed: { label: 'Pembayaran Dikonfirmasi', color: 'bg-blue-100 text-blue-800 border-blue-200', description: 'Pembayaran telah diterima. Penjual dapat mengirim barang.' },
    item_shipped: { label: 'Barang Dikirim', color: 'bg-purple-100 text-purple-800 border-purple-200', description: 'Penjual telah mengirim barang. Menunggu konfirmasi penerimaan.' },
    item_received: { label: 'Barang Diterima', color: 'bg-indigo-100 text-indigo-800 border-indigo-200', description: 'Pembeli telah menerima barang. Dana siap dicairkan.' },
    completed: { label: 'Selesai', color: 'bg-green-100 text-green-800 border-green-200', description: 'Transaksi berhasil diselesaikan. Dana telah dicairkan ke penjual.' },
    disputed: { label: 'Sengketa', color: 'bg-red-100 text-red-800 border-red-200', description: 'Transaksi dalam proses mediasi oleh admin.' },
    cancelled: { label: 'Dibatalkan', color: 'bg-gray-100 text-gray-800 border-gray-200', description: 'Transaksi telah dibatalkan. Dana dikembalikan ke pembeli.' },
    refunded: { label: 'Dikembalikan', color: 'bg-orange-100 text-orange-800 border-orange-200', description: 'Dana telah dikembalikan ke pembeli.' }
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

<main class="container mx-auto px-4 py-8">
  {#if transaction}
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-[var(--muted-foreground)] mb-6">
      <a href="/transaction" class="hover:text-[var(--primary)]">Transaksi</a>
      <span>/</span>
      <span class="text-[var(--foreground)]">{transaction.id}</span>
    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Status Card -->
        <div class="bg-[var(--card)] border rounded-xl p-6">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h1 class="text-2xl font-bold">{transaction.title}</h1>
              <p class="text-[var(--muted-foreground)] mt-1">{transaction.id}</p>
            </div>
            <span class="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium border {statusConfig[transaction.status]?.color || ''}">
              {statusConfig[transaction.status]?.label || transaction.status}
            </span>
          </div>

          <ProgressSteps currentStatus={transaction.status} />

          <p class="text-sm text-[var(--muted-foreground)] mt-6 p-4 bg-[var(--secondary)] rounded-lg">
            {statusConfig[transaction.status]?.description || ''}
          </p>
        </div>

        <!-- Details -->
        <div class="bg-[var(--card)] border rounded-xl p-6">
          <h2 class="text-lg font-semibold mb-4">Detail Transaksi</h2>
          <div class="space-y-4">
            <div class="flex justify-between py-2 border-b">
              <span class="text-[var(--muted-foreground)]">Deskripsi</span>
              <span class="text-right max-w-[60%]">{transaction.description}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-[var(--muted-foreground)]">Kategori</span>
              <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-[var(--secondary)]">{transaction.category}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-[var(--muted-foreground)]">Tanggal Dibuat</span>
              <span>{transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div class="flex justify-between py-2 border-b">
              <span class="text-[var(--muted-foreground)]">Terakhir Diperbarui</span>
              <span>{transaction.updatedAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div class="flex justify-between py-2">
              <span class="text-[var(--muted-foreground)]">Batas Pembayaran</span>
              <span class="text-[var(--destructive)] font-medium">
                {transaction.paymentDeadline.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        <!-- Timeline -->
        <div class="bg-[var(--card)] border rounded-xl p-6">
          <h2 class="text-lg font-semibold mb-4">Riwayat</h2>
          <div class="space-y-4">
            <div class="flex gap-4">
              <div class="relative">
                <div class="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                <div class="absolute left-[5px] top-3 w-[2px] h-full bg-[var(--border)]"></div>
              </div>
              <div class="pb-4">
                <p class="font-medium">Transaksi dibuat</p>
                <p class="text-sm text-[var(--muted-foreground)]">{transaction.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            {#if transaction.status !== 'waiting_payment'}
              <div class="flex gap-4">
                <div class="relative">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                  <div class="absolute left-[5px] top-3 w-[2px] h-full bg-[var(--border)]"></div>
                </div>
                <div class="pb-4">
                  <p class="font-medium">Pembayaran dikonfirmasi</p>
                  <p class="text-sm text-[var(--muted-foreground)]">Dana masuk ke rekening escrow</p>
                </div>
              </div>
            {/if}
            {#if ['item_shipped', 'item_received', 'completed'].includes(transaction.status)}
              <div class="flex gap-4">
                <div class="relative">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                  <div class="absolute left-[5px] top-3 w-[2px] h-full bg-[var(--border)]"></div>
                </div>
                <div class="pb-4">
                  <p class="font-medium">Barang dikirim</p>
                  <p class="text-sm text-[var(--muted-foreground)]">Penjual telah mengirim barang</p>
                </div>
              </div>
            {/if}
            {#if ['item_received', 'completed'].includes(transaction.status)}
              <div class="flex gap-4">
                <div class="relative">
                  <div class="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                  <div class="absolute left-[5px] top-3 w-[2px] h-full bg-[var(--border)]"></div>
                </div>
                <div class="pb-4">
                  <p class="font-medium">Barang diterima</p>
                  <p class="text-sm text-[var(--muted-foreground)]">Pembeli mengonfirmasi penerimaan</p>
                </div>
              </div>
            {/if}
            {#if transaction.status === 'completed'}
              <div class="flex gap-4">
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                <div>
                  <p class="font-medium">Transaksi selesai</p>
                  <p class="text-sm text-[var(--muted-foreground)]">Dana telah dicairkan ke penjual</p>
                </div>
              </div>
            {/if}
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Amount Card -->
        <div class="bg-gradient-to-br from-[var(--primary)] to-indigo-600 rounded-xl p-6 text-white">
          <p class="text-white/80 text-sm">Nilai Transaksi</p>
          <p class="text-3xl font-bold mt-1">{formatCurrency(transaction.amount)}</p>
          <div class="mt-4 pt-4 border-t border-white/20">
            <p class="text-sm text-white/80">Biaya Layanan (2%)</p>
            <p class="font-medium">{formatCurrency(transaction.amount * 0.02)}</p>
          </div>
          <div class="pt-2">
            <p class="text-sm text-white/80">Total Dana di Escrow</p>
            <p class="text-xl font-bold">{formatCurrency(transaction.amount * 1.02)}</p>
          </div>
        </div>

        <!-- Parties -->
        <div class="bg-[var(--card)] border rounded-xl p-6">
          <h3 class="font-semibold mb-4">Pihak Terlibat</h3>
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                <span class="text-blue-500 font-medium">B</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium">{buyer?.name || 'N/A'}</p>
                <p class="text-xs text-[var(--muted-foreground)]">Pembeli</p>
              </div>
              {#if buyer?.verified}
                <span class="text-green-500 text-xs">✓ Terverifikasi</span>
              {/if}
            </div>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                <span class="text-purple-500 font-medium">S</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium">{seller?.name || 'N/A'}</p>
                <p class="text-xs text-[var(--muted-foreground)]">Penjual</p>
              </div>
              {#if seller?.verified}
                <span class="text-green-500 text-xs">✓ Terverifikasi</span>
              {/if}
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="bg-[var(--card)] border rounded-xl p-6">
          <h3 class="font-semibold mb-4">Aksi</h3>
          <div class="space-y-3">
            {#if transaction.status === 'waiting_payment' && isBuyer}
              <button onclick={() => openConfirmModal('confirm_payment')} class="w-full bg-[var(--primary)] text-white py-2.5 rounded-lg font-medium hover:bg-[var(--primary)]/90 transition-colors">
                Konfirmasi Pembayaran
              </button>
            {/if}
            {#if transaction.status === 'payment_confirmed' && isSeller}
              <button onclick={() => openConfirmModal('ship_item')} class="w-full bg-[var(--primary)] text-white py-2.5 rounded-lg font-medium hover:bg-[var(--primary)]/90 transition-colors">
                Konfirmasi Pengiriman
              </button>
            {/if}
            {#if transaction.status === 'item_shipped' && isBuyer}
              <button onclick={() => openConfirmModal('confirm_received')} class="w-full bg-[var(--primary)] text-white py-2.5 rounded-lg font-medium hover:bg-[var(--primary)]/90 transition-colors">
                Konfirmasi Penerimaan
              </button>
            {/if}
            {#if transaction.status === 'item_received' && isBuyer}
              <button onclick={() => openConfirmModal('release_funds')} class="w-full bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Cairkan Dana ke Penjual
              </button>
            {/if}
            {#if !['completed', 'cancelled', 'refunded', 'disputed'].includes(transaction.status)}
              <button onclick={() => openConfirmModal('dispute')} class="w-full bg-[var(--secondary)] text-[var(--foreground)] py-2.5 rounded-lg font-medium hover:bg-[var(--secondary)]/80 transition-colors">
                Ajukan Sengketa
              </button>
              <button onclick={() => openConfirmModal('cancel')} class="w-full border border-[var(--destructive)]/50 text-[var(--destructive)] py-2.5 rounded-lg font-medium hover:bg-[var(--destructive)]/5 transition-colors">
                Batalkan Transaksi
              </button>
            {/if}
          </div>
        </div>
      </div>
    </div>
  {:else}
    <div class="text-center py-20">
      <h1 class="text-2xl font-bold mb-2">Transaksi Tidak Ditemukan</h1>
      <p class="text-[var(--muted-foreground)]">Transaksi dengan ID {transactionId} tidak ditemukan.</p>
      <a href="/transaction" class="inline-block mt-4 text-[var(--primary)] hover:underline">← Kembali ke daftar transaksi</a>
    </div>
  {/if}
</main>

<!-- Confirm Modal -->
{#if showConfirmModal}
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-[var(--card)] rounded-xl p-6 w-full max-w-md">
      <h3 class="text-xl font-semibold mb-2">Konfirmasi Aksi</h3>
      <p class="text-[var(--muted-foreground)] mb-4">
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
          <textarea bind:value={notes} class="w-full mt-2 p-2 border rounded-lg" rows="3" placeholder="Tuliskan keluhan Anda..."></textarea>
        {:else if confirmAction === 'cancel'}
          Anda yakin ingin membatalkan transaksi ini?
        {/if}
      </p>
      <div class="flex gap-3 justify-end">
        <button onclick={() => showConfirmModal = false} class="px-4 py-2 border rounded-lg hover:bg-[var(--accent)] transition-colors">
          Batal
        </button>
        <button onclick={handleConfirmAction} class="px-4 py-2 bg-[var(--primary)] text-white rounded-lg hover:bg-[var(--primary)]/90 transition-colors">
          Ya, Konfirmasi
        </button>
      </div>
    </div>
  </div>
{/if}
