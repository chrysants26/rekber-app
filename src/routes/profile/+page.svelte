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

  // Edit form data
  let editName = $state('');
  let editPhone = $state('');

  // Redirect if not logged in
  $effect(() => {
    if (!isLoggedIn) {
      goto('/auth/login');
    }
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

  // User stats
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
      case 'buyer': return { label: 'Pembeli', color: 'bg-blue-100 text-blue-800' };
      case 'seller': return { label: 'Penjual', color: 'bg-purple-100 text-purple-800' };
      case 'admin': return { label: 'Admin', color: 'bg-green-100 text-green-800' };
      default: return { label: role, color: 'bg-gray-100 text-gray-800' };
    }
  }
</script>

<svelte:head>
  <title>Profil - Rekber</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

{#if user}
  <main class="container mx-auto px-4 py-8 max-w-4xl">
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm text-[var(--muted-foreground)] mb-6">
      <a href="/dashboard" class="hover:text-[var(--primary)]">Dashboard</a>
      <span>/</span>
      <span class="text-[var(--foreground)]">Profil</span>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <!-- Profile Card -->
      <div class="md:col-span-1">
        <div class="bg-[var(--card)] border rounded-xl p-6 text-center">
          <div class="w-24 h-24 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mx-auto mb-4">
            <span class="text-[var(--primary)] font-bold text-3xl">{user.name.charAt(0)}</span>
          </div>
          <h2 class="text-xl font-bold">{user.name}</h2>
          <p class="text-[var(--muted-foreground)] text-sm mt-1">{user.email}</p>

          <div class="flex justify-center gap-2 mt-3">
            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium {getRoleBadge(user.role).color}">
              {getRoleBadge(user.role).label}
            </span>
            {#if user.verified}
              <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                ✓ Terverifikasi
              </span>
            {/if}
          </div>

          <div class="mt-6 pt-6 border-t">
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
          <div class="bg-[var(--card)] border rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-[var(--primary)]">{stats.total}</p>
            <p class="text-sm text-[var(--muted-foreground)]">Total Transaksi</p>
          </div>
          <div class="bg-[var(--card)] border rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-green-500">{stats.completed}</p>
            <p class="text-sm text-[var(--muted-foreground)]">Berhasil</p>
          </div>
          <div class="bg-[var(--card)] border rounded-xl p-4 text-center">
            <p class="text-lg font-bold text-[var(--foreground)]">{formatCurrency(stats.totalAmount)}</p>
            <p class="text-sm text-[var(--muted-foreground)]">Total Nilai</p>
          </div>
        </div>

        <!-- Profile Information -->
        <div class="bg-[var(--card)] border rounded-xl">
          <div class="flex items-center justify-between p-6 border-b">
            <h3 class="text-lg font-semibold">Informasi Profil</h3>
            {#if !isEditing}
              <button onclick={startEditing} class="text-sm text-[var(--primary)] hover:underline">
                Edit
              </button>
            {/if}
          </div>
          <div class="p-6">
            {#if isEditing}
              <!-- Edit Form -->
              <form onsubmit={(e) => { e.preventDefault(); saveProfile(); }} class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    bind:value={editName}
                    class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    class="w-full px-4 py-2.5 border rounded-lg bg-[var(--secondary)] text-[var(--muted-foreground)]"
                  />
                  <p class="text-xs text-[var(--muted-foreground)] mt-1">Email tidak dapat diubah</p>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Nomor Telepon</label>
                  <input
                    type="tel"
                    bind:value={editPhone}
                    class="w-full px-4 py-2.5 border rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                  />
                </div>
                <div class="flex gap-3 pt-4">
                  <button type="button" onclick={cancelEditing} class="px-4 py-2 border rounded-lg hover:bg-[var(--accent)] transition-colors">
                    Batal
                  </button>
                  <button type="submit" disabled={isSaving} class="px-4 py-2 bg-[var(--primary)] text-white rounded-lg hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-50">
                    {isSaving ? 'Menyimpan...' : 'Simpan'}
                  </button>
                </div>
              </form>
            {:else}
              <!-- Display Info -->
              <div class="space-y-4">
                <div class="flex justify-between py-3 border-b">
                  <span class="text-[var(--muted-foreground)]">Nama</span>
                  <span class="font-medium">{user.name}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="text-[var(--muted-foreground)]">Email</span>
                  <span class="font-medium">{user.email}</span>
                </div>
                <div class="flex justify-between py-3 border-b">
                  <span class="text-[var(--muted-foreground)]">Telepon</span>
                  <span class="font-medium">{user.phone}</span>
                </div>
                <div class="flex justify-between py-3">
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
        <div class="bg-[var(--card)] border rounded-xl">
          <div class="p-6 border-b">
            <h3 class="text-lg font-semibold">Keamanan</h3>
          </div>
          <div class="p-6 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="font-medium">Ubah Password</p>
                <p class="text-sm text-[var(--muted-foreground)]">Terakhir diubah 30 hari lalu</p>
              </div>
              <button class="text-sm text-[var(--primary)] hover:underline">Ubah</button>
            </div>
            <div class="flex items-center justify-between">
              <div>
                <p class="font-medium">Verifikasi Email</p>
                <p class="text-sm text-[var(--muted-foreground)]">{user.verified ? 'Email sudah terverifikasi' : 'Email belum diverifikasi'}</p>
              </div>
              {#if !user.verified}
                <button class="text-sm text-[var(--primary)] hover:underline">Verifikasi</button>
              {:else}
                <span class="text-green-500 text-sm">✓</span>
              {/if}
            </div>
            <div class="flex items-center justify-between">
              <div>
                <p class="font-medium">Two-Factor Authentication</p>
                <p class="text-sm text-[var(--muted-foreground)]">Tambahkan lapisan keamanan ekstra</p>
              </div>
              <button class="text-sm text-[var(--primary)] hover:underline">Aktifkan</button>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-[var(--card)] border rounded-xl">
          <div class="p-6 border-b">
            <h3 class="text-lg font-semibold">Aktivitas Terbaru</h3>
          </div>
          <div class="divide-y">
            {#each userTransactions.slice(0, 3) as tx}
              <a href="/transaction/{tx.id}" class="block p-4 hover:bg-[var(--accent)] transition-colors">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-[var(--secondary)] flex items-center justify-center">
                      <span class="text-lg">
                        {#if tx.status === 'completed'}✓{:else if tx.status === 'disputed'}⚠{:else}📦{/if}
                      </span>
                    </div>
                    <div>
                      <p class="font-medium text-sm">{tx.title}</p>
                      <p class="text-xs text-[var(--muted-foreground)]">{tx.id}</p>
                    </div>
                  </div>
                  <span class="text-sm font-medium">{formatCurrency(tx.amount)}</span>
                </div>
              </a>
            {/each}
            {#if userTransactions.length === 0}
              <div class="p-6 text-center text-[var(--muted-foreground)]">
                Belum ada aktivitas
              </div>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </main>
{/if}
