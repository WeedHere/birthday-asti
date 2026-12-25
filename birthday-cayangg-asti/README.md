# Birthday Cayangg Asti

Website kejutan ulang tahun interaktif dari Dimas untuk Cayangg Asti. Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa instalasi apa pun.

## Menjalankan di VS Code

1. Buka folder `birthday-cayangg-asti` di VS Code.
2. Pasang ekstensi **Live Server** (Ritwick Dey) dari menu Extensions.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Untuk melihat tampilan HP, tekan `F12`, lalu `Ctrl+Shift+M`.

## Mengganti foto

Taruh foto di `assets/images/` dengan nama persis seperti ini:

| File | Dipakai di |
| --- | --- |
| `cover.jpg` | Galeri, foto pertama |
| `photo1.jpg` sampai `photo4.jpg` | Galeri |
| `final.jpg` | Galeri dan halaman penutup |

- Huruf besar dan kecil berpengaruh di GitHub Pages: `Photo1.JPG` tidak akan terbaca.
- Foto dari iPhone (`.heic`) harus diubah dulu ke `.jpg`, bukan hanya diganti namanya.
- Kecilkan foto dulu, misalnya di [squoosh.app](https://squoosh.app): sisi terpanjang sekitar 1200 px, ukuran di bawah 300 KB.
- Di galeri, foto dipotong menjadi kotak tanpa ditarik. Foto utuhnya muncul saat diklik. `final.jpg` paling bagus kalau posisinya tegak.
- Selama fotonya belum ada, placeholder pita akan tampil. Pesan 404 di Console pada kondisi ini wajar dan hilang setelah fotonya ada.

Caption diubah di `CONFIG.photos` dalam `script.js`.

## Mengganti musik

Timpa `assets/music/birthday.mp3` dengan lagumu, dengan nama yang sama. Volumenya diatur di `CONFIG.musicVolume`.

Lagu bawaannya adalah melodi "Happy Birthday" versi kotak musik yang dibuat khusus untuk website ini. Kalau memakai lagu komersial, ingat bahwa file di GitHub Pages bisa diakses publik.

## Mengganti surat dan teks lain

Semua ada di `CONFIG`, di bagian paling atas `script.js`:

| Bagian | Isi |
| --- | --- |
| `letter` | Isi surat. Tulis di antara tanda `` ` ``, baris kosong untuk paragraf baru |
| `letterSpeed` | Kecepatan mengetik surat |
| `noMessages`, `yesMessage` | Kalimat tombol NO dan YES |
| `cakeTitle`, `cakeText` | Ucapan setelah lilin padam |
| `photos` | Nama file dan caption foto |
| `quiz` | Pertanyaan, pilihan, balasan, dan pesan hasil |
| `coupons` | Kupon dan pesan setelah diklaim |

Judul setiap halaman dan teks penutup ada di `index.html`. Warna dan huruf ada di bagian atas `style.css`.

## Sebelum dikirim ke Asti

Progres tersimpan di browser masing-masing, jadi Asti akan mulai dari awal di HP-nya. Kalau kamu mencobanya di HP Asti, tekan tombol reset di kiri atas setelah selesai.

## Memasang di GitHub Pages

1. Buat repository baru di GitHub, misalnya `birthday-cayangg-asti`.
2. Unggah **isi** folder ini, sehingga `index.html` berada di halaman utama repository.
3. Buka **Settings > Pages**.
4. Di **Build and deployment**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`. Klik **Save**.
5. Tunggu beberapa menit. Alamatnya: `https://USERNAME.github.io/birthday-cayangg-asti/`

**Soal privasi:** siapa pun yang punya link bisa membuka website ini, termasuk foto dan suratnya. Website sudah diberi tanda agar tidak diindeks mesin pencari, tetapi itu bukan pengaman. Pakai foto yang kalian berdua nyaman kalau dilihat orang lain.
