# ENA Toolkit

Alat bantu untuk meringkas hasil asesmen kebutuhan darurat (Emergency Needs Assessment, ENA) menjadi bahan keputusan. Dibuat untuk pelatihan PMI, berupa halaman web tanpa server, akun, atau instalasi.

**Buka aplikasinya:** <https://indrautomoputra.github.io/ENA_toolkit/>

## Cara pakai

1. Klik **Muat contoh** untuk melihat satu kasus rekaan yang sudah lengkap, lalu **Mulai ulang** sebelum mengisi kasus Anda.
2. Isi langkah 1 sampai 6 secara berurutan. Buka **Cara mengisi langkah ini** bila perlu panduan.
3. Klik **Ekspor JSON** secara berkala sebagai cadangan. **Impor JSON** mengganti seluruh data yang sedang terbuka, bukan menggabungkannya.
4. Di langkah **Laporan**, periksa **Ringkasan keputusan**, klik **Isi otomatis dari langkah sebelumnya**, lengkapi kolom yang masih kosong, lalu **Cetak / simpan PDF**.

## Enam langkah asesmen

| Langkah | Hasilnya |
|---|---|
| 1. Tujuan | Kerangka acuan ringkas dan checklist minimum (Modul 9) |
| 2. Data | Temuan sekunder dan primer, dikelompokkan menurut empat objek ENA dan sektor |
| 3. Analisis | Matriks sektor dan wilayah, kebutuhan prioritas, jumlah orang yang belum terjangkau, dan asumsi kunci |
| 4. Skenario | Faktor perubahan, asumsi inti, dan skenario |
| 5. Opsi respons | Skor dan peringkat opsi menurut 8 kriteria Modul 13, bisa ditambah 2 kriteria IFRC |
| 6. Laporan | Ringkasan keputusan, laporan menurut susunan Modul 14, dan rencana diseminasi |

## Alat bantu

| Alat | Kegunaannya |
|---|---|
| Impact tracker | Mencatat angka dampak dari pemerintah, organisasi, dan media, serta menandai angka yang berbeda |
| Kalkulator PIN | Memperkirakan jumlah orang yang membutuhkan bantuan (people in need) |
| Peta respons | Mencatat siapa membantu apa dan di mana, serta kebutuhan yang belum tercatat dibantu |
| Kalkulator bantuan | Mengubah jumlah orang menjadi perkiraan barang dan biaya |
| Daftar asesmen lain | Mencatat siapa yang sudah mengkaji wilayah mana |
| Kalkulator sampel | Menghitung jumlah keluarga untuk survei yang respondennya dipilih acak |
| Panduan KII dan FGD | Daftar pertanyaan per sektor, siap cetak |
| Jadwal tim lapangan | Jadwal siap cetak, dengan tanda jadwal bentrok dan izin yang belum ada |
| Bekal lapangan | Daftar periksa sebelum, saat, dan sesudah ke lapangan, serta tugas tiap peran; siap cetak |
| Standar Sphere | Angka kunci, standar, dan tindakan kunci per sektor, Piagam Kemanusiaan, Prinsip Perlindungan, dan komitmen CHS |

## Yang perlu diperhatikan

- **Data hanya tersimpan di browser perangkat Anda.** Data hilang bila penyimpanan browser dihapus, jadi simpan hasil Ekspor JSON.
- **Jangan menulis nama atau nomor telepon warga.** File JSON dan PDF berisi semua yang Anda ketik.
- **Tulis nama lokasi, sumber, dan organisasi dengan ejaan yang sama.** "Sukamulya" dan "Kec. Sukamulya" dihitung sebagai dua wilayah.
- **Hasil hitungan adalah perkiraan.** Skor dan persentase berasal dari penilaian tim. Standar barang bisa diubah dan perlu disepakati dulu dengan PMI atau klaster.
- **Internet diperlukan untuk membuka halaman.** Setelah terbuka, pengisian tetap berjalan tanpa internet asalkan halaman tidak dimuat ulang.

## Rujukan

- Modul pelatihan daring ENA PMI: proses asesmen, kriteria opsi respons, dan susunan laporan.
- IFRC Emergency Needs Assessment and Planning Guidance: empat objek ENA dan templat pendukung.
- Sphere Handbook 2018 dan IFRC Shelter Kit: standar awal Kalkulator bantuan dan isi Standar Sphere.
- Pedoman dan bahan pelatihan PMI serta panduan CEA, PGI, dan inklusi disabilitas IFRC: isi Bekal lapangan, dengan daftar sumber di halamannya.

Alat ini bukan formulir resmi PMI atau IFRC.

## Untuk pengembang

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
```

lalu buka <http://localhost:8000>.

| Berkas | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `app.js` | Logika aplikasi, hitungan, penyimpanan, serta ekspor dan impor |
| `styles.css` | Tampilan, mode gelap, dan gaya cetak, mengikuti [RC Style Guide](https://github.com/indrautomoputra/rc-style-guide) v3.2.0 |
| `logo.svg` | Logo dan ikon tab: lembar asesmen di dalam kotak alat |
| `test.mjs` | Uji hitungan, dijalankan dengan `node test.mjs` |
