# Watch Together

Watch Together adalah aplikasi watch-party sosial untuk menonton video YouTube dan siaran YouTube Live bersama teman dalam room yang sama.

## Status
- Tahap: prototipe online + backend API awal; belum siap rilis publik.
- Branch kerja: `watch-together` pada repository ini.
- Aplikasi dan API saat ini dihidangkan dari Cloudflare Worker: `https://watch-together-api.nexus-tav-online.workers.dev/`.
- Database terpisah: Cloudflare D1 `watch-together-db` (APAC).
- Netlify `watch-together-nl4j` masih menyimpan prototipe awal dan belum tersambung langsung ke branch GitHub ini.
- Registrasi/login/logout, penyimpanan bio profil, permintaan teman + penerimaan, DM dua arah, pembuatan room privat, penolakan akses tanpa token, dan masuk memakai token undangan telah diuji secara berurutan dengan akun QA.
- GitHub Actions static checks lulus pada branch `watch-together` (run #3).
- Player YouTube belum terbukti memulai playback; sinkronisasi host-ke-tamu pada dua perangkat secara bersamaan juga belum lulus uji simultan.

## Arah produk
Antarmuka menggabungkan pola navigasi sosial ala Discord dengan pengalaman menonton sinematik ala Netflix. Prioritasnya adalah video, teman, room, dan percakapan; bukan gamifikasi.

## Fitur sasaran
- Akun email/password serta Google sign-in setelah konfigurasi OAuth tersedia.
- Profil personal: avatar, cover, bio, Friend Tag, status, pengaturan privasi.
- Friend Tag, permintaan pertemanan, daftar teman, dan profil teman.
- Pesan pribadi satu lawan satu.
- Public room dan private room dengan undangan.
- YouTube dan YouTube Live melalui embedded player.
- Sinkronisasi play, pause, dan seek sejauh diizinkan oleh YouTube Player API dan kondisi jaringan.
- Chat room, daftar peserta, serta riwayat dan statistik sesi nobar yang berasal dari aktivitas nyata.
- Tanpa leaderboard dan streak.

## Batas integrasi YouTube
Tidak semua video mengizinkan pemutaran melalui embed. Ketersediaan playback juga dapat dipengaruhi pembatasan pemilik video, usia, wilayah, status login, atau kebijakan YouTube. Sinkronisasi mengirimkan status/perintah pemutar, bukan menjamin setiap perangkat memiliki posisi playback identik pada setiap saat.

## Live endpoints
- App: `https://watch-together-api.nexus-tav-online.workers.dev/`
- Health check: `https://watch-together-api.nexus-tav-online.workers.dev/api/health`

## Source layout
- `apps/web/index.html`: responsive Watch Together UI.
- `apps/api/src/index.js`: Cloudflare Worker API and UI entrypoint.
- `apps/api/migrations/0001_initial.sql`: schema D1.
- `apps/api/README.md`: backend setup and known limitations.

## Continuous integration
- GitHub Actions: [Watch Together checks](https://github.com/kepinbidi-boop/PROJECTS-WEBSITE-NEXUS/actions/workflows/watch-together-checks.yml).
- Latest verified result: run #3 passed on commit `8ff31b6`.

## Struktur dokumentasi
- `docs/PRODUCT_SPEC.md`: spesifikasi produk, UI, dan perilaku fitur.
- `docs/QA_CHECKLIST.md`: checklist penerimaan dan hasil pengujian aktual.

## Prinsip keamanan
Jangan commit API key, token, password, atau credential. OAuth, database, dan layanan real-time harus menggunakan konfigurasi server/environment yang benar. Jangan tampilkan data demo seolah-olah berasal dari pengguna nyata.
