import { assert, assertEquals, assertFalse } from "@std/assert";
import { fromFileUrl, join } from "@std/path";
import { bacaKorpus } from "../src/korpus.ts";
import { bangunSitus } from "../src/main.ts";
import { NAMA_DATASET, periksaDataset, SKEMA_DATASET, susunDataset } from "../src/dataset.ts";
import type { Dataset } from "../src/dataset.ts";

const akar = fromFileUrl(new URL("..", import.meta.url));
const { korpus, galat } = await bacaKorpus(akar);
assertEquals(galat, []);

const meta = { versi: "1.0.0", tanggal: "2026-11-10" };

Deno.test("dataset memuat metadata, semua entri, dan semua sumber", () => {
  const d = susunDataset(korpus, meta);
  assertEquals(d.skema, SKEMA_DATASET);
  assertEquals(d.versi, "1.0.0");
  assertEquals(d.dibangkitkan, "2026-11-10");
  assertEquals(d.lisensi.berkas, "LICENSE");
  assertEquals(d.lisensi.data.spdx, "CC-BY-4.0");
  assertEquals(d.lisensi.kode.spdx, "MIT");
  assertEquals(d.lisensi.kode.cakupan, ["src/", "uji/", ".github/", "deno.json"]);
  assertEquals(d.entri.length, korpus.entri.length);
  assertEquals(d.pustaka.length, korpus.pustaka.length);
  assertEquals(d.jumlah.entri, 30);
  assertEquals(d.jumlah.terverifikasi + d.jumlah.sebagian + d.jumlah.belum, 30);
});

Deno.test("dataset sungguhan konsisten dengan dirinya sendiri", () => {
  assertEquals(periksaDataset(susunDataset(korpus, meta)), []);
});

Deno.test("tiap entri di dataset membawa keterandalan dan hasil audit KBBI", () => {
  for (const e of susunDataset(korpus, meta).entri) {
    assert(["terverifikasi", "sebagian", "belum"].includes(e.keterandalan), e.id);
    assert(e.kbbi.lema.length > 0, e.id);
    if (e.kbbi.status !== "belum") assert(e.kbbi.catatan, `${e.id}: catatan audit KBBI kosong`);
  }
});

Deno.test("dataset terurut abjad dan bisa dibaca ulang dari JSON tanpa kehilangan isi", () => {
  const d = susunDataset(korpus, meta);
  const urut = d.entri.map((e) => e.istilah);
  assertEquals(urut, [...urut].sort((a, b) => a.localeCompare(b, "id")));
  const balik = JSON.parse(JSON.stringify(d)) as Dataset;
  assertEquals(balik, d);
});

Deno.test("periksaDataset menangkap hitungan, sumber, dan tautan yang rusak", () => {
  const d = structuredClone(susunDataset(korpus, meta));
  d.jumlah.entri = 99;
  d.entri[0].rujukan[0].sumber = "hantu-1999";
  d.entri[1].terkait = ["hantu"];
  d.versi = "satu";
  const g = periksaDataset(d);
  assert(g.some((x) => x.includes("jumlah entri")));
  assert(g.some((x) => x.includes("hantu-1999")));
  assert(g.some((x) => x.includes("terkait 'hantu'")));
  assert(g.some((x) => x.includes("versi")));
});

Deno.test("bangunSitus menulis situs dan dataset yang sah", async () => {
  const folder = await Deno.makeTempDir();
  try {
    await bangunSitus(korpus, folder, "2026-11-10");
    const html = await Deno.readTextFile(join(folder, "index.html"));
    assert(html.includes(NAMA_DATASET), "situs harus menautkan dataset");
    const d = JSON.parse(await Deno.readTextFile(join(folder, NAMA_DATASET))) as Dataset;
    assertEquals(periksaDataset(d), []);
    assertEquals(d.entri.length, 30);
    assertFalse(JSON.stringify(d).includes("undefined"));
  } finally {
    await Deno.remove(folder, { recursive: true });
  }
});
