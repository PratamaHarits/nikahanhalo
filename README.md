# Template Undangan Pernikahan Digital

## Cara pakai
1. Buka `js/config.js`, ganti nama, tanggal, lokasi, rekening, dan nomor WhatsApp.
2. Masukkan foto, video, dan musik ke folder `assets/` (lihat `assets/README.txt`).
3. Buka `index.html` di browser. Untuk hasil terbaik jalankan lewat server lokal,
   misalnya `python3 -m http.server` lalu buka http://localhost:8000

## Nama tamu otomatis
Tambahkan `?to=Nama+Tamu` di akhir link, contoh:
`https://domainanda.com/?to=Bapak+Andi+%26+Keluarga`

## Ganti warna tema
Edit variabel di bagian atas `css/style.css` (`--primary`, `--accent`, `--bg`).

## Hosting gratis
Upload seluruh folder ke Netlify, Vercel, GitHub Pages, atau Cloudflare Pages.

## Catatan musik
Browser hanya mengizinkan musik berbunyi setelah ada klik pengguna,
karena itu musik dimulai saat tombol "Buka Undangan" ditekan.

## Mengundang banyak orang (pembuat link massal)
1. Upload undangan ke hosting, catat alamatnya.
2. Buka `generator.html` di browser (cukup klik dua kali).
3. Isi alamat undangan, tempel daftar tamu (satu baris satu nama, nomor WA opsional setelah koma).
4. Klik "Buat Link", lalu kirim lewat tombol WhatsApp per tamu, atau unduh CSV.

## Tampilan
Undangan memakai satu tema: **Minang Modern** (marun anggur, kuningan, gading).
Ganti warna di blok `:root` paling atas `css/style.css` (`--primary`, `--gold`, `--bg`).
Label adat (Anak Daro, Marapulai, dll.) dan teks pembuka diatur di `js/config.js`.
