<script lang="ts">
  import Header from '$lib/components/header.svelte';

  let showNotifications = $state(false);
  let showUserMenu = $state(false);

  let openFaq = $state(-1);

  function toggleFaq(index: number) {
    openFaq = openFaq === index ? -1 : index;
  }

  const steps = [
    {
      num: '01',
      title: 'Daftar & Buat Akun',
      subtitle: 'Langkah awal untuk memulai',
      description: 'Daftar sebagai pembeli atau penjual. Proses registrasi hanya butuh 2 menit. Anda perlu verifikasi email dan nomor telepon untuk keamanan tambahan.',
      details: [
        'Isi nama, email, dan nomor telepon',
        'Pilih peran: Pembeli atau Penjual',
        'Buat password yang kuat',
        'Verifikasi email Anda',
        'Opsional: Verifikasi KTP untuk badge terverifikasi'
      ],
      icon: 'user',
      color: 'blue'
    },
    {
      num: '02',
      title: 'Buat Transaksi Escrow',
      subtitle: 'Mulai transaksi dengan aman',
      description: 'Buat transaksi baru dengan memasukkan detail barang, harga, dan email penjual/pembeli. Sistem akan membuat rekening escrow khusus untuk transaksi ini.',
      details: [
        'Masukkan judul dan deskripsi barang',
        'Tentukan harga transaksi',
        'Masukkan email pihak lawan',
        'Pilih kategori barang',
        'Sistem membuat rekening escrow otomatis'
      ],
      icon: 'document',
      color: 'purple'
    },
    {
      num: '03',
      title: 'Pembeli Melakukan Pembayaran',
      subtitle: 'Dana masuk ke escrow',
      description: 'Pembeli melakukan pembayaran ke rekening escrow Rekber. Dana TIDAK langsung ke penjual, melainkan disimpan aman di escrow sampai transaksi selesai.',
      details: [
        'Pembeli mendapat instruksi pembayaran',
        'Transfer ke rekening escrow Rekber',
        'Pembayaran terkonfirmasi otomatis',
        'Dana terkunci di escrow',
        'Penjual mendapat notifikasi pembayaran'
      ],
      icon: 'wallet',
      color: 'amber'
    },
    {
      num: '04',
      title: 'Penjual Mengirim Barang',
      subtitle: 'Barang dalam perjalanan',
      description: 'Setelah pembayaran terkonfirmasi, penjual mengirim barang ke pembeli. Penjual tenang karena dana sudah terjamin di escrow.',
      details: [
        'Penjual mendapat notifikasi pembayaran',
        'Penjual mengemas dan mengirim barang',
        'Upload bukti pengiriman',
        'Status berubah menjadi "Dikirim"',
        'Pembeli dapat tracking pengiriman'
      ],
      icon: 'truck',
      color: 'cyan'
    },
    {
      num: '05',
      title: 'Pembeli Konfirmasi Penerimaan',
      subtitle: 'Barang diterima dengan baik',
      description: 'Pembeli menerima barang dan melakukan pengecekan. Jika barang sesuai, pembeli mengonfirmasi penerimaan melalui dashboard.',
      details: [
        'Barang sampai ke pembeli',
        'Pembeli cek kondisi barang',
        'Jika sesuai, klik "Konfirmasi Penerimaan"',
        'Status berubah menjadi "Diterima"',
        'Dana siap dicairkan ke penjual'
      ],
      icon: 'check',
      color: 'emerald'
    },
    {
      num: '06',
      title: 'Dana Cair ke Penjual',
      subtitle: 'Transaksi selesai!',
      description: 'Setelah konfirmasi penerimaan, pembeli mencairkan dana ke penjual. Proses pencairan hanya butuh beberapa menit. Transaksi selesai!',
      details: [
        'Pembeli klik "Cairkan Dana"',
        'Dana ditransfer ke rekening penjual',
        'Pencairan < 5 menit',
        'Status transaksi "Selesai"',
        'Kedua pihak bisa memberikan review'
      ],
      icon: 'money',
      color: 'gold'
    }
  ];

  const faqs = [
    {
      q: 'Berapa biaya layanan Rekber?',
      a: 'Biaya layanan Rekber adalah 2% dari nilai transaksi, ditanggung oleh pembeli. Tidak ada biaya tersembunyi lainnya. Penjual tidak dikenakan biaya apapun.'
    },
    {
      q: 'Berapa lama proses pencairan dana?',
      a: 'Setelah pembeli mengonfirmasi penerimaan barang dan mencairkan dana, proses pencairan ke rekening penjual hanya butuh waktu kurang dari 5 menit.'
    },
    {
      q: 'Bagaimana jika barang tidak sesuai?',
      a: 'Jika barang tidak sesuai dengan deskripsi, pembeli dapat mengajukan sengketa. Tim mediasi kami akan membantu menyelesaikan masalah dalam 24-48 jam. Dana tidak akan dicairkan sampai sengketa selesai.'
    },
    {
      q: 'Apakah dana saya benar-benar aman?',
      a: 'Ya, 100% aman. Dana disimpan di rekening escrow bank partner kami. Tidak ada pihak yang bisa mencairkan dana tanpa prosedur yang benar. Kami menggunakan enkripsi tingkat bank untuk melindungi semua data.'
    },
    {
      q: 'Bisakah transaksi dibatalkan?',
      a: 'Transaksi bisa dibatalkan oleh pembeli sebelum pembayaran dikonfirmasi. Setelah pembayaran masuk ke escrow, pembatalan harus melalui persetujuan kedua belah pihak atau keputusan mediasi.'
    },
    {
      q: 'Apakah penjual juga perlu daftar?',
      a: 'Ya, kedua belah pihak (pembeli dan penjual) harus memiliki akun Rekber. Ini untuk memastikan identitas terverifikasi dan transaksi bisa dipantau oleh kedua pihak.'
    },
    {
      q: 'Metode pembayaran apa saja yang didukung?',
      a: 'Rekber mendukung transfer bank (BCA, Mandiri, BNI, BRI, dan bank lainnya), e-wallet (GoPay, OVO, Dana), dan QRIS. Semua pembayaran terverifikasi otomatis.'
    },
    {
      q: 'Berapa batas minimal dan maksimal transaksi?',
      a: 'Transaksi minimal Rp 10.000 dan maksimal Rp 500.000.000 per transaksi. Untuk transaksi di atas Rp 100.000.000, diperlukan verifikasi identitas tambahan.'
    }
  ];

  const roles = [
    {
      title: 'Sebagai Pembeli',
      icon: 'cart',
      benefits: [
        'Gratis — tidak ada biaya untuk mendaftar',
        'Dana aman di escrow sampai barang diterima',
        'Bisa ajukan sengketa jika barang tidak sesuai',
        'Tracking status transaksi real-time',
        'Review dan rating penjual'
      ]
    },
    {
      title: 'Sebagai Penjual',
      icon: 'store',
      benefits: [
        'Gratis — tidak ada biaya pendaftaran',
        'Pembeli lebih percaya dengan escrow',
        'Dana terjamin masuk setelah konfirmasi',
        'Dashboard kelola semua transaksi',
        'Badge terverifikasi meningkatkan kepercayaan'
      ]
    }
  ];
</script>

<svelte:head>
  <title>Cara Kerja - Rekber</title>
  <meta name="description" content="Pelajari bagaimana Rekber melindungi transaksi online Anda dengan sistem escrow yang aman dan terpercaya." />
</svelte:head>

<Header bind:showNotifications bind:showUserMenu />

<!-- Hero Section -->
<section class="relative py-24 overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-br from-[var(--primary)] via-[oklch(0.25_0.1_270)] to-[oklch(0.15_0.05_270)]"></div>
  <div class="absolute bottom-1/4 left-[10%] w-[400px] h-[400px] bg-[var(--gold)]/10 rounded-full blur-[120px]"></div>

  <div class="relative max-w-7xl mx-auto px-6 text-center">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--gold)]">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
      <span class="text-white/80 text-sm font-medium">Cara Kerja</span>
    </div>

    <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
      Enam Langkah Menuju<br/>Transaksi Aman
    </h1>
    <p class="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
      Proses escrow Rekber dirancang sederhana dan transparan. Dari pendaftaran hingga dana cair, semuanya bisa dipantau.
    </p>
  </div>
</section>

<!-- Steps Timeline -->
<section class="py-24 bg-[var(--background)]">
  <div class="max-w-5xl mx-auto px-6">
    <div class="space-y-0">
      {#each steps as step, i}
        <div class="relative">
          <!-- Connector line -->
          {#if i < steps.length - 1}
            <div class="absolute left-6 md:left-[2.35rem] top-16 bottom-0 w-px bg-[var(--border)]"></div>
          {/if}

          <div class="flex gap-6 md:gap-8 pb-12 {i === steps.length - 1 ? 'pb-0' : ''}">
            <!-- Step number -->
            <div class="relative shrink-0">
              <div class="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-lg font-bold z-10 relative
                {step.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                 step.color === 'purple' ? 'bg-purple-500/10 text-purple-500' :
                 step.color === 'amber' ? 'bg-amber-500/10 text-amber-500' :
                 step.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-500' :
                 step.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-500' :
                 'bg-[var(--gold)]/10 text-[var(--gold)]'}">
                {step.num}
              </div>
            </div>

            <!-- Content -->
            <div class="flex-1 bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 md:p-8 card-hover">
              <div class="flex items-start justify-between mb-1">
                <div>
                  <h3 class="text-xl font-semibold text-[var(--foreground)]">{step.title}</h3>
                  <p class="text-sm text-[var(--muted-foreground)] font-medium">{step.subtitle}</p>
                </div>
                <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                  {step.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                   step.color === 'purple' ? 'bg-purple-500/10 text-purple-500' :
                   step.color === 'amber' ? 'bg-amber-500/10 text-amber-500' :
                   step.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-500' :
                   step.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-500' :
                   'bg-[var(--gold)]/10 text-[var(--gold)]'}">
                  {#if step.icon === 'user'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  {:else if step.icon === 'document'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  {:else if step.icon === 'wallet'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
                  {:else if step.icon === 'truck'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 13.52 9H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
                  {:else if step.icon === 'check'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  {:else}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  {/if}
                </div>
              </div>

              <p class="text-[var(--muted-foreground)] leading-relaxed mt-3 mb-4">{step.description}</p>

              <!-- Details list -->
              <ul class="space-y-2">
                {#each step.details as detail}
                  <li class="flex items-center gap-2.5 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" class="shrink-0">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span class="text-[var(--foreground)]">{detail}</span>
                  </li>
                {/each}
              </ul>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Roles Section -->
<section class="py-24 bg-[var(--foreground)]">
  <div class="max-w-5xl mx-auto px-6">
    <div class="max-w-2xl mx-auto text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Peran dalam Transaksi</h2>
      <p class="text-white/50 text-lg">Rekber melindungi kedua belah pihak — pembeli dan penjual.</p>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      {#each roles as role}
        <div class="bg-white/[0.05] border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-11 h-11 bg-[var(--gold)]/20 rounded-xl flex items-center justify-center">
              {#if role.icon === 'cart'}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              {:else}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
              {/if}
            </div>
            <h3 class="text-xl font-semibold text-white">{role.title}</h3>
          </div>
          <ul class="space-y-3">
            {#each role.benefits as benefit}
              <li class="flex items-start gap-3 text-white/70">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2.5" class="shrink-0 mt-0.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>{benefit}</span>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- FAQ Section -->
<section class="py-24 bg-[var(--background)]">
  <div class="max-w-3xl mx-auto px-6">
    <div class="text-center mb-16">
      <h2 class="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 tracking-tight">Pertanyaan Umum</h2>
      <p class="text-[var(--muted-foreground)] text-lg">Jawaban atas pertanyaan yang sering ditanyakan tentang Rekber.</p>
    </div>

    <div class="space-y-3">
      {#each faqs as faq, i}
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden transition-all duration-200 {openFaq === i ? 'border-[var(--primary)]/30 shadow-md shadow-[var(--primary)]/5' : ''}">
          <button onclick={() => toggleFaq(i)} class="w-full flex items-center justify-between p-5 text-left">
            <span class="font-semibold text-[var(--foreground)] pr-4">{faq.q}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              class="text-[var(--muted-foreground)] shrink-0 transition-transform duration-200 {openFaq === i ? 'rotate-180' : ''}">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          {#if openFaq === i}
            <div class="px-5 pb-5 pt-0 animate-fade-in">
              <p class="text-[var(--muted-foreground)] leading-relaxed">{faq.a}</p>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CTA -->
<section class="py-20 bg-[var(--foreground)]">
  <div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Mulai Transaksi Aman Sekarang</h2>
    <p class="text-white/60 text-lg mb-10">Daftar gratis dan rasakan keamanan transaksi dengan escrow Rekber.</p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a href="/auth/register" class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--gold)] to-[oklch(0.78_0.18_80)] text-[oklch(0.15_0.05_270)] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[var(--gold)]/25 hover:shadow-[var(--gold)]/40 hover:-translate-y-0.5">
        Daftar Gratis
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="transition-transform group-hover:translate-x-1">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
      <a href="/fitur" class="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold rounded-xl transition-all duration-300">
        Lihat Fitur Lengkap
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
          <li><a href="/fitur" class="hover:text-[var(--foreground)] transition-colors">Fitur</a></li>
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
