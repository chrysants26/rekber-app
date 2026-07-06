<script lang="ts">
  import { goto } from '$app/navigation';
  import { auth, isLoading } from '$lib/stores/auth.js';

  let step = $state(1);
  let name = $state('');
  let email = $state('');
  let phone = $state('');
  let password = $state('');
  let confirmPassword = $state('');
  let role = $state<'buyer' | 'seller'>('buyer');
  let agreeTerms = $state(false);
  let error = $state('');
  let showPassword = $state(false);
  let showConfirmPassword = $state(false);

  // Validation
  let isStep1Valid = $derived(name && email && phone);
  let isStep2Valid = $derived(password.length >= 8 && password === confirmPassword && agreeTerms);

  function nextStep() {
    if (step === 1 && isStep1Valid) {
      error = '';
      step = 2;
    }
  }

  function prevStep() {
    error = '';
    step = 1;
  }

  async function handleRegister() {
    error = '';

    if (!isStep2Valid) {
      error = 'Pastikan semua data terisi dengan benar';
      return;
    }

    const result = await auth.register({
      name,
      email,
      phone,
      password,
      role
    });

    if (result.success) {
      goto('/dashboard');
    } else {
      error = result.error || 'Registrasi gagal';
    }
  }

  function getPasswordStrength(pw: string): { strength: number; label: string; color: string } {
    let strength = 0;
    if (pw.length >= 8) strength++;
    if (pw.length >= 12) strength++;
    if (/[A-Z]/.test(pw)) strength++;
    if (/[0-9]/.test(pw)) strength++;
    if (/[^A-Za-z0-9]/.test(pw)) strength++;

    if (strength <= 2) return { strength, label: 'Lemah', color: 'bg-red-500' };
    if (strength <= 3) return { strength, label: 'Sedang', color: 'bg-amber-500' };
    return { strength, label: 'Kuat', color: 'bg-emerald-500' };
  }

  let passwordStrength = $derived(getPasswordStrength(password));
</script>

<svelte:head>
  <title>Daftar - Rekber</title>
</svelte:head>

<div class="min-h-screen flex">
  <!-- Left side - Form -->
  <div class="flex-1 flex items-center justify-center p-8 bg-white">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2.5 mb-12">
        <div class="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
          <span class="text-amber-500 font-bold text-lg">R</span>
        </div>
        <span class="font-bold text-2xl text-slate-900">Rekber</span>
      </a>

      <!-- Progress Steps -->
      <div class="flex items-center gap-3 mb-10">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg {step >= 1 ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'} flex items-center justify-center text-sm font-semibold transition-colors">
            1
          </div>
          <span class="text-sm font-medium {step >= 1 ? 'text-slate-900' : 'text-slate-400'}">Data Diri</span>
        </div>
        <div class="flex-1 h-1 {step >= 2 ? 'bg-amber-500' : 'bg-slate-200'} rounded-full transition-colors"></div>
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg {step >= 2 ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'} flex items-center justify-center text-sm font-semibold transition-colors">
            2
          </div>
          <span class="text-sm font-medium {step >= 2 ? 'text-slate-900' : 'text-slate-400'}">Keamanan</span>
        </div>
      </div>

      <!-- Error Message -->
      {#if error}
        <div class="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
            </div>
            <span class="text-sm text-red-700">{error}</span>
          </div>
        </div>
      {/if}

      <!-- Step 1: Personal Info -->
      {#if step === 1}
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Buat akun baru</h1>
        <p class="text-slate-500 mb-8">Isi data diri Anda untuk memulai</p>

        <form onsubmit={(e) => { e.preventDefault(); nextStep(); }} class="space-y-5">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap</label>
            <input
              id="name"
              type="text"
              bind:value={name}
              placeholder="Ahmad Rizky"
              class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-slate-700 mb-2">Email</label>
            <input
              id="email"
              type="email"
              bind:value={email}
              placeholder="nama@email.com"
              class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <!-- Phone -->
          <div>
            <label for="phone" class="block text-sm font-medium text-slate-700 mb-2">Nomor Telepon</label>
            <div class="flex">
              <span class="flex items-center px-4 bg-slate-100 border border-r-0 border-slate-200 rounded-l-xl text-sm text-slate-500 font-medium">
                +62
              </span>
              <input
                id="phone"
                type="tel"
                bind:value={phone}
                placeholder="8123456789"
                class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-r-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          <!-- Role Selection -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-3">Saya ingin menjadi</label>
            <div class="grid grid-cols-2 gap-4">
              <button
                type="button"
                onclick={() => role = 'buyer'}
                class="p-4 border-2 rounded-xl text-left transition-all {role === 'buyer' ? 'border-amber-500 bg-amber-50' : 'border-slate-200 hover:border-slate-300'}"
              >
                <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                </div>
                <p class="font-semibold text-slate-900">Pembeli</p>
                <p class="text-sm text-slate-500 mt-1">Beli barang aman</p>
              </button>

              <button
                type="button"
                onclick={() => role = 'seller'}
                class="p-4 border-2 rounded-xl text-left transition-all {role === 'seller' ? 'border-amber-500 bg-amber-50' : 'border-slate-200 hover:border-slate-300'}"
              >
                <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                    <line x1="7" y1="7" x2="7.01" y2="7"/>
                  </svg>
                </div>
                <p class="font-semibold text-slate-900">Penjual</p>
                <p class="text-sm text-slate-500 mt-1">Jual barang aman</p>
              </button>
            </div>
          </div>

          <!-- Next Button -->
          <button
            type="submit"
            disabled={!isStep1Valid}
            class="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-900/20"
          >
            Selanjutnya
          </button>
        </form>
      {:else}
        <!-- Step 2: Security -->
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Buat password</h1>
        <p class="text-slate-500 mb-8">Buat password yang kuat untuk akun Anda</p>

        <form onsubmit={(e) => { e.preventDefault(); handleRegister(); }} class="space-y-5">
          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <div class="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                bind:value={password}
                placeholder="••••••••"
                class="w-full px-4 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                required
                minlength="8"
              />
              <button
                type="button"
                onclick={() => showPassword = !showPassword}
                class="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {#if showPassword}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                {/if}
              </button>
            </div>

            <!-- Password Strength -->
            {#if password}
              <div class="mt-3">
                <div class="flex items-center gap-3 mb-1">
                  <div class="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full {passwordStrength.color} transition-all rounded-full" style="width: {(passwordStrength.strength / 5) * 100}%"></div>
                  </div>
                  <span class="text-xs font-medium text-slate-500">{passwordStrength.label}</span>
                </div>
                <p class="text-xs text-slate-400">Minimal 8 karakter dengan huruf besar, kecil, angka</p>
              </div>
            {/if}
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-slate-700 mb-2">Konfirmasi Password</label>
            <div class="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                bind:value={confirmPassword}
                placeholder="••••••••"
                class="w-full px-4 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all {confirmPassword && password !== confirmPassword ? 'border-red-300 focus:ring-red-500' : ''}"
                required
              />
              <button
                type="button"
                onclick={() => showConfirmPassword = !showConfirmPassword}
                class="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {#if showConfirmPassword}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                {:else}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                {/if}
              </button>
            </div>
            {#if confirmPassword && password !== confirmPassword}
              <p class="text-sm text-red-500 mt-2">Password tidak cocok</p>
            {/if}
          </div>

          <!-- Terms & Conditions -->
          <div>
            <label class="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                bind:checked={agreeTerms}
                class="w-4 h-4 mt-0.5 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
              />
              <span class="text-sm text-slate-600">
                Saya menyetujui <a href="/terms" class="text-amber-600 hover:text-amber-700 font-medium">Syarat & Ketentuan</a> dan <a href="/privacy" class="text-amber-600 hover:text-amber-700 font-medium">Kebijakan Privasi</a>
              </span>
            </label>
          </div>

          <!-- Buttons -->
          <div class="flex gap-4">
            <button
              type="button"
              onclick={prevStep}
              class="flex-1 py-3.5 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all"
            >
              Kembali
            </button>
            <button
              type="submit"
              disabled={!isStep2Valid || $isLoading}
              class="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
            >
              {#if $isLoading}
                <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Mendaftar...
              {:else}
                Daftar
              {/if}
            </button>
          </div>
        </form>
      {/if}

      <!-- Login Link -->
      <p class="text-center mt-8 text-slate-500">
        Sudah punya akun?
        <a href="/auth/login" class="text-amber-600 font-semibold hover:text-amber-700">Masuk</a>
      </p>
    </div>
  </div>

  <!-- Right side - Visual -->
  <div class="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 items-center justify-center p-12 relative overflow-hidden">
    <!-- Background pattern -->

    <!-- Gold glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>

    <div class="relative max-w-md text-center">
      <!-- Shield icon -->
      <div class="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-500/30 transform -rotate-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <line x1="19" y1="8" x2="19" y2="14"/>
          <line x1="22" y1="11" x2="16" y2="11"/>
        </svg>
      </div>

      <h2 class="text-3xl font-bold text-white mb-4">Bergabung dengan Rekber</h2>
      <p class="text-slate-400 text-lg mb-8">
        Mulai transaksi online dengan perlindungan escrow yang sesungguhnya.
      </p>

      <!-- Benefits -->
      <div class="space-y-4 text-left max-w-xs mx-auto">
        {#each ['Transaksi aman dengan escrow', 'Gratis untuk pembeli', 'Dukungan pelanggan 24/7'] as benefit}
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <span class="text-slate-300">{benefit}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
