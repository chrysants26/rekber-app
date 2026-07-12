<script lang="ts">
  import { goto } from '$app/navigation';
  import { auth, isLoading } from '$lib/stores/auth.js';

  let email = $state('');
  let password = $state('');
  let error = $state('');
  let showPassword = $state(false);

  async function handleLogin() {
    error = '';
    if (!email || !password) {
      error = 'Email dan password harus diisi';
      return;
    }
    const result = await auth.login(email, password);
    if (result.success) {
      goto('/dashboard');
    } else {
      error = result.error || 'Login gagal';
    }
  }
</script>

<svelte:head>
  <title>Masuk - Rekber</title>
</svelte:head>

<div class="min-h-screen flex">
  <!-- Left: Form -->
  <div class="flex-1 flex items-center justify-center p-6 lg:p-12 bg-[var(--background)]">
    <div class="w-full max-w-md animate-fade-in">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2.5 mb-12">
        <div class="w-10 h-10 bg-[var(--foreground)] rounded-xl flex items-center justify-center">
          <span class="text-[var(--gold)] font-bold text-lg">R</span>
        </div>
        <span class="font-bold text-2xl text-[var(--foreground)] tracking-tight">Rekber</span>
      </a>

      <h1 class="text-3xl font-bold text-[var(--foreground)] mb-2 tracking-tight">Selamat datang kembali</h1>
      <p class="text-[var(--muted-foreground)] mb-8">Masuk ke akun Anda untuk melanjutkan</p>

      {#if error}
        <div class="bg-[var(--destructive)]/5 border border-[var(--destructive)]/20 rounded-xl p-4 mb-6 animate-scale-in">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-[var(--destructive)]/10 rounded-lg flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--destructive)" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
            </div>
            <span class="text-sm text-[var(--destructive)]">{error}</span>
          </div>
        </div>
      {/if}

      <form onsubmit={(e) => { e.preventDefault(); handleLogin(); }} class="space-y-5">
        <div>
          <label for="email" class="block text-sm font-medium text-[var(--foreground)] mb-2">Email</label>
          <input
            id="email"
            type="email"
            bind:value={email}
            placeholder="nama@email.com"
            class="w-full h-11 px-4 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-[var(--foreground)] mb-2">Password</label>
          <div class="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              bind:value={password}
              placeholder="Masukkan password"
              class="w-full h-11 px-4 pr-12 bg-[var(--background)] border border-[var(--input)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent transition-all"
              required
            />
            <button type="button" onclick={() => showPassword = !showPassword} class="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] rounded-lg hover:bg-[var(--accent)] transition-all">
              {#if showPassword}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              {:else}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              {/if}
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2.5 cursor-pointer group">
            <div class="relative">
              <input type="checkbox" class="peer sr-only" />
              <div class="w-4 h-4 rounded border-2 border-[var(--input)] peer-checked:bg-[var(--primary)] peer-checked:border-[var(--primary)] transition-all flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" class="opacity-0 peer-checked:opacity-100"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
            </div>
            <span class="text-sm text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors">Ingat saya</span>
          </label>
          <a href="/auth/forgot-password" class="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">Lupa password?</a>
        </div>

        <button type="submit" disabled={$isLoading} class="w-full h-12 bg-[var(--foreground)] hover:bg-[var(--foreground)]/90 text-[var(--background)] font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
          {#if $isLoading}
            <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Memproses...
          {:else}
            Masuk
          {/if}
        </button>
      </form>

      <div class="relative my-8">
        <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-[var(--border)]"></div></div>
        <div class="relative flex justify-center text-sm"><span class="px-4 bg-[var(--background)] text-[var(--muted-foreground)]">atau</span></div>
      </div>

      <a href="/api/auth/google" class="w-full flex items-center justify-center gap-3 px-4 h-12 bg-[var(--background)] border border-[var(--input)] hover:bg-[var(--accent)] text-[var(--foreground)] font-medium rounded-xl transition-all">
        <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        <span>Masuk dengan Google</span>
      </a>

      <p class="text-center mt-8 text-[var(--muted-foreground)]">
        Belum punya akun? <a href="/auth/register" class="text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80 transition-colors">Daftar gratis</a>
      </p>
    </div>
  </div>

  <!-- Right: Visual -->
  <div class="hidden lg:flex flex-1 bg-gradient-to-br from-[var(--primary)] via-[oklch(0.25_0.1_270)] to-[oklch(0.15_0.05_270)] items-center justify-center p-12 relative overflow-hidden">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--gold)]/15 rounded-full blur-[100px]"></div>
    <div class="relative max-w-md text-center">
      <div class="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-[var(--gold)] to-[oklch(0.75_0.18_80)] rounded-2xl flex items-center justify-center shadow-2xl shadow-[var(--gold)]/30 rotate-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      </div>
      <h2 class="text-3xl font-bold text-white mb-4 tracking-tight">Transaksi aman, dana terlindungi</h2>
      <p class="text-white/60 text-lg mb-10 leading-relaxed">Bergabung dengan ribuan pengguna yang sudah merasakan keamanan Rekber.</p>
      <div class="grid grid-cols-3 gap-6">
        <div class="text-center">
          <div class="text-2xl font-bold text-[var(--gold)]">2,500+</div>
          <div class="text-white/50 text-sm mt-1">Transaksi</div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold text-[var(--gold)]">99.8%</div>
          <div class="text-white/50 text-sm mt-1">Puas</div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold text-[var(--gold)]">24/7</div>
          <div class="text-white/50 text-sm mt-1">Support</div>
        </div>
      </div>
    </div>
  </div>
</div>
