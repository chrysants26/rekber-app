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

<!-- Hero Section -->
<section class="relative min-h-[92vh] flex items-center overflow-hidden">
  <!-- Background -->
  <div class="absolute inset-0 bg-gradient-to-br from-[var(--primary)] via-[oklch(0.25_0.1_270)] to-[oklch(0.15_0.05_270)]"></div>
  <div class="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMSI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2aDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0djJINnpNNiA0VjBINHY0SDB2Mmg0djRoMlY2aDRVNGgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>

  <!-- Ambient orbs -->
  <div class="absolute top-1/4 right-[10%] w-[500px] h-[500px] bg-[var(--gold)]/10 rounded-full blur-[120px]"></div>
  <div class="absolute bottom-1/4 left-[5%] w-[600px] h-[600px] bg-[oklch(0.6_0.2_260)]/10 rounded-full blur-[120px]"></div>

  <div class="relative w-full max-w-7xl mx-auto px-6 py-20">
    <div class="grid lg:grid-cols-2 gap-16 items-center">
      <!-- Left: Content -->
      <div class="space-y-8 animate-fade-in">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span class="text-white/80 text-sm font-medium">Tersedia 24/7 untuk melindungi transaksi Anda</span>
        </div>

        <!-- Headline -->
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
          Dana Anda
          <span class="relative inline-block">
            <span class="relative z-10 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.8_0.15_80)] bg-clip-text text-transparent">aman</span>
            <svg class="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
              <path d="M2 8C40 3 80 2 100 4C120 6 160 8 198 3" stroke="oklch(0.852 0.188 83.428 / 0.5)" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </span>
          <br/>di tangan yang tepat
        </h1>

        <!-- Subheadline -->
        <p class="text-lg text-white/60 max-w-lg leading-relaxed">
          Rekber menjaga setiap rupiah Anda sampai transaksi benar-benar selesai.
          Tidak ada lagi kekhawatiran saat belanja online.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4">
          {#if isLoggedIn}
            <a href="/dashboard" class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.78_0.18_80)] text-[oklch(0.15_0.05_270)] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[var(--gold)]/20 hover:shadow-[var(--gold)]/40 hover:-translate-y-0.5 text-base">
              Masuk Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          {:else}
            <a href="/auth/register" class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.78_0.18_80)] text-[oklch(0.15_0.05_270)] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[var(--gold)]/20 hover:shadow-[var(--gold)]/40 hover:-translate-y-0.5 text-base">
              Mulai Gratis
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="/auth/login" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold rounded-xl transition-all duration-300 backdrop-blur-sm text-base">
              Masuk
            </a>
          {/if}
        </div>

        <!-- Trust indicators -->
        <div class="flex items-center gap-6 pt-2">
          <div class="flex -space-x-2">
            {#each [{c:'#60a5fa',l:'A'},{c:'#34d399',l:'R'},{c:'#fbbf24',l:'M'},{c:'#a78bfa',l:'S'}] as {c,l}}
              <div class="w-9 h-9 rounded-full border-2 border-[oklch(0.15_0.05_270)] flex items-center justify-center text-xs font-bold text-white" style="background-color: {c}">
                {l}
              </div>
            {/each}
          </div>
          <div class="text-sm">
            <span class="text-white font-semibold">2,500+</span>
            <span class="text-white/50"> transaksi berhasil bulan ini</span>
          </div>
        </div>
      </div>

      <!-- Right: Visual -->
      <div class="relative hidden lg:flex items-center justify-center">
        <div class="relative w-full max-w-md">
          <!-- Glow -->
          <div class="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/20 to-[oklch(0.6_0.2_260)]/20 rounded-3xl blur-3xl"></div>

          <!-- Main Card -->
          <div class="relative bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <!-- Shield icon -->
            <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[var(--gold)] to-[oklch(0.75_0.18_80)] rounded-2xl flex items-center justify-center shadow-lg shadow-[var(--gold)]/30 rotate-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>

            <!-- Mock transaction -->
            <div class="bg-white/[0.05] rounded-2xl p-6 space-y-4 border border-white/5">
              <div class="flex items-center justify-between">
                <span class="text-white/50 text-sm font-medium">Transaksi Aktif</span>
                <span class="px-3 py-1 bg-emerald-400/10 text-emerald-300 text-xs font-medium rounded-full border border-emerald-400/20">Berlangsung</span>
              </div>
              <div class="text-white font-semibold text-lg">iPhone 15 Pro Max</div>
              <div class="flex items-center justify-between pt-3 border-t border-white/10">
                <span class="text-2xl font-bold bg-gradient-to-r from-[var(--gold)] to-[oklch(0.8_0.15_80)] bg-clip-text text-transparent">Rp 18.500.000</span>
                <div class="text-right">
                  <div class="text-xs text-white/40">Dana di escrow</div>
                  <div class="text-sm text-white font-medium">Terkunci</div>
                </div>
              </div>
            </div>

            <!-- Status -->
            <div class="mt-6 flex items-center gap-4">
              <div class="flex items-center gap-2 text-sm text-white/60">
                <div class="w-2 h-2 bg-emerald-400 rounded-full"></div>
                Pembayaran dikonfirmasi
              </div>
              <div class="flex items-center gap-2 text-sm text-white/60">
                <div class="w-2 h-2 bg-[var(--gold)] rounded-full animate-pulse"></div>
                Menunggu pengiriman
              </div>
            </div>
          </div>

          <!-- Floating badge -->
          <div class="absolute -top-4 -left-6 bg-white rounded-2xl px-5 py-3.5 shadow-2xl animate-fade-in" style="animation-delay: 0.3s;">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div>
                <div class="text-sm font-semibold text-[var(--foreground)]">Dana Aman</div>
                <div class="text-xs text-[var(--muted-foreground)]">100% terjamin</div>
              </div>
            </div>
          </div>

          <!-- Floating badge 2 -->
          <div class="absolute -bottom-4 -right-6 bg-white rounded-2xl px-5 py-3.5 shadow-2xl animate-fade-in" style="animation-delay: 0.5s;">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                </svg>
              </div>
              <div>
                <div class="text-sm font-semibold text-[var(--foreground)]">Escrow Aman</div>
                <div class="text-xs text-[var(--muted-foreground)]">2FA Protected</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Features Section -->
<section class="py-28 bg-[var(--background)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="max-w-2xl mx-auto text-center mb-16">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--primary)]/5 border border-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
        </svg>
        Mengapa Rekber?
      </div>
      <h2 class="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4 tracking-tight">Perlindungan transaksi<br/>yang sesungguhnya</h2>
      <p class="text-[var(--muted-foreground)] text-lg">Bukan sekadar layanan, tapi jaminan keamanan untuk setiap transaksi Anda.</p>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      {#each [
        { icon: 'lock', title: 'Dana Terkunci', desc: 'Uang Anda disimpan aman di escrow sampai Anda mengonfirmasi barang diterima dengan baik.', color: 'blue' },
        { icon: 'clock', title: 'Proses Cepat', desc: 'Pencairan dana ke penjual hanya butuh waktu beberapa menit setelah transaksi selesai.', color: 'amber' },
        { icon: 'shield', title: 'Sengketa Adil', desc: 'Tim mediasi kami siap membantu menyelesaikan masalah dengan adil untuk semua pihak.', color: 'emerald' }
      ] as feature, i}
        <div class="group relative bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--primary)]/5 hover:border-[var(--primary)]/20 card-hover">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110
            {feature.color === 'blue' ? 'bg-blue-500/10 text-blue-500' : feature.color === 'amber' ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'}">
            {#if feature.icon === 'lock'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            {:else if feature.icon === 'clock'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            {:else}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            {/if}
          </div>
          <h3 class="text-xl font-semibold text-[var(--foreground)] mb-2">{feature.title}</h3>
          <p class="text-[var(--muted-foreground)] leading-relaxed">{feature.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- How it Works -->
<section class="py-28 bg-[var(--foreground)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="max-w-2xl mx-auto text-center mb-16">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-[var(--gold)] text-sm font-medium mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        Cara Kerja
      </div>
      <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Tiga langkah sederhana</h2>
      <p class="text-white/50 text-lg">Mulai dari kesepakatan hingga dana cair, semuanya transparan.</p>
    </div>

    <div class="grid md:grid-cols-3 gap-8 relative">
      <!-- Connecting line -->
      <div class="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      {#each [
        { num: '1', title: 'Buat Transaksi', desc: 'Penjual dan pembeli sepakat. Detail barang dan harga tercatat aman.' },
        { num: '2', title: 'Dana Terjaga', desc: 'Pembeli bayar, uang terkunci di escrow. Penjual tenang kirim barang.' },
        { num: '3', title: 'Selesai Aman', desc: 'Barang diterima, dana langsung cair ke penjual. Semua puas.' }
      ] as step, i}
        <div class="relative text-center" style="animation-delay: {i * 0.15}s">
          <div class="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-[var(--gold)] to-[oklch(0.75_0.18_80)] rounded-2xl flex items-center justify-center text-xl font-bold text-[oklch(0.15_0.05_270)] shadow-lg shadow-[var(--gold)]/20 relative z-10">
            {step.num}
          </div>
          <h3 class="text-xl font-semibold text-white mb-3">{step.title}</h3>
          <p class="text-white/50 max-w-xs mx-auto leading-relaxed">{step.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Stats Section -->
<section class="py-20 bg-[var(--background)] border-y border-[var(--border)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      {#each [
        { value: 'Rp 50M+', label: 'Total Transaksi', color: '' },
        { value: '2,500+', label: 'Transaksi Berhasil', color: 'text-[var(--gold)]' },
        { value: '99.8%', label: 'Tingkat Kepuasan', color: '' },
        { value: '24/7', label: 'Customer Support', color: 'text-[var(--gold)]' }
      ] as stat}
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold {stat.color || 'text-[var(--foreground)]'} mb-2 tracking-tight">{stat.value}</div>
          <div class="text-[var(--muted-foreground)] text-sm">{stat.label}</div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CTA Section -->
<section class="py-28 bg-gradient-to-br from-[var(--primary)] via-[oklch(0.25_0.1_270)] to-[oklch(0.15_0.05_270)] relative overflow-hidden">
  <div class="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMSI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2aDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0djJINnpNNiA0VjBINHY0SDB2Mmg0djRoMlY2aDRVNGgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>

  <div class="relative max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Siap transaksi tanpa khawatir?</h2>
    <p class="text-white/60 text-lg mb-10">Bergabung dengan ribuan pengguna yang sudah merasakan keamanan Rekber.</p>
    <a href="/auth/register" class="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.78_0.18_80)] text-[oklch(0.15_0.05_270)] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[var(--gold)]/25 hover:shadow-[var(--gold)]/40 hover:-translate-y-0.5 text-lg">
      Buat Akun Gratis
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="transition-transform group-hover:translate-x-1">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </a>
  </div>
</section>

<!-- Footer -->
<footer class="py-14 bg-[var(--background)] border-t border-[var(--border)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-4 gap-10">
      <div>
        <div class="flex items-center gap-2.5 mb-4">
          <div class="w-9 h-9 bg-[var(--foreground)] rounded-xl flex items-center justify-center">
            <span class="text-[var(--gold)] font-bold text-base">R</span>
          </div>
          <span class="font-bold text-xl text-[var(--foreground)]">Rekber</span>
        </div>
        <p class="text-[var(--muted-foreground)] text-sm leading-relaxed">Rekening bersama Indonesia yang melindungi setiap transaksi online Anda.</p>
      </div>
      <div>
        <h4 class="font-semibold text-[var(--foreground)] mb-4 text-sm">Layanan</h4>
        <ul class="space-y-2.5 text-sm text-[var(--muted-foreground)]">
          <li><a href="/fitur" class="hover:text-[var(--foreground)] transition-colors">Fitur</a></li>
          <li><a href="/cara-kerja" class="hover:text-[var(--foreground)] transition-colors">Cara Kerja</a></li>
          <li><a href="/transaction" class="hover:text-[var(--foreground)] transition-colors">Buat Transaksi</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-[var(--foreground)] mb-4 text-sm">Dukungan</h4>
        <ul class="space-y-2.5 text-sm text-[var(--muted-foreground)]">
          <li><a href="/" class="hover:text-[var(--foreground)] transition-colors">FAQ</a></li>
          <li><a href="/" class="hover:text-[var(--foreground)] transition-colors">Hubungi Kami</a></li>
          <li><a href="/" class="hover:text-[var(--foreground)] transition-colors">Syarat & Ketentuan</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-[var(--foreground)] mb-4 text-sm">Kontak</h4>
        <ul class="space-y-2.5 text-sm text-[var(--muted-foreground)]">
          <li>support@rekber.com</li>
          <li>+62 812 3456 7890</li>
          <li>Jakarta, Indonesia</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-[var(--border)] mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--muted-foreground)]">
      <p>&copy; 2025 Rekber. Hak cipta dilindungi.</p>
      <div class="flex items-center gap-4">
        <a href="/" class="hover:text-[var(--foreground)] transition-colors">Kebijakan Privasi</a>
        <a href="/" class="hover:text-[var(--foreground)] transition-colors">Syarat Layanan</a>
      </div>
    </div>
  </div>
</footer>
