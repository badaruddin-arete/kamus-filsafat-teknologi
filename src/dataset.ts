/**
 * Dataset terbuka: seluruh kamus dalam satu berkas JSON yang bisa dibaca mesin.
 *
 * Berkas ini dibangkitkan dari korpus yang sudah lolos validasi, bukan ditulis
 * tangan, dan memuat metadata (skema, versi, lisensi, tanggal bangun), 30 entri
 * beserta tingkat keterandalannya, dan daftar pustaka yang dirujuk entri.
 */

import { tingkatEntri, urutAbjad } from "./korpus.ts";
import type { Korpus } from "./korpus.ts";
import type { Entri, Sumber, Tingkat } from "./jenis.ts";

/** Nama berkas keluaran di folder situs. */
export const NAMA_DATASET = "kamus-filsafat-teknologi.json";

/** Penanda bentuk berkas; naikkan angkanya bila bentuk data berubah. */
export const SKEMA_DATASET = "kamus-filsafat-teknologi/1";

const LISENSI: Lisensi = {
  data: {
    nama: "Creative Commons Attribution 4.0 International",
    spdx: "CC-BY-4.0",
    url: "https://creativecommons.org/licenses/by/4.0/",
    cakupan: ["entri/", "pustaka/", NAMA_DATASET],
  },
  kode: { nama: "MIT License", spdx: "MIT", cakupan: ["src/", "uji/", ".github/", "deno.json"] },
  pemegang_hak: "badaruddin-arete",
  atribusi: "badaruddin-arete, Kamus Filsafat Teknologi, " +
    "https://github.com/badaruddin-arete/kamus-filsafat-teknologi, CC BY 4.0",
  berkas: "LICENSE",
  pengecualian: "Definisi KBBI VI Daring yang dikutip atau diparafrasakan di kbbi.catatan dan " +
    "karya yang dirujuk tetap milik pemegang haknya masing-masing.",
  catatan_ilmiah: "Entri berstatus belum atau sebagian belum dicocokkan ke teks sumber dan " +
    "sebaiknya tidak dikutip seolah sudah diperiksa.",
};

export interface EntriDataset extends Entri {
  /** Dihitung dari data rujukan dan pustaka, tidak ditulis tangan. */
  keterandalan: Tingkat;
}

export interface Lisensi {
  /** Data leksikon: entri, pustaka, dan berkas dataset ini. */
  data: { nama: string; spdx: "CC-BY-4.0"; url: string; cakupan: string[] };
  /** Kode perangkat lunak yang membangkitkan dataset. */
  kode: { nama: string; spdx: "MIT"; cakupan: string[] };
  pemegang_hak: string;
  atribusi: string;
  berkas: string;
  pengecualian: string;
  /** Anjuran ilmiah, bukan syarat tambahan atas lisensi. */
  catatan_ilmiah: string;
}

export interface Dataset {
  skema: string;
  judul: string;
  bahasa: "id";
  versi: string;
  dibangkitkan: string;
  lisensi: Lisensi;
  jumlah: { entri: number; sumber: number } & Record<Tingkat, number>;
  entri: EntriDataset[];
  pustaka: Sumber[];
}

export interface MetaDataset {
  versi: string;
  /** Tanggal bangun, YYYY-MM-DD. */
  tanggal: string;
}

export function susunDataset({ entri, pustaka }: Korpus, meta: MetaDataset): Dataset {
  const hitung: Record<Tingkat, number> = { terverifikasi: 0, sebagian: 0, belum: 0 };
  const isi = urutAbjad(entri).map((e): EntriDataset => {
    const keterandalan = tingkatEntri(e, pustaka);
    hitung[keterandalan]++;
    return { ...e, keterandalan };
  });
  return {
    skema: SKEMA_DATASET,
    judul: "Kamus Filsafat Teknologi",
    bahasa: "id",
    versi: meta.versi,
    dibangkitkan: meta.tanggal,
    lisensi: LISENSI,
    jumlah: { entri: isi.length, sumber: pustaka.length, ...hitung },
    entri: isi,
    pustaka: [...pustaka].sort((a, b) => a.kunci.localeCompare(b.kunci)),
  };
}

/** Periksa bahwa dataset konsisten dengan dirinya sendiri; daftar kosong berarti sah. */
export function periksaDataset(d: Dataset): string[] {
  const galat: string[] = [];
  if (d.skema !== SKEMA_DATASET) galat.push(`skema '${d.skema}' tidak dikenal`);
  if (!/^\d+\.\d+\.\d+/.test(d.versi)) galat.push(`versi '${d.versi}' bukan bentuk x.y.z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.dibangkitkan)) galat.push("tanggal bangun bukan YYYY-MM-DD");
  if (d.jumlah.entri !== d.entri.length) galat.push("jumlah entri tidak cocok dengan isi");
  if (d.jumlah.sumber !== d.pustaka.length) galat.push("jumlah sumber tidak cocok dengan isi");
  const total = d.jumlah.terverifikasi + d.jumlah.sebagian + d.jumlah.belum;
  if (total !== d.entri.length) galat.push("jumlah per tingkat tidak sama dengan jumlah entri");
  const kunci = new Set(d.pustaka.map((s) => s.kunci));
  const ids = new Set(d.entri.map((e) => e.id));
  if (ids.size !== d.entri.length) galat.push("ada id entri ganda");
  for (const e of d.entri) {
    for (const r of e.rujukan) {
      if (!kunci.has(r.sumber)) galat.push(`${e.id}: sumber '${r.sumber}' tidak ada di pustaka`);
    }
    for (const t of e.terkait) {
      if (!ids.has(t)) galat.push(`${e.id}: entri terkait '${t}' tidak ada`);
    }
  }
  return galat;
}
