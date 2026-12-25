# ENA Toolkit

Alat bantu asesmen kebutuhan darurat (Emergency Needs Assessment) langkah demi langkah untuk pelatihan PMI. Berupa satu halaman web statis tanpa server dan tanpa instalasi.

## Cara pakai

1. Buka halaman: <https://indrautomoputra.github.io/ENA_toolkit/>
2. Mulai dari langkah **1. Tujuan**, lalu ikuti langkah 2-6. Buka **Cara mengisi langkah ini** di atas tiap langkah untuk tutorial. Kolom kosong menampilkan contoh berwarna abu-abu; **Muat contoh** mengisi semua langkah dengan satu kasus rekaan (ganti data yang ada, setelah konfirmasi).
3. Data tersimpan otomatis di browser (localStorage) perangkat tersebut.
4. Gunakan **Ekspor JSON** untuk mencadangkan atau memindahkan data ke perangkat lain, dan **Impor JSON** untuk memulihkannya.
5. Di langkah **6. Laporan**, periksa **Ringkasan keputusan**, klik **Isi otomatis dari langkah sebelumnya**, lengkapi, lalu **Cetak / simpan PDF**.
6. Klik ikon bulan di kanan atas untuk mengganti mode terang/gelap; pilihan tersimpan di browser.

## Isi aplikasi

- **1. Tujuan**: ToR ringkas + checklist minimum Modul 9.
- **2. Data**: data sekunder dan primer dalam satu daftar, ringkasan per objek ENA dan per sektor, serta penanda temuan yang didukung 3 sumber atau lebih.
- **3. Analisis**: matriks sektor dan wilayah (jumlah temuan, skor keparahan, dan data yang masih kosong), kebutuhan prioritas dengan jumlah orang yang membutuhkan (PIN) dan yang belum terjangkau, tombol Naik/Turun beserta peringatan bila urutannya tidak sesuai skor keparahan, dan asumsi kunci.
- **4. Skenario**: faktor perubahan, asumsi inti, skenario (minimal Most likely dan Worst case).
- **5. Opsi respons**: 8 kriteria Modul 13 skor 1-5 (opsional ditambah 2 kriteria IFRC: prioritas masyarakat dan keberlanjutan), skor total dan peringkat otomatis. Tiap opsi dikaitkan dengan satu kebutuhan prioritas.
- **6. Laporan**: **Ringkasan keputusan** untuk pengambil keputusan (usulan, tiga kebutuhan teratas, perbandingan opsi, risiko, asumsi, dan keyakinan data), selalu dihitung dari data terbaru dan dicetak di halaman pertama; lalu kerangka Modul 14 (Judul, Pendahuluan, Metodologi, Analisis, Diseminasi) + ringkasan otomatis. Faktor perubahan, asumsi inti, skenario paling mungkin dan terburuk, serta pesan kunci ikut terisi. Dilengkapi rencana diseminasi per audiens.
- **Kalkulator PIN** (menu Alat bantu): jumlah terdampak (orang atau KK) dikali persentase kebutuhan berat dan sedang dari hasil kajian, dikurangi yang sudah terjangkau. Hasilnya bisa dikirim ke kebutuhan prioritas di langkah Analisis.
- **Impact tracker** (menu Alat bantu): catatan angka dampak dari pemerintah, organisasi, dan media. Tabelnya menampilkan angka acuan per wilayah, perubahan dari laporan sebelumnya, dan tanda bila sumber berbeda angka. Laporan bisa dikirim ke langkah Data.
- **Peta respons**: siapa melakukan apa dan di mana, dengan tanda pada kebutuhan prioritas yang belum tercatat mendapat bantuan.
- **Kalkulator bantuan**: jumlah orang menjadi perkiraan barang dan biaya. Standar awal dari Sphere 2018 (air, wadah, jamban, sabun, selimut) dan Shelter Kit IFRC (terpal); semuanya bisa diubah.
- **Daftar asesmen lain**: siapa sudah mengkaji wilayah mana, diringkas dari templat Assessment Registry IFRC.
- **Kalkulator sampel**: jumlah keluarga untuk survei acak (proporsi 50%, koreksi populasi terbatas, efek desain, dan cadangan).
- **Panduan KII dan FGD**: daftar pertanyaan per sektor yang bisa dicetak.
- **Jadwal tim lapangan**: jadwal siap cetak, dengan tanda jadwal bentrok, izin yang belum ada, dan wilayah yang sudah dikaji.

## Berkas

- `index.html`: halaman tunggal.
- `styles.css`: tampilan responsif, mode terang/gelap, dan gaya cetak; token serta komponen mengikuti [RC Style Guide](https://github.com/indrautomoputra/rc-style-guide) v3.2.0 (Inter, palet merah-navy IFRC).
- `app.js`: logika aplikasi, penyimpanan lokal, ekspor/impor.
- `test.mjs`: uji matriks, hitungan PIN, pemilihan usulan, ringkasan impact tracker, peta respons, kalkulator bantuan, sampel, dan bentrok jadwal, jalankan dengan `node test.mjs`.

## Menjalankan lokal

Cukup buka `index.html` di browser, atau jalankan server statis:

```bash
python -m http.server 8000
```

lalu buka <http://localhost:8000>.

## Deploy ke GitHub Pages

Repo ini sudah siap untuk GitHub Pages: Settings → Pages → Source: `Deploy from a branch` → Branch: `main`, folder `/ (root)`.

Setiap kali `app.js` atau `styles.css` berubah, ganti angka `?v=` pada kedua tautannya di `index.html`. Tanpa itu, browser bisa mencampur file lama dan baru selama beberapa menit.
