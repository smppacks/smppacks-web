/* SMP — F&B Packaging Supplier: prototaip order Bungkusan Nasi & Paper Wrap bercetak logo.
 * Pelanggan: bisnes makanan & minuman (kedai, gerai, kafe).
 * Semua data disimpan dalam pelayar (localStorage). Tiada pelayan, tiada pembayaran sebenar.
 * Harga & saiz produk diambil dari helaian harga SMP (folder harga-asal/).
 * Nilai lain yang masih tekaan ditanda "ANDAIAN:".
 */

// ===== Tetapan kedai =====
const KEDAI = {
  nama: 'SMP',
  // Pos (semua dari boss): setiap karton = 1,000 helai. Bungkusan Nasi RM15/RM40;
  // Paper Wrap 7x7, 12x12, 12x16 RM10/RM30; Paper Wrap 15.25x17.5in RM15/RM40.
  helaiSeKarton: 1000,
  pos: { semenanjung: { label: 'Semenanjung', bn: 15, pw: 10, pw_rj: 15 }, sabahSarawak: { label: 'Sabah & Sarawak', bn: 40, pw: 30, pw_rj: 40 } },
  deposit: 1,                      // Dari boss (26 Nov): BAYARAN PENUH dahulu, bukan deposit 50%. (Nama medan 'deposit' dikekalkan dalam kod.)
  whatsappSales: '60194334805',    // Dari boss: team sales SMP 019-4334805
  hadUbah: 3,                      // Dari boss: 3 kali ubah design percuma. Bayaran tidak dipulangkan.
  cajUbah: 30,                     // Dari boss: RM30 setiap ubah ke-4 dan seterusnya.
};

// Syarat bayaran (dari boss)
const SYARAT_DEPOSIT = `Bayaran penuh wajib dibuat dahulu sebelum design dimulakan. Bayaran <strong>tidak dipulangkan dalam bentuk tunai</strong> jika pesanan dibatalkan atau design ditolak, tetapi jumlahnya disimpan sebagai <strong>kredit akaun</strong> yang boleh digunakan untuk order produk lain. Termasuk ${KEDAI.hadUbah} kali ubah design percuma; ubah ke-${KEDAI.hadUbah + 1} dan seterusnya RM${KEDAI.cajUbah} setiap kali, dibayar sebelum penghantaran.`;

/* SMP Points (pt).
 * DARI BOSS (26 Nov): 1,000 pcs Bungkusan Nasi saiz A/B/C = 50 pt, saiz D = 25 pt.
 * Paper Wrap 25 pt / 1,000 pcs (boss setuju). Hanya ribuan penuh dikira.
 * Nilai tebusan dilaras supaya 1 pt ≈ RM0.10 (3,000 pcs A/B/C = 150 pt = 1 apron).
 * Kad cop apron lama DIBUANG (boss, 26 Nov): apron hanya melalui tebusan pt.
 * Pt masuk selepas pesanan selesai. Luput 12 bulan. Pt milik akaun syarikat.
 * ANDAIAN: kos apron ~RM15–20, nilai tebusan, bonus & cabaran — belum disahkan boss. */
const PT = {
  sePcs: 1000,
  kadar: { bn: 50, bn_D: 25, pw: 25 }, // DARI BOSS: BN A/B/C 50 pt, saiz D 25 pt, Paper Wrap 25 pt setiap 1,000 pcs
  tempohBulan: 12,
  bonusPertama: 20,
  cabaran: { order: 3, bulan: 3, bonus: 50 },
  // DARI BOSS: tuntut hadiah fizikal wajib bayar pos. Diskaun & caj blok tiada pos (ditolak pada order).
  posTebus: { semenanjung: { label: 'Semenanjung', rm: 7 }, sabahSarawak: { label: 'Sabah & Sarawak', rm: 15 } },
  katalog: [
    { id: 'rm10', nama: 'Diskaun RM10', pt: 100, ket: 'Ditolak pada order seterusnya', ikon: 'tag', img: 'img/produk/bn-c.jpg', lencana: '−RM10' },
    { id: 'apron', fizikal: true, nama: 'Apron logo anda', pt: 150, ket: 'Merah, hitam atau biru', ikon: 'apron', img: 'img/apron.jpg' },
    { id: 'bunting', fizikal: true, nama: 'Bunting 2x5ft logo anda', pt: 250, ket: 'Bunting 2 x 5 kaki dicetak logo kedai anda', ikon: 'bunting', lencana: '2x5ft' },
    { id: 'rm50', nama: 'Diskaun RM50', pt: 500, ket: 'Ditolak pada order seterusnya', ikon: 'tag', img: 'img/produk/pw-12x12.jpg', lencana: '−RM50' },
    { id: 'blok', nama: 'Caj blok percuma', pt: 800, ket: 'Untuk 1 design baru (RM80–RM100)', ikon: 'resit', img: 'img/foto-cetakan.jpg', lencana: 'Blok percuma' },
    { id: 'baju', fizikal: true, nama: 'Baju uniform berkolar (3 helai)', pt: 1000, ket: 'Baju berkolar dengan logo kedai anda', ikon: 'baju', lencana: '3 helai' },
    { id: 'flag3', fizikal: true, pos: { semenanjung: 15, sabahSarawak: 15 }, nama: 'Wind Flag 3 meter logo anda', pt: 5000, ket: 'Bendera tiup 3 meter dengan logo kedai anda', ikon: 'bendera', lencana: '3 meter' },
    { id: 'flag5', fizikal: true, pos: { semenanjung: 15, sabahSarawak: 15 }, nama: 'Wind Flag 5 meter logo anda', pt: 8000, ket: 'Bendera tiup 5 meter dengan logo kedai anda', ikon: 'bendera', lencana: '5 meter' },
    { id: 'signboard', atur: true, nama: 'Signboard 4x13ft', pt: 10000, ket: 'Papan tanda kedai 4 x 13 kaki', ikon: 'papan', lencana: '4x13ft' },
  ],
};

const WARNA = {
  Hitam: '#111111', Hijau: '#17703a', Biru: '#1572c0', Merah: '#c1272d', 'Biru Muda': '#38c6f4',
  Maroon: '#8e1a1f', Coklat: '#4a2a14', Kuning: '#ffec00', Oren: '#fbb019',
};
const W4 = ['Hitam', 'Hijau', 'Biru', 'Merah'];
const W7 = ['Hitam', 'Hijau', 'Biru', 'Merah', 'Biru Muda', 'Maroon', 'Coklat'];
const W9 = [...W7, 'Kuning', 'Oren'];

/* Produk sebenar SMP. Semua dicetak logo pelanggan, 1 warna, PE laminate.
 * pakej = [kuantiti, harga jumlah RM] seperti dalam helaian harga.
 * biasa = harga asal (dipotong) jika saiz sedang promosi.
 */
const PRODUK = [
  {
    id: 'bn', nama: 'Bungkusan Nasi', kat: 'Bungkusan Nasi', img: 'img/produk/bn-d.jpg', tag: 'Laris',
    desc: 'Kertas bungkus nasi PE laminate (lapisan minyak), dicetak logo kedai anda dalam 1 warna.',
    blok: 100, unit: 'helai',
    saiz: [
      { id: 'A', label: 'Saiz A', ukuran: '15.25×17.5in', sesuai: 'Nasi kandar & roti john', tempoh: '5–18 hari', img: 'img/produk/bn-a.jpg', warna: W4,
        pakej: [[1000, 420], [2000, 800], [3000, 1140], [5000, 1750], [10000, 2900], [20000, 4800], [50000, 11070], [100000, 21800]] },
      { id: 'B', label: 'Saiz B', ukuran: '14×16in', sesuai: 'Nasi berlauk & nasi campur', tempoh: '5–18 hari', img: 'img/produk/bn-b.jpg', warna: W4,
        pakej: [[1000, 320], [2000, 620], [3000, 930], [5000, 1450], [10000, 2500], [20000, 4860], [50000, 11300], [100000, 22150]] },
      { id: 'C', label: 'Saiz C', ukuran: '12×16in', sesuai: 'Nasi berlauk, nasi kandar, nasi campur', tempoh: '5–18 hari', img: 'img/produk/bn-c.jpg', warna: W4,
        pakej: [[1000, 230], [2000, 460], [3000, 690], [5000, 1150], [10000, 1700], [20000, 3200], [50000, 7500], [100000, 14600]] },
      { id: 'D', label: 'Saiz D', ukuran: '12×12in', sesuai: 'Nasi lemak & murtabak', tempoh: '3–10 hari', img: 'img/produk/bn-d.jpg', warna: W4,
        pakej: [[1000, 170], [2000, 340], [3000, 510], [5000, 850], [10000, 1700], [20000, 2400], [50000, 6000], [100000, 11000]] },
    ],
  },
  {
    id: 'pw', nama: 'Paper Wrap', kat: 'Paper Wrap', img: 'img/produk/pw-12x12.jpg', tag: 'Promo',
    desc: 'Kertas balut 50gsm PE laminate (lapisan minyak), dicetak logo anda dalam 1 warna. Saiz lain boleh request.',
    blok: 80, unit: 'helai',
    saiz: [
      { id: '12x12', label: '12×12in', ukuran: '12×12in', sesuai: 'Burger, shawarma, roti hotdog', tempoh: '3–14 hari', img: 'img/produk/pw-12x12.jpg', warna: W7,
        promo: 'Diskaun 20–28% masa terhad',
        pakej: [[1000, 230], [3000, 630], [5000, 1000], [10000, 1900], [20000, 3600]],
        biasa: [[1000, 320], [3000, 870], [5000, 1300], [10000, 2500], [20000, 4490]] },
      { id: '12x16', label: '12×16in', ukuran: '12×16in', sesuai: 'Roti john, burger besar, nasi padang, burrito', tempoh: '3–14 hari', img: 'img/produk/pw-12x16.jpg', warna: W9,
        pakej: [[1000, 270], [3000, 780], [5000, 1250], [10000, 2100], [20000, 4000]] },
      { id: 'rj', label: '15.25×17.5in', ukuran: '15.25×17.5in', sesuai: 'Saiz paling besar, untuk makanan panjang &amp; hidangan besar', tempoh: '3–14 hari', img: 'img/produk/pw-rj.jpg', warna: W7,
        pakej: [[1000, 550], [3000, 1590], [5000, 2550], [10000, 4800], [20000, 9200]] },
      { id: '7x7', label: '7×7in', ukuran: '7×7in', sesuai: 'Alas pinggan, dalam kotak', tempoh: '3–14 hari', img: 'img/produk/pw-7x7.jpg', warna: W7,
        pakej: [[2000, 238], [4000, 456], [6000, 672], [10000, 830], [15000, 1168], [20000, 1360]] },
    ],
  },
];
const KATEGORI = ['Semua', 'Bungkusan Nasi', 'Paper Wrap'];

/* Kod artwork: pelanggan tetap ulang order dengan kod sahaja (tiada caj blok, tiada mockup).
 * Format (dipersetujui boss): SMP-BN-0001 (Bungkusan Nasi), SMP-PW-0001 (Paper Wrap), nombor berjalan 4 digit.
 * Senarai di bawah hanya CONTOH untuk demo. Dalam app sebenar, kod 30+ pelanggan sedia ada diimport dari rekod SMP. */
const CONTOH_KOD = {
  'SMP-BN-0001': { id: 'bn', saiz: 'B', warna: 'Hijau', nama: 'Nasi Kerabu Kaklah (contoh)' },
  'SMP-BN-0002': { id: 'bn', saiz: 'D', warna: 'Merah', nama: 'Nasi Lemak Bonda (contoh)' },
  'SMP-PW-0001': { id: 'pw', saiz: '12x16', warna: 'Hitam', nama: 'Roti John Abang Li (contoh)' },
};

// Ikon garis ringkas (gaya Lucide, MIT) — ganti emoji supaya nampak profesional
const svg = (d) => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IK = {
  apron: svg('<path d="M9 3c0 2 1.3 3 3 3s3-1 3-3"/><path d="M7 7h10l1 4-2 1 1 9H7l1-9-2-1z"/><path d="M9.5 15h5"/>'),
  ulang: svg('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'),
  design: svg('<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>'),
  gift: svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'),
  tag: svg('<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
  trak: svg('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4A1 1 0 0 0 17.5 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'),
  bendera: svg('<path d="M5 22V3"/><path d="M5 3c5 0 8 2 14 2-2 3-2 6 0 9-6 0-9-2-14-2"/>'),
  bunting: svg('<path d="M4 3v18"/><path d="M20 3v18"/><rect x="6" y="5" width="12" height="9" rx="1"/><path d="M9 9h6"/>'),
  papan: svg('<rect x="2" y="5" width="20" height="9" rx="1"/><path d="M6 14v6M18 14v6"/><path d="M6 9.5h12"/>'),
  baju: svg('<path d="M20.4 6.6 16 4l-1.5 2h-5L8 4 3.6 6.6a1 1 0 0 0-.4 1.3l1.3 2.5a1 1 0 0 0 1.2.5L7 10.5V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9.5l1.3.4a1 1 0 0 0 1.2-.5l1.3-2.5a1 1 0 0 0-.4-1.3z"/><path d="m10 6 2 3 2-3"/>'),
  resit: svg('<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  ok: svg('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'),
  wa: svg('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>'),
  cari: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  troli: svg('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>'),
  edit: svg('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'),
  kalendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
};

// ===== Simpanan =====
const store = {
  get(k, d) { try { const v = localStorage.getItem('smp_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('smp_' + k, JSON.stringify(v)); } catch { /* abaikan */ } },
};

const state = {
  view: 'menu',
  kat: 'Semua',
  cari: '',
  troli: store.get('troli2', []),  // [{ key, id, saiz, qty, warna, artwork, ulang }]
  user: store.get('user', null),
  pesanan: store.get('pesanan2', []),
  design: store.get('design', []), // design tersimpan: [{ kod, id, saiz, warna, nama, masa }]
  pt: store.get('pt', { log: [], baucar: [] }), // log: [{uid, masa, pt, ket, baki?, tamat?}], baucar: [{uid, id, nama, kod, masa, status}]
};

const save = () => {
  store.set('troli2', state.troli);
  store.set('user', state.user);
  store.set('pesanan2', state.pesanan);
  store.set('pt', state.pt);
  store.set('design', state.design);
};

// ===== Utiliti =====
const $ = (s, el = document) => el.querySelector(s);
const RM = (n) => 'RM' + n.toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const RMu = (n) => { const r = +n.toFixed(4); return 'RM' + (Math.abs(r * 100 - Math.round(r * 100)) < 1e-9 ? r.toFixed(2) : r.toString()); };
const fmt = (n) => n.toLocaleString('ms-MY');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cariProduk = (id) => PRODUK.find((p) => p.id === id);
const cariSaiz = (p, sid) => p.saiz.find((s) => s.id === sid);
const toast = (msg) => {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
};
const swatch = (w) => `<i class="sw" style="background:${WARNA[w]}"></i>`;

// Terima "SMP-BN-0001", "smp bn 1", "BN0001" atau "bn-1" → "SMPBN0001"
const normKod = (k) => {
  const m = String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, '').match(/^(?:SMP)?(BN|PW)0*(\d{1,4})$/);
  return m ? `SMP${m[1]}${m[2].padStart(4, '0')}` : String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
};
function cariKod(kod) {
  const k = normKod(kod);
  const d = state.design.find((x) => normKod(x.kod) === k);
  if (d) return d;
  const c = Object.keys(CONTOH_KOD).find((x) => normKod(x) === k);
  return c ? { kod: c, ...CONTOH_KOD[c] } : null;
}
// Nombor berjalan seterusnya untuk produk ini (dalam app sebenar, server yang beri nombor)
function kodBaruArt(id) {
  const pre = id === 'pw' ? 'PW' : 'BN';
  const semua = [...Object.keys(CONTOH_KOD), ...state.design.map((d) => d.kod), ...state.pesanan.flatMap((o) => o.items.map((i) => i.kodArt || ''))];
  const max = Math.max(0, ...semua.map((k) => normKod(k).match(new RegExp(`^SMP${pre}(\\d{4})$`))).filter(Boolean).map((m) => Number(m[1])));
  return `SMP-${pre}-${String(max + 1).padStart(4, '0')}`;
}
const bakiBayar = (o) => Math.max(0, o.jumlah - o.deposit) + (o.cajUbah || 0); // bayaran penuh: baki hanya caj ubah tambahan

// Pernah order saiz ini? (untuk ulang cetak tanpa caj blok)
const pernahOrder = (id, sid) => state.pesanan.some((o) => o.items.some((i) => i.id === id && i.saiz === sid));

function hargaPakej(s, qty) {
  const pk = s.pakej.find(([q]) => q === qty) || s.pakej[0];
  const bs = s.biasa?.find(([q]) => q === qty);
  return { qty: pk[0], total: pk[1], seunit: pk[1] / pk[0], biasa: bs ? bs[1] : null };
}

function kiraBaris(l) {
  const p = cariProduk(l.id);
  const s = cariSaiz(p, l.saiz);
  const h = hargaPakej(s, l.qty);
  const blok = l.ulang ? 0 : p.blok;
  return { p, s, ...h, blok, cetak: true, jumlah: h.total + blok };
}

function kiraTroli() {
  const items = state.troli.filter((l) => cariProduk(l.id) && cariSaiz(cariProduk(l.id), l.saiz)).map((l) => ({ ...l, ...kiraBaris(l) }));
  const subtotal = items.reduce((s, x) => s + x.jumlah, 0);
  const blokTotal = items.reduce((s, x) => s + x.blok, 0);
  const tiadaArtwork = items.some((x) => !x.artwork && !x.kodArt);
  const semuaUlang = items.length > 0 && items.every((x) => x.kodArt);
  return { items, subtotal, blokTotal, tiadaArtwork, semuaUlang, bilangan: items.length };
}

const kadarPos = (zon, x) => zon[`${x.id}_${x.saiz}`] ?? zon[x.id];

function kiraJumlah(caraTerima) {
  const t = kiraTroli();
  let hantar = 0;
  const zon = KEDAI.pos[state.zon || 'semenanjung'];
  const karton = t.items.reduce((s, x) => s + Math.ceil(x.qty / KEDAI.helaiSeKarton), 0);
  if (caraTerima === 'hantar') hantar = t.items.reduce((s, x) => s + Math.ceil(x.qty / KEDAI.helaiSeKarton) * kadarPos(zon, x), 0);
  const jumlah = t.subtotal + hantar;
  const deposit = Math.round(jumlah * KEDAI.deposit * 100) / 100;
  return { ...t, hantar, karton, zon, jumlah, deposit, baki: jumlah - deposit };
}

const tambahBulan = (d, n) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
const tarikh = (d) => new Date(d).toLocaleDateString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric' });

// ===== SMP Points =====
const ptItems = (items) => (items || []).reduce((s, x) => s + Math.floor((x.qty || 0) / PT.sePcs) * (PT.kadar[`${x.id}_${x.saiz}`] ?? PT.kadar[x.id] ?? 0), 0);
const ptOrder = (o) => ptItems(o.items);
function statusPt() {
  const now = new Date();
  const sah = state.pt.log.filter((x) => x.baki > 0 && new Date(x.tamat) > now);
  const baki = sah.reduce((s, x) => s + x.baki, 0);
  const tamatAwal = sah.length ? sah.map((x) => x.tamat).sort()[0] : null;
  const tamatPt = tamatAwal ? sah.filter((x) => x.tamat === tamatAwal).reduce((s, x) => s + x.baki, 0) : 0;
  const menunggu = state.user ? state.pesanan.filter((o) => !o.bayarPenuh).reduce((s, o) => s + ptOrder(o), 0) : 0;
  const dari = tambahBulan(now, -PT.cabaran.bulan);
  const orderCabaran = state.pesanan.filter((o) => o.bayarPenuh && o.selesaiPada && new Date(o.selesaiPada) > dari).length;
  return { baki, tamatAwal, tamatPt, menunggu, orderCabaran: Math.min(orderCabaran, PT.cabaran.order) };
}
function tambahPt(pt, ket) {
  const masa = new Date();
  state.pt.log.push({ uid: 'P' + Date.now() + state.pt.log.length, masa: masa.toISOString(), pt, baki: pt, ket, tamat: tambahBulan(masa, PT.tempohBulan).toISOString() });
}
// Kredit pt selepas pesanan selesai: pt asas + bonus order pertama + bonus cabaran 3 order dalam 3 bulan.
function kreditPt(o) {
  if (!state.user) return 0;
  let jumlah = 0;
  const asas = ptOrder(o);
  if (asas) { tambahPt(asas, `Pesanan #${o.no}`); jumlah += asas; }
  if (!state.pt.log.some((x) => x.jenis === 'pertama')) { tambahPt(PT.bonusPertama, 'Bonus order pertama di app'); state.pt.log.at(-1).jenis = 'pertama'; jumlah += PT.bonusPertama; }
  const dari = tambahBulan(new Date(), -PT.cabaran.bulan);
  const sudah = state.pt.log.some((x) => x.jenis === 'cabaran' && new Date(x.masa) > dari);
  const n = state.pesanan.filter((x) => x.bayarPenuh && x.selesaiPada && new Date(x.selesaiPada) > dari).length;
  if (!sudah && n >= PT.cabaran.order) { tambahPt(PT.cabaran.bonus, `Cabaran ${PT.cabaran.order} order dalam ${PT.cabaran.bulan} bulan`); state.pt.log.at(-1).jenis = 'cabaran'; jumlah += PT.cabaran.bonus; }
  return jumlah;
}
// Tebus: tolak pt ikut yang paling awal luput dahulu (FIFO).
function tebusPt(g, zon) {
  const now = new Date();
  if (statusPt().baki < g.pt) return null;
  let perlu = g.pt;
  for (const x of state.pt.log.filter((y) => y.baki > 0 && new Date(y.tamat) > now).sort((a, b) => a.tamat.localeCompare(b.tamat))) {
    const ambil = Math.min(x.baki, perlu); x.baki -= ambil; perlu -= ambil; if (!perlu) break;
  }
  state.pt.log.push({ uid: 'T' + Date.now(), masa: now.toISOString(), pt: -g.pt, ket: `Tebus: ${g.nama}` });
  const b = { uid: 'B' + Date.now(), id: g.id, nama: g.nama, kod: 'SMPR-' + Math.random().toString(36).slice(2, 7).toUpperCase(), masa: now.toISOString(), status: 'Aktif' };
  if (g.fizikal && zon) { b.zon = PT.posTebus[zon].label; b.pos = (g.pos && g.pos[zon]) ?? PT.posTebus[zon].rm; }
  state.pt.baucar.push(b);
  return b;
}

function tambahBaris(l) {
  const key = [l.id, l.saiz, l.qty, l.warna, l.ulang ? 'u' : 'b', Date.now()].join('|');
  state.troli.push({ key, id: l.id, saiz: l.saiz, qty: l.qty, warna: l.warna, artwork: l.artwork || '', ulang: !!l.ulang || !!l.kodArt, kodArt: l.kodArt || '' });
  save(); kemaskiniHeader();
}

// Tukar ke pakej sebelah (kuantiti ikut pakej dalam helaian harga)
function ubahPakej(key, arah) {
  const l = state.troli.find((x) => x.key === key); if (!l) return;
  const s = cariSaiz(cariProduk(l.id), l.saiz);
  const i = s.pakej.findIndex(([q]) => q === l.qty) + arah;
  if (i < 0 || i >= s.pakej.length) return;
  l.qty = s.pakej[i][0];
  save(); render();
}

// ===== Header & navigasi =====
function kemaskiniHeader() {
  const { bilangan } = kiraTroli();
  const b = $('#cartBadge'); b.hidden = bilangan === 0; b.textContent = bilangan;
  $('#pointsTop').textContent = state.user ? `${fmt(statusPt().baki)} pt` : 'SMP Rewards';
  $('#greeting').textContent = state.user ? `Hai, ${state.user.syarikat || state.user.nama.split(' ')[0]}!` : 'F&B Packaging Supplier';
}

function pergi(view) {
  state.view = view;
  tutupMenuProduk();
  document.querySelectorAll('.tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.go === view || (view === 'checkout' && b.dataset.go === 'troli') || (['menu', 'produk'].includes(view) && 'menuProduk' in b.dataset)));
  render();
  window.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  // Menu Produk: tekan → senarai produk untuk dipilih dulu
  const mp = e.target.closest('[data-menu-produk]');
  if (mp) { bukaMenuProduk(); return; }
  if (!e.target.closest('#menuProduk')) tutupMenuProduk();
  const pp = e.target.closest('[data-produk]');
  if (pp) { state.produkId = pp.dataset.produk; pergi('produk'); return; }
  const pilih = e.target.closest('[data-pilih]');
  if (pilih) { state.kat = pilih.dataset.pilih; render(); document.getElementById('produk')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const sk = e.target.closest('[data-skrol]');
  if (sk) { e.preventDefault(); document.getElementById(sk.dataset.skrol)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (e.target.closest('#sheet') && !e.target.closest('[data-go],[data-tutup]')) return; // helaian urus klik sendiri
  const go = e.target.closest('[data-go]');
  if (go) { e.preventDefault(); if ($('#sheet').open) $('#sheet').close(); pergi(go.dataset.go); if (go.hasAttribute('data-ke-kod')) { document.getElementById('ulangH')?.scrollIntoView({ block: 'start' }); $('#kodIn')?.focus({ preventScroll: true }); } return; }
  const lihat = e.target.closest('[data-lihat]');
  if (lihat) { bukaProduk(lihat.dataset.lihat, lihat.dataset.saiz); return; }
  const kurang = e.target.closest('[data-minus]');
  if (kurang) { ubahPakej(kurang.dataset.minus, -1); return; }
  const lebih = e.target.closest('[data-plus]');
  if (lebih) { ubahPakej(lebih.dataset.plus, 1); return; }
  const buang = e.target.closest('[data-buang]');
  if (buang) { state.troli = state.troli.filter((l) => l.key !== buang.dataset.buang); save(); kemaskiniHeader(); render(); return; }
  const kat = e.target.closest('[data-kat]');
  if (kat) { state.kat = kat.dataset.kat; render(); return; }
  const ka = e.target.closest('[data-kodart]');
  if (ka) { bukaKod(ka.dataset.kodart); return; }
  const pesan = e.target.closest('[data-pesanan]');
  if (pesan) { bukaPesanan(pesan.dataset.pesanan); return; }
  const tb = e.target.closest('[data-tebus]');
  if (tb) { bukaTebus(tb.dataset.tebus); return; }
  if (e.target.closest('[data-qr]')) { bukaQR(); return; }
  if (e.target.closest('[data-tutup]')) { $('#sheet').close(); return; }
  if (e.target.closest('[data-keluar]')) {
    state.user = null; state.pt = { log: [], baucar: [] }; state.design = [];
    save(); kemaskiniHeader(); render(); toast('Anda telah log keluar');
  }
});

// ===== Paparan =====
const LANGKAH = `
  <ol class="steps">
    <li><b>1</b>Pilih saiz, kuantiti &amp; warna cetakan</li>
    <li><b>2</b>Hantar pesanan &amp; bayar penuh</li>
    <li><b>3</b>WhatsApp team sales untuk design</li>
    <li><b>4</b>Team sales muat naik design PDF, anda semak &amp; sahkan (3 kali ubah)</li>
    <li><b>5</b>Produksi &amp; barang dihantar</li>
  </ol>`;

const VIEWS = {
  menu() {
    const senarai = PRODUK.filter((p) =>
      (state.kat === 'Semua' || p.kat === state.kat) &&
      (p.nama + ' ' + p.desc + ' ' + p.saiz.map((s) => s.sesuai).join(' ')).toLowerCase().includes(state.cari.toLowerCase()));
    return `
      <section class="heroX">
        <img class="heroBg" src="img/foto-cetakan.jpg" alt="">
        <div class="heroIn">
          <img class="heroLogo" src="img/logo.png" alt="SMP F&amp;B Packaging Supplier" width="512" height="512">
          <p class="heroEyebrow">Pembungkusan terbesar Timur Malaysia</p>
          <h1 class="heroH">Bungkusan bercetak <span>logo kedai anda</span></h1>
          <ul class="ticks"><li>Harga direct kilang</li><li>Harga rendah</li><li>Mesra pelanggan</li></ul>
          <a class="btn cta" href="#pilihProduk" data-skrol="pilihProduk">Tempah sekarang</a>
          <a class="heroLink" href="#ulangH" data-skrol="ulangH">Pelanggan tetap? Ulang order guna kod ›</a>
        </div>
        <ul class="heroStats"><li><b>2022</b>sejak</li><li><b>1,000+</b>pelanggan setia</li><li><b>1,000</b>helai minimum</li></ul>
      </section>

      <section id="pilihProduk" aria-labelledby="pilihH">
        <h2 id="pilihH" class="secH">Pilih produk</h2>
        <div class="tiles">
          ${PRODUK.map((p) => {
            const mn = Math.min(...p.saiz.map((x) => x.pakej[0][1] / x.pakej[0][0]));
            return `<button class="tile" data-produk="${p.id}">
              <img src="${p.img}" alt="" loading="lazy">
              <span class="tileName">${p.nama}</span>
              <span class="tileSub">${p.saiz.length} saiz · dari <strong>${RMu(mn)}</strong>/helai</span>
              <span class="tileGo">Pilih saiz ›</span>
            </button>`;
          }).join('')}
        </div>
      </section>

      <section class="repeatCard" aria-labelledby="ulangH">
        <h2 id="ulangH">${IK.ulang} Ulang order guna kod artwork</h2>
        <p class="small muted">Tiada caj blok. Contoh kod: SMP-BN-0001</p>
        <form id="formKod" class="kodRow" novalidate>
          <input id="kodIn" name="kod" placeholder="SMP-BN-0001" autocapitalize="characters" autocomplete="off" aria-label="Kod artwork">
          <button class="btn" type="submit">Cari</button>
        </form>
        ${state.user && state.design.length ? `<div class="chips">${state.design.map((d) => `<button class="chip" data-kodart="${esc(d.kod)}">${esc(d.kod)}</button>`).join('')}</div>` : ''}
      </section>
      ${state.user ? kadPt(true) : ''}

      <div class="promos">
        <button class="promo pApron" data-go="${state.user ? 'ganjaran' : 'akaun'}">
          <span class="pTag">Loyalty Rewards</span>
          <span class="pH">Apron <em>percuma</em> dengan logo anda</span>
          <span class="pSub">150 pt dengan SMP Points</span>
          <img src="img/apron.jpg" alt="" loading="lazy">
        </button>
        <button class="promo pWrap" data-lihat="pw" data-saiz="12x12">
          <span class="pTag">Promo</span>
          <span class="pH">Paper Wrap 12×12 <em>jimat 28%</em></span>
          <span class="pSub"><s>RM320</s> RM230 / 1,000 helai</span>
          <img src="img/produk/pw-12x12.jpg" alt="" loading="lazy">
        </button>
      </div>

      <h2 class="secH">Cara order</h2>
      <ol class="langkah4">
        <li><b>1</b><span>Pilih saiz &amp; kuantiti</span></li>
        <li><b>2</b><span>Bayar penuh</span></li>
        <li><b>3</b><span>Sahkan design dari team sales</span></li>
        <li><b>4</b><span>Produksi &amp; terima barang</span></li>
      </ol>

      <h2 id="produk" class="secH">Semua saiz &amp; harga</h2>
      <p class="muted small" style="margin-top:-6px">Cetak logo 1 warna · PE laminate kalis minyak · minimum 1,000 helai</p>
      <div class="chips" role="tablist">
        ${KATEGORI.map((k) => `<button class="chip ${k === state.kat ? 'active' : ''}" data-kat="${k}" role="tab" aria-selected="${k === state.kat}">${k}</button>`).join('')}
      </div>
      ${senarai.length ? senarai.map(blokProduk).join('') : `<div class="empty"><div class="big">${IK.cari}</div>Tiada produk dijumpai.</div>`}
      <section aria-labelledby="ulasanH">
        <h2 id="ulasanH" class="secH">Kata pelanggan</h2>
        <p class="ph small">CONTOH SAHAJA: ganti dengan ulasan sebenar pelanggan setia (dengan izin mereka).</p>
        <div class="ulasan">
          ${ULASAN.map((u) => `<figure><div class="bintang" aria-label="${u.bintang} bintang">${'★'.repeat(u.bintang)}${'☆'.repeat(5 - u.bintang)}</div>
            <blockquote>${u.teks}</blockquote><figcaption><strong>${u.nama}</strong> · ${u.tempat}</figcaption></figure>`).join('')}
        </div>
      </section>
      <section aria-labelledby="sampelH" class="sampelCard">
        <h2 id="sampelH">Nak rasa kualiti dulu?</h2>
        <p class="small">Minta sampel kosong (tanpa cetak) Bungkusan Nasi atau Paper Wrap. Anda bayar pos sahaja.</p>
        <a class="btn ghost block waLink" href="https://wa.me/${KEDAI.whatsappSales}?text=${encodeURIComponent('Salam SMP, saya nak minta sampel kosong Bungkusan Nasi / Paper Wrap. Saya sanggup bayar pos.')}" target="_blank" rel="noopener">Minta sampel (WhatsApp)</a>
        <p class="ph small">CADANGAN: belum disahkan boss.</p>
      </section>
      <section aria-labelledby="faqH">
        <h2 id="faqH" class="secH">Soalan lazim</h2>
        <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><div class="small">${a}</div></details>`).join('')}</div>
      </section>
      ${kaki()}
    `;
  },

  // Halaman khas satu produk (bila pelanggan tekan jubin produk di Home)
  produk() {
    const p = cariProduk(state.produkId) || PRODUK[0];
    const lain = PRODUK.filter((x) => x.id !== p.id);
    const tempoh = [...new Set(p.saiz.map((x) => x.tempoh))].join(' / ');
    const moq = Math.min(...p.saiz.map((x) => x.pakej[0][0]));
    const mn = Math.min(...p.saiz.map((x) => x.pakej[0][1] / x.pakej[0][0]));
    return `
      <button class="backBtn" data-go="menu">‹ Kembali ke Home</button>
      <section class="pHero">
        <img src="${p.img}" alt="${p.nama} bercetak logo">
        <div class="pHeroIn">
          ${p.tag ? `<span class="pTag">${p.tag}</span>` : ''}
          <h1>${p.nama}</h1>
          <p>${p.desc}</p>
          <p class="pHarga">dari <strong>${RMu(mn)}</strong>/helai</p>
        </div>
      </section>
      <ul class="fakta">
        <li><b>${fmt(moq)}</b>helai minimum</li>
        <li><b>${RM(p.blok)}</b>caj blok sekali</li>
        <li><b>${tempoh}</b>siap</li>
        <li><b>1 warna</b>cetak logo</li>
      </ul>
      ${p.id === 'bn' ? `<button class="apronNote small rwLink" data-go="ganjaran">${IK.gift} Setiap 1,000 pcs saiz A, B &amp; C = <strong>${PT.kadar.bn} pt</strong>. 150 pt = apron percuma ›</button>` : ''}
      <h2 class="secH">Pilih saiz</h2>
      ${senaraiSaiz(p)}
      <p class="small muted">${IK.ulang} Dah pernah cetak? <a href="#" data-go="menu">Ulang order guna kod artwork</a>, tiada caj blok.</p>
      <h2 class="secH">Cara order</h2>
      <ol class="langkah4">
        <li><b>1</b><span>Pilih saiz &amp; kuantiti</span></li>
        <li><b>2</b><span>Bayar penuh</span></li>
        <li><b>3</b><span>Sahkan design dari team sales</span></li>
        <li><b>4</b><span>Produksi &amp; terima barang</span></li>
      </ol>
      <h2 class="secH">Produk lain</h2>
      <div class="tiles">${lain.map((x) => `<button class="tile" data-produk="${x.id}"><img src="${x.img}" alt="" loading="lazy"><span class="tileName">${x.nama}</span><span class="tileGo">Lihat ›</span></button>`).join('')}</div>
    `;
  },

  troli() {
    const t = kiraTroli();
    if (!t.items.length) {
      return `<div class="empty"><div class="big">${IK.troli}</div><p>Troli anda masih kosong.</p>
        <button class="btn" data-go="menu">Lihat produk</button></div>`;
    }
    return `
      <h1>Troli saya</h1>
      <div class="list" style="margin-top:12px">
        ${t.items.map((x) => {
          const i = x.s.pakej.findIndex(([q]) => q === x.qty);
          return `
          <div class="line col">
            <div class="top">
              <div class="emo"><img class="thumb" src="${x.s.img}" alt=""></div>
              <div class="info">
                <div class="name">${x.p.nama} · ${x.s.label}</div>
                <div class="muted small">${x.s.ukuran} · ${RMu(x.seunit)}/${x.p.unit}</div>
                <div class="small">${swatch(x.warna)} Cetak ${esc(x.warna)} · ${x.kodArt ? `${IK.ulang} Kod artwork <strong>${esc(x.kodArt)}</strong>` : IK.design + ' Design baru: dibuat oleh team sales selepas order'}</div>
              </div>
              <button class="x" data-buang="${x.key}" aria-label="Buang">✕</button>
            </div>
            <div class="top">
              <div class="qty">
                <button data-minus="${x.key}" aria-label="Pakej lebih kecil" ${i === 0 ? 'disabled' : ''}>−</button>
                <span>${fmt(x.qty)}</span>
                <button data-plus="${x.key}" aria-label="Pakej lebih besar" ${i === x.s.pakej.length - 1 ? 'disabled' : ''}>+</button>
              </div>
              <span class="price">${RM(x.total)}</span>
            </div>
            <div class="r small muted"><span>${x.ulang ? 'Ulang cetak: tiada caj blok' + (x.kodArt ? ', tiada mockup' : '') : `Caj blok (sekali sahaja): ${RM(x.blok)}`}</span></div>
            ${nudgePakej(x)}
          </div>`;
        }).join('')}
      </div>
      <div class="summary">
        <div class="r"><span>Jumlah kecil</span><span>${RM(t.subtotal)}</span></div>
        ${t.blokTotal ? `<div class="r small muted"><span>Termasuk caj blok</span><span>${RM(t.blokTotal)}</span></div>` : ''}
        <div class="r muted small"><span>Kos pos dikira di checkout</span></div>
      </div>
      ${ptItems(t.items) ? `<p class="apronNote small">${IK.gift} Order ini dapat <strong>${fmt(ptItems(t.items))} pt</strong>${state.user ? '' : ' (daftar akaun untuk kumpul)'}. Pt masuk selepas pesanan selesai.</p>` : ''}
      <button class="btn block" data-go="checkout">Teruskan ke checkout</button>
    `;
  },

  checkout() {
    const { items } = kiraTroli();
    if (!items.length) return VIEWS.troli();
    const u = state.user || {};
    const cara = state.caraTerima || 'hantar';
    const k = kiraJumlah(cara);
    return `
      <h1>Checkout</h1>
      ${state.user ? '' : `<p class="assume">Anda belum log masuk. Boleh order sebagai tetamu, tetapi SMP Points tidak dikumpul. <a href="#" data-go="akaun">Daftar akaun bisnes</a></p>`}
      <form id="formCheckout" novalidate>
        <label>Nama bisnes / kedai<input name="syarikat" required autocomplete="organization" value="${esc(u.syarikat)}"></label>
        <label>Nama untuk dihubungi<input name="nama" required autocomplete="name" value="${esc(u.nama)}"></label>
        <label>No. telefon (WhatsApp)<input name="telefon" required type="tel" inputmode="tel" autocomplete="tel" placeholder="01X-XXXXXXX" value="${esc(u.telefon)}"></label>

        <fieldset>
          <legend>Cara terima</legend>
          <label class="opt"><input type="radio" name="cara" value="hantar" ${cara === 'hantar' ? 'checked' : ''}>
            <span>Penghantaran (pos)<small>Semenanjung RM15 / karton, Sabah &amp; Sarawak RM40 / karton (1 karton = 1,000 helai)</small></span></label>
          <label class="opt"><input type="radio" name="cara" value="ambil" ${cara === 'ambil' ? 'checked' : ''}>
            <span>Ambil sendiri di SMP<small>Percuma</small></span></label>
        </fieldset>

        ${cara === 'hantar' ? `<fieldset><legend>Kawasan</legend>${Object.entries(KEDAI.pos).map(([z, v]) => `<label class="opt"><input type="radio" name="zon" value="${z}" ${(state.zon || 'semenanjung') === z ? 'checked' : ''}><span>${v.label}<small>Bungkusan Nasi RM${v.bn} · Paper Wrap RM${v.pw} / karton</small></span></label>`).join('')}</fieldset>` : ''}
        ${cara === 'hantar' ? `<label>Alamat penghantaran<textarea name="alamat" rows="3" required autocomplete="street-address">${esc(u.alamat)}</textarea></label>` : ''}

        ${k.semuaUlang ? '' : `<p class="apronNote small">${IK.design} <strong>Design baru:</strong> design hanya dimulakan selepas bayaran penuh diterima. Selepas bayar, WhatsApp team sales SMP. Bila siap, design PDF muncul dalam halaman pesanan untuk anda semak.</p>`}
        <p class="syarat small"><strong>Syarat bayaran:</strong> ${SYARAT_DEPOSIT}</p>

        <fieldset>
          <legend>Bayaran</legend>
          <label class="opt"><input type="radio" name="bayar" value="bank" checked>
            <span>Pindahan bank<small>Bayaran penuh sejurus selepas pesanan</small></span></label>
          <label class="opt"><input type="radio" name="bayar" value="online" disabled>
            <span>FPX / kad / e-wallet<small>Belum disambung dalam prototaip</small></span></label>
        </fieldset>

        <label>Nota (pilihan)<input name="nota" placeholder="Cth: logo di tengah, ulang corak penuh"></label>

        <div class="summary">
          ${k.items.map((x) => `<div class="r small"><span>${fmt(x.qty)} × ${x.p.nama} ${x.s.label}</span><span>${RM(x.total)}</span></div>
            ${x.blok ? `<div class="r small muted"><span>&nbsp;&nbsp;+ caj blok</span><span>${RM(x.blok)}</span></div>` : ''}`).join('')}
          <div class="r"><span>Jumlah kecil</span><span>${RM(k.subtotal)}</span></div>
          ${cara === 'hantar' ? `<div class="r"><span>Pos ${k.zon.label} · ${k.karton} karton</span><span>${RM(k.hantar)}</span></div>` : ''}
          <div class="r total"><span>Jumlah</span><span>${RM(k.jumlah)}</span></div>
          <div class="r depo"><span>Bayar penuh dahulu</span><span>${RM(k.deposit)}</span></div>
          <div class="r small muted"><span>${IK.gift} SMP Points${state.user ? '' : ' (perlu akaun)'}</span><span>+${fmt(ptItems(k.items))} pt</span></div>
        </div>
        <button class="btn block" type="submit">Hantar pesanan · ${RM(k.jumlah)}</button>
        <p class="muted small center">Selepas hantar pesanan, anda akan diminta buat bayaran penuh.</p>
      </form>
    `;
  },

  ganjaran() {
    const u = state.user;
    const sp = u ? statusPt() : { baki: 0 };
    const aktif = u ? state.pt.baucar.filter((b) => b.status === 'Aktif') : [];
    return `
      ${rewardsAtas()}
      <div class="ptBanner"><img src="img/apron.jpg" alt="Apron merah, hitam dan biru dengan logo anda"><div><strong>${PT.katalog.find((g) => g.id === 'apron').pt} pt = 1 apron percuma</strong><span>Logo anda, pilih merah, hitam atau biru</span></div></div>
      ${u ? kadPt(false) : `<div class="ptIntro">
        <h3 class="ptIntroH">Order, kumpul pt, tebus hadiah.</h3>
        <ul class="ptFakta">
          <li><b>${PT.kadar.bn} pt</b><span>setiap 1,000 pcs Bungkusan Nasi saiz A, B &amp; C</span></li>
          <li><b>${PT.kadar.bn_D} pt</b><span>setiap 1,000 pcs saiz D atau Paper Wrap</span></li>
          <li><b>${PT.katalog.find((g) => g.id === 'apron').pt} pt</b><span>= 1 apron percuma dengan logo anda</span></li>
        </ul>
        <p class="small muted">Hadiah lain: diskaun, bunting, baju uniform, caj blok percuma, Wind Flag dan signboard.</p>
        <button class="btn" data-go="akaun">Daftar akaun untuk mula kumpul</button></div>`}
      ${u ? `<div class="cabaran">
        <div class="small"><strong>Cabaran: ${PT.cabaran.order} order dalam ${PT.cabaran.bulan} bulan</strong> · bonus +${fmt(PT.cabaran.bonus)} pt</div>
        <div class="dots3">${Array.from({ length: PT.cabaran.order }, (_, i) => `<i class="${i < sp.orderCabaran ? 'on' : ''}">${i < sp.orderCabaran ? '✓' : i + 1}</i>`).join('')}</div>
      </div>` : ''}
      <h2>Tebus pt</h2>
      <div class="rgrid">${PT.katalog.map((g) => {
        const cukup = u && sp.baki >= g.pt;
        return `<div class="rcard ${cukup ? '' : 'locked'}">
          <div class="rimg">${g.img ? `<img src="${g.img}" alt="" loading="lazy">` : (IK[g.ikon] || IK.gift)}${g.lencana ? `<span class="lencana">${g.lencana}</span>` : ''}</div>
          <div class="rname">${g.nama}</div>
          <div class="muted small">${g.ket}</div>
          <div class="rcost">${fmt(g.pt)} pt</div>
          ${u ? (cukup ? `<button class="btn" data-tebus="${g.id}">Tebus</button>` : `<button class="btn ghost" disabled>${fmt(g.pt - sp.baki)} pt lagi</button>`) : ''}
        </div>`; }).join('')}</div>
      ${aktif.length ? `<h2>Baucar aktif</h2><div class="list">${aktif.map((b) => `
        <div class="ticket"><div class="demo">${IK.gift}</div><div class="info"><strong>${esc(b.nama)}</strong><div class="muted small">Kod <span class="kod">${esc(b.kod)}</span> · ${b.pos ? `pos ${RM(b.pos)} (${esc(b.zon)}) dibayar, akan dihantar` : b.id === 'signboard' ? 'team SMP akan hubungi anda untuk penghantaran' : 'beritahu sales semasa order seterusnya'}</div></div></div>`).join('')}</div>` : ''}
      ${u ? `<h2>Sejarah pt</h2>${state.pt.log.length ? `<div class="list">${[...state.pt.log].reverse().map((x) => `
        <div class="line"><div class="info"><div class="name small">${esc(x.ket)}</div><div class="muted small">${tarikh(x.masa)}${x.tamat ? ' · luput ' + tarikh(x.tamat) : ''}</div></div>
        <strong class="${x.pt > 0 ? 'plus' : 'minus'}">${x.pt > 0 ? '+' : ''}${fmt(x.pt)}</strong></div>`).join('')}</div>` : `<p class="muted">Belum ada pt. Pt masuk selepas pesanan selesai.</p>`}` : ''}
      ${SYARAT_PT}`;
  },

  akaun() {
    const u = state.user;
    if (!u) {
      return `
        <h1>Akaun bisnes</h1>
        <p class="muted">Daftar untuk simpan alamat, lihat sejarah pesanan, ulang cetak tanpa caj blok dan kumpul SMP Points.</p>
        <p class="assume">Prototaip: tiada OTP / kata laluan. Data disimpan dalam telefon ini sahaja.</p>
        ${state.pesanan.length ? `<h2>Pesanan anda</h2><div class="list">${state.pesanan.map(barisPesanan).join('')}</div><h2>Daftar akaun</h2>` : ''}
        <form id="formDaftar" novalidate>
          <label>Nama bisnes / kedai<input name="syarikat" required autocomplete="organization" placeholder="Cth: Nasi Lemak Mak Long"></label>
          <label>Nama anda<input name="nama" required autocomplete="name"></label>
          <label>No. telefon (WhatsApp)<input name="telefon" required type="tel" inputmode="tel" autocomplete="tel" placeholder="01X-XXXXXXX"></label>
          <label>E-mel (pilihan)<input name="emel" type="email" autocomplete="email"></label>
          <button class="btn block" type="submit">Daftar akaun</button>
        </form>`;
    }
    return `
      <h1>${esc(u.syarikat)}</h1>
      <p class="muted">${esc(u.nama)} · ${esc(u.telefon)}${u.emel ? ' · ' + esc(u.emel) : ''}</p>
      ${kadAhli(u)}
      <div class="kreditAkaun"><div><strong>Kredit akaun</strong><small>Dari pesanan yang dibatalkan. Boleh guna untuk order produk lain.</small></div><b>${RM(u.kredit || 0)}</b></div>
      <h2>Design saya</h2>
      ${state.design.length ? `<div class="list">${state.design.map((d) => { const p = cariProduk(d.id); const s = p && cariSaiz(p, d.saiz); return `
        <div class="line"><div class="emo">${s ? `<img class="thumb" src="${s.img}" alt="">` : IK.resit}</div>
          <div class="info"><div class="name small">Kod ${esc(d.kod)}</div><div class="muted small">${p ? p.nama : ''} ${s ? s.label : ''} · ${swatch(d.warna)} ${esc(d.warna)}</div></div>
          <button class="btn" data-kodart="${esc(d.kod)}">Ulang</button></div>`; }).join('')}</div>`
        : `<p class="muted small">Kod artwork akan muncul di sini selepas order pertama selesai. Pelanggan sedia ada: SMP akan masukkan kod anda.</p>`}
      <h2>Sejarah pesanan</h2>
      ${state.pesanan.length ? `<div class="list">${state.pesanan.map(barisPesanan).join('')}</div>` : `<p class="muted">Belum ada pesanan.</p>`}
      <h2>Tetapan</h2>
      <form id="formProfil">
        <label>Alamat tersimpan<textarea name="alamat" rows="3">${esc(u.alamat)}</textarea></label>
        <button class="btn ghost" type="submit">Simpan alamat</button>
      </form>
      <p><button class="btn ghost block" data-keluar>Log keluar</button></p>
    `;
  },

  berjaya() {
    const o = state.pesanan[0];
    const perluDesign = o.items.some((i) => !i.kodArt);
    return `
      <div class="empty">
        <div class="big">${IK.ok}</div>
        <h1>Pesanan diterima!</h1>
        <p>No. pesanan <strong>#${o.no}</strong></p>
      </div>
      <section class="waCard">
        <h2>Langkah seterusnya: buat bayaran penuh</h2>
        <p class="small">${perluDesign
          ? 'Design hanya dimulakan selepas bayaran diterima. Selepas bayar, butang WhatsApp team sales akan muncul untuk anda bincang design.'
          : 'Design anda dah ada. Produksi bermula selepas bayaran diterima.'}</p>
        <button class="btn block" data-pesanan="${o.no}">Bayar ${RM(o.deposit)}</button>
        <p class="syarat small">${SYARAT_DEPOSIT}</p>
      </section>
      <div class="summary">
        ${o.items.map((i) => `<div class="r small"><span>${fmt(i.qty)} × ${esc(i.nama)} ${esc(i.saizLabel)}${i.kodArt ? ' · kod ' + esc(i.kodArt) : ''}</span><span>${RM(i.jumlah)}</span></div>`).join('')}
        <div class="r"><span>Jumlah</span><span>${RM(o.jumlah)}</span></div>
        <div class="r depo"><span>Bayar penuh dahulu</span><span>${RM(o.deposit)}</span></div>
      </div>
      ${state.user && ptOrder(o) ? `<p class="apronNote small">${IK.gift} ${fmt(ptOrder(o))} pt akan masuk ke akaun selepas pesanan selesai.</p>` : ''}
      ${perluDesign ? `<p class="small muted">Selepas design diluluskan, anda akan dapat <strong>kod artwork</strong>. Guna kod itu untuk ulang order lain kali tanpa caj blok.</p>` : ''}
      <h2>Apa seterusnya</h2>
      ${LANGKAH}
      <p><button class="btn ghost block" data-go="menu">Kembali ke Produk</button></p>`;
  },
};

// Ulasan: CONTOH SAHAJA sehingga SMP beri ulasan sebenar (dengan izin pelanggan).
const ULASAN = [
  { nama: '[Contoh] Kedai Nasi Kerabu', tempat: 'Kota Bharu', bintang: 5, teks: 'Cetakan logo cantik, minyak tak tembus. Ulang order guna kod, senang sangat.' },
  { nama: '[Contoh] Burger Bakar', tempat: 'Kuala Terengganu', bintang: 5, teks: 'MOQ 1,000 helai ngam untuk gerai kecil macam saya. Sampai dalam seminggu.' },
  { nama: '[Contoh] Nasi Lemak Pagi', tempat: 'Kuantan', bintang: 4, teks: 'Team sales bantu buat design dari logo lama. Dah dapat apron percuma pertama!' },
];

// Soalan lazim (jawapan ikut polisi boss)
const FAQ = [
  ['Berapa minimum order?', 'Minimum 1,000 helai bagi setiap saiz (Paper Wrap 7×7: 2,000 helai).'],
  ['Apa itu caj blok?', 'Caj sekali untuk buat blok cetakan logo anda: Bungkusan Nasi RM100, Paper Wrap RM80. Ulang order dengan kod artwork tiada caj blok lagi.'],
  ['Berapa lama siap?', 'Paper Wrap 3–14 hari, Bungkusan Nasi Saiz D 3–10 hari, Saiz A–C 5–18 hari, dikira selepas design disahkan. Tarikh anggaran dipaparkan dalam pesanan anda.'],
  ['Kenapa perlu bayar penuh dahulu?', 'Team sales mula design selepas bayaran penuh diterima. Bayaran tidak dipulangkan dalam bentuk tunai jika pesanan dibatalkan atau design ditolak, tetapi jumlahnya kekal sebagai <strong>kredit akaun</strong> untuk order produk lain.'],
  ['Boleh ubah design?', `Boleh. ${KEDAI.hadUbah} kali ubah percuma, seterusnya RM${KEDAI.cajUbah} setiap kali.`],
  ['Logo saya macam mana nak hantar?', 'Hantar PNG atau PDF beresolusi tinggi melalui WhatsApp selepas bayaran. Cetakan 1 warna, jadi logo yang ringkas dan tebal paling cantik. Elak gambar foto, gradient dan tulisan terlalu halus.'],
  ['Berapa kos pos?', `Semenanjung RM${KEDAI.pos.semenanjung.bn} (Bungkusan Nasi) atau RM${KEDAI.pos.semenanjung.pw} (Paper Wrap) sekarton; Sabah & Sarawak RM${KEDAI.pos.sabahSarawak.bn} / RM${KEDAI.pos.sabahSarawak.pw}. 1 karton = 1,000 helai.`],
  ['Cara bayar?', 'Pindahan bank, bayaran penuh semasa order. FPX dan kad kredit/debit akan datang.'],
  ['Macam mana nak ulang order?', 'Masukkan kod artwork anda (contoh SMP-BN-0001) di halaman utama, pilih kuantiti, siap. Tiada caj blok.'],
];

// Anggaran tarikh siap: dari masa design disahkan (atau bayaran untuk ulang order) + tempoh paling lama dalam pesanan
function anggaranSiap(o) {
  const mula = o.disahkan?.masa || o.deposit_dibayar; if (!mula) return '';
  let min = 0, max = 0;
  o.items.forEach((i) => { const sz = cariProduk(i.id)?.saiz.find((x) => x.id === i.saiz); const m = sz?.tempoh.match(/(\d+)\D+(\d+)/); if (m) { min = Math.max(min, +m[1]); max = Math.max(max, +m[2]); } });
  if (!max) return '';
  const t = (n) => { const d = new Date(mula); d.setDate(d.getDate() + n); return d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'short' }); };
  return `${t(min)} – ${t(max)}`;
}

function bukaMenuProduk() {
  const m = $('#menuProduk'); if (!m) return;
  if (!m.hidden) { tutupMenuProduk(); return; }
  m.innerHTML = `<div class="mpIn mpTeks" role="menu">
      ${PRODUK.map((p) => `<button role="menuitem" class="mpLink ${state.view === 'produk' && state.produkId === p.id ? 'on' : ''}" data-produk="${p.id}">${p.nama}</button>`).join('')}
      <button role="menuitem" class="mpLink" data-go="menu" data-ke-kod>Ulang order guna kod</button>
    </div>`;
  m.hidden = false;
  document.querySelector('[data-menu-produk]')?.setAttribute('aria-expanded', 'true');
}
function tutupMenuProduk() {
  const m = $('#menuProduk'); if (m && !m.hidden) { m.hidden = true; document.querySelector('[data-menu-produk]')?.setAttribute('aria-expanded', 'false'); }
}

// Kepala halaman Rewards (SMP Points sahaja)
function rewardsAtas() {
  return `<section class="rwHero">
      <span class="pTag">SMP PACKS</span>
      <h1>Rewards</h1>
      <p>Ganjaran untuk pelanggan setia SMP. Setiap order yang layak dikira selepas pesanan selesai.</p>
    </section>`;
}

// Kaki laman ala laman web syarikat. [PLACEHOLDER] = belum diberi boss.
function kaki() {
  const no = KEDAI.whatsappSales.replace(/^60/, '0').replace(/^(\d{3})(\d+)/, '$1-$2');
  return `<footer class="kaki">
    <div class="kBrand"><img src="img/logo.png" alt="" width="56" height="56"><div><strong>SMP PACKS</strong><span>F&amp;B Packaging Supplier</span></div></div>
    <div class="kGrid">
      <div><h3>Hubungi</h3>
        <p>WhatsApp design &amp; order: <span class="sel">${no}</span></p>
        <p>Khidmat pelanggan: <span class="sel">011-6461 8805</span></p>
        <p>Alamat: Lot 1131, Kg Panji, Pengkalan Chepa, 16100 Kota Bharu, Kelantan</p>
        <p>Waktu operasi: Sabtu – Khamis, 9.00 pagi – 6.00 petang (Jumaat cuti)</p>
        <p>Laman: smppacks.com</p></div>
      <div><h3>Polisi pesanan</h3>
        <p>Bayaran penuh dahulu. Jika batal, tiada wang tunai dipulangkan; jumlahnya jadi kredit akaun untuk produk lain.</p>
        <p>${KEDAI.hadUbah} kali ubah design percuma, seterusnya RM${KEDAI.cajUbah} setiap kali.</p>
        <p>Caj ubah tambahan dibayar sebelum penghantaran.</p></div>
      <div><h3>Kaedah bayaran</h3>
        <p>Pindahan bank (aktif)</p>
        <p class="muted">FPX &amp; kad kredit/debit: akan datang</p></div>
      <div><h3>Penghantaran</h3>
        <p>Semenanjung: Bungkusan Nasi RM${KEDAI.pos.semenanjung.bn}, Paper Wrap RM${KEDAI.pos.semenanjung.pw} / karton</p>
        <p>Sabah &amp; Sarawak: Bungkusan Nasi RM${KEDAI.pos.sabahSarawak.bn}, Paper Wrap RM${KEDAI.pos.sabahSarawak.pw} / karton</p>
        <p class="muted">1 karton = 1,000 helai</p></div>
    </div>
    <p class="kCopy">SMP PACKS ialah jenama SMP PRINTING &amp; ADVERTISING (202203276105 / JM0972022-P), berdaftar dengan SSM sejak 2022.<br>© ${new Date().getFullYear()} SMP PRINTING &amp; ADVERTISING. Hak cipta terpelihara.</p>
  </footer>`;
}

// Banner bergilir: tukar setiap 5 saat, berhenti bila disentuh atau jika pengguna minta kurang animasi.
let _karusel;
function pasangKarusel() {
  clearInterval(_karusel);
  const el = document.getElementById('slides'); if (!el) return;
  const dots = [...document.querySelectorAll('.karusel .dots button')];
  const semasa = () => Math.round(el.scrollLeft / el.clientWidth);
  const tanda = () => dots.forEach((d, i) => d.setAttribute('aria-selected', i === semasa()));
  const ke = (i) => el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  el.addEventListener('scroll', () => { clearTimeout(el._t); el._t = setTimeout(tanda, 80); }, { passive: true });
  dots.forEach((d) => d.addEventListener('click', () => { clearInterval(_karusel); ke(Number(d.dataset.slide)); }));
  ['pointerdown', 'touchstart', 'focusin'].forEach((ev) => el.addEventListener(ev, () => clearInterval(_karusel), { passive: true }));
  tanda();
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  _karusel = setInterval(() => { if (!document.getElementById('slides')) return clearInterval(_karusel); ke((semasa() + 1) % dots.length); }, 5000);
}

// Mesej WhatsApp siap diisi: no. pesanan, produk, saiz, kuantiti
function mesejWA(o, perluDesign) {
  const baris = o.items.map((i) => `- ${i.nama} ${i.saizLabel}, ${fmt(i.qty)} helai, cetak ${i.warna}${i.kodArt ? ` (kod ${i.kodArt})` : ' (design baru)'}`).join('\n');
  return `Salam SMP, saya ${o.nama} dari ${o.syarikat}.\nNo. pesanan: #${o.no}\n${baris}\nJumlah: ${RM(o.jumlah)}\n${perluDesign ? 'Saya belum ada design. Boleh bantu buatkan design untuk cetakan?' : 'Mohon sahkan pesanan ini.'}`;
}

function nudgePakej(x) {
  const i = x.s.pakej.findIndex(([q]) => q === x.qty);
  const n = x.s.pakej[i + 1];
  if (!n || n[1] / n[0] >= x.seunit - 1e-9) return '';
  return `<p class="nudge small">Pakej ${fmt(n[0])} ${x.p.unit}: ${RMu(n[1] / n[0])}/${x.p.unit}</p>`;
}

// Kad produk: senarai saiz terus nampak supaya pelanggan pilih ikut jenis makanan
function blokProduk(p) {
  return `
    <article class="pblock">
      <div class="phead">
        <img src="${p.img}" alt="">
        <div>
          <h2>${p.nama} ${p.tag ? `<span class="tag static">${p.tag}</span>` : ''}</h2>
          <p class="muted small">${p.desc}</p>
          <p class="small"><strong>Caj blok ${RM(p.blok)}</strong> sekali sahaja · bayar penuh semasa order</p>
        </div>
      </div>
      ${senaraiSaiz(p)}
    </article>`;
}

function senaraiSaiz(p) {
  return `
      <div class="sizes">
        ${p.saiz.map((s) => {
          const min = Math.min(...s.pakej.map(([q, t]) => t / q));
          return `<button class="sizeCard" data-lihat="${p.id}" data-saiz="${s.id}">
            <img src="${s.img}" alt="" loading="lazy">
            <div class="sbody">
              <div class="sname">${s.label}${s.label !== s.ukuran ? ` <span class="muted">· ${s.ukuran}</span>` : ''}</div>
              <div class="small muted">Sesuai: ${s.sesuai}</div>
              ${s.promo ? `<div class="promo small">${s.promo}</div>` : ''}
              <div class="small"><span class="muted">dari</span> <strong>${RM(s.pakej[0][1])}</strong> <span class="muted">/ ${fmt(s.pakej[0][0])} helai · serendah ${RMu(min)}/helai</span></div>
            </div>
            <span class="chev">›</span>
          </button>`;
        }).join('')}
      </div>`;
}

const SYARAT_PT = `
  <h2>Syarat SMP Points</h2>
  <ul class="syarat small">
    <li>Setiap 1,000 pcs Bungkusan Nasi saiz A, B dan C = ${PT.kadar.bn} pt. Saiz D = ${PT.kadar.bn_D} pt. Paper Wrap: ${PT.kadar.pw} pt setiap 1,000 pcs.</li>
    <li>Pt masuk ke akaun selepas pesanan selesai (barang dihantar). Tidak perlu scan apa-apa.</li>
    <li>Bonus ${PT.bonusPertama} pt untuk order pertama di app. Bonus ${PT.cabaran.bonus} pt bila ${PT.cabaran.order} order selesai dalam ${PT.cabaran.bulan} bulan (sekali setiap ${PT.cabaran.bulan} bulan).</li>
    <li>Pt luput ${PT.tempohBulan} bulan selepas diterima. Pt paling awal luput ditolak dahulu bila tebus.</li>
    <li>Tuntut hadiah fizikal wajib bayar pos. Apron, bunting dan baju: ${RM(PT.posTebus.semenanjung.rm)} Semenanjung, ${RM(PT.posTebus.sabahSarawak.rm)} Sabah &amp; Sarawak. Wind Flag: RM15.00. Diskaun dan caj blok tiada caj pos. Penghantaran signboard diatur oleh team SMP.</li>
    <li>Satu baucar untuk satu order. Baucar tidak boleh ditukar kepada wang tunai dan pt yang ditebus tidak dipulangkan.</li>
    <li>Pt milik akaun syarikat, bukan individu.</li>
  </ul>`;

// Kad baki SMP Points (gaya app loyalty: nombor besar + luput + menunggu)
function kadPt(ringkas) {
  const u = state.user;
  const sp = statusPt();
  const seterusnya = PT.katalog.find((g) => g.pt > sp.baki);
  return `
    <div class="pointsCard ptCard">
      <div class="pc-top">
        <div>
          <div class="small">SMP Points · Akaun syarikat</div>
          <div class="small strong">${esc(u.syarikat)}</div>
          <div class="n">${fmt(sp.baki)} <span>pt</span></div>
        </div>
        <button class="qrBtn" data-qr aria-label="Tunjuk kod ahli">${qrSvg(u.kodAhli, 2)}<span>Kod ahli</span></button>
      </div>
      ${seterusnya ? `<div class="bar"><i style="width:${Math.min(100, (sp.baki / seterusnya.pt) * 100)}%"></i></div>
      <div class="small">${fmt(seterusnya.pt - sp.baki)} pt lagi untuk <strong>${seterusnya.nama}</strong></div>` : `<div class="small">Semua ganjaran boleh ditebus</div>`}
      ${sp.menunggu ? `<div class="small pend">+${fmt(sp.menunggu)} pt menunggu pesanan selesai</div>` : ''}
      ${sp.tamatAwal ? `<div class="small pend">${fmt(sp.tamatPt)} pt luput ${tarikh(sp.tamatAwal)}</div>` : ''}
      ${ringkas ? `<div class="pc-act one"><button data-go="ganjaran">Tebus pt ›</button></div>` : ''}
    </div>`;
}

function kadAhli(u) {
  return `
    <div class="memberRow">
      <button class="qrBtn dark" data-qr aria-label="Tunjuk kod ahli">${qrSvg(u.kodAhli, 2)}<span>Kod ahli</span></button>
      <div class="info"><div class="small muted">No. ahli</div><div class="kod small">${esc(u.kodAhli)}</div></div>
    </div>
    ${kadPt(true)}`;
}

function qrSvg(teks, cell = 6) {
  try {
    const q = qrcode(0, 'M'); q.addData(String(teks || 'SMP')); q.make();
    return q.createSvgTag({ cellSize: cell, margin: 1, scalable: true });
  } catch { return '<span>QR</span>'; }
}

function bukaQR() {
  const u = state.user; if (!u) return;
  const d = $('#sheet'); d.onclick = null; d.onchange = null;
  d.innerHTML = `<div class="sheet-in center">
    <h1>Kod ahli SMP</h1>
    <p class="muted small">Tunjuk kod ini di kaunter SMP bila beli atau ambil hadiah di kedai.</p>
    <div class="bigQR">${qrSvg(u.kodAhli, 8)}</div>
    <p class="kod">${esc(u.kodAhli)}</p>
    <p><strong>${esc(u.syarikat)}</strong><br><span class="muted small">Cop milik akaun syarikat, boleh diguna oleh mana-mana staf yang log masuk ke akaun ini.</span></p>
    <button class="btn ghost block" data-tutup>Tutup</button>
  </div>`;
  d.showModal();
}

// Helaian pilih produk: saiz, pakej kuantiti, warna, artwork
function bukaProduk(id, saizId) {
  const p = cariProduk(id);
  const d = $('#sheet');
  const pil = { saiz: saizId || p.saiz[0].id, qty: null, warna: null, artwork: '', ulang: false };
  const sedia = () => {
    const s = cariSaiz(p, pil.saiz);
    if (!s.pakej.some(([q]) => q === pil.qty)) pil.qty = s.pakej[0][0];
    if (!s.warna.includes(pil.warna)) pil.warna = s.warna[0];
    return s;
  };

  const lukis = () => {
    const s = sedia();
    const h = hargaPakej(s, pil.qty);
    const blok = pil.ulang ? 0 : p.blok;
    const jumlah = h.total + blok;
    d.innerHTML = `<div class="sheet-in">
      <div class="sheet-head">
        <div class="pic"><img src="${s.img}" alt=""></div>
        <div><h1>${p.nama}</h1><p class="muted small">${p.desc}</p></div>
      </div>

      <div class="field-t">Saiz</div>
      <div class="sizePick">${p.saiz.map((z) => `<button class="${z.id === s.id ? 'on' : ''}" data-s="${z.id}">
        <strong>${z.label}</strong><span>${z.ukuran}</span></button>`).join('')}</div>
      <p class="small"><strong>Sesuai untuk:</strong> ${s.sesuai} · <strong>Siap:</strong> ${s.tempoh} selepas design disahkan</p>
      ${s.promo ? `<p class="promo small">${s.promo}</p>` : ''}

      <div class="field-t">Kuantiti</div>
      <div class="pakejList" role="radiogroup">
        ${s.pakej.map(([q, t]) => {
          const b = s.biasa?.find(([bq]) => bq === q);
          return `<button role="radio" aria-checked="${q === pil.qty}" class="${q === pil.qty ? 'on' : ''}" data-q="${q}">
            <span class="pq">${fmt(q)} <small>helai</small></span>
            <span class="pt">${b ? `<s>${RM(b[1])}</s> ` : ''}${RM(t)}</span>
            <span class="pu">${RMu(t / q)}/helai</span>
          </button>`;
        }).join('')}
      </div>

      <div class="field-t">Warna cetakan <span class="muted small">(1 warna)</span></div>
      <div class="swatches">${s.warna.map((w) => `<button class="${w === pil.warna ? 'on' : ''}" data-w="${w}" aria-label="${w}" title="${w}"><i style="background:${WARNA[w]}"></i></button>`).join('')}</div>
      <p class="small muted">Dipilih: <strong>${pil.warna}</strong></p>

      <p class="small apronNote">${IK.design} Design dibuat oleh team sales SMP selepas anda hantar pesanan.</p>
      <p class="small apronNote">${IK.ulang} Dah pernah cetak dengan SMP? Guna <strong>kod artwork</strong> di halaman Produk untuk ulang order tanpa caj blok.</p>

      <div class="summary">
        <div class="r small"><span>${fmt(h.qty)} helai × ${RMu(h.seunit)}</span><span>${RM(h.total)}</span></div>
        <div class="r small"><span>Caj blok (sekali sahaja)</span><span>${blok ? RM(blok) : 'Tiada'}</span></div>
        <div class="r total"><span>Jumlah</span><span>${RM(jumlah)}</span></div>

      </div>
      <p><button class="btn block" id="tambahBtn">Masukkan ke troli</button></p>
      <button class="btn ghost block" data-tutup>Tutup</button>
    </div>`;
  };

  d.onclick = (e) => {
    const sz = e.target.closest('[data-s]'); if (sz) { pil.saiz = sz.dataset.s; lukis(); return; }
    const q = e.target.closest('[data-q]'); if (q) { pil.qty = Number(q.dataset.q); lukis(); return; }
    const w = e.target.closest('[data-w]'); if (w) { pil.warna = w.dataset.w; lukis(); return; }
    if (e.target.id === 'tambahBtn') {
      tambahBaris({ id: p.id, ...pil });
      d.close(); toast(`${p.nama} ${cariSaiz(p, pil.saiz).label}, ${fmt(pil.qty)} helai dimasukkan ke troli`);
      if (state.view === 'troli') render();
    }
  };
  d.onchange = (e) => {
  };
  lukis();
  d.showModal();
  d.scrollTop = 0;
}

// Ulang order dengan kod artwork: produk, saiz & warna ikut design; pelanggan pilih kuantiti sahaja.
function bukaKod(kod) {
  const dsg = cariKod(kod);
  if (!dsg) { toast('Kod tak dijumpai. Semak kod atau WhatsApp SMP.'); return; }
  const p = cariProduk(dsg.id); const s = p && cariSaiz(p, dsg.saiz);
  if (!s) { toast('Saiz untuk kod ini dah tiada dalam senarai harga. Sila WhatsApp SMP.'); return; }
  const d = $('#sheet');
  let qty = s.pakej[0][0];
  const lukis = () => {
    const h = hargaPakej(s, qty);
    d.innerHTML = `<div class="sheet-in">
      <div class="sheet-head">
        <div class="pic"><img src="${s.img}" alt=""></div>
        <div><div class="small muted">Kod artwork</div><h1>${esc(dsg.kod)}</h1>
          <p class="small">${esc(dsg.nama || '')}</p></div>
      </div>
      <div class="summary">
        <div class="r small"><span>Produk</span><span>${p.nama} ${s.label}${s.label !== s.ukuran ? ` (${s.ukuran})` : ''}</span></div>
        <div class="r small"><span>Warna cetakan</span><span>${swatch(dsg.warna)} ${esc(dsg.warna)}</span></div>
        <div class="r small"><span>Siap</span><span>${s.tempoh} selepas bayaran</span></div>
      </div>
      <p class="apronNote small">${IK.ok} Design sama: tiada caj blok, tiada mockup.</p>
      <div class="field-t">Kuantiti</div>
      <div class="pakejList" role="radiogroup">
        ${s.pakej.map(([q, t]) => `<button role="radio" aria-checked="${q === qty}" class="${q === qty ? 'on' : ''}" data-kq="${q}">
          <span class="pq">${fmt(q)} <small>helai</small></span><span class="pt">${RM(t)}</span><span class="pu">${RMu(t / q)}/helai</span></button>`).join('')}
      </div>
      <div class="summary">
        <div class="r total"><span>Jumlah</span><span>${RM(h.total)}</span></div>

      </div>
      <p><button class="btn block" id="kodTambah">Masukkan ke troli</button></p>
      <button class="btn ghost block" data-tutup>Tutup</button>
    </div>`;
  };
  d.onchange = null;
  d.onclick = (e) => {
    const q = e.target.closest('[data-kq]'); if (q) { qty = Number(q.dataset.kq); lukis(); return; }
    if (e.target.id === 'kodTambah') {
      tambahBaris({ id: p.id, saiz: s.id, qty, warna: dsg.warna, kodArt: dsg.kod });
      d.close(); toast(`Ulang order ${dsg.kod}: ${fmt(qty)} helai dimasukkan ke troli`);
      if (state.view === 'troli') render();
    }
  };
  lukis();
  d.showModal();
  d.scrollTop = 0;
}

function barisPesanan(o) {
  const perlu = ['deposit', 'design', 'semak'].includes(o.tahap);
  return `
    <button class="line" data-pesanan="${o.no}" style="text-align:left">
      <div class="emo">${perlu ? IK.design : IK.resit}</div>
      <div class="info"><div class="name">#${o.no}</div><div class="muted small">${new Date(o.masa).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' })} · ${o.items.length} item</div>
        ${o.tahap === 'semak' ? '<div class="small warnTxt">Design sedia, sila semak</div>' : o.tahap === 'deposit' ? '<div class="small warnTxt">Sila buat bayaran untuk mula</div>' : ''}</div>
      <div style="text-align:right"><div class="price">${RM(o.jumlah)}</div><span class="status">${o.status}</span></div>
    </button>`;
}

// Peringkat pesanan (dari boss): bayaran penuh dahulu, baru design.
// Design baru: Bayar deposit → Design (WhatsApp sales) → Semak & sahkan design → Produksi → Selesai
const TAHAP_DESIGN = [['deposit', 'Bayar penuh'], ['design', 'Design oleh SMP'], ['semak', 'Semak & sahkan design'], ['produksi', 'Produksi'], ['selesai', 'Selesai']];
const TAHAP_ULANG = [['deposit', 'Bayar penuh'], ['produksi', 'Produksi'], ['selesai', 'Selesai']];
const LABEL_TAHAP = { deposit: 'Menunggu bayaran', design: 'Menunggu design', semak: 'Design sedia, sila semak', produksi: 'Dalam produksi', selesai: 'Selesai' };
const bilaMasa = (t) => new Date(t).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' });

function bukaPesanan(no) {
  const o = state.pesanan.find((x) => x.no === no);
  const baru = o.items.filter((i) => !i.kodArt || i.kodBaru);
  // Pesanan dari versi lama
  if (!o.tahap) o.tahap = o.bayarPenuh ? 'selesai' : 'produksi';
  if (o.tahap === 'sahkan') o.tahap = 'deposit';
  if (o.tahap === 'deposit' && o.disahkan) o.tahap = 'produksi';
  if (o.ubah == null) o.ubah = 0;
  if (!o.sejarahDesign) o.sejarahDesign = [];
  const d = $('#sheet');
  let faham = false, setuju = false, nakUbah = false;
  const lukis = () => {
    const langkah = baru.length ? TAHAP_DESIGN : TAHAP_ULANG;
    const idx = langkah.findIndex(([k]) => k === o.tahap);
    const baki = KEDAI.hadUbah - o.ubah;
    const wa = (teks) => `https://wa.me/${KEDAI.whatsappSales}?text=${encodeURIComponent(teks || mesejWA(o, o.tahap === 'design'))}`;
    const versi = o.sejarahDesign.length + 1;
    const failPdf = baru.map((i) => `<div class="pdfRow"><span class="pdfIco">PDF</span><div class="info"><div class="small"><strong>${esc(i.designPdf || '')}</strong></div><div class="muted small">${esc(i.nama)} ${esc(i.saizLabel)} · ${swatch(i.warna)} ${esc(i.warna)}</div></div></div>`).join('');
    const bukti = o.deposit_dibayar ? `<p class="small okTxt">✓ Bayaran ${RM(o.deposit)} diterima pada ${bilaMasa(o.deposit_dibayar)}</p>` : '';
    const sejarah = o.sejarahDesign.length ? `<details class="small"><summary>Sejarah ubah design (${o.sejarahDesign.length})</summary><ul>${o.sejarahDesign.map((h) => `<li>Versi ${h.versi}: diminta ubah pada ${bilaMasa(h.masa)}${h.nota ? ` · "${esc(h.nota)}"` : ''}${h.caj ? ` · caj RM${h.caj}` : ''}</li>`).join('')}</ul></details>` : '';
    d.innerHTML = `<div class="sheet-in">
      <h1>Pesanan #${o.no}</h1>
      <p class="muted small">${new Date(o.masa).toLocaleString('ms-MY')} · ${o.cara === 'hantar' ? 'Penghantaran ke: ' + esc(o.alamat) : 'Ambil sendiri'}</p>
      <ol class="stepper">${langkah.map(([k, l], i) => `<li class="${i < idx ? 'done' : i === idx ? 'now' : ''}"><b>${i < idx ? '✓' : i + 1}</b><span>${l}</span></li>`).join('')}</ol>

      ${o.tahap === 'deposit' ? `
        <section class="waCard">
          <h2>Buat bayaran penuh untuk mula</h2>
          <p class="small">${baru.length ? 'Team sales hanya mula design selepas bayaran diterima.' : 'Design anda dah ada. Produksi bermula selepas bayaran diterima.'}</p>
          <div class="syarat small">
            <strong>Syarat bayaran</strong>
            <ul>
              <li>Bayaran penuh ${RM(o.deposit)} dibuat dahulu.</li>
              <li><strong>Tiada wang tunai dipulangkan</strong> jika pesanan dibatalkan${baru.length ? ' atau design ditolak' : ''}. Jumlah bayaran disimpan sebagai <strong>kredit akaun</strong> untuk order produk lain.</li>
              ${baru.length ? `<li>Termasuk ${KEDAI.hadUbah} kali ubah design percuma. Ubah ke-${KEDAI.hadUbah + 1} dan seterusnya <strong>RM${KEDAI.cajUbah}</strong> setiap kali, dibayar sebelum penghantaran.</li>` : ''}
            </ul>
          </div>
          <label class="opt toggle"><input type="checkbox" id="fahamIn" ${faham ? 'checked' : ''}>
            <span><strong>Saya faham bayaran tidak dipulangkan secara tunai (jadi kredit akaun)</strong><small>Persetujuan ini direkodkan dengan masa.</small></span></label>
          <button class="btn block" id="depositBtn" ${faham ? '' : 'disabled'}>Bayar ${RM(o.deposit)} (demo)</button>
          <p class="muted small">Dalam app sebenar: pindahan bank atau FPX, kemudian SMP sahkan.</p>
        </section>` : ''}

      ${o.tahap === 'design' ? `
        <section class="waCard">
          ${bukti}
          <h2>${o.ubah ? `Design sedang diubah (versi ${versi})` : 'Design oleh team sales'}</h2>
          <p class="small">${o.ubah ? 'Team sales sedang buat pindaan. Versi baru akan muncul di sini.' : 'WhatsApp team sales untuk bincang design anda (logo, teks, warna). Bila siap, design PDF muncul di sini untuk anda semak.'}</p>
          <a class="btn block waBtn" href="${wa()}" target="_blank" rel="noopener">${IK.wa} WhatsApp team sales${o.ubah ? '' : ' untuk design'}</a>
          <p class="small muted">No. team sales: <span class="sel">+${KEDAI.whatsappSales}</span></p>
          <button class="btn ghost block demoBtn" id="smpUploadBtn">Demo (pihak SMP): muat naik design PDF${o.ubah ? ` versi ${versi}` : ''}</button>
          <p class="muted small">Dalam app sebenar, team sales muat naik PDF dari panel admin.</p>
          ${sejarah}
        </section>` : ''}

      ${o.tahap === 'semak' ? `
        <section class="waCard">
          <h2>Design sedia, sila semak (versi ${versi})</h2>
          <p class="small">Semak ejaan, logo, warna dan saiz dengan teliti. Selepas disahkan, design dicetak seperti dalam PDF.</p>
          ${failPdf}
          <p class="ubahKira small">${baki > 0 ? `<strong>${baki} daripada ${KEDAI.hadUbah}</strong> kali ubah percuma lagi` : `Ubah percuma habis · ubah seterusnya <strong>RM${KEDAI.cajUbah}</strong>`}</p>
            ${nakUbah ? `
            ${baki <= 0 ? `<p class="small warnTxt">Ubah ini dikenakan caj <strong>RM${KEDAI.cajUbah}</strong>, dibayar sebelum penghantaran.</p>` : ''}
            <label>Apa yang perlu diubah?<textarea id="notaUbah" rows="3" placeholder="Cth: besarkan logo, tukar no. telefon"></textarea></label>
            <button class="btn block" id="hantarUbahBtn">Hantar permintaan ubah${baki <= 0 ? ` (RM${KEDAI.cajUbah})` : ''}</button>
            <button class="btn ghost block" id="batalUbahBtn">Batal</button>` : `
            <label class="opt toggle"><input type="checkbox" id="setujuIn" ${setuju ? 'checked' : ''}>
              <span><strong>Saya dah semak dan setuju design ini betul</strong><small>Pengesahan ini direkodkan dengan nama dan masa sebagai bukti.</small></span></label>
            <button class="btn block" id="sahkanBtn" ${setuju ? '' : 'disabled'}>Sahkan design</button>
            <button class="btn ghost block" id="mintaUbahBtn">${IK.edit} Minta ubah ${baki > 0 ? `(${baki} percuma lagi)` : `(RM${KEDAI.cajUbah})`}</button>`}
          ${sejarah}
        </section>` : ''}

      ${['produksi', 'selesai'].includes(o.tahap) ? `${bukti}${o.disahkan ? `<p class="small okTxt">✓ Design versi ${versi} disahkan oleh ${esc(o.disahkan.oleh)} pada ${bilaMasa(o.disahkan.masa)}</p>${failPdf}` : ''}${sejarah}` : ''}

      <div class="summary">
        ${o.items.map((i) => `<div class="r small"><span>${fmt(i.qty)} × ${esc(i.nama)} ${esc(i.saizLabel)} · ${esc(i.warna)}${i.kodArt ? ' · kod ' + esc(i.kodArt) : ''}</span><span>${RM(i.jumlah)}</span></div>`).join('')}
        ${o.hantar ? `<div class="r"><span>Pos</span><span>${RM(o.hantar)}</span></div>` : ''}
        <div class="r total"><span>Jumlah</span><span>${RM(o.jumlah)}</span></div>
        <div class="r small muted"><span>Bayaran penuh (kredit akaun jika batal)</span><span>${RM(o.deposit)}${o.tahap !== 'deposit' ? ' ✓ dibayar' : ''}</span></div>
        ${o.cajUbah ? `<div class="r small"><span>Caj ubah design tambahan (${o.cajUbah / KEDAI.cajUbah} × RM${KEDAI.cajUbah})</span><span>${RM(o.cajUbah)}</span></div>` : ''}
        ${bakiBayar(o) ? `<div class="r small muted"><span>Perlu dibayar sebelum hantar</span><span>${RM(bakiBayar(o))}${o.tahap === 'selesai' ? ' ✓ dibayar' : ''}</span></div>` : ''}
        ${state.user && ptOrder(o) ? `<div class="r small muted"><span>${IK.gift} SMP Points</span><span>+${fmt(ptOrder(o))} pt${o.bayarPenuh ? ' ✓ dikreditkan' : ' (selepas pesanan selesai)'}</span></div>` : ''}
      </div>
      ${o.tahap === 'produksi' && anggaranSiap(o) ? `<p class="siapTarikh">${IK.kalendar} Anggaran siap: <strong>${anggaranSiap(o)}</strong></p>` : ''}
      ${o.tahap === 'produksi' ? `<p><button class="btn ghost block demoBtn" id="bayarBtn">Demo (pihak SMP): ${bakiBayar(o) ? 'caj ubah dibayar &amp; ' : ''}barang dihantar</button></p>
        <a class="btn ghost block waLink" href="${wa(`Salam SMP, saya nak tanya status pesanan #${o.no}.`)}" target="_blank" rel="noopener">${IK.wa} WhatsApp team sales</a>` : ''}
      ${o.tahap === 'selesai' ? `<p><button class="btn block" id="ulangBtn">Ulang order dengan kod artwork</button></p>` : ''}
      <button class="btn ghost block" data-tutup>Tutup</button>
    </div>`;
  };
  const tukar = (t) => { o.tahap = t; o.status = LABEL_TAHAP[t]; save(); render(); lukis(); };

  d.onchange = (e) => {
    if (e.target.id === 'fahamIn') { faham = e.target.checked; lukis(); }
    if (e.target.id === 'setujuIn') { setuju = e.target.checked; lukis(); }
  };
  d.onclick = (e) => {
    const id = e.target.id;
    if (id === 'depositBtn' && faham) {
      o.deposit_dibayar = new Date().toISOString();
      o.fahamTakPulang = o.deposit_dibayar; // bukti setuju syarat tidak dipulangkan
      tukar(baru.length ? 'design' : 'produksi');
      toast(baru.length ? 'Bayaran diterima. Sila WhatsApp team sales untuk design.' : 'Bayaran diterima. Produksi bermula.');
    }
    if (id === 'smpUploadBtn') {
      const v = o.sejarahDesign.length + 1;
      baru.forEach((i, n) => { i.designPdf = `Design-${o.no}-${n + 1}-v${v}.pdf`; });
      setuju = false; tukar('semak'); toast(`Design PDF versi ${v} dimuat naik oleh SMP`);
    }
    if (id === 'mintaUbahBtn') { nakUbah = true; lukis(); d.querySelector('#notaUbah')?.focus(); }
    if (id === 'batalUbahBtn') { nakUbah = false; lukis(); }
    if (id === 'hantarUbahBtn') {
      const nota = (d.querySelector('#notaUbah')?.value || '').trim();
      if (!nota) { toast('Tulis apa yang perlu diubah'); return; }
      const berbayar = o.ubah >= KEDAI.hadUbah;
      o.sejarahDesign.push({ versi: o.sejarahDesign.length + 1, masa: new Date().toISOString(), nota, caj: berbayar ? KEDAI.cajUbah : 0 });
      if (berbayar) o.cajUbah = (o.cajUbah || 0) + KEDAI.cajUbah;
      o.ubah += 1; nakUbah = false;
      tukar('design');
      toast(berbayar ? `Permintaan ubah dihantar. Caj RM${KEDAI.cajUbah} dibayar sebelum penghantaran.` : `Permintaan ubah dihantar. ${Math.max(0, KEDAI.hadUbah - o.ubah)} kali ubah percuma lagi.`);
    }
    if (id === 'sahkanBtn' && setuju) {
      o.disahkan = { masa: new Date().toISOString(), oleh: `${o.nama} (${o.syarikat})` };
      // Design diluluskan: beri kod artwork untuk ulang order (ANDAIAN: SMP yang tetapkan kod sebenar)
      baru.forEach((i) => {
        if (i.kodArt) return;
        i.kodArt = kodBaruArt(i.id); i.kodBaru = true;
        if (state.user) state.design.push({ kod: i.kodArt, id: i.id, saiz: i.saiz, warna: i.warna, nama: state.user.syarikat, masa: new Date().toISOString() });
      });
      tukar('produksi'); toast(`Design disahkan, produksi bermula. Kod artwork: ${baru.map((i) => i.kodArt).join(', ')}`);
    }
    if (id === 'bayarBtn') {
      o.tahap = 'selesai'; o.bayarPenuh = true; o.status = 'Selesai'; o.selesaiPada = new Date().toISOString();
      const ptBaru = kreditPt(o);
      save(); kemaskiniHeader(); d.close(); render();
      const bits = [ptBaru ? `+${fmt(ptBaru)} pt` : ''].filter(Boolean);
      toast(bits.length ? `Pesanan selesai · ${bits.join(' · ')}` : 'Pesanan selesai');
    }
    if (id === 'ulangBtn') {
      o.items.forEach((i) => { const p = cariProduk(i.id); if (p && cariSaiz(p, i.saiz)) tambahBaris({ id: i.id, saiz: i.saiz, qty: i.qty, warna: i.warna, kodArt: i.kodArt }); });
      d.close(); pergi('troli'); toast('Order lama dimasukkan semula ke troli (harga terkini)');
    }
  };
  lukis();
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

function bukaTebus(id) {
  const g = PT.katalog.find((x) => x.id === id); if (!g || !state.user) return;
  const d = $('#sheet');
  const baki = statusPt().baki;
  let zon = 'semenanjung';
  const lukis = () => {
    const posOf = (k) => (g.pos && g.pos[k]) ?? PT.posTebus[k].rm;
    const pos = g.fizikal ? posOf(zon) : 0;
    d.innerHTML = `<div class="sheet-in center">
      ${g.img ? `<div class="rimg besar"><img src="${g.img}" alt="">${g.lencana ? `<span class="lencana">${g.lencana}</span>` : ''}</div>` : `<div class="remo big">${IK[g.ikon] || IK.gift}</div>`}
      <h1>Tebus ${g.nama}</h1>
      <p class="muted small">${g.ket}</p>
      ${g.fizikal ? `<div class="zonPilih" role="radiogroup" aria-label="Kawasan penghantaran">${Object.entries(PT.posTebus).map(([k, z]) => `
        <button role="radio" aria-checked="${k === zon}" class="${k === zon ? 'on' : ''}" data-zon="${k}"><strong>${z.label}</strong><span>Pos ${RM(posOf(k))}</span></button>`).join('')}</div>` : ''}
      <div class="summary"><div class="r"><span>Baki sekarang</span><span>${fmt(baki)} pt</span></div>
        <div class="r"><span>Ditolak</span><span class="minus">−${fmt(g.pt)} pt</span></div>
        <div class="r"><span>Baki selepas tebus</span><span>${fmt(baki - g.pt)} pt</span></div>
        ${g.fizikal ? `<div class="r total"><span>Caj pos (wajib)</span><span>${RM(pos)}</span></div>` : ''}</div>
      <p class="small muted">${g.fizikal ? 'Hadiah dihantar selepas caj pos dibayar. ' : g.atur ? 'Penghantaran akan diatur oleh team SMP. ' : 'Tiada caj pos. Baucar digunakan pada order seterusnya. '}Pt yang ditebus tidak dipulangkan.</p>
      <p><button class="btn block" id="tebusBtn">${g.fizikal ? `Tebus ${fmt(g.pt)} pt &amp; bayar pos ${RM(pos)} (demo)` : `Tebus ${fmt(g.pt)} pt`}</button></p>
      <button class="btn ghost block" data-tutup>Batal</button>
    </div>`;
  };
  d.onchange = null;
  d.onclick = (e) => {
    const z = e.target.closest('[data-zon]'); if (z) { zon = z.dataset.zon; lukis(); return; }
    if (!e.target.closest('#tebusBtn')) return;
    const b = tebusPt(g, zon);
    save(); kemaskiniHeader(); d.close(); render();
    toast(b ? `${g.nama} ditebus${b.pos ? `, pos ${RM(b.pos)} dibayar` : ''}. Kod ${b.kod}` : 'Pt tidak mencukupi');
  };
  lukis();
  d.showModal();
}

// ===== Borang =====
document.addEventListener('input', (e) => {
  if (e.target.id === 'cari') {
    state.cari = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const c = $('#cari'); c.focus(); c.setSelectionRange(pos, pos);
  }
});

document.addEventListener('change', (e) => {
  if (e.target.closest('#sheet')) return;
  if (e.target.name === 'cara') { simpanDraf(); state.caraTerima = e.target.value; render(); }
  if (e.target.name === 'zon') { simpanDraf(); state.zon = e.target.value; render(); }
  if (e.target.dataset.art && e.target.files[0]) {
    const l = state.troli.find((x) => x.key === e.target.dataset.art);
    if (l) { simpanDraf(); l.artwork = e.target.files[0].name; save(); render(); toast('Artwork dilampirkan'); }
  }
});

function simpanDraf() {
  const f = $('#formCheckout'); if (!f) return;
  state.draf = Object.fromEntries([...new FormData(f)].filter(([, v]) => typeof v === 'string'));
}

const telefonSah = (t) => /^0\d{1,2}-?\d{7,8}$/.test(String(t).replace(/\s/g, ''));
const kodBaru = () => 'SMP' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0');

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const d = Object.fromEntries(new FormData(f));

  if (f.id === 'formDaftar') {
    if (!d.syarikat.trim() || !d.nama.trim() || !telefonSah(d.telefon)) {
      toast('Sila isi nama bisnes, nama dan nombor telefon yang sah'); return;
    }
    state.user = { syarikat: d.syarikat.trim(), nama: d.nama.trim(), telefon: d.telefon.trim(), emel: d.emel.trim(), alamat: '', jumlahBelanja: 0, kodAhli: kodBaru(), sejak: new Date().toISOString() };
    save(); kemaskiniHeader(); render(); toast('Selamat datang! Akaun SMP Points anda dah aktif.');
  }

  if (f.id === 'formKod') { bukaKod(d.kod); return; }

  if (f.id === 'formProfil') {
    state.user.alamat = d.alamat.trim(); save(); toast('Alamat disimpan');
  }

  if (f.id === 'formCheckout') {
    const cara = state.caraTerima || 'hantar';
    if (!d.syarikat?.trim() || !d.nama?.trim() || !telefonSah(d.telefon || '') || (cara === 'hantar' && !d.alamat?.trim())) {
      toast('Sila lengkapkan nama bisnes, nama, telefon' + (cara === 'hantar' ? ' dan alamat' : '')); return;
    }
    const k = kiraJumlah(cara);
    const order = {
      no: 'SMP' + String(Date.now()).slice(-6),
      masa: new Date().toISOString(),
      syarikat: d.syarikat.trim(), nama: d.nama.trim(), telefon: d.telefon.trim(), alamat: d.alamat?.trim() || '',
      cara, zon: state.zon || 'semenanjung', nota: d.nota || '', bayar: 'bank',
      items: k.items.map((x) => ({ id: x.id, nama: x.p.nama, saiz: x.saiz, saizLabel: x.s.label, qty: x.qty, warna: x.warna, artwork: x.artwork, kodArt: x.kodArt, blok: x.blok, jumlah: x.jumlah })),
      subtotal: k.subtotal, hantar: k.hantar, jumlah: k.jumlah, deposit: k.deposit, bayarPenuh: false,
      tahap: 'deposit', status: 'Menunggu bayaran', ubah: 0, sejarahDesign: [],
    };
    state.pesanan.unshift(order);
    if (state.user) {
      state.user.jumlahBelanja += k.jumlah;
      if (!state.user.alamat && order.alamat) state.user.alamat = order.alamat;
    }
    state.troli = []; state.draf = null;
    save(); kemaskiniHeader(); pergi('berjaya');
  }
});

function render() {
  $('#view').innerHTML = VIEWS[state.view]();
  if (state.view === 'menu') pasangKarusel(); else clearInterval(_karusel);
  if (state.view === 'checkout' && state.draf) {
    const f = $('#formCheckout');
    for (const [k, v] of Object.entries(state.draf)) {
      const el = f.elements[k];
      if (el && !(el instanceof RadioNodeList) && el.type !== 'radio' && el.type !== 'file' ) el.value = v;
    }
  }
}

// ===== Mula =====
try {
  Object.keys(localStorage).filter((k) => k.startsWith('bs_') || k === 'smp_troli' || k === 'smp_pesanan').forEach((k) => localStorage.removeItem(k));
} catch { /* abaikan */ }
if (state.user && !state.user.kodAhli) { state.user.kodAhli = kodBaru(); save(); }
kemaskiniHeader();
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
