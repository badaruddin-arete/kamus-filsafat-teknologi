/**
 * Pembuat situs statis. Satu berkas index.html tanpa kerangka kerja luar.
 *
 * Progressive enhancement: seluruh entri dan indeks sudah ada di HTML dan terbaca
 * tanpa JavaScript. Kontrol yang hanya berguna dengan JavaScript (pencarian,
 * saringan, tombol salin) ditulis tersembunyi (`data-js`) lalu dimunculkan skrip.
 */

import { tingkatEntri, urutAbjad } from "./korpus.ts";
import type { Korpus } from "./korpus.ts";
import { BAHASA, type Entri, type Sumber, type Tingkat } from "./jenis.ts";
import { normal } from "./cari.ts";
import { NAMA_DATASET } from "./dataset.ts";
import deno from "../deno.json" with { type: "json" };

export const URL_SITUS = "https://badaruddin-arete.github.io/kamus-filsafat-teknologi/";
export const URL_REPO = "https://github.com/badaruddin-arete/kamus-filsafat-teknologi";
export const URL_NOTION = "https://salt-pisces-192.notion.site/" +
  "Kamus-Filsafat-Teknologi-Leksikon-Kritis-dan-Audit-Pemadanan-KBBI-VI-TypeScript-Deno-" +
  "41495901f67181f792c8c741de19d2a8";

export function lolos(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const LABEL: Record<Tingkat, string> = {
  terverifikasi: "Terverifikasi",
  sebagian: "Sebagian terverifikasi",
  belum: "Belum terverifikasi",
};

/** Padanan yang bukan padanan baku ditandai "usulan kamus" di alasannya. */
export function usulanKamus(e: Entri): boolean {
  return /usulan kamus/i.test(e.alasan);
}

/** Nama belakang penulis sumber yang dirujuk entri, tanpa pengulangan. */
function pemikir(e: Entri, peta: Map<string, Sumber>): string[] {
  const nama = e.rujukan.flatMap((r) => peta.get(r.sumber)!.penulis);
  return [...new Set(nama.map((n) => n.split(" ").at(-1)!))];
}

export function sitasi(e: Entri, tingkat: Tingkat, tahun: string): string {
  return `badaruddin-arete. (${tahun}). "${e.istilah}" (${e.asal.istilah}). ` +
    `Dalam Kamus Filsafat Teknologi, versi ${deno.version}. ${URL_SITUS}#${e.id} ` +
    `(status: ${LABEL[tingkat].toLowerCase()}).`;
}

function rujukanHtml(e: Entri, peta: Map<string, Sumber>): string {
  const item = e.rujukan.map((r) => {
    const s = peta.get(r.sumber)!;
    const hlm = r.halaman ? `, hlm. ${lolos(r.halaman)}` : "";
    const isi = r.status === "teks" ? "isi dicocokkan ke teks" : "isi belum dicocokkan ke teks";
    const buku = s.status === "katalog" ? "data buku cocok katalog" : "data buku belum dicocokkan";
    return `<li>${lolos(s.penulis.join(" dan "))} (${s.tahun}), <i>${lolos(s.judul)}</i>${hlm}. ` +
      `<span class="ket">${isi}; ${buku}.</span></li>`;
  });
  return `<ul>${item.join("")}</ul>`;
}

function kbbiHtml(e: Entri): string {
  const { lema, status, catatan, bukti } = e.kbbi;
  const hasil = status === "belum"
    ? "belum diperiksa"
    : status === "ada"
    ? "tercatat"
    : "tidak tercatat";
  const tautan = bukti ? ` <a href="${lolos(bukti)}" rel="noopener">Buka di KBBI VI</a>` : "";
  return `<p class="kbbi">KBBI daring: lema &ldquo;${lolos(lema)}&rdquo;, ${hasil}.${
    catatan ? ` ${lolos(catatan)}` : ""
  }${tautan}</p>`;
}

function lencanaKbbi(e: Entri): string {
  const teks = { belum: "belum diperiksa", ada: "tercatat", "tidak-ada": "belum tercatat" };
  return `<li class="kbbi-${e.kbbi.status}">KBBI VI: &ldquo;${lolos(e.kbbi.lema)}&rdquo; ${
    teks[e.kbbi.status]
  }</li>`;
}

export function entriHtml(
  e: Entri,
  pustaka: Sumber[],
  nama: Map<string, string> = new Map(),
  tahun = "2026",
): string {
  const peta = new Map(pustaka.map((s) => [s.kunci, s]));
  const tingkat = tingkatEntri(e, pustaka);
  const usulan = usulanKamus(e);
  const kunciCari = normal(
    [e.istilah, e.asal.istilah, e.id, ...e.ditolak.map((d) => d.padanan)].join(" "),
  );
  const tolak = e.ditolak.length === 0
    ? "<p>Belum ada padanan lain yang dicatat.</p>"
    : `<dl>${
      e.ditolak.map((d) => `<dt><s>${lolos(d.padanan)}</s></dt><dd>${lolos(d.alasan)}</dd>`).join(
        "",
      )
    }</dl>`;
  const terkait = e.terkait.length === 0
    ? ""
    : `<p class="terkait">Lihat juga: ${
      e.terkait.map((t) => `<a href="#${lolos(t)}">${lolos(nama.get(t) ?? t)}</a>`).join(", ")
    }</p>`;
  const filsuf = pemikir(e, peta).map((n) => `<li>${lolos(n)}</li>`).join("");
  return `<article id="${lolos(e.id)}" data-cari="${lolos(kunciCari)}" data-tingkat="${tingkat}"
 data-kbbi="${e.kbbi.status}" data-usulan="${usulan ? "ya" : "tidak"}">
<header>
<h2>${lolos(e.istilah)}</h2>
<p class="asal"><i lang="${e.asal.bahasa}">${lolos(e.asal.istilah)}</i>, bahasa ${
    BAHASA[e.asal.bahasa]
  }</p>
<ul class="lencana">
<li class="${tingkat}">${LABEL[tingkat]}</li>
${lencanaKbbi(e)}
${usulan ? '<li class="usulan">Usulan kamus</li>' : ""}${filsuf}
</ul>
<button type="button" class="salin" data-js hidden data-sitasi="${
    lolos(sitasi(e, tingkat, tahun))
  }">Salin Rujukan</button>
</header>
<p class="definisi">${lolos(e.definisi)}</p>
<div class="banding">
<section class="dipilih">
<h3>Padanan dipilih</h3>
<p class="kata">${lolos(e.istilah)}</p>
<p>${lolos(e.alasan)}</p>
</section>
<section class="ditolak">
<h3>Padanan ditolak</h3>
${tolak}
</section>
</div>
<section class="hilang">
<h3>Yang hilang dalam terjemahan</h3>
<p>${lolos(e.yang_hilang)}</p>
</section>
<section class="sumber">
<h3>Rujukan</h3>
${rujukanHtml(e, peta)}
${kbbiHtml(e)}
</section>
${terkait}
</article>`;
}

const GAYA = `
:root{color-scheme:light dark;
--kertas:#FAF8F5;--kartu:#FFFFFF;--garis:#E7E5E4;--tinta:#1C1917;--redup:#57534E;
--marun:#7F1D1D;--emas:#B45309;--hijau:#166534;--di-marun:#FFFFFF;
--serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
--sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
@media (prefers-color-scheme:dark){:root{
--kertas:#1C1917;--kartu:#262220;--garis:#44403C;--tinta:#F5F5F4;--redup:#B8B2AC;
--marun:#F2A7A7;--emas:#E9A855;--hijau:#86D6A0;--di-marun:#1C1917}}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--kertas);color:var(--tinta);font:1.0625rem/1.65 var(--serif)}
[hidden]{display:none!important}
a{color:var(--marun);text-underline-offset:.15em}
:focus-visible{outline:2px solid var(--emas);outline-offset:2px}
h1,h2,h3{line-height:1.2;margin:0;font-weight:700}
p,li,dd{overflow-wrap:anywhere}
.lebar{max-width:74rem;margin:0 auto;padding:0 1.25rem}
.lewati{position:absolute;left:-999rem}
.lewati:focus{left:1rem;top:1rem;background:var(--kartu);padding:.5rem .8rem;z-index:2}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.kepala{border-bottom:3px double var(--marun);padding:2.5rem 0 1.5rem}
.kepala h1{font-size:clamp(2rem,5vw,3.25rem);color:var(--marun);letter-spacing:-.01em}
.kepala p{margin:.5rem 0 0;max-width:42rem}
.kepala .angka{font:600 .9375rem var(--sans);color:var(--emas)}
.aksi{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.25rem;font:600 .875rem var(--sans)}
.aksi a{padding:.55rem .9rem;border:1px solid var(--marun);border-radius:3px;text-decoration:none}
.aksi a.utama{background:var(--marun);color:var(--di-marun)}
.aksi a:hover{text-decoration:underline}

.tata{display:grid;grid-template-columns:17.5rem minmax(0,1fr);gap:2.5rem;padding-top:1.75rem}
aside{position:sticky;top:1rem;align-self:start;max-height:calc(100vh - 2rem);display:flex;flex-direction:column;gap:.75rem}
aside label{font:600 .8125rem var(--sans);color:var(--redup);display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.3rem}
kbd{font:600 .75rem var(--sans);border:1px solid var(--garis);border-bottom-width:2px;border-radius:3px;padding:0 .35rem;background:var(--kartu)}
input{width:100%;padding:.6rem .7rem;font:1rem var(--sans);border:1px solid var(--garis);border-radius:3px;background:var(--kartu);color:var(--tinta)}
.indeks{display:flex;flex-direction:column;min-height:0;border-top:1px solid var(--garis);padding-top:.75rem}
.indeks h2{font-size:1rem;margin-bottom:.4rem}
.indeks ol{list-style:none;margin:0;padding:0;overflow-y:auto;min-height:0}
.indeks a{display:flex;align-items:baseline;gap:.55rem;padding:.18rem .25rem;color:var(--tinta);text-decoration:none}
.indeks a:hover{color:var(--marun);background:var(--kartu)}
.titik{flex:none;width:.55rem;height:.55rem;border-radius:50%;border:2px solid var(--marun);align-self:center}
.titik.sebagian{border-color:var(--emas);background:var(--emas)}
.titik.terverifikasi{border-color:var(--hijau);background:var(--hijau)}
.legenda{font:.75rem var(--sans);color:var(--redup);display:flex;flex-wrap:wrap;gap:.25rem .9rem;margin:0}
.legenda span{display:inline-flex;align-items:center;gap:.35rem}

.catatan{border:1px solid var(--garis);border-left:4px solid var(--marun);background:var(--kartu);padding:.8rem 1rem;margin:0 0 1.25rem;font-size:.9375rem}
.saring{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.75rem}
.saring button,.salin,.kosong button{font:600 .8125rem var(--sans);cursor:pointer;border:1px solid var(--garis);border-radius:3px;background:var(--kartu);color:var(--tinta);padding:.4rem .7rem}
.saring button[aria-pressed="true"]{background:var(--marun);border-color:var(--marun);color:var(--di-marun)}
.saring button:hover,.salin:hover,.kosong button:hover{border-color:var(--marun)}
#hasil{font:.8125rem var(--sans);color:var(--redup);margin:0 0 .75rem;min-height:1.2em}

article{background:var(--kartu);border:1px solid var(--garis);border-radius:4px;padding:1.5rem;margin-bottom:1.5rem;scroll-margin-top:1rem}
article:target{border-color:var(--emas);box-shadow:0 0 0 1px var(--emas)}
article>header{display:grid;grid-template-columns:1fr auto;gap:.25rem 1rem;align-items:start}
article h2{font-size:1.875rem;color:var(--marun)}
.salin{grid-column:2;grid-row:1}
.asal{grid-column:1/-1;margin:0;color:var(--redup)}
.lencana{grid-column:1/-1;list-style:none;padding:0;margin:.5rem 0 0;display:flex;flex-wrap:wrap;gap:.4rem;font:600 .75rem var(--sans)}
.lencana li{border:1px solid var(--garis);border-radius:3px;padding:.1rem .5rem}
.lencana .belum{color:var(--marun);border-color:currentColor}
.lencana .sebagian,.lencana .kbbi-tidak-ada,.lencana .usulan{color:var(--emas);border-color:currentColor}
.lencana .terverifikasi{color:var(--hijau);border-color:currentColor}
.definisi{font-size:1.125rem;margin:1rem 0}
article h3{font:700 .875rem var(--sans);margin-bottom:.4rem}
.banding{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--garis);border-radius:3px}
.banding>section{padding:1rem}
.banding .dipilih{border-top:3px solid var(--marun)}
.banding .ditolak{border-top:3px solid var(--emas);border-left:1px solid var(--garis)}
.banding p{margin:0;font-size:.9375rem}
.banding .kata{font-size:1.5rem;font-weight:700;color:var(--marun);line-height:1.25;margin-bottom:.5rem}
dl{margin:0}
dt{font-size:1.125rem}
dt s{text-decoration-color:var(--emas);text-decoration-thickness:2px}
dd{margin:0 0 .75rem;font-size:.9375rem}
dd:last-child{margin-bottom:0}
.hilang{margin-top:1rem;padding-left:1rem;border-left:3px solid var(--emas)}
.hilang p{margin:0}
.sumber{margin-top:1.25rem;border-top:1px solid var(--garis);padding-top:.9rem;font-size:.9375rem}
.sumber ul{margin:0;padding-left:1.1rem}
.ket,.kbbi{font:.8125rem/1.55 var(--sans);color:var(--redup)}
.kbbi{margin:.6rem 0 0}
.terkait{margin:.9rem 0 0;font-size:.9375rem}
.kosong{border:1px dashed var(--garis);padding:1.5rem;text-align:center}
footer{border-top:1px solid var(--garis);margin-top:1rem;padding:1.25rem 0 3rem;font:.8125rem var(--sans);color:var(--redup)}

@media (max-width:52rem){
.tata{grid-template-columns:minmax(0,1fr);gap:1.25rem}
aside{position:static;max-height:none}
.indeks ol{max-height:13rem}
.banding{grid-template-columns:1fr}
.banding .ditolak{border-left:0}
article{padding:1.1rem}
article>header{grid-template-columns:1fr}
.salin{grid-column:1;grid-row:auto;justify-self:start;order:1;margin-top:.5rem}}
@media print{aside,.saring,.salin,.aksi{display:none!important}.tata{display:block}article{break-inside:avoid}}
`;

const SKRIP = `(()=>{
const semua=(s)=>[...document.querySelectorAll(s)];
const q=document.getElementById('q'),kartu=semua('article'),chip=semua('[data-saring]');
const hasil=document.getElementById('hasil'),kosong=document.getElementById('kosong'),kabar=document.getElementById('kabar');
const butir=new Map(semua('[data-indeks]').map((li)=>[li.dataset.indeks,li]));
for(const el of semua('[data-js]'))el.hidden=false;
const n=(s)=>s.normalize('NFD').replace(/\\p{M}/gu,'').toLowerCase();
let saring='semua';
const cocok=(e)=>saring==='semua'?true:saring==='kbbi'?e.dataset.kbbi==='tidak-ada':saring==='usulan'?e.dataset.usulan==='ya':e.dataset.tingkat===saring;
function terapkan(){
const k=n(q.value.trim());let c=0;
for(const e of kartu){const t=cocok(e)&&(k===''||e.dataset.cari.includes(k));e.hidden=!t;butir.get(e.id).hidden=!t;if(t)c++}
for(const b of chip)b.setAttribute('aria-pressed',String(b.dataset.saring===saring));
hasil.textContent=c===kartu.length?'':c+' dari '+kartu.length+' entri ditampilkan';
kosong.hidden=c!==0;
}
function ulang(){saring='semua';q.value='';terapkan()}
q.addEventListener('input',terapkan);
q.addEventListener('keydown',(ev)=>{
if(ev.key==='Escape'){q.value='';terapkan()}
if(ev.key==='Enter'){const e=kartu.find((x)=>!x.hidden);if(e){location.hash=e.id}}
});
document.addEventListener('keydown',(ev)=>{
if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();q.focus();q.select()}
});
for(const b of chip)b.addEventListener('click',()=>{saring=b.dataset.saring;terapkan()});
document.getElementById('ulang').addEventListener('click',ulang);
document.addEventListener('click',(ev)=>{
const a=ev.target.closest('a[href^="#"]');if(!a)return;
const t=document.getElementById(a.getAttribute('href').slice(1));
if(t&&t.hidden)ulang();
});
async function salin(teks){
try{await navigator.clipboard.writeText(teks);return true}catch{}
const t=document.createElement('textarea');t.value=teks;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
document.body.append(t);t.select();let ok=false;
try{ok=document.execCommand('copy')}catch{}
t.remove();return ok;
}
for(const b of semua('.salin'))b.addEventListener('click',async()=>{
const tgl=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const ok=await salin(b.dataset.sitasi+' Diakses '+tgl+'.');
const pesan=ok?'Tersalin':'Gagal menyalin';
b.textContent=pesan;kabar.textContent=pesan;b.focus();
clearTimeout(b.jeda);b.jeda=setTimeout(()=>{b.textContent='Salin Rujukan';kabar.textContent=''},2000);
});
})();`;

export function susunSitus({ entri, pustaka }: Korpus, tanggal: string): string {
  const urut = urutAbjad(entri);
  const t = { terverifikasi: 0, sebagian: 0, belum: 0 };
  for (const e of entri) t[tingkatEntri(e, pustaka)]++;
  const nama = new Map(entri.map((e) => [e.id, e.istilah]));
  const tanpaKbbi = entri.filter((e) => e.kbbi.status === "tidak-ada").length;
  const saringan: [string, string, number][] = [
    ["semua", "Semua", entri.length],
    ["terverifikasi", "Terverifikasi", t.terverifikasi],
    ["sebagian", "Sebagian Terverifikasi", t.sebagian],
    ["belum", "Belum Terverifikasi", t.belum],
    ["kbbi", "Belum di KBBI VI", tanpaKbbi],
    ["usulan", "Usulan Kamus", entri.filter(usulanKamus).length],
  ];
  const chip = saringan
    .filter(([, , jumlah]) => jumlah > 0)
    .map(([kunci, label, jumlah]) =>
      `<button type="button" data-saring="${kunci}" aria-pressed="${kunci === "semua"}">` +
      `${label} (${jumlah})</button>`
    );
  const indeks = urut.map((e) => {
    const tingkat = tingkatEntri(e, pustaka);
    return `<li data-indeks="${lolos(e.id)}"><a href="#${lolos(e.id)}">` +
      `<span class="titik ${tingkat}" aria-hidden="true"></span>${lolos(e.istilah)}` +
      `<span class="sr">, ${LABEL[tingkat].toLowerCase()}</span></a></li>`;
  });
  const peringatan = t.terverifikasi === 0
    ? "Belum ada entri yang rujukannya dicocokkan ke teks sumber."
    : `Baru ${t.terverifikasi} dari ${entri.length} entri yang rujukannya dicocokkan ke teks sumber.`;
  const tahun = tanggal.slice(0, 4);
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kamus Filsafat Teknologi</title>
<meta name="description" content="Istilah filsafat teknologi dalam bahasa Indonesia: padanan, alasan, apa yang hilang, dan status verifikasi tiap rujukan.">
<style>${GAYA}</style></head><body>
<a class="lewati" href="#daftar">Lewati ke daftar entri</a>
<header class="kepala"><div class="lebar">
<h1>Kamus Filsafat Teknologi</h1>
<p>Padanan Indonesia untuk istilah filsafat teknologi, alasan pemilihannya, dan apa yang hilang dalam peralihan bahasa.</p>
<p class="angka">${entri.length} Istilah • ${pustaka.length} Sumber Rujukan • Audit KBBI VI</p>
<nav class="aksi" aria-label="Unduhan dan tautan">
<a class="utama" href="${NAMA_DATASET}" download>Unduh Dataset JSON</a>
<a href="${URL_REPO}" rel="noopener">Repositori GitHub</a>
<a href="${URL_NOTION}" rel="noopener">Dokumentasi Riset (Notion)</a>
</nav>
</div></header>
<div class="lebar tata">
<aside>
<div data-js hidden>
<label for="q">Cari istilah <kbd>Ctrl K</kbd></label>
<input id="q" type="search" placeholder="Indonesia atau istilah asal" autocomplete="off">
</div>
<nav class="indeks" aria-labelledby="judul-indeks">
<h2 id="judul-indeks">Indeks alfabetis</h2>
<ol>
${indeks.join("\n")}
</ol>
</nav>
<p class="legenda">
<span><i class="titik sebagian" aria-hidden="true"></i>Sebagian terverifikasi</span>
<span><i class="titik belum" aria-hidden="true"></i>Belum terverifikasi</span>
</p>
</aside>
<main id="daftar">
<p class="catatan"><b>Baca ini dulu.</b> ${peringatan}
Isinya disusun sebagai draf leksikografi awal yang masih memerlukan pencocokan terhadap nomor halaman sumber primer; jangan mengutip entri berstatus &ldquo;belum&rdquo; seolah sudah diperiksa.
Padanan bertanda &ldquo;usulan kamus&rdquo; bukan padanan baku.</p>
<div class="saring" role="group" aria-label="Saring entri" data-js hidden>
${chip.join("\n")}
</div>
<p id="hasil" aria-live="polite"></p>
<div id="kosong" class="kosong" hidden>
<p>Tidak ada entri yang cocok dengan pencarian dan saringan ini.</p>
<button type="button" id="ulang">Tampilkan semua entri</button>
</div>
${urut.map((e) => entriHtml(e, pustaka, nama, tahun)).join("\n")}
</main>
</div>
<footer><div class="lebar">Dibuat ${
    lolos(tanggal)
  }. Data terstruktur: <a href="${NAMA_DATASET}">${NAMA_DATASET}</a>. Data leksikon: <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> (badaruddin-arete); kode: MIT.</div></footer>
<p id="kabar" class="sr" role="status"></p>
<script>${SKRIP}</script></body></html>
`;
}
