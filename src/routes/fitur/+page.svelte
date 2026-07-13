<script lang="ts">
  import Header from '$lib/components/header.svelte';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);

  const features = [
    {
      icon: 'shield',
      title: 'Escrow Protection',
      subtitle: 'Perlindungan Dana Maksimal',
      description: 'Dana Anda disimpan aman di rekening escrow hingga transaksi selesai. Tidak ada risiko penipuan karena dana baru dicairkan setelah pembeli mengonfirmasi penerimaan barang.',
      benefits: ['Dana terkunci di bank partner', 'Tidak ada risiko penipuan', 'Konfirmasi manual sebelum dana cair', 'Monitoring real-time 24/7']
    },
    {
      icon: 'zap',
      title: 'Proses Cepat',
      subtitle: 'Pencairan Instan',
      description: 'Setelah transaksi dikonfirmasi selesai, dana langsung dicairkan ke penjual dalam hitungan menit. Tidak perlu menunggu berhari-hari.',
      benefits: ['Pencairan < 5 menit', 'Notifikasi otomatis', 'Tracking status real-time', 'Tanpa biaya tersembunyi']
    },
    {
      icon: 'scales',
      title: 'Mediasi Sengketa',
      subtitle: 'Penyelesaian Masalah Adil',
      description: 'Tim mediasi profesional kami siap membantu menyelesaikan masalah antara pembeli dan penjual dengan adil dan transparan.',
      benefits: ['Tim mediasi berpengalaman', 'Proses transparan', 'Bukti didokumentasikan', 'Keputusan dalam 24-48 jam']
    },
    {
      icon: 'lock',
      title: 'Keamanan Berlapis',
      subtitle: 'Enkripsi & Autentikasi',
      description: 'Menggunakan enkripsi tingkat bank dan autentikasi dua faktor (2FA) untuk melindungi akun dan transaksi Anda dari akses tidak sah.',
      benefits: ['Enkripsi AES-256', '2FA tersedia', 'Session management', 'Audit trail lengkap']
    },
    {
      icon: 'users',
      title: 'Verifikasi Pengguna',
      subtitle: 'Komitmen & Kepercayaan',
      description: 'Setiap pengguna melalui proses verifikasi untuk memastikan identitas asli. Rating dan review membantu membangun ekosistem yang terpercaya.',
      benefits: ['Verifikasi KTP/ID', 'Rating & review sistem', 'Badge verifikasi', 'History transaksi publik']
    },
    {
      icon: 'category',
      title: 'Multi Kategori',
      subtitle: 'Untuk Semua Jenis Produk',
      description: 'Mendukung berbagai kategori transaksi dari elektronik, fashion, kendaraan, hingga properti. Satu platform untuk semua kebutuhan jual beli aman.',
      benefits: ['Elektronik & Gadget', 'Fashion & Aksesoris', 'Kendaraan & Properti', 'Gaming & Digital']
    }
  ];

  const stats = [
    { value: 'Rp 50M+', label: 'Total Transaksi Diproses' },
    { value: '2,500+', label: 'Transaksi Berhasil' },
    { value: '99.8%', label: 'Tingkat Kepuasan' },
    { value: '< 5 Menit', label: 'Rata-rata Pencairan' }
  ];
</script>

<svelte:head>
  <title>Fitur - Rekber</title>
  <meta name="description" content="Fitur lengkap Rekber untuk transaksi online yang aman dan terpercaya. Escrow protection, mediasi sengketa, dan keamanan berlapis." />
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<!-- Hero Section -->
<section class="relative py-24 overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-br from-[var(--primary)] via-[oklch(0.25_0.1_270)] to-[oklch(0.15_0.05_270)]"></div>
  <div class="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-[var(--gold)]/10 rounded-full blur-[120px]"></div>

  <div class="relative max-w-7xl mx-auto px-6 text-center">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--gold)]">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      <span class="text-white/80 text-sm font-medium">Fitur Unggulan</span>
    </div>

    <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
      Fitur yang Melindungi<br/>Setiap Transaksi Anda
    </h1>
    <p class="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
      Rekber dilengkapi fitur lengkap untuk memastikan setiap rupiah Anda aman, dari awal transaksi hingga dana cair ke penjual.
    </p>
  </div>
</section>

<!-- Features Grid -->
<section class="py-24 bg-[var(--background)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each features as feature, i}
        <div class="group bg-[var(--card)] border border-[var(--border)] rounded-2xl p-7 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--primary)]/5 hover:border-[var(--primary)]/20 card-hover">
          <!-- Icon -->
          <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110
            {i === 0 ? 'bg-blue-500/10 text-blue-500' :
             i === 1 ? 'bg-amber-500/10 text-amber-500' :
             i === 2 ? 'bg-emerald-500/10 text-emerald-500' :
             i === 3 ? 'bg-purple-500/10 text-purple-500' :
             i === 4 ? 'bg-rose-500/10 text-rose-500' :
             'bg-cyan-500/10 text-cyan-500'}">
            {#if feature.icon === 'shield'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
            {:else if feature.icon === 'zap'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            {:else if feature.icon === 'scales'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>
            {:else if feature.icon === 'lock'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            {:else if feature.icon === 'users'}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            {:else}
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
            {/if}
          </div>

          <!-- Content -->
          <h3 class="text-xl font-semibold text-[var(--foreground)] mb-1">{feature.title}</h3>
          <p class="text-sm text-[var(--muted-foreground)] font-medium mb-3">{feature.subtitle}</p>
          <p class="text-[var(--muted-foreground)] leading-relaxed mb-5">{feature.description}</p>

          <!-- Benefits -->
          <ul class="space-y-2">
            {#each feature.benefits as benefit}
              <li class="flex items-center gap-2.5 text-sm text-[var(--foreground)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" class="shrink-0">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                {benefit}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Stats Section -->
<section class="py-20 bg-[var(--foreground)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      {#each stats as stat}
        <div class="text-center">
          <div class="text-3xl md:text-4xl font-bold text-[var(--gold)] mb-2 tracking-tight">{stat.value}</div>
          <div class="text-white/50 text-sm">{stat.label}</div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- How Escrow Works -->
<section class="py-24 bg-[var(--background)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="max-w-2xl mx-auto text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 tracking-tight">Bagaimana Escrow Melindungi Anda?</h2>
      <p class="text-[var(--muted-foreground)] text-lg">Ilustrasi sederhana bagaimana dana Anda tetap aman selama proses transaksi.</p>
    </div>

    <div class="grid md:grid-cols-3 gap-8">
      {#each [
        {
          step: '1',
          title: 'Pembeli Bayar',
          desc: 'Pembeli melakukan pembayaran ke rekening escrow Rekber. Dana tidak langsung ke penjual.',
          color: 'blue',
          icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'
        },
        {
          step: '2',
          title: 'Penjual Kirim Barang',
          desc: 'Setelah pembayaran terkonfirmasi, penjual mengirim barang dengan tenang karena dana sudah terjamin.',
          color: 'amber',
          icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'
        },
        {
          step: '3',
          title: 'Dana Cair ke Penjual',
          desc: 'Pembeli konfirmasi barang diterima, dana langsung cair ke penjual. Transaksi selesai!',
          color: 'emerald',
          icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3'
        }
      ] as item}
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 text-center">
          <div class="w-14 h-14 mx-auto mb-5 rounded-2xl flex items-center justify-center
            {item.color === 'blue' ? 'bg-blue-500/10' : item.color === 'amber' ? 'bg-amber-500/10' : 'bg-emerald-500/10'}">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="{item.color === 'blue' ? '#3b82f6' : item.color === 'amber' ? '#f59e0b' : '#10b981'}"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d={item.icon}/>
            </svg>
          </div>
          <div class="w-8 h-8 mx-auto mb-4 bg-[var(--foreground)] text-[var(--background)] rounded-full flex items-center justify-center text-sm font-bold">
            {item.step}
          </div>
          <h3 class="text-lg font-semibold text-[var(--foreground)] mb-2">{item.title}</h3>
          <p class="text-[var(--muted-foreground)] text-sm leading-relaxed">{item.desc}</p>
        </div>
      {/each}
    </div>

    <!-- Protection guarantee -->
    <div class="mt-12 bg-gradient-to-r from-[var(--primary)]/5 to-[var(--gold)]/5 border border-[var(--primary)]/10 rounded-2xl p-8">
      <div class="flex flex-col md:flex-row items-center gap-6">
        <div class="w-16 h-16 bg-[var(--primary)]/10 rounded-2xl flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <div class="text-center md:text-left">
          <h3 class="text-xl font-semibold text-[var(--foreground)] mb-2">Jaminan Perlindungan 100%</h3>
          <p class="text-[var(--muted-foreground)] leading-relaxed">
            Jika terjadi masalah dengan transaksi Anda, tim mediasi kami akan membantu menyelesaikan sengketa.
            Dana tidak akan pernah dicairkan tanpa konfirmasi dari kedua belah pihak atau keputusan mediasi.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="py-20 bg-[var(--foreground)]">
  <div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Siap mencoba fitur Rekber?</h2>
    <p class="text-white/60 text-lg mb-10">Daftar sekarang dan mulai transaksi aman dengan escrow protection.</p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a href="/auth/register" class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.78_0.18_80)] text-[oklch(0.15_0.05_270)] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[var(--gold)]/25 hover:shadow-[var(--gold)]/40 hover:-translate-y-0.5">
        Daftar Gratis
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="transition-transform group-hover:translate-x-1">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
      <a href="/cara-kerja" class="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold rounded-xl transition-all duration-300">
        Pelajari Cara Kerja
      </a>
    </div>
  </div>
</section>

<!-- Footer -->
<footer class="py-14 bg-[var(--background)] border-t border-[var(--border)]">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-4 gap-10">
      <div>
        <div class="flex items-center gap-2.5 mb-4">
          <div class="w-9 h-9 bg-[var(--foreground)] rounded-xl flex items-center justify-center">
            <span class="text-[var(--gold)] font-bold text-sm">R</span>
          </div>
          <span class="font-bold text-xl text-[var(--foreground)] tracking-tight">Rekber</span>
        </div>
        <p class="text-[var(--muted-foreground)] text-sm leading-relaxed">Rekening bersama Indonesia yang melindungi setiap transaksi online Anda.</p>
      </div>
      <div>
        <h4 class="font-semibold text-[var(--foreground)] mb-4 text-sm">Layanan</h4>
        <ul class="space-y-2.5 text-sm text-[var(--muted-foreground)]">
          <li><a href="/cara-kerja" class="hover:text-[var(--foreground)] transition-colors">Cara Kerja</a></li>
          <li><a href="/transaction" class="hover:text-[var(--foreground)] transition-colors">Buat Transaksi</a></li>
          <li><a href="/dashboard" class="hover:text-[var(--foreground)] transition-colors">Dashboard</a></li>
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
