<script lang="ts">
  import { goto } from '$app/navigation';
  import { auth, currentUser, isAuthenticated } from '$lib/stores/auth.js';
  import { notifications } from '$lib/stores/index.js';

  let { showNotifications = $bindable(false), showUserMenu = $bindable(false) }: {
    showNotifications?: boolean;
    showUserMenu?: boolean;
  } = $props();

  let unreadCount = $derived($notifications.filter(n => !n.read).length);
  let user = $derived($currentUser);
  let isLoggedIn = $derived($isAuthenticated);

  function toggleNotifications() {
    showNotifications = !showNotifications;
    showUserMenu = false;
  }

  function toggleUserMenu() {
    showUserMenu = !showUserMenu;
    showNotifications = false;
  }

  function markAllRead() {
    notifications.markAllAsRead();
  }

  async function handleLogout() {
    await auth.logout();
    showUserMenu = false;
    goto('/');
  }

  function getNotificationIcon(type: string) {
    switch (type) {
      case 'success': return '✓';
      case 'warning': return '⚠';
      case 'error': return '✕';
      default: return 'ℹ';
    }
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<header class="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/50" onpointerdown={() => { showNotifications = false; showUserMenu = false; }}>
  <div class="container mx-auto flex h-16 items-center justify-between px-4">
    <!-- Logo -->
    <a href="/" class="flex items-center gap-2.5 group">
      <div class="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center group-hover:bg-amber-500 transition-colors duration-300">
        <span class="text-white font-bold text-base group-hover:text-slate-900 transition-colors">R</span>
      </div>
      <span class="font-bold text-xl text-slate-900">Rekber</span>
    </a>

    <!-- Navigation -->
    <nav class="hidden md:flex items-center gap-1">
      {#if isLoggedIn}
        <a href="/dashboard" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">Dashboard</a>
        <a href="/transaction" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">Transaksi</a>
      {:else}
        <a href="/" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">Beranda</a>
        <a href="/#features" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">Fitur</a>
        <a href="/#how-it-works" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">Cara Kerja</a>
      {/if}
    </nav>

    <!-- Right side -->
    <div class="flex items-center gap-2">
      {#if isLoggedIn}
        <!-- Notifications -->
        <div class="relative">
          <button onclick={(e) => { e.stopPropagation(); toggleNotifications(); }} class="relative p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            {#if unreadCount > 0}
              <span class="absolute -top-0.5 -right-0.5 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            {/if}
          </button>

          {#if showNotifications}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden" onclick={(e) => e.stopPropagation()}>
              <div class="flex items-center justify-between p-4 border-b border-slate-100">
                <h3 class="font-semibold text-slate-900">Notifikasi</h3>
                {#if unreadCount > 0}
                  <button onclick={markAllRead} class="text-xs text-amber-600 hover:text-amber-700 font-medium">
                    Tandai semua dibaca
                  </button>
                {/if}
              </div>
              <div class="max-h-80 overflow-y-auto">
                {#each $notifications as notif}
                  <div class="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors" class:opacity-60={notif.read}>
                    <div class="flex items-start gap-3">
                      <span class="text-lg">{getNotificationIcon(notif.type)}</span>
                      <div class="flex-1 min-w-0">
                        <p class="font-medium text-sm text-slate-900">{notif.title}</p>
                        <p class="text-sm text-slate-500 mt-1">{notif.message}</p>
                        <p class="text-xs text-slate-400 mt-1">
                          {notif.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </div>
                  </div>
                {/each}
                {#if $notifications.length === 0}
                  <div class="p-8 text-center">
                    <p class="text-slate-400 text-sm">Tidak ada notifikasi</p>
                  </div>
                {/if}
              </div>
            </div>
          {/if}
        </div>

        <!-- User Menu -->
        <div class="relative">
          <button onclick={(e) => { e.stopPropagation(); toggleUserMenu(); }} class="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-100 rounded-xl transition-all">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center">
              <span class="text-white font-semibold text-sm">{user?.name?.charAt(0) || 'U'}</span>
            </div>
            <span class="hidden sm:block text-sm font-medium text-slate-700">{user?.name || 'User'}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-slate-400">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>

          {#if showUserMenu}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden" onclick={(e) => e.stopPropagation()}>
              <div class="p-4 border-b border-slate-100">
                <p class="font-semibold text-slate-900">{user?.name}</p>
                <p class="text-sm text-slate-500">{user?.email}</p>
                <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded-full mt-2">
                  {user?.role === 'buyer' ? 'Pembeli' : user?.role === 'seller' ? 'Penjual' : 'Admin'}
                </span>
              </div>
              <div class="p-2">
                <a href="/profile" class="flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  Profil Saya
                </a>
                <a href="/dashboard" class="flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect width="7" height="9" x="3" y="3" rx="1"/>
                    <rect width="7" height="5" x="14" y="3" rx="1"/>
                    <rect width="7" height="9" x="14" y="12" rx="1"/>
                    <rect width="7" height="5" x="3" y="16" rx="1"/>
                  </svg>
                  Dashboard
                </a>
                <hr class="my-2 border-slate-100" />
                <button onclick={handleLogout} class="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" x2="9" y1="12" y2="12"/>
                  </svg>
                  Keluar
                </button>
              </div>
            </div>
          {/if}
        </div>
      {:else}
        <!-- Not Logged In -->
        <a href="/auth/login" class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
          Masuk
        </a>
        <a href="/auth/register" class="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-all">
          Daftar
        </a>
      {/if}
    </div>
  </div>
</header>
