# Menyiapkan foto profil

Bagian Hero selalu membaca file berikut:

```text
assets/images/profile-photo.webp
```

Repository sudah berisi placeholder netral. Jika foto utama hilang atau gagal dimuat, browser memakai:

```text
assets/images/profile-placeholder.webp
```

Dengan demikian, ukuran card dan layout tidak berubah ketika foto asli belum dimasukkan.

## Cara tercepat di Windows

1. Salin satu file `.jpg`, `.jpeg`, `.png`, atau `.webp` ke folder `profile-input/`.
2. Pastikan hanya ada satu foto sumber di folder tersebut.
3. Klik dua kali `replace-profile.bat`.
4. Jalankan preview dengan Live Server atau:

```bash
python -m http.server 8000
```

5. Buka `http://localhost:8000`, lalu tekan `Ctrl + Shift + R`.

Script akan menghasilkan WebP berukuran `900 × 1125 px`, rasio `4:5`, dan kualitas 88. Layout, class HTML, animasi, dan ukuran panel tidak diubah.

## Menjalankan melalui terminal

Mendeteksi otomatis foto di `profile-input/`:

```bash
python scripts/prepare_profile.py
```

Memakai file tertentu:

```bash
python scripts/prepare_profile.py "C:\Users\Rahmat\Pictures\profile.jpg"
```

Jika muncul pesan bahwa Pillow belum tersedia:

```bash
python -m pip install Pillow
```

## Mengatur posisi crop

Titik fokus bawaan berada sedikit di atas tengah agar komposisi wajah dan bahu umumnya tetap aman.

Geser crop ke atas:

```bash
python scripts/prepare_profile.py "profile.jpg" --focus-y 0.34
```

Geser crop ke bawah:

```bash
python scripts/prepare_profile.py "profile.jpg" --focus-y 0.52
```

Geser secara horizontal:

```bash
python scripts/prepare_profile.py "profile.jpg" --focus-x 0.43
```

Nilai `--focus-x` dan `--focus-y` berada pada rentang `0.0` sampai `1.0`.

## Koreksi gambar opsional

Secara default, script tidak mengubah brightness, contrast, atau sharpness. Koreksi ringan dapat diberikan secara eksplisit:

```bash
python scripts/prepare_profile.py "profile.jpg" \
  --brightness 1.03 \
  --contrast 1.04 \
  --sharpness 1.06
```

Proses ini hanya memakai koreksi gambar konvensional. Tidak ada generative fill, perubahan bentuk wajah, penggantian identitas, atau filter kecantikan sintetis.

## Mengganti secara manual

Script tidak wajib digunakan. Foto WebP dapat langsung ditimpa ke:

```text
assets/images/profile-photo.webp
```

Spesifikasi yang disarankan:

- rasio: `4:5`
- dimensi: `900 × 1125 px`
- format: WebP
- profil warna: sRGB
- komposisi: wajah dan bahu, dengan ruang yang cukup di atas kepala

## Menyesuaikan posisi tampilan tanpa crop ulang

Buka `assets/css/style.css`, kemudian ubah hanya variabel berikut pada `:root`:

```css
--profile-position-x: 50%;
--profile-position-y: 42%;
```

Contoh:

```css
/* Area foto terlihat lebih ke atas */
--profile-position-y: 35%;

/* Area foto terlihat sedikit lebih ke kiri */
--profile-position-x: 44%;
```

Pengaturan tersebut hanya memindahkan posisi foto di dalam frame `4:5`; ukuran dan layout frame tetap sama.

## Ukuran tampilan responsif

File sumber tetap disiapkan pada rasio 4:5 agar tajam pada layar beresolusi tinggi. CSS membatasi panel foto agar tidak mendominasi Hero:

- Desktop besar: maksimum 360 px
- Laptop/tablet: maksimum 340 px
- Mobile: maksimum 320 px
- Mobile kecil: maksimum 290 px

Pengaturan ini hanya mengubah ukuran tampilan. Crop dan kualitas file foto tetap dipertahankan.

## Ukuran Hero responsif

Panel foto sekarang menyesuaikan ruang vertikal viewport, bukan hanya lebar layar:

- desktop normal: maksimal 320 px;
- desktop dengan tinggi layar 820 px atau kurang: maksimal 280 px;
- tablet: maksimal 300 px;
- mobile: maksimal 260 px;
- mobile kecil: maksimal 240 px.

Metrik pada mobile kecil tetap disusun dalam tiga kolom agar Hero tidak bertambah panjang secara tidak perlu.
