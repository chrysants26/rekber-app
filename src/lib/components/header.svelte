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
      case 'success': return { icon: 'check', color: 'text-emerald-500 bg-emerald-50' };
      case 'warning': return { icon: 'alert', color: 'text-amber-500 bg-amber-50' };
      case 'error': return { icon: 'x', color: 'text-red-500 bg-red-50' };
      default: return { icon: 'info', color: 'text-blue-500 bg-blue-50' };
    }
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<header class="sticky top-0 z-50 w-full glass border-b border-[var(--border)]/50" onpointerdown={() => { showNotifications = false; showUserMenu = false; }}>
  <div class="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
    <!-- Logo -->
    <a href="/" class="flex items-center gap-2.5 group">
      <div class="w-9 h-9 bg-[var(--foreground)] rounded-xl flex items-center justify-center group-hover:bg-[var(--primary)] transition-colors duration-300">
        <span class="text-white font-bold text-sm group-hover:text-white transition-colors">R</span>
      </div>
      <span class="font-bold text-xl text-[var(--foreground)] tracking-tight">Rekber</span>
    </a>

    <!-- Navigation -->
    <nav class="hidden md:flex items-center gap-1">
      {#if isLoggedIn}
        <a href="/dashboard" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">Dashboard</a>
        <a href="/transaction" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">Transaksi</a>
      {:else}
        <a href="/" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">Beranda</a>
        <a href="/#features" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">Fitur</a>
        <a href="/#how-it-works" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">Cara Kerja</a>
      {/if}
    </nav>

    <!-- Right side -->
    <div class="flex items-center gap-2">
      {#if isLoggedIn}
        <!-- Notifications -->
        <div class="relative">
          <button onclick={(e) => { e.stopPropagation(); toggleNotifications(); }} class="relative p-2.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-xl transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            {#if unreadCount > 0}
              <span class="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[var(--destructive)] text-white text-[10px] rounded-full flex items-center justify-center font-semibold">
                {unreadCount}
              </span>
            {/if}
          </button>

          {#if showNotifications}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="absolute right-0 mt-2 w-80 bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden animate-scale-in" onclick={(e) => e.stopPropagation()}>
              <div class="flex items-center justify-between p-4 border-b border-[var(--border)]">
                <h3 class="font-semibold text-[var(--foreground)]">Notifikasi</h3>
                {#if unreadCount > 0}
                  <button onclick={markAllRead} class="text-xs text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">
                    Tandai semua dibaca
                  </button>
                {/if}
              </div>
              <div class="max-h-80 overflow-y-auto">
                {#each $notifications as notif}
                  {@const iconInfo = getNotificationIcon(notif.type)}
                  <div class="p-4 border-b border-[var(--border)]/50 last:border-0 hover:bg-[var(--accent)]/50 transition-colors" class:opacity-50={notif.read}>
                    <div class="flex items-start gap-3">
                      <div class="w-8 h-8 rounded-lg {iconInfo.color} flex items-center justify-center shrink-0 mt-0.5">
                        {#if iconInfo.icon === 'check'}
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                        {:else if iconInfo.icon === 'alert'}
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                        {:else if iconInfo.icon === 'x'}
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        {:else}
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                        {/if}
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="font-medium text-sm text-[var(--foreground)]">{notif.title}</p>
                        <p class="text-sm text-[var(--muted-foreground)] mt-0.5 leading-relaxed">{notif.message}</p>
                        <p class="text-xs text-[var(--muted-foreground)]/60 mt-1.5">
                          {notif.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </div>
                  </div>
                {/each}
                {#if $notifications.length === 0}
                  <div class="p-8 text-center">
                    <div class="w-12 h-12 bg-[var(--muted)] rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--muted-foreground)]">
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
                      </svg>
                    </div>
                    <p class="text-[var(--muted-foreground)] text-sm">Tidak ada notifikasi</p>
                  </div>
                {/if}
              </div>
            </div>
          {/if}
        </div>

        <!-- User Menu -->
        <div class="relative">
          <button onclick={(e) => { e.stopPropagation(); toggleUserMenu(); }} class="flex items-center gap-2.5 p-1.5 pr-3 hover:bg-[var(--accent)] rounded-xl transition-all">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[oklch(0.45_0.18_270)] flex items-center justify-center">
              <span class="text-white font-semibold text-sm">{user?.name?.charAt(0) || 'U'}</span>
            </div>
            <span class="hidden sm:block text-sm font-medium text-[var(--foreground)]">{user?.name || 'User'}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--muted-foreground)]">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>

          {#if showUserMenu}
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="absolute right-0 mt-2 w-60 bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden animate-scale-in" onclick={(e) => e.stopPropagation()}>
              <div class="p-4 border-b border-[var(--border)]">
                <p class="font-semibold text-[var(--foreground)]">{user?.name}</p>
                <p class="text-sm text-[var(--muted-foreground)] truncate">{user?.email}</p>
                <span class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium bg-[var(--accent)] text-[var(--muted-foreground)] rounded-full mt-2">
                  {user?.role === 'buyer' ? 'Pembeli' : user?.role === 'seller' ? 'Penjual' : 'Admin'}
                </span>
              </div>
              <div class="p-1.5">
                <a href="/profile" class="flex items-center gap-3 px-3 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--accent)] rounded-xl transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  Profil Saya
                </a>
                <a href="/dashboard" class="flex items-center gap-3 px-3 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--accent)] rounded-xl transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect width="7" height="9" x="3" y="3" rx="1"/>
                    <rect width="7" height="5" x="14" y="3" rx="1"/>
                    <rect width="7" height="9" x="14" y="12" rx="1"/>
                    <rect width="7" height="5" x="3" y="16" rx="1"/>
                  </svg>
                  Dashboard
                </a>
                <div class="my-1.5 border-t border-[var(--border)]"></div>
                <button onclick={handleLogout} class="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-[var(--destructive)] hover:bg-[var(--destructive)]/5 rounded-xl transition-colors">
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
        <a href="/auth/login" class="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-all">
          Masuk
        </a>
        <a href="/auth/register" class="px-5 py-2 bg-[var(--foreground)] hover:bg-[var(--foreground)]/90 text-[var(--background)] text-sm font-medium rounded-lg transition-all">
          Daftar
        </a>
      {/if}
    </div>
  </div>
</header>
