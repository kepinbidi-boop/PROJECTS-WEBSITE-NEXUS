# Watch Together

Watch Together adalah aplikasi watch-party sosial untuk menonton video YouTube dan siaran YouTube Live bersama teman dalam room yang sama.

## Status
- Tahap: pengembangan awal.
- Branch kerja: `watch-together`.
- Hosting / preview: dikelola melalui project Netlify `watch-together-nl4j`.
- Status fitur harus diverifikasi dari build dan pengujian; dokumen ini bukan klaim bahwa seluruh fitur telah aktif.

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

## Struktur dokumentasi
- `docs/PRODUCT_SPEC.md`: spesifikasi produk, UI, dan perilaku fitur.
- `docs/QA_CHECKLIST.md`: checklist penerimaan dan pengujian sebelum rilis.

## Prinsip keamanan
Jangan commit API key, token, password, atau credential. OAuth, database, dan layanan real-time harus menggunakan konfigurasi server/environment yang benar. Jangan tampilkan data demo seolah-olah berasal dari pengguna nyata.
