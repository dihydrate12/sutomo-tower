# Website Sutomo Tower: cara pakai

## Upload ke Hostinger
1. Buka hPanel Hostinger > **File Manager** > folder `public_html`.
2. Upload `sutomo-tower-website.zip`, klik kanan > **Extract** ke `public_html`. `index.html` harus ada langsung di dalam `public_html`.
3. Buka domain lo. Tidak perlu database.
4. Alamat `canonical`, `og:url`, dan `og:image` di bagian atas `index.html` sudah memakai sutomotower.id. Ubah ketiganya kalau domainnya ganti.

## Yang sering diganti
| Apa | Di mana |
|---|---|
| Unit tersewa / kosong lagi | `assets/js/main.js`, bagian `UNITS`: ganti `available: true` atau `false`. Gedung, jumlah unit, dan tombol ikut berubah sendiri. |
| Harga unit | `assets/js/main.js`, bagian `UNITS` |
| Sewa mulai, luas mulai, dan info lantai 7 | Tulisan di `index.html` (bagian PEMBUKA dan TANYA JAWAB). Ini tidak ikut berubah sendiri. |
| Nomor marketing | `WA_NUMBER` di `assets/js/main.js`, lalu cari `6285360111818` dan `0853-6011-1818` di `index.html` |
| Harga per m2 | Tabel di bagian UNIT & HARGA, `index.html` |
| Denah | `assets/img/denah/` (nama file harus tetap, misalnya `lantai-4.jpg`) |
| Tenant | Bagian TENANT di `index.html`, logo di `assets/img/tenant/`. Ganti juga angka 30 di bagian PEMBUKA dan TENANT. |
| Foto | `assets/img/` (format .webp, nama file tetap) |
| Tambah foto galeri | Simpan foto di `assets/img/`, lalu salin satu baris `<li>` di bagian galeri (`id="strip"`) di `index.html`. Ganti nama file, ukuran, dan keterangannya. |
| Warna | Bagian `:root` paling atas di `assets/css/style.css` |

Kalau mengubah `style.css` atau `main.js`, naikkan angka `?v=` file itu di `index.html` (misalnya `?v=4` jadi `?v=5`) supaya pengunjung langsung melihat versi baru.

## Link khusus untuk dikirim ke calon penyewa
Tambahkan tulisan ini di belakang alamat website, atau pakai tombol **Bagikan** di daftar unit:
- `#lantai-2` sampai `#lantai-7`: langsung membuka lantai itu
- `#unit-tersedia`: langsung membuka semua unit yang tersedia
- `#semua-unit`: membuka semua unit, termasuk yang tersewa
