<script lang="ts">
  import { goto } from '$app/navigation';
  import Header from '$lib/components/header.svelte';
  import { auth, currentUser, isAuthenticated } from '$lib/stores/auth.js';
  import { transactions } from '$lib/stores/index.js';
  import { formatCurrency } from '$lib/utils/index.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);
  let isEditing = $state(false);
  let isSaving = $state(false);

  let user = $derived($currentUser);
  let isLoggedIn = $derived($isAuthenticated);

  let editName = $state('');
  let editPhone = $state('');

  $effect(() => {
    if (!isLoggedIn) goto('/auth/login');
  });

  function startEditing() {
    if (user) {
      editName = user.name;
      editPhone = user.phone;
      isEditing = true;
    }
  }

  function cancelEditing() {
    isEditing = false;
  }

  async function saveProfile() {
    isSaving = true;
    await auth.updateProfile({ name: editName, phone: editPhone });
    isSaving = false;
    isEditing = false;
  }

  let userTransactions = $derived(
    $transactions.filter(t => t.buyerId === user?.id || t.sellerId === user?.id)
  );

  let stats = $derived({
    total: userTransactions.length,
    completed: userTransactions.filter(t => t.status === 'completed').length,
    totalAmount: userTransactions.reduce((sum, t) => sum + t.amount, 0)
  });

  function getRoleBadge(role: string) {
    switch (role) {
      case 'buyer': return { label: 'Pembeli', color: 'bg-blue-50 text-blue-700 border border-blue-200' };
      case 'seller': return { label: 'Penjual', color: 'bg-purple-50 text-purple-700 border border-purple-200' };
      case 'admin': return { label: 'Admin', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' };
      default: return { label: role, color: 'bg-gray-50 text-gray-600 border border-gray-200' };
    }
  }
</script>

<svelte:head>
  <title>Profil - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

{#if user}
  <main class="max-w-5xl mx-auto px-6 py-8">
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-[var(--muted-foreground)] mb-6">
      <a href="/dashboard" class="hover:text-[var(--foreground)] transition-colors">Dashboard</a>
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
      <span class="text-[var(--foreground)] font-medium">Profil</span>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <!-- Profile Card -->
      <div class="md:col-span-1">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 text-center">
          <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[oklch(0.45_0.18_270)] flex items-center justify-center mx-auto mb-4">
            <span class="text-white font-bold text-2xl">{user.name.charAt(0)}</span>
          </div>
          <h2 class="text-xl font-bold">{user.name}</h2>
          <p class="text-[var(--muted-foreground)] text-sm mt-1 truncate">{user.email}</p>

          <div class="flex justify-center gap-2 mt-3">
            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium {getRoleBadge(user.role).color}">
              {getRoleBadge(user.role).label}
            </span>
            {#if user.verified}
              <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20">
                Terverifikasi
              </span>
            {/if}
          </div>

          <div class="mt-6 pt-6 border-t border-[var(--border)]">
            <p class="text-sm text-[var(--muted-foreground)]">Bergabung sejak</p>
            <p class="text-sm font-medium mt-1">
              {user.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="md:col-span-2 space-y-6">
        <!-- Stats -->
        <div class="grid grid-cols-3 gap-4">
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 text-center card-hover">
            <p class="text-2xl font-bold text-[var(--primary)]">{stats.total}</p>
            <p class="text-sm text-[var(--muted-foreground)] mt-1">Total Transaksi</p>
          </div>
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 text-center card-hover">
            <p class="text-2xl font-bold text-[var(--success)]">{stats.completed}</p>
            <p class="text-sm text-[var(--muted-foreground)] mt-1">Berhasil</p>
          </div>
          <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-4 text-center card-hover">
            <p class="text-lg font-bold text-[var(--foreground)] truncate">{formatCurrency(stats.totalAmount)}</p>
            <p class="text-sm text-[var(--muted-foreground)] mt-1">Total Nilai</p>
          </div>
        </div>

        <!-- Profile Information -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <div class="flex items-center justify-between p-6 border-b border-[var(--border)]">
            <h3 class="text-lg font-semibold">Informasi Profil</h3>
            {#if !isEditing}
              <button onclick={startEditing} class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">
                Edit
              </button>
            {/if}
          </div>
          <div class="p-6">
            {#if isEditing}
              <form onsubmit={(e) => { e.preventDefault(); saveProfile(); }} class="space-y-5">
                <div>
                  <label class="block text-sm font-medium mb-2">Nama Lengkap</label>
                  <input type="text" bind:value={editName}
                    class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] transition-all" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Email</label>
                  <input type="email" value={user.email} disabled
                    class="w-full h-11 px-4 bg-[var(--muted)] border border-[var(--input)] rounded-xl text-[var(--muted-foreground)]" />
                  <p class="text-xs text-[var(--muted-foreground)] mt-1.5">Email tidak dapat diubah</p>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Nomor Telepon</label>
                  <input type="tel" bind:value={editPhone}
                    class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] transition-all" />
                </div>
                <div class="flex gap-3 pt-2">
                  <button type="button" onclick={cancelEditing} class="flex-1 h-10 border border-[var(--border)] rounded-xl hover:bg-[var(--accent)] transition-all font-medium">
                    Batal
                  </button>
                  <button type="submit" disabled={isSaving} class="flex-1 h-10 bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:bg-[var(--foreground)]/90 transition-all disabled:opacity-50 font-medium shadow-sm">
                    {isSaving ? 'Menyimpan...' : 'Simpan'}
                  </button>
                </div>
              </form>
            {:else}
              <div class="space-y-0">
                {#each [
                  { label: 'Nama', value: user.name },
                  { label: 'Email', value: user.email },
                  { label: 'Telepon', value: user.phone }
                ] as item}
                  <div class="flex justify-between py-3.5 border-b border-[var(--border)]/50 last:border-0">
                    <span class="text-[var(--muted-foreground)]">{item.label}</span>
                    <span class="font-medium">{item.value}</span>
                  </div>
                {/each}
                <div class="flex justify-between py-3.5">
                  <span class="text-[var(--muted-foreground)]">Peran</span>
                  <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium {getRoleBadge(user.role).color}">
                    {getRoleBadge(user.role).label}
                  </span>
                </div>
              </div>
            {/if}
          </div>
        </div>

        <!-- Security Settings -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <div class="p-6 border-b border-[var(--border)]">
            <h3 class="text-lg font-semibold">Keamanan</h3>
          </div>
          <div class="p-6 space-y-0">
            <div class="flex items-center justify-between py-3.5 border-b border-[var(--border)]/50">
              <div>
                <p class="font-medium">Ubah Password</p>
                <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Terakhir diubah 30 hari lalu</p>
              </div>
              <button class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">Ubah</button>
            </div>
            <div class="flex items-center justify-between py-3.5 border-b border-[var(--border)]/50">
              <div>
                <p class="font-medium">Verifikasi Email</p>
                <p class="text-sm text-[var(--muted-foreground)] mt-0.5">{user.verified ? 'Email sudah terverifikasi' : 'Email belum diverifikasi'}</p>
              </div>
              {#if !user.verified}
                <button class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">Verifikasi</button>
              {:else}
                <div class="w-6 h-6 bg-[var(--success)]/10 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              {/if}
            </div>
            <div class="flex items-center justify-between py-3.5">
              <div>
                <p class="font-medium">Two-Factor Authentication</p>
                <p class="text-sm text-[var(--muted-foreground)] mt-0.5">Tambahkan lapisan keamanan ekstra</p>
              </div>
              <button class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">Aktifkan</button>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <div class="p-6 border-b border-[var(--border)]">
            <h3 class="text-lg font-semibold">Aktivitas Terbaru</h3>
          </div>
          <div>
            {#each userTransactions.slice(0, 3) as tx}
              <a href="/transaction/{tx.id}" class="flex items-center justify-between p-4 mx-2 my-1 hover:bg-[var(--accent)] rounded-xl transition-colors group">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-[var(--muted)] flex items-center justify-center group-hover:bg-[var(--primary)]/10 transition-colors">
                    {#if tx.status === 'completed'}
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    {:else if tx.status === 'disputed'}
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    {:else}
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--muted-foreground)" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                    {/if}
                  </div>
                  <div>
                    <p class="font-medium text-sm">{tx.title}</p>
                    <p class="text-xs text-[var(--muted-foreground)]">{tx.id}</p>
                  </div>
                </div>
                <span class="text-sm font-semibold">{formatCurrency(tx.amount)}</span>
              </a>
            {/each}
            {#if userTransactions.length === 0}
              <div class="p-8 text-center text-[var(--muted-foreground)]">
                Belum ada aktivitas
              </div>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </main>
{/if}
