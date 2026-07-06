<script lang="ts">
  import Header from '$lib/components/header.svelte';
  import { isAuthenticated } from '$lib/stores/auth.js';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);
  let isLoggedIn = $derived($isAuthenticated);
</script>

<svelte:head>
  <title>Rekber - Transaksi Aman, Dana Terlindungi</title>
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<!-- Hero Section - Distinctive asymmetric layout -->
<section class="relative min-h-[90vh] flex items-center overflow-hidden">
  <!-- Background gradient with subtle pattern -->
  <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
  <div class="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmNTllMGIiIGZpbGwtb3BhY2l0eT0iLjA4Ij48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0djJINnpNNiA0VjBINHY0SDB2Mmg0djRoMlY2aDRVNGgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>

  <!-- Floating gold accent shapes -->
  <div class="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"></div>
  <div class="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

  <div class="relative container mx-auto px-4 py-20">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Left: Content -->
      <div class="space-y-8">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full">
          <span class="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
          <span class="text-amber-400 text-sm font-medium">Tersedia 24/7 untuk melindungi transaksi Anda</span>
        </div>

        <!-- Headline -->
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Dana Anda
          <span class="relative inline-block">
            <span class="relative z-10 text-amber-400">aman</span>
            <span class="absolute bottom-2 left-0 right-0 h-3 bg-amber-500/20 -rotate-1"></span>
          </span>
          <br/>di tangan yang tepat
        </h1>

        <!-- Subheadline -->
        <p class="text-lg text-slate-400 max-w-lg leading-relaxed">
          Rekber menjaga setiap rupiah Anda sampai transaksi benar-benar selesai.
          Tidak ada lagi kekhawatiran saat belanja online.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4">
          {#if isLoggedIn}
            <a href="/dashboard" class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5">
              <span>Masuk Dashboard</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          {:else}
            <a href="/auth/register" class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5">
              <span>Mulai Gratis</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="/auth/login" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold rounded-xl transition-all duration-300">
              Masuk
            </a>
          {/if}
        </div>

        <!-- Trust indicators -->
        <div class="flex items-center gap-6 pt-4">
          <div class="flex -space-x-3">
            {#each ['A', 'B', 'C', 'D'] as letter, i}
              <div class="w-10 h-10 rounded-full border-2 border-slate-900 flex items-center justify-center text-sm font-medium text-white" style="background-color: {['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][i]}">
                {letter}
              </div>
            {/each}
          </div>
          <div class="text-sm">
            <span class="text-white font-semibold">2,500+</span>
            <span class="text-slate-400"> transaksi berhasil bulan ini</span>
          </div>
        </div>
      </div>

      <!-- Right: Visual - Trust Shield -->
      <div class="relative hidden lg:flex items-center justify-center">
        <!-- Main shield container -->
        <div class="relative">
          <!-- Glow effect -->
          <div class="absolute inset-0 bg-amber-500/20 rounded-3xl blur-3xl"></div>

          <!-- Card stack effect -->
          <div class="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl">
            <!-- Shield icon -->
            <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 transform rotate-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>

            <!-- Mock transaction card -->
            <div class="bg-slate-900/50 rounded-2xl p-6 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-slate-400 text-sm">Transaksi Aktif</span>
                <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full">● Berlangsung</span>
              </div>
              <div class="text-white font-medium">iPhone 15 Pro Max</div>
              <div class="flex items-center justify-between pt-2 border-t border-slate-700/50">
                <span class="text-2xl font-bold text-amber-400">Rp 18.500.000</span>
                <div class="text-right">
                  <div class="text-xs text-slate-500">Dana di escrow</div>
                  <div class="text-sm text-white font-medium">Terkunci</div>
                </div>
              </div>
            </div>

            <!-- Status indicators -->
            <div class="mt-6 flex items-center gap-4">
              <div class="flex items-center gap-2 text-sm text-slate-400">
                <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                Pembayaran ✓
              </div>
              <div class="flex items-center gap-2 text-sm text-slate-400">
                <div class="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                Menunggu pengiriman
              </div>
            </div>
          </div>
        </div>

        <!-- Floating badges -->
        <div class="absolute -top-4 -left-4 bg-white rounded-xl px-4 py-3 shadow-xl animate-bounce" style="animation-duration: 3s;">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div>
              <div class="text-sm font-semibold text-slate-900">Dana Aman</div>
              <div class="text-xs text-slate-500">100% terjamin</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Features Section - Distinctive card design -->
<section class="py-24 bg-white">
  <div class="container mx-auto px-4">
    <!-- Section header -->
    <div class="max-w-2xl mx-auto text-center mb-16">
      <span class="inline-block px-4 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-full mb-4">Mengapa Rekber?</span>
      <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Perlindungan transaksi<br/>yang sesungguhnya</h2>
      <p class="text-slate-600 text-lg">Bukan sekadar layanan, tapi jaminan keamanan untuk setiap transaksi Anda.</p>
    </div>

    <!-- Features grid -->
    <div class="grid md:grid-cols-3 gap-8">
      <!-- Feature 1 -->
      <div class="group relative bg-slate-50 hover:bg-white p-8 rounded-2xl border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl">
        <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-slate-900 mb-3">Dana Terkunci</h3>
        <p class="text-slate-600 leading-relaxed">Uang Anda disimpan aman di escrow sampai Anda mengonfirmasi barang diterima dengan baik.</p>
      </div>

      <!-- Feature 2 -->
      <div class="group relative bg-slate-50 hover:bg-white p-8 rounded-2xl border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl">
        <div class="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/25 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-slate-900 mb-3">Proses Cepat</h3>
        <p class="text-slate-600 leading-relaxed">Pencairan dana ke penjual hanya butuh waktu beberapa menit setelah transaksi selesai.</p>
      </div>

      <!-- Feature 3 -->
      <div class="group relative bg-slate-50 hover:bg-white p-8 rounded-2xl border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl">
        <div class="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-slate-900 mb-3">Sengketa Adil</h3>
        <p class="text-slate-600 leading-relaxed">Tim mediasi kami siap membantu menyelesaikan masalah dengan adil untuk semua pihak.</p>
      </div>
    </div>
  </div>
</section>

<!-- How it works - Timeline style -->
<section class="py-24 bg-slate-900">
  <div class="container mx-auto px-4">
    <div class="max-w-2xl mx-auto text-center mb-16">
      <span class="inline-block px-4 py-1.5 bg-amber-500/10 text-amber-400 text-sm font-medium rounded-full mb-4">Cara Kerja</span>
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Tiga langkah sederhana</h2>
      <p class="text-slate-400 text-lg">Mulai dari kesepakatan hingga dana cair, semuanya transparan.</p>
    </div>

    <div class="grid md:grid-cols-3 gap-8 relative">
      <!-- Connecting line -->
      <div class="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-amber-500/50 via-amber-500 to-amber-500/50"></div>

      <!-- Step 1 -->
      <div class="relative text-center">
        <div class="w-16 h-16 mx-auto mb-6 bg-amber-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-900 shadow-lg shadow-amber-500/30 relative z-10">
          1
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Buat Transaksi</h3>
        <p class="text-slate-400">Penjual dan pembeli sepakat. Detail barang dan harga tercatat aman.</p>
      </div>

      <!-- Step 2 -->
      <div class="relative text-center">
        <div class="w-16 h-16 mx-auto mb-6 bg-amber-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-900 shadow-lg shadow-amber-500/30 relative z-10">
          2
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Dana Terjaga</h3>
        <p class="text-slate-400">Pembeli bayar, uang terkunci di escrow. Penjual tenang kirim barang.</p>
      </div>

      <!-- Step 3 -->
      <div class="relative text-center">
        <div class="w-16 h-16 mx-auto mb-6 bg-amber-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-900 shadow-lg shadow-amber-500/30 relative z-10">
          3
        </div>
        <h3 class="text-xl font-semibold text-white mb-3">Selesai Aman</h3>
        <p class="text-slate-400">Barang diterima, dana langsung cair ke penjual. Semua puas.</p>
      </div>
    </div>
  </div>
</section>

<!-- Stats Section -->
<section class="py-20 bg-white">
  <div class="container mx-auto px-4">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div class="text-center">
        <div class="text-4xl md:text-5xl font-bold text-slate-900 mb-2">Rp 50M+</div>
        <div class="text-slate-500">Total Transaksi</div>
      </div>
      <div class="text-center">
        <div class="text-4xl md:text-5xl font-bold text-amber-500 mb-2">2,500+</div>
        <div class="text-slate-500">Transaksi Berhasil</div>
      </div>
      <div class="text-center">
        <div class="text-4xl md:text-5xl font-bold text-slate-900 mb-2">99.8%</div>
        <div class="text-slate-500">Tingkat Kepuasan</div>
      </div>
      <div class="text-center">
        <div class="text-4xl md:text-5xl font-bold text-amber-500 mb-2">24/7</div>
        <div class="text-slate-500">Customer Support</div>
      </div>
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
  <div class="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmNTllMGIiIGZpbGwtb3BhY2l0eT0iLjA4Ij48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0djJINnpNNiA0VjBINHY0SDB2Mmg0djRoMlY2aDRVNGgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>

  <div class="relative container mx-auto px-4 text-center">
    <div class="max-w-2xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">Siap transaksi tanpa khawatir?</h2>
      <p class="text-slate-400 text-lg mb-8">Bergabung dengan ribuan pengguna yang sudah merasakan keamanan Rekber.</p>
      <a href="/auth/register" class="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5">
        <span>Buat Akun Gratis</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
    </div>
  </div>
</section>

<!-- Footer -->
<footer class="py-12 bg-slate-50 border-t border-slate-200">
  <div class="container mx-auto px-4">
    <div class="grid md:grid-cols-4 gap-8">
      <div>
        <div class="flex items-center gap-2 mb-4">
          <div class="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
            <span class="text-amber-500 font-bold text-lg">R</span>
          </div>
          <span class="font-bold text-xl text-slate-900">Rekber</span>
        </div>
        <p class="text-slate-500 text-sm">Rekening bersama Indonesia yang melindungi setiap transaksi online Anda.</p>
      </div>
      <div>
        <h4 class="font-semibold text-slate-900 mb-4">Layanan</h4>
        <ul class="space-y-2 text-sm text-slate-500">
          <li><a href="/transaction" class="hover:text-amber-500 transition-colors">Buat Transaksi</a></li>
          <li><a href="/dashboard" class="hover:text-amber-500 transition-colors">Cara Kerja</a></li>
          <li><a href="/" class="hover:text-amber-500 transition-colors">Biaya</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-slate-900 mb-4">Dukungan</h4>
        <ul class="space-y-2 text-sm text-slate-500">
          <li><a href="/" class="hover:text-amber-500 transition-colors">FAQ</a></li>
          <li><a href="/" class="hover:text-amber-500 transition-colors">Hubungi Kami</a></li>
          <li><a href="/" class="hover:text-amber-500 transition-colors">Syarat & Ketentuan</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-slate-900 mb-4">Kontak</h4>
        <ul class="space-y-2 text-sm text-slate-500">
          <li>support@rekber.com</li>
          <li>+62 812 3456 7890</li>
          <li>Jakarta, Indonesia</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-slate-200 mt-8 pt-8 text-center text-sm text-slate-500">
      <p>&copy; 2025 Rekber. Hak cipta dilindungi.</p>
    </div>
  </div>
</footer>
