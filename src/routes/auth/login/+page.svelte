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
  <div class="flex-1 flex items-center justify-center p-8 bg-white">
    <div class="w-full max-w-md">
      <a href="/" class="flex items-center gap-2.5 mb-12">
        <div class="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
          <span class="text-amber-500 font-bold text-lg">R</span>
        </div>
        <span class="font-bold text-2xl text-slate-900">Rekber</span>
      </a>

      <h1 class="text-3xl font-bold text-slate-900 mb-2">Selamat datang kembali</h1>
      <p class="text-slate-500 mb-8">Masuk ke akun Anda untuk melanjutkan</p>

      {#if error}
        <div class="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            </div>
            <span class="text-sm text-red-700">{error}</span>
          </div>
        </div>
      {/if}

      <form onsubmit={(e) => { e.preventDefault(); handleLogin(); }} class="space-y-5">
        <div>
          <label for="email" class="block text-sm font-medium text-slate-700 mb-2">Email</label>
          <input id="email" type="email" bind:value={email} placeholder="nama@email.com" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all" required />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-slate-700 mb-2">Password</label>
          <div class="relative">
            <input id="password" type={showPassword ? 'text' : 'password'} bind:value={password} placeholder="••••••••" class="w-full px-4 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all" required />
            <button type="button" onclick={() => showPassword = !showPassword} class="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 transition-colors">
              {#if showPassword}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              {:else}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              {/if}
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" class="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500" />
            <span class="text-sm text-slate-600">Ingat saya</span>
          </label>
          <a href="/auth/forgot-password" class="text-sm text-amber-600 hover:text-amber-700 font-medium">Lupa password?</a>
        </div>

        <button type="submit" disabled={$isLoading} class="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20 hover:shadow-slate-900/30">
          {#if $isLoading}
            <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Memproses...
          {:else}
            Masuk
          {/if}
        </button>
      </form>

      <div class="relative my-8">
        <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-200"></div></div>
        <div class="relative flex justify-center text-sm"><span class="px-4 bg-white text-slate-400">atau</span></div>
      </div>

      <button class="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-xl transition-all">
        <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        <span>Masuk dengan Google</span>
      </button>

      <p class="text-center mt-8 text-slate-500">
        Belum punya akun? <a href="/auth/register" class="text-amber-600 font-semibold hover:text-amber-700">Daftar gratis</a>
      </p>
    </div>
  </div>

  <div class="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 items-center justify-center p-12 relative overflow-hidden">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
    <div class="relative max-w-md text-center">
      <div class="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-500/30 transform rotate-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
      </div>
      <h2 class="text-3xl font-bold text-white mb-4">Transaksi aman, dana terlindungi</h2>
      <p class="text-slate-400 text-lg mb-8">Bergabung dengan ribuan pengguna yang sudah merasakan keamanan Rekber.</p>
      <div class="grid grid-cols-3 gap-4">
        <div class="text-center"><div class="text-2xl font-bold text-amber-400">2,500+</div><div class="text-slate-500 text-sm">Transaksi</div></div>
        <div class="text-center"><div class="text-2xl font-bold text-amber-400">99.8%</div><div class="text-slate-500 text-sm">Puas</div></div>
        <div class="text-center"><div class="text-2xl font-bold text-amber-400">24/7</div><div class="text-slate-500 text-sm">Support</div></div>
      </div>
    </div>
  </div>
</div>
