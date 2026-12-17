## Aturan pengembangan TypeScript, Astro, dan frontend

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
