# Website Sutomo Tower — cara pakai

## Upload ke Hostinger
1. Buka hPanel Hostinger > **File Manager** > folder `public_html`.
2. Upload **isi** folder `website` ini (index.html + folder assets). Jangan upload foldernya, tapi isinya.
   Cara cepat: upload `sutomo-tower-website.zip`, klik kanan > Extract ke `public_html`.
3. Buka domain lo. Selesai. Tidak perlu database atau server tambahan.

## Yang perlu diganti sebelum live
| Apa | Di mana |
|---|---|
| Nomor WhatsApp marketing | Sudah diisi 0853-6011-1818. Ganti di `assets/js/main.js` (`WA_NUMBER`) dan link `tel:` di `index.html` |
| Daftar unit & harga | `assets/js/main.js` bagian `UNITS`: semua 48 unit Pricelist November 2026. Ganti `available: true/false` kalau status unit berubah. Denah per lantai di `assets/img/denah/` |
| Logo | Sudah dipasang (dipotong dari gambar TV). Kalau ada file asli (PNG transparan), ganti `assets/img/mark-*.png` dan `logo-white.png` |
| Logo tenant | Sudah dipasang dari gambar TV di `assets/img/tenant/`. Tambah/hapus di bagian Tenant `index.html` |
| Link Instagram | Footer `index.html` (cari `GANTI: link Instagram`) |
| Foto | Ganti file di `assets/img/` dengan nama yang sama, atau ubah nama file di `index.html` |

Cari kata **GANTI** di `index.html` untuk menemukan semua titik yang perlu diisi.
Alamat sudah diisi dari Google Maps ("Sutomo Tower Office Space, Jl. Sutomo Ujung No.28 D"). Tolong cek ke klien.
