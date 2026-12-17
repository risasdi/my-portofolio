## Aturan pengembangan TypeScript, Astro, dan frontend

- Pertahankan output statis Astro. Gunakan ClientRouter untuk navigasi. Pastikan menu, pembuat tautan, dan salin email tetap aktif setelah pergantian halaman.
- Simpan teks EN dan ID di `src/i18n/translations.ts` dan gunakan token Tailwind v4 di `src/styles/global.css`. Acuan visual ada di `docs/design-4b`.
- Jalankan `npm test` dan `npm run build` sebelum menyerahkan perubahan. Periksa kedua bahasa di desktop dan seluler.

- Gunakan satu istilah untuk satu konsep. Pilih nama yang menjelaskan tujuan, misalnya `publishedProjects` untuk daftar proyek yang sudah terbit.
- Definisikan `Props` untuk komponen Astro. Gunakan union bertipe untuk varian yang saling eksklusif dan validasi data eksternal sebelum merendernya.
- Pisahkan pengambilan data dan efek samping dari fungsi pemetaan, pengurutan, serta pemformatan. Jaga agar satu fungsi menangani satu tanggung jawab.
- Tangani data kosong, input tidak valid, dan kegagalan jaringan secara eksplisit. Bedakan hasil pencarian kosong dari kegagalan memuat data.
- Render konten statis sebagai HTML di Astro. Tambahkan JavaScript klien hanya pada bagian interaktif dan pilih waktu hidrasi sesuai kebutuhan pengguna.
- Gunakan elemen HTML semantik, label kontrol yang jelas, urutan heading yang logis, serta indikator fokus yang terlihat. Pastikan interaksi bisa dilakukan dengan keyboard.
- Gunakan token warna, jarak, dan tipografi yang sudah ada. Ekstrak komponen bersama ketika pola dan perilakunya sudah jelas.
- Batasi refaktor pada area yang disentuh. Tulis komentar untuk alasan keputusan atau batasan teknis yang sulit disimpulkan dari kode.
- Uji perilaku yang berubah. Untuk perbaikan bug, tambahkan uji regresi jika memungkinkan. Jalankan pemeriksaan tipe, tes, dan build yang tersedia di proyek.
- Untuk perubahan UI, periksa tampilan seluler dan desktop, teks panjang, navigasi keyboard, serta pergeseran layout saat gambar dan font dimuat. Laporkan pemeriksaan yang belum bisa dijalankan.

<!-- Prinsip Clean Code diadaptasi dari https://github.com/ciembor/agent-rules-books/blob/main/clean-code/clean-code.mini.md dengan tambahan khusus TypeScript, Astro, dan frontend. -->
