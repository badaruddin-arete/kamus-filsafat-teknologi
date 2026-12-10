# Kamus Filsafat Teknologi: padanan Indonesia yang bisa dipertanggungjawabkan

[![tests](https://github.com/badaruddin-arete/kamus-filsafat-teknologi/actions/workflows/tests.yml/badge.svg)](https://github.com/badaruddin-arete/kamus-filsafat-teknologi/actions/workflows/tests.yml) [![DOI](https://zenodo.org/badge/github/1452471394.svg)](https://doi.org/10.5281/zenodo.25037165)

Bisakah istilah filsafat teknologi dialihkan ke bahasa Indonesia tanpa kehilangan maknanya? Dan
kalau ada yang hilang, siapa yang menanggungnya?

Kamus ini memuat 30 istilah, dari _Gestell_ (Heidegger) sampai _device paradigm_ (Borgmann) dan
_affordance_ (Gibson). Setiap entri mencatat padanan yang dipilih, **alasannya**, padanan lain yang
**ditolak**, dan **apa yang hilang** dalam peralihan. Setiap rujukan membawa status verifikasinya,
dan program pemeriksa menolak entri yang tidak punya sumber.

Keadaan terkini, dihitung oleh program: [docs/laporan.md](docs/laporan.md).

## Latar belakang masalah

Kepustakaan filsafat teknologi ditulis terutama dalam bahasa Jerman, Prancis, dan Inggris. Dalam
bahasa Indonesia, istilahnya belum dibakukan. Satu istilah sering punya beberapa padanan yang
bersaing, dan tidak ada daftar yang mencatat mengapa satu padanan dipilih dan yang lain
ditinggalkan.

Akibatnya terasa dalam tiga hal:

- **Kawan palsu.** _Affordance_ mudah diterjemahkan menjadi "keterjangkauan", padahal kata itu di
  sini berarti dapat dibeli. _Mediation_ menjadi "mediasi", padahal dalam pemakaian hukum kata itu
  sudah berarti penyelesaian sengketa.
- **Pembedaan yang hilang.** Borgmann memakai _device_ untuk membedakannya dari alat yang menuntut
  keterampilan. Jika diterjemahkan menjadi "alat" atau "perangkat" tanpa penjelasan, pembedaan itu
  lenyap, dan pembaca tidak tahu bahwa ada yang hilang.
- **Padanan tanpa jejak.** Padanan yang dipakai satu penulis tidak bisa ditelusuri penulis
  berikutnya, sehingga setiap karya memulai dari awal.

## Gagasan

Paul Ricoeur, dalam _Sur la traduction_ (2004), menyebut sikap penerjemah sebagai _hospitalité
langagière_, keramahan terhadap bahasa asing: menerima tamu tanpa menjinakkannya, dan mengakui bahwa
terjemahan yang sempurna tidak ada. Kamus ini mengambil sikap itu sebagai pegangan. Menerjemahkan
istilah berarti menafsirkannya, dan setiap tafsir menghilangkan sesuatu. Kehilangan itu tidak
disembunyikan, tetapi ditulis di tiap entri.

## Metodologi leksikografi

Setiap istilah melewati empat langkah.

1. **Perujukan sumber primer.** Setiap istilah dirujukkan ke karya tempat ia dipakai dalam arti
   teknis (misalnya Heidegger 1977 untuk _Gestell_, Winner 1980 untuk _artifacts have politics_).
   Rujukan itu belum dicocokkan ke nomor halaman. Data buku dicatat di
   [pustaka/pustaka.toml](pustaka/pustaka.toml) dengan status `belum` atau `katalog`; status
   `katalog` mensyaratkan tautan bukti https, tanggal, dan ISBN atau DOI.
2. **Audit KBBI VI Daring.** Kata dasar padanan dicari di KBBI VI Daring (kbbi.kemendikdasmen.go.id)
   pada 10 dan 11 November 2026. Hasilnya dicatat di blok `[kbbi]` tiap entri: status (`ada` atau
   `tidak-ada`), tautan bukti, dan catatan tentang makna yang tercatat dan seberapa dekat maknanya
   dengan pemakaian sumber. Yang dicek kata dasarnya, bukan frasanya.
3. **Penimbangan padanan.** Padanan lain yang dipertimbangkan dicatat bersama alasan penolakannya.
   Penolakan didasarkan pada empat hal: kawan palsu, konotasi ranah lain (hukum, ekonomi, birokrasi,
   religius), makna yang terlalu umum atau terlalu sempit, dan terputusnya hubungan dengan sumber
   atau tradisi istilah. Hasilnya 49 padanan ditolak pada 30 entri.
4. **Pencatatan kehilangan.** Bidang `yang_hilang` wajib diisi. Entri yang mengaku tanpa kehilangan
   harus menuliskannya juga.

Padanan yang tidak baku ditandai "usulan kamus" (misalnya _pembingkaian_ untuk _Gestell_ dan
_keterlepasan_ untuk _Gelassenheit_), dan kata yang belum tercatat di KBBI (_afordansi_,
_konvivialitas_) dinyatakan sebagai serapan baru.

![Metodologi pemadanan dan audit KBBI VI Daring](docs/audit-leksikografi-kbbi.png)

Dokumentasi riset:
[Kamus Filsafat Teknologi, Leksikon Kritis dan Audit Pemadanan KBBI VI (Notion)](https://salt-pisces-192.notion.site/Kamus-Filsafat-Teknologi-Leksikon-Kritis-dan-Audit-Pemadanan-KBBI-VI-TypeScript-Deno-41495901f67181f792c8c741de19d2a8?source=copy_link).

## Peringatan lebih dulu

**Belum satu pun entri berstatus terverifikasi.** Isi entri disusun sebagai draf leksikografi awal
yang masih memerlukan pencocokan terhadap nomor halaman sumber primer; belum satu rujukan pun
dicocokkan ke teks sumbernya. Data buku baru dicocokkan sebagian: 7 dari 23 sumber dicocokkan ke
halaman penerbit atau katalog pada 2026-11-10 (tiap catatan menyebut apa yang diperiksa), dan
sisanya belum. Semua 30 entri sudah dicek kata dasarnya di KBBI VI Daring (oleh Badar, 10 dan 11
November 2026); frasanya tidak dicek. Entri yang semua sumbernya sudah cocok katalog tampil
"Sebagian terverifikasi": artinya bukunya benar ada dengan data itu, bukan bahwa isi entri sudah
diperiksa. Kutipan langsung dilarang oleh validator sampai halamannya diperiksa. Mohon jangan
mengutip kamus ini seolah isinya sudah diperiksa.

## Isi satu entri

Satu berkas TOML di [entri/](entri/), misalnya [entri/perangkat.toml](entri/perangkat.toml):

| Bidang            | Isi                                                                        |
| ----------------- | -------------------------------------------------------------------------- |
| `istilah`, `asal` | Padanan Indonesia dan istilah asli beserta bahasanya                       |
| `definisi`        | Makna menurut sumber                                                       |
| `alasan`          | Mengapa padanan ini dipilih                                                |
| `yang_hilang`     | Apa yang tidak terbawa dalam peralihan (wajib)                             |
| `ditolak`         | Padanan lain yang dipertimbangkan, dengan alasan penolakan                 |
| `terkait`         | Entri lain yang berhubungan (harus ada dan harus timbal balik)             |
| `rujukan`         | Sedikitnya satu, ke daftar pustaka, dengan status dan halaman              |
| `kbbi`            | Lema KBBI yang diperiksa, statusnya, tautan bukti, dan catatan hasil audit |

## Tingkat keterandalan

| Tingkat       | Artinya                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Terverifikasi | Semua rujukan dicocokkan ke teks sumber (dengan halaman, nama pemeriksa, tanggal) dan semua sumbernya dicocokkan ke katalog |
| Sebagian      | Data bukunya cocok katalog, tetapi isi entri belum dicocokkan ke teks                                                       |
| Belum         | Ada sumber yang datanya belum dicocokkan ke katalog                                                                         |

Tingkat ini dihitung dari data, tidak ditulis tangan, jadi tidak bisa dinaikkan tanpa bukti. Saat
ini: 0 terverifikasi, 9 sebagian, 21 belum.

## Arsitektur

Pustaka primer dan hasil audit KBBI VI masuk sebagai berkas TOML. Validator TypeScript/Deno
memeriksa skema dan hubungan antarberkas, lalu situs statis dan dataset JSON dibangkitkan dari data
yang sudah lolos.

![Arsitektur kurasi kamus](docs/arsitektur-kamus.png)

### Apa yang diperiksa program

`deno task cek` menolak:

- entri tanpa rujukan, tanpa alasan, atau tanpa `yang_hilang`, dan bidang yang tidak dikenal;
- rujukan ke sumber yang tidak ada di pustaka, dan sumber yang tidak dirujuk siapa pun;
- tautan "terkait" yang putus atau tidak timbal balik, id atau istilah ganda, dan entri yang terkait
  dengan dirinya sendiri;
- ISBN yang gagal angka periksa, DOI yang salah bentuk, dan tanggal yang tidak ada di kalender;
- kutipan langsung pada rujukan yang belum dicocokkan ke teks, dan kutipan lebih dari 40 kata;
- sumber berstatus `katalog` tanpa tautan bukti https, tanggal, dan ISBN atau DOI;
- catatan audit KBBI pada lema yang belum diperiksa.

Pemeriksaan ini hanya menangkap salah ketik dan kelalaian. Program tidak bisa mengetahui apakah
sebuah halaman benar-benar berisi hal yang ditulis di entri.

### Dataset terbuka

`deno task bangun` menulis dua berkas ke `_site/`: `index.html` dan `kamus-filsafat-teknologi.json`.
Berkas JSON memuat metadata (`skema`, `versi`, `dibangkitkan`, `lisensi`, `jumlah`), seluruh entri
beserta `keterandalan` yang dihitung, dan daftar pustaka. Ia dibangkitkan dari korpus yang sudah
lolos validasi dan ikut terbit di GitHub Pages. Dataset dilisensikan CC BY 4.0 (lihat bagian
Lisensi).

## Struktur direktori

```
entri/       30 berkas TOML, satu entri satu berkas
pustaka/     pustaka.toml: daftar sumber dan status pencocokannya
src/         validator, pembaca korpus, pencarian, laporan, situs, dataset
uji/         pengujian Deno
docs/        laporan.md (dibangkitkan) dan dua diagram
.github/     alur kerja pengujian dan penerbitan situs
deno.json    tugas, impor, dan versi dataset
```

## Menjalankan

Butuh [Deno](https://deno.com) 2.x.

```bash
deno task cek              # periksa seluruh kamus
deno task cari kotak       # cari menurut istilah Indonesia atau asal
deno task tampil perangkat # satu entri lengkap
deno task laporan          # tulis docs/laporan.md
deno task bangun           # bangun situs statis dan dataset JSON ke _site/
deno task uji              # jalankan semua uji
```

Situs diterbitkan oleh [pages.yml](.github/workflows/pages.yml) setelah Pages diaktifkan di
Settings.

## Keputusan desain

| Keputusan                                                                    | Alasan                                                                                                                                                                                                               |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ditulis dalam TypeScript dengan Deno, tanpa kerangka kerja                   | Satu bahasa untuk validator dan situs, pengujian bawaan (`deno test`), dan tidak ada folder pustaka yang perlu dipercaya. Pustaka standar `@std` hanya dipakai untuk membaca TOML, jalur berkas, dan pernyataan uji. |
| Satu entri satu berkas TOML                                                  | Dapat dibaca dan disunting manusia, dan riwayat Git menunjukkan siapa mengubah apa.                                                                                                                                  |
| `yang_hilang` wajib                                                          | Inti kamus ini adalah mencatat kehilangan; entri yang mengaku tanpa kehilangan harus menuliskannya juga.                                                                                                             |
| Hasil audit KBBI disimpan di `kbbi.catatan`, bukan di dalam `yang_hilang`    | Catatan KBBI adalah bukti pemeriksaan, sedangkan `yang_hilang` adalah analisis penerjemahan; keduanya tidak boleh bercampur.                                                                                         |
| Status verifikasi ada di data, bukan di kata-kata                            | Supaya program bisa menghitung dan situs bisa menampilkannya apa adanya.                                                                                                                                             |
| Dua status terpisah, data buku dan isi rujukan                               | Mencocokkan penerbit dan ISBN jauh lebih mudah daripada mencocokkan halaman. Keduanya tidak boleh dicampur.                                                                                                          |
| Kutipan langsung hanya boleh bila halaman sudah dicocokkan, maksimal 40 kata | Mencegah kutipan dari ingatan dan menjaga hak cipta.                                                                                                                                                                 |
| Tautan "terkait" harus timbal balik                                          | Pembaca yang tiba di satu entri selalu bisa menemukan jalan kembali, dan jaringan istilah tidak punya entri yatim.                                                                                                   |
| Angka periksa ISBN dihitung ulang                                            | Menangkap salah ketik; nomor yang lolos belum tentu milik buku yang dimaksud.                                                                                                                                        |
| Situs satu berkas HTML tanpa kerangka kerja dan tanpa skrip luar             | Berjalan di GitHub Pages, tetap terbaca tanpa JavaScript, dan bisa diperiksa seluruhnya.                                                                                                                             |
| Padanan usulan penyusun ditandai "usulan kamus"                              | Pembingkaian dan keterlepasan bukan padanan baku; pembaca berhak tahu.                                                                                                                                               |
| Entri tanpa padanan ditolak dilaporkan, bukan disembunyikan                  | Laporan menyebut entri yang belum mencatat padanan lain; saat ini semua entri mencatat sedikitnya satu.                                                                                                              |

## Keterbatasan

- **Tidak ada yang terverifikasi.** Lihat Peringatan lebih dulu. Ini keterbatasan terbesar, dan
  kamus ini sengaja tampil sebagai kerja yang belum selesai, bukan referensi yang sudah selesai.
- **Rujukan tanpa halaman.** Belum ada rujukan yang menyebut halaman. Data 16 sumber lain (termasuk
  jilid dan halaman artikel, serta penerjemah) berasal dari laporan pemeriksaan yang belum
  dicocokkan ulang ke halaman penerbit atau katalog; tiap sumber menyebut asal datanya di kolom
  `catatan`.
- **KBBI hanya dicek kata dasarnya.** Semua entri punya tautan dan tanggal pemeriksaan di KBBI VI
  Daring resmi (kbbi.kemendikdasmen.go.id), tetapi yang dicek kata dasarnya (misalnya "kotak" untuk
  "kotak hitam"), bukan frasa lengkapnya. Dua kata, afordansi dan konvivialitas, memang tidak
  tercatat. Hasilnya berasal dari pemeriksaan manual Badar.
- **Hanya 30 entri, dan satu sudut pandang.** Pilihan istilah condong ke tradisi Heidegger,
  Borgmann, dan studi sains-teknologi. Tradisi lain, termasuk pemikiran dari Asia dan Islam, belum
  tercakup.
- **Padanan adalah usulan.** Tidak ada lembaga bahasa yang menyetujuinya. Badan Bahasa punya
  glosarium resmi yang belum dicocokkan satu per satu.
- **Banyak entri bersandar pada satu sumber.** Menurut laporan, 22 dari 30 entri hanya punya satu
  sumber; pembaca yang serius perlu membuka teks aslinya.
- **Kritik terhadap sumber hanya dicatat sebagian.** Misalnya kritik Joerges atas contoh jembatan
  Winner ada, tetapi kritik lain tidak ditelusuri.
- **Program menjaga bentuk, bukan kebenaran.** Entri yang lolos validasi bisa saja keliru.

## Lisensi

Hak cipta © 2026 badaruddin-arete. Proyek ini memakai lisensi ganda menurut jenis berkasnya; teks
lengkapnya ada di [LICENSE](LICENSE).

| Bagian                                                        | Lisensi                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------- |
| Kode perangkat lunak: `src/`, `uji/`, `.github/`, `deno.json` | MIT License                                               |
| Data leksikon: `entri/`, `pustaka/`, dan dataset JSON         | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

Berkas lain (termasuk README dan diagram di `docs/`) tidak tercakup kedua lisensi itu. Definisi KBBI
VI Daring yang dikutip di `kbbi.catatan` dan karya yang dirujuk tetap milik pemegang haknya.

Atribusi yang disarankan: badaruddin-arete, _Kamus Filsafat Teknologi_,
https://github.com/badaruddin-arete/kamus-filsafat-teknologi, CC BY 4.0.
