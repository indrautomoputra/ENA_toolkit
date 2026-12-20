'use strict';

const STORAGE_KEY = 'ena-toolkit-v1';

const JENIS_KRISIS = ['Banjir', 'Gempa bumi', 'Tanah longsor', 'Letusan gunung api', 'Tsunami',
  'Badai / angin kencang', 'Kekeringan', 'Wabah penyakit', 'Konflik / kekerasan', 'Lainnya'];
const TIPE_KOORDINASI = ['Tidak terkoordinasi', 'Terharmonisasi', 'Bersama'];
const KELOMPOK = ['Seluruh penduduk terdampak', 'Tidak mengungsi', 'Pengungsi internal',
  'Pengungsi lintas negara', 'Masyarakat tuan rumah', 'Perempuan', 'Anak-anak', 'Lansia',
  'Penyandang disabilitas', 'Kelompok rentan lain'];
const OBJEK = ['Crisis Profile', 'Crisis Impacts', 'Severity of Conditions', 'Gaps in the Response'];
const SEKTOR = ['Umum / Lintas sektor', 'Kesehatan', 'Pangan & Gizi', 'Air, Sanitasi & Higiene (WASH)',
  'Hunian & Non-pangan', 'Mata Pencaharian', 'Perlindungan (PGI)', 'Pendidikan', 'Lainnya'];
const JENIS_DATA = ['Sekunder', 'Primer'];
const KEYAKINAN = ['Rendah', 'Sedang', 'Tinggi'];
const STATUS_ASUMSI = ['Didukung', 'Didukung dengan catatan', 'Tidak didukung'];
const TIPE_FAKTOR = ['Risiko', 'Peluang'];
const SKENARIO = ['Best case', 'Most likely', 'Worst case', 'Baseline', 'Alternatif'];
const STATUS_OPSI = ['Direkomendasikan', 'Dipertimbangkan', 'Tidak direkomendasikan'];
const PRIORITAS = ['Tinggi', 'Sedang', 'Rendah'];
const KRITERIA = [
  'Sejalan rencana PMI',
  'Sesuai kapasitas & mandat',
  'Sejalan prioritas pemerintah',
  'Tepat waktu',
  'Dampak sepadan biaya',
  'Risiko efek buruk rendah',
  'Layak & risiko terkelola',
  'Sumber daya tersedia',
];
const SCORE = ['1', '2', '3', '4', '5'];

const LAPORAN = [
  { title: '1. Judul dan identitas', fields: [
    { key: 'judul', label: 'Judul asesmen', type: 'textarea', full: true,
      help: 'Singkat & spesifik, mis. "Kaji Cepat Kebutuhan Banjir Cisanggarung".' },
    { key: 'lokasiTanggal', label: 'Lokasi & tanggal' },
    { key: 'tim', label: 'Tim penyusun' },
    { key: 'jenisKoordinasi', label: 'Jenis krisis & tipe koordinasi', full: true },
  ]},
  { title: '2. Pendahuluan', fields: [
    { key: 'konteks', label: 'Konteks', type: 'textarea', full: true,
      help: 'Apa yang terjadi, siapa terdampak, seberapa luas.' },
    { key: 'alasan', label: 'Alasan asesmen', type: 'textarea',
      help: 'Bisa disalin dari 1_Tujuan (alasan / justifikasi).' },
    { key: 'tujuan', label: 'Tujuan asesmen', type: 'textarea',
      help: 'Salin dari 1_Tujuan.' },
    { key: 'kerangkaWaktu', label: 'Kerangka waktu', full: true,
      help: 'Kapan data dikumpulkan dan dilaporkan.' },
  ]},
  { title: '3. Metodologi', fields: [
    { key: 'metode', label: 'Metode pengumpulan data', type: 'textarea', full: true,
      help: 'Data sekunder apa & sumbernya; metode primer (KII/FGD/observasi/survei).' },
    { key: 'pemilihanLokasi', label: 'Pemilihan lokasi & alasan', type: 'textarea',
      help: 'Mengapa lokasi/desa ini dipilih.' },
    { key: 'kendala', label: 'Kendala & keterbatasan', type: 'textarea',
      help: 'Akses, keamanan, waktu, data belum lengkap.' },
    { key: 'lampiran', label: 'Lampiran alat & daftar periksa', type: 'textarea', full: true,
      help: 'Daftar alat yang dipakai; checklist mutu & observasi.' },
  ]},
  { title: '4. Analisis', fields: [
    { key: 'kondisi', label: 'Kondisi & dampak (ringkasan)', type: 'textarea', full: true,
      help: 'Ringkasan dari langkah Analisis.' },
    { key: 'perbandingan', label: 'Perbandingan dengan pra-krisis', type: 'textarea', full: true,
      help: 'Apa yang berubah dibanding sebelum krisis.' },
    { key: 'prioritas1', label: 'Kebutuhan prioritas #1', type: 'textarea', full: true,
      help: 'Salin baris prioritas teratas dari langkah Analisis.' },
    { key: 'prioritas2', label: 'Kebutuhan prioritas #2', type: 'textarea' },
    { key: 'prioritas3', label: 'Kebutuhan prioritas #3', type: 'textarea' },
    { key: 'skenarioUtama', label: 'Skenario paling mungkin', type: 'textarea', full: true,
      help: 'Salin skenario "Most likely" dari langkah Skenario.' },
    { key: 'opsiUtama', label: 'Opsi respons prioritas 1', type: 'textarea', full: true,
      help: 'Salin opsi peringkat 1 dari langkah Opsi Respons.' },
  ]},
  { title: '5. Diseminasi', fields: [
    { key: 'rencanaOperasi', label: 'Rencana operasi', type: 'textarea', full: true,
      help: 'Apa yang diusulkan kepada operasi PMI.' },
    { key: 'dref', label: 'DREF', help: 'Perlu DREF? Sebutkan kebutuhan dana.' },
    { key: 'appeal', label: 'Emergency appeal / penggalangan dana',
      help: 'Bila skala besar; sebutkan target.' },
    { key: 'permintaanDukungan', label: 'Permintaan dukungan sumber daya', type: 'textarea', full: true,
      help: 'Orang, perlengkapan, dana, mitra.' },
  ]},
];

const STEP_TITLES = ['Tujuan', 'Data', 'Analisis', 'Skenario', 'Opsi Respons', 'Laporan'];
const STEP_HEADINGS = [
  ['1 — Tujuan Asesmen (ToR ringkas)',
    'Mulai dari sini. Tujuan yang jelas menentukan data apa yang perlu dicari dan keputusan apa yang didukung. Isi kolom bertanda *.'],
  ['2 — Data Sekunder & Data Primer',
    'Satu kartu = satu temuan. Pilih jenis Sekunder (langkah 2 & 4) atau Primer (langkah 3). Cukup 3–5 temuan untuk mulai; contoh tidak diisi otomatis.'],
  ['3 — Analisis: Apa yang Paling Mendesak?',
    'Angka ringkasan dihitung otomatis dari data. Lalu pilih 1–3 kebutuhan prioritas dan tulis asumsi kuncinya.'],
  ['4 — Skenario: Apa yang Mungkin Terjadi?',
    'Isi faktor yang bisa berubah, asumsi inti, lalu minimal skenario "Most likely" dan "Worst case".'],
  ['5 — Opsi Respons: Mana yang Paling Layak?',
    'Beri skor 1–5 untuk tiap kriteria (5 = paling baik). Skor total dan peringkat dihitung otomatis. Cukup 2–3 opsi dulu.'],
  ['6 — Laporan & Diseminasi',
    'Ikuti urutan Modul 14: Judul → Pendahuluan → Metodologi → Analisis → Diseminasi. Tombol isi otomatis membantu menyalin dari langkah sebelumnya.'],
];

function defaultTujuan() {
  return {
    nama: '', wilayah: '', jenisKrisis: '', tipeKoordinasi: '', alasan: '', tujuan: '',
    kelompok: '', sektor: '', keputusan: '', tenggat: '', tim: '', keamanan: '',
  };
}

function defaultLaporan() {
  const o = {};
  LAPORAN.forEach(sec => sec.fields.forEach(f => { o[f.key] = ''; }));
  return o;
}

function defaultState() {
  return {
    tujuan: defaultTujuan(),
    data: [],
    prioritas: [],
    asumsi: [],
    faktor: [],
    asumsiInti: [],
    skenario: [],
    opsi: [],
    laporan: defaultLaporan(),
    ui: { step: 1 },
  };
}

function mergeState(obj) {
  const base = defaultState();
  if (!obj || typeof obj !== 'object') return base;
  const out = { ...base, ...obj };
  out.tujuan = { ...base.tujuan, ...(obj.tujuan || {}) };
  out.laporan = { ...base.laporan, ...(obj.laporan || {}) };
  ['data', 'prioritas', 'asumsi', 'faktor', 'asumsiInti', 'skenario', 'opsi'].forEach(k => {
    out[k] = Array.isArray(obj[k]) ? obj[k].map(it => ({ ...it, id: it && it.id ? it.id : uid() })) : [];
  });
  out.ui = { step: [1, 2, 3, 4, 5, 6].includes(Number(obj.ui && obj.ui.step)) ? Number(obj.ui.step) : 1 };
  return out;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return mergeState(JSON.parse(raw));
  } catch (err) {
    return defaultState();
  }
}

let state = loadState();
if (![1, 2, 3, 4, 5, 6].includes(Number(state.ui.step))) state.ui.step = 1;
let currentStep = Number(state.ui.step);
const openCards = {};
const COLLS = ['data', 'prioritas', 'asumsi', 'faktor', 'asumsiInti', 'skenario', 'opsi'];
COLLS.forEach(c => { openCards[c] = new Set(); });

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const app = $('#app');
const nav = $('#stepNav');

function uid() {
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function setPath(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null) cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = $('#saveStatus');
    if (el) { el.textContent = 'Tersimpan otomatis'; el.classList.remove('is-error'); }
  } catch (err) {
    const el = $('#saveStatus');
    if (el) { el.textContent = 'Gagal menyimpan di browser'; el.classList.add('is-error'); }
  }
}

let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

function numFmt(n) {
  return new Intl.NumberFormat('id-ID').format(n);
}

function fmtRp(n) {
  if (n === '' || n == null || !Number.isFinite(Number(n))) return '—';
  return 'Rp ' + numFmt(Number(n));
}

/* ---------------------------------------------------------------- fields */

function optsOf(list) {
  return list.map(v => ({ value: v, label: v }));
}

function field(cfg) {
  const { label, path, type = 'text', options = null, rows = 2, req = false, full = false,
    help = '', placeholder = '', rerender = false, min = null, max = null, blank = true } = cfg;
  const val = getPath(state, path);
  const id = 'f_' + path.replace(/[^a-zA-Z0-9]/g, '_');
  let control = '';
  const attrs = `id="${id}" data-path="${esc(path)}"${rerender ? ' data-rerender="1"' : ''}` +
    (placeholder ? ` placeholder="${esc(placeholder)}"` : '');
  if (type === 'select') {
    const list = (options || []).map(o => (typeof o === 'object' ? o : { value: o, label: o }));
    let html = `<select ${attrs}>`;
    if (blank) html += `<option value="">Pilih…</option>`;
    list.forEach(o => {
      const selected = String(val == null ? '' : val) === String(o.value) ? ' selected' : '';
      html += `<option value="${esc(o.value)}"${selected}>${esc(o.label)}</option>`;
    });
    html += '</select>';
    control = html;
  } else if (type === 'textarea') {
    control = `<textarea ${attrs} rows="${rows}"${req ? ' required' : ''}>${esc(val)}</textarea>`;
  } else if (type === 'number') {
    control = `<input ${attrs} type="number" value="${esc(val)}"${min != null ? ` min="${min}"` : ''}${max != null ? ` max="${max}"` : ''} inputmode="numeric">`;
  } else {
    control = `<input ${attrs} type="${type}" value="${esc(val)}"${req ? ' required' : ''}>`;
  }
  return `<div class="field${full ? ' span-full' : ''}${req ? ' is-required' : ''}">` +
    `<label for="${id}">${esc(label)}${req ? ' <span class="req">*</span>' : ''}</label>` +
    control +
    (help ? `<span class="help">${esc(help)}</span>` : '') +
    '</div>';
}

function itemsWrap(coll, body) {
  if (!body.length) return `<div class="empty">${emptyText(coll)}</div>`;
  return `<div class="items">${body.join('')}</div>`;
}

function emptyText(coll) {
  const map = {
    data: 'Belum ada data. Klik "Tambah temuan" untuk mulai — 3–5 temuan sudah cukup.',
    prioritas: 'Belum ada kebutuhan prioritas. Klik "Tambah kebutuhan prioritas" dan isi 1–3 baris.',
    asumsi: 'Belum ada asumsi kunci. Klik "Tambah asumsi" bila sudah ada hal yang perlu diverifikasi.',
    faktor: 'Belum ada faktor perubahan. Klik "Tambah faktor" (mis. prakiraan hujan, akses jalan).',
    asumsiInti: 'Belum ada asumsi inti. Klik "Tambah asumsi inti".',
    skenario: 'Belum ada skenario. Klik "Tambah skenario" — minimal Most likely dan Worst case.',
    opsi: 'Belum ada opsi respons. Klik "Tambah opsi" — cukup 2–3 opsi untuk dibandingkan.',
  };
  return map[coll] || 'Belum ada data.';
}

function itemShell(coll, item, i, summary, meta, bodyHtml) {
  const open = openCards[coll].has(item.id) ? ' open' : '';
  return `<details class="item" data-coll="${coll}" data-id="${esc(item.id)}"${open}>` +
    `<summary><span class="summary-text" title="${esc(summary)}">${summary}</span>` +
    (meta ? `<span class="summary-meta">${meta}</span>` : '') + '</summary>' +
    `<div class="item-body">${bodyHtml}` +
    `<div class="item-foot"><button type="button" class="btn btn-danger btn-sm" data-del="${coll}" data-id="${esc(item.id)}">Hapus</button></div>` +
    '</div></details>';
}

function badge(text, cls) {
  if (!text) return '';
  return `<span class="badge ${cls || ''}">${esc(text)}</span>`;
}

/* ---------------------------------------------------------------- steps */

function renderGuide() {
  return `<section class="guide" aria-label="Panduan singkat">
    <h2>Mulai dari mana?</h2>
    <ol class="steps">
      <li><strong>Tujuan</strong> — isi kolom wajib di langkah ini dulu (sekitar 10 menit).</li>
      <li><strong>Data</strong> — tulis 3–5 temuan (sekunder dan/atau primer).</li>
      <li><strong>Analisis</strong> — pilih 1–3 kebutuhan prioritas dan tulis asumsi kuncinya.</li>
      <li><strong>Skenario &amp; Opsi Respons</strong> — cukup 1–2 baris bila waktu terbatas.</li>
      <li><strong>Laporan</strong> — isi otomatis dari langkah sebelumnya, lalu cetak/simpan PDF.</li>
    </ol>
    <p>Data tersimpan otomatis di browser ini; gunakan tombol ekspor di atas sebagai cadangan. Tanda * = wajib.</p>
  </section>`;
}

function renderStep1() {
  const t = state.tujuan;
  return renderGuide() +
    `<section class="panel">
      <div class="panel-head"><div><h2>Tujuan asesmen</h2>
      <p>Ringkasan ToR (terms of reference) — apa, di mana, siapa, sektor apa, untuk keputusan apa.</p></div></div>
      <div class="grid grid-2">
        ${field({ label: 'Nama kasus / asesmen', path: 'tujuan.nama', req: true, placeholder: 'Contoh: Kaji Cepat Banjir Cisanggarung, Januari 2026' })}
        ${field({ label: 'Wilayah terdampak', path: 'tujuan.wilayah', req: true, placeholder: 'Kabupaten/kecamatan/desa' })}
        ${field({ label: 'Jenis krisis', path: 'tujuan.jenisKrisis', type: 'select', options: JENIS_KRISIS })}
        ${field({ label: 'Tipe koordinasi asesmen', path: 'tujuan.tipeKoordinasi', type: 'select', options: TIPE_KOORDINASI,
          help: 'Tidak terkoordinasi / terharmonisasi / bersama.' })}
        ${field({ label: 'Alasan / justifikasi ENA', path: 'tujuan.alasan', type: 'textarea',
          help: 'Mengapa asesmen kebutuhan perlu dilakukan sekarang?' })}
        ${field({ label: 'Tujuan asesmen', path: 'tujuan.tujuan', type: 'textarea', req: true,
          help: 'Apa yang ingin dicapai dan keputusan apa yang didukung?' })}
        ${field({ label: 'Kelompok sasaran', path: 'tujuan.kelompok', type: 'select', options: KELOMPOK,
          help: 'Kelompok utama yang dikaji; detail kelompok rentan bisa di catatan.' })}
        ${field({ label: 'Sektor yang dikaji', path: 'tujuan.sektor', req: true,
          placeholder: 'Mis. WASH, kesehatan, hunian' })}
        ${field({ label: 'Keputusan yang didukung', path: 'tujuan.keputusan', req: true,
          placeholder: 'Mis. DREF, emergency appeal, rencana operasi' })}
        ${field({ label: 'Tenggat & frekuensi pelaporan', path: 'tujuan.tenggat',
          placeholder: 'Mis. laporan awal 48 jam; pembaruan tiap 3 hari' })}
        ${field({ label: 'Tim & PIC', path: 'tujuan.tim',
          placeholder: 'Nama dan peran; siapa koordinator asesmen' })}
        ${field({ label: 'Keamanan / akses', path: 'tujuan.keamanan',
          placeholder: 'Kendala akses, kontak darurat' })}
      </div>
    </section>
    <section class="panel">
      <h2>Checklist minimum ToR (Modul 9)</h2>
      <p class="hint">Semua pertanyaan berikut harus terjawab agar asesmen terarah.</p>
      <ul class="checklist" id="torCheck"></ul>
    </section>
    ${stepActions(1)}`;
}

function torCheckHtml() {
  const t = state.tujuan;
  const rows = [
    ['Untuk apa asesmen ini?', 'tujuan'],
    ['Di mana asesmen dilakukan?', 'wilayah'],
    ['Siapa yang dikaji?', 'kelompok'],
    ['Sektor apa yang dikaji?', 'sektor'],
    ['Keputusan apa yang didukung?', 'keputusan'],
    ['Kapan tenggat pelaporannya?', 'tenggat'],
  ];
  return rows.map(([q, k]) => {
    const ok = String(t[k] || '').trim().length > 0;
    return `<li class="${ok ? 'ok' : 'miss'}"><span class="mark" aria-hidden="true">${ok ? '✓' : '·'}</span>` +
      `<span>${esc(q)} ${ok ? '' : '<em>(belum diisi)</em>'}</span></li>`;
  }).join('');
}

function dataSummary() {
  const perObjek = OBJEK.map(() => ({ total: 0, sek: 0, pri: 0, tinggi: 0 }));
  const perSektor = SEKTOR.map(() => 0);
  let total = 0, sek = 0, pri = 0, tinggi = 0;
  state.data.forEach(d => {
    total++;
    if (d.jenis === 'Sekunder') sek++;
    if (d.jenis === 'Primer') pri++;
    if (d.keyakinan === 'Tinggi') tinggi++;
    const oi = OBJEK.indexOf(d.objek);
    if (oi >= 0) {
      perObjek[oi].total++;
      if (d.jenis === 'Sekunder') perObjek[oi].sek++;
      if (d.jenis === 'Primer') perObjek[oi].pri++;
      if (d.keyakinan === 'Tinggi') perObjek[oi].tinggi++;
    }
    const si = SEKTOR.indexOf(d.sektor);
    if (si >= 0) perSektor[si]++;
  });
  return { total, sek, pri, tinggi, perObjek, perSektor };
}

function objekTable(s) {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan per objek ENA"><table class="summary"><caption>Ringkasan per objek ENA (otomatis)</caption>
    <thead><tr><th>Objek ENA</th><th class="num">Data</th><th class="num">Sekunder</th><th class="num">Primer</th><th class="num">Keyakinan tinggi</th></tr></thead>
    <tbody>${OBJEK.map((o, i) => `<tr><td>${esc(o)}</td><td class="num">${s.perObjek[i].total}</td>` +
      `<td class="num">${s.perObjek[i].sek}</td><td class="num">${s.perObjek[i].pri}</td><td class="num">${s.perObjek[i].tinggi}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td><td class="num">${s.total}</td><td class="num">${s.sek}</td><td class="num">${s.pri}</td><td class="num">${s.tinggi}</td></tr></tfoot>
  </table></div>`;
}

function sektorTable(s) {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan per sektor"><table class="summary"><caption>Ringkasan per sektor (otomatis)</caption>
    <thead><tr><th>Sektor</th><th class="num">Jumlah data</th></tr></thead>
    <tbody>${SEKTOR.map((sec, i) => `<tr><td>${esc(sec)}</td><td class="num">${s.perSektor[i]}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td><td class="num">${s.total}</td></tr></tfoot>
  </table></div>`;
}

function renderStep2() {
  const s = dataSummary();
  const body = state.data.map((d, i) => {
    const summary = badge(d.jenis || 'Jenis?', d.jenis === 'Sekunder' ? 'sec' : 'pri') + ' ' +
      esc(d.objek || 'Objek belum dipilih') + ' — ' + esc(d.temuan || 'belum ada temuan');
    const meta = esc(d.tanggal || '');
    const inner = `<div class="grid grid-3">
      ${field({ label: 'Tanggal', path: `data.${i}.tanggal`, type: 'date' })}
      ${field({ label: 'Jenis data', path: `data.${i}.jenis`, type: 'select', options: JENIS_DATA, rerender: true })}
      ${field({ label: 'Objek ENA', path: `data.${i}.objek`, type: 'select', options: OBJEK, rerender: true })}
      ${field({ label: 'Sumber / metode', path: `data.${i}.sumber`,
        placeholder: 'Dokumen/organisasi, atau KII / FGD / observasi / survei' })}
      ${field({ label: 'Lokasi / wilayah', path: `data.${i}.lokasi` })}
      ${field({ label: 'Sektor', path: `data.${i}.sektor`, type: 'select', options: SEKTOR, rerender: true })}
      ${field({ label: 'Informasi / temuan', path: `data.${i}.temuan`, type: 'textarea', rows: 2, full: true,
        placeholder: 'Satu temuan ringkas dan spesifik' })}
      ${field({ label: 'Angka / ukuran', path: `data.${i}.angka`, placeholder: 'Mis. 12.500 jiwa / 3 dari 5 sumur' })}
      ${field({ label: 'Bukti / triangulasi / mutu', path: `data.${i}.bukti`, type: 'textarea',
        placeholder: 'Siapa yang menyampaikan, seberapa cocok dengan sumber lain' })}
      ${field({ label: 'Keyakinan', path: `data.${i}.keyakinan`, type: 'select', options: KEYAKINAN, rerender: true })}
      ${field({ label: 'Catatan', path: `data.${i}.catatan`, type: 'textarea', full: true })}
    </div>`;
    return itemShell('data', d, i, summary, meta, inner);
  });
  return `<section class="panel">
      <div class="panel-head">
        <div><h2>Data terkumpul</h2><p>Data sekunder dan primer digabung di satu daftar; jenisnya dibedakan di kartu.</p></div>
        <button type="button" class="btn btn-primary" data-add="data">+ Tambah temuan</button>
      </div>
      <div class="tiles">
        <div class="tile"><p class="tile-label">Total data</p><p class="tile-value">${s.total}</p></div>
        <div class="tile"><p class="tile-label">Data sekunder</p><p class="tile-value">${s.sek}</p></div>
        <div class="tile"><p class="tile-label">Data primer</p><p class="tile-value">${s.pri}</p></div>
        <div class="tile"><p class="tile-label">Keyakinan tinggi</p><p class="tile-value">${s.tinggi}</p></div>
      </div>
      <div class="summary-grid">${objekTable(s)}${sektorTable(s)}</div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Temuan</h2>
        <p>Klik judul kartu untuk membuka/menutup. Data yang sudah dimasukkan tetap tersimpan.</p></div></div>
      ${itemsWrap('data', body)}
    </section>
    ${stepActions(2)}`;
}

function renderStep3() {
  const s = dataSummary();
  const body = state.prioritas.map((p, i) => {
    const summary = esc(p.kebutuhan || '(kebutuhan prioritas belum diisi)') +
      (p.prioritas ? ' ' + badge(p.prioritas, p.prioritas.toLowerCase()) : '');
    const meta = esc(p.sektor || '');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Sektor', path: `prioritas.${i}.sektor`, type: 'select', options: SEKTOR })}
      ${field({ label: 'Wilayah', path: `prioritas.${i}.wilayah`, placeholder: 'Kecamatan/desa' })}
      ${field({ label: 'Kelompok sasaran', path: `prioritas.${i}.kelompok`, type: 'select', options: KELOMPOK })}
      ${field({ label: 'Prioritas', path: `prioritas.${i}.prioritas`, type: 'select', options: PRIORITAS })}
      ${field({ label: 'Skor keparahan (1–5)', path: `prioritas.${i}.skor`, type: 'select', options: SCORE,
        help: '1 = ringan, 5 = sangat berat.' })}
      ${field({ label: 'Kebutuhan prioritas', path: `prioritas.${i}.kebutuhan`, type: 'textarea', full: true,
        placeholder: 'Mis. Air minum aman & sanitasi darurat' })}
      ${field({ label: 'Bukti / temuan kunci', path: `prioritas.${i}.bukti`, type: 'textarea', full: true,
        placeholder: 'Temuan dan sumber yang mendukung' })}
    </div>`;
    return itemShell('prioritas', p, i, summary, meta, inner);
  });
  const asumsiBody = state.asumsi.map((a, i) => {
    const summary = esc(a.asumsi || '(asumsi kunci belum diisi)') +
      (a.status ? ' ' + badge(a.status === 'Tidak didukung' ? 'Tidak didukung' : a.status,
        a.status === 'Didukung' ? 'rendah' : a.status === 'Didukung dengan catatan' ? 'sedang' : 'tinggi') : '');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Asumsi kunci / kesenjangan informasi', path: `asumsi.${i}.asumsi`, type: 'textarea', full: true })}
      ${field({ label: 'Dasar / bukti', path: `asumsi.${i}.dasar`, type: 'textarea' })}
      ${field({ label: 'Jika salah → dampak', path: `asumsi.${i}.dampak`, type: 'textarea' })}
      ${field({ label: 'Status asumsi', path: `asumsi.${i}.status`, type: 'select', options: STATUS_ASUMSI, full: true })}
    </div>`;
    return itemShell('asumsi', a, i, summary, '', inner);
  });
  return `<section class="panel">
      <h2>Ringkasan otomatis dari data</h2>
      <p class="hint">Angka di bawah dihitung dari langkah Data. Bila masih kosong, kembali ke langkah Data.</p>
      <div class="summary-grid">${objekTable(s)}${sektorTable(s)}</div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Kebutuhan prioritas</h2><p>Urutkan dari yang paling mendesak. Cukup 1–3 baris dulu.</p></div>
        <button type="button" class="btn btn-primary" data-add="prioritas">+ Tambah kebutuhan prioritas</button>
      </div>
      ${itemsWrap('prioritas', body)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Asumsi kunci &amp; kesenjangan informasi</h2><p>Hal yang dianggap benar tetapi perlu dicek; catat dampaknya bila keliru.</p></div>
        <button type="button" class="btn btn-secondary" data-add="asumsi">+ Tambah asumsi</button>
      </div>
      ${itemsWrap('asumsi', asumsiBody)}
    </section>
    ${stepActions(3)}`;
}

function factorScore(f) {
  const k = Number(f.kemungkinan), d = Number(f.dampak);
  if (!k || !d) return null;
  return k * d;
}

function renderStep4() {
  const factorBody = state.faktor.map((f, i) => {
    const summary = esc(f.faktor || '(faktor belum diisi)') +
      (f.tipe ? ' ' + badge(f.tipe, f.tipe === 'Risiko' ? 'tinggi' : 'rendah') : '');
    const meta = 'Skor ' + esc(factorScore(f) == null ? '—' : factorScore(f));
    const inner = `<div class="grid grid-3">
      ${field({ label: 'Faktor perubahan', path: `faktor.${i}.faktor`, full: true,
        placeholder: 'Mis. Curah hujan tinggi berlanjut 2 minggu' })}
      ${field({ label: 'Tipe', path: `faktor.${i}.tipe`, type: 'select', options: TIPE_FAKTOR })}
      ${field({ label: 'Kemungkinan (1–5)', path: `faktor.${i}.kemungkinan`, type: 'select', options: SCORE })}
      ${field({ label: 'Dampak (1–5)', path: `faktor.${i}.dampak`, type: 'select', options: SCORE })}
      ${field({ label: 'Catatan / sumber', path: `faktor.${i}.catatan`, full: true,
        placeholder: 'Mis. prakiraan BMKG, informasi warga, laporan mitra' })}
    </div>
    <div class="score-bar"><span>Skor (Kemungkinan × Dampak):</span>
      <strong class="score-value" data-factor-score="${i}">${factorScore(f) == null ? '—' : factorScore(f)}</strong></div>`;
    return itemShell('faktor', f, i, summary, meta, inner);
  });
  const intiBody = state.asumsiInti.map((a, i) => {
    const summary = esc(a.asumsi || '(asumsi inti belum diisi)');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Asumsi inti', path: `asumsiInti.${i}.asumsi`, type: 'textarea', full: true,
        placeholder: 'Mis. Jalan menuju 3 desa tetap terbuka 2 minggu ke depan' })}
      ${field({ label: 'Dasar / bukti', path: `asumsiInti.${i}.dasar`, type: 'textarea' })}
      ${field({ label: 'Jika salah → implikasi', path: `asumsiInti.${i}.implikasi`, type: 'textarea' })}
    </div>`;
    return itemShell('asumsiInti', a, i, summary, '', inner);
  });
  const skenarioBody = state.skenario.map((sk, i) => {
    const summary = esc(sk.skenario || '(skenario belum dipilih)') + ' — ' + esc(sk.pemicu || 'pemicu belum diisi');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Skenario', path: `skenario.${i}.skenario`, type: 'select', options: SKENARIO })}
      ${field({ label: 'Pemicu / indikator', path: `skenario.${i}.pemicu`, type: 'textarea' })}
      ${field({ label: 'Asumsi kunci', path: `skenario.${i}.asumsi`, type: 'textarea' })}
      ${field({ label: 'Dampak kemanusiaan', path: `skenario.${i}.dampak`, type: 'textarea' })}
      ${field({ label: 'Kebutuhan prioritas', path: `skenario.${i}.kebutuhan`, type: 'textarea' })}
      ${field({ label: 'Respons / antisipasi', path: `skenario.${i}.respons`, type: 'textarea' })}
    </div>`;
    return itemShell('skenario', sk, i, summary, esc(sk.skenario || ''), inner);
  });
  return `<section class="panel">
      <div class="panel-head">
        <div><h2>A. Faktor perubahan</h2><p>Apa yang bisa berubah dan seberapa besar pengaruhnya? Skor dihitung otomatis.</p></div>
        <button type="button" class="btn btn-primary" data-add="faktor">+ Tambah faktor</button>
      </div>
      ${itemsWrap('faktor', factorBody)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>B. Asumsi inti</h2><p>Bila asumsi ini salah, rencana perlu berubah. Catat implikasinya.</p></div>
        <button type="button" class="btn btn-secondary" data-add="asumsiInti">+ Tambah asumsi inti</button>
      </div>
      ${itemsWrap('asumsiInti', intiBody)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>C. Skenario</h2><p>Minimal isi <strong>Most likely</strong> dan <strong>Worst case</strong>.</p></div>
        <button type="button" class="btn btn-primary" data-add="skenario">+ Tambah skenario</button>
      </div>
      ${itemsWrap('skenario', skenarioBody)}
    </section>
    ${stepActions(4)}`;
}

function computeOpsi() {
  const totals = state.opsi.map(o => {
    const ks = o.kriteria || [];
    if (ks.length !== 8) return null;
    const nums = ks.map(v => Number(v));
    if (nums.some(n => !Number.isFinite(n) || n < 1 || n > 5)) return null;
    return nums.reduce((a, b) => a + b, 0);
  });
  const ranks = totals.map(t => (t == null ? null : 1 + totals.filter(x => x != null && x > t).length));
  return { totals, ranks };
}

function opsiSummaryHtml() {
  const { totals, ranks } = computeOpsi();
  const rows = state.opsi.map((o, i) => ({ o, i, total: totals[i], rank: ranks[i] }))
    .filter(r => r.total != null)
    .sort((a, b) => a.rank - b.rank || b.total - a.total);
  const incomplete = state.opsi.length - rows.length;
  if (!state.opsi.length) return '<p class="hint">Belum ada opsi respons.</p>';
  if (!rows.length) {
    return `<p class="hint">${incomplete} opsi sudah ditambahkan, tetapi skor 8 kriteria belum lengkap semua. Lengkapi skor untuk melihat peringkat.</p>`;
  }
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Peringkat opsi respons"><table class="summary"><thead><tr><th class="num">Peringkat</th><th>Opsi</th><th>Sektor</th><th class="num">Skor (maks 40)</th><th>Status</th></tr></thead><tbody>` +
    rows.map(r => `<tr><td class="num"><strong>${r.rank}</strong></td><td>${esc(r.o.opsi || '(tanpa nama)')}</td>` +
      `<td>${esc(r.o.sektor || '—')}</td><td class="num"><strong>${r.total}</strong></td>` +
      `<td>${esc(r.o.status || '—')}</td></tr>`).join('') +
    `</tbody></table></div>` +
    (incomplete ? `<p class="hint">${incomplete} opsi lain belum lengkap skornya.</p>` : '');
}

function renderStep5() {
  const { totals, ranks } = computeOpsi();
  const body = state.opsi.map((o, i) => {
    const scoreText = totals[i] == null ? 'skor belum lengkap' : 'skor ' + totals[i];
    const summary = esc(o.opsi || '(opsi respons belum diisi)') + ' <span class="badge">' + scoreText + '</span>';
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Nama opsi respons', path: `opsi.${i}.opsi`, full: true, req: true,
        placeholder: 'Mis. Distribusi air bersih & sanitasi darurat' })}
      ${field({ label: 'Sektor', path: `opsi.${i}.sektor`, type: 'select', options: SEKTOR })}
      ${field({ label: 'Waktu & durasi', path: `opsi.${i}.waktu`, placeholder: 'Mis. 1 minggu; bisa diperpanjang' })}
      ${field({ label: 'Sasaran', path: `opsi.${i}.sasaran`, placeholder: 'Kelompok & jumlah' })}
      ${field({ label: 'Hasil yang diharapkan', path: `opsi.${i}.hasil`, placeholder: 'Perubahan yang diharapkan' })}
      ${field({ label: 'Skala (jiwa/KK)', path: `opsi.${i}.skala`, type: 'number', min: 0 })}
      ${field({ label: 'Biaya total (Rp)', path: `opsi.${i}.biaya`, type: 'number', min: 0 })}
      ${field({ label: 'Status rekomendasi', path: `opsi.${i}.status`, type: 'select', options: STATUS_OPSI })}
      ${field({ label: 'Catatan', path: `opsi.${i}.catatan` })}
    </div>
    <h3>Skor kriteria (1–5; 5 = paling baik)</h3>
    <div class="score-grid">
      ${KRITERIA.map((k, j) => field({ label: (j + 1) + '. ' + k, path: `opsi.${i}.kriteria.${j}`,
        type: 'select', options: SCORE })).join('')}
    </div>
    <div class="score-bar">
      <span>Skor total:</span><strong class="score-value" data-opsi-total="${i}">${totals[i] == null ? '—' : totals[i]}</strong><span>/ 40</span>
      <span class="score-rank">Peringkat: <span data-opsi-rank="${i}">${ranks[i] == null ? '—' : ranks[i]}</span></span>
    </div>`;
    return itemShell('opsi', o, i, summary, fmtRp(o.biaya), inner);
  });
  return `<section class="panel">
      <h2>Peringkat opsi (otomatis)</h2>
      <p class="hint">Skor total = jumlah 8 kriteria. Peringkat diperbarui otomatis saat skor berubah.</p>
      <div id="opsiSummary">${opsiSummaryHtml()}</div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Daftar opsi respons</h2><p>Bandingkan minimal 2 opsi; skor kriteria menentukan peringkat.</p></div>
        <button type="button" class="btn btn-primary" data-add="opsi">+ Tambah opsi</button>
      </div>
      ${itemsWrap('opsi', body)}
    </section>
    ${stepActions(5)}`;
}

function topOpsi() {
  const { totals, ranks } = computeOpsi();
  let best = null;
  state.opsi.forEach((o, i) => {
    if (totals[i] == null) return;
    if (!best || ranks[i] < best.rank || (ranks[i] === best.rank && totals[i] > best.total)) {
      best = { o, total: totals[i], rank: ranks[i], i };
    }
  });
  return best;
}

function buildLaporanAuto() {
  const t = state.tujuan;
  const s = dataSummary();
  const top = topOpsi();
  const pri = state.prioritas;
  const secSources = [...new Set(state.data.filter(d => d.jenis === 'Sekunder').map(d => d.sumber).filter(Boolean))];
  const priSources = [...new Set(state.data.filter(d => d.jenis === 'Primer').map(d => d.sumber).filter(Boolean))];
  const formatPri = p => p ? [
    p.kebutuhan || '(kebutuhan belum diisi)',
    [p.sektor, p.wilayah].filter(Boolean).join(', '),
    p.kelompok ? 'kelompok: ' + p.kelompok : '',
    p.prioritas ? 'prioritas ' + p.prioritas : '',
    p.skor ? 'skor keparahan ' + p.skor + '/5' : '',
    p.bukti ? 'bukti: ' + p.bukti : '',
  ].filter(Boolean).join(' — ') : '';
  const skenarioList = state.skenario;
  const skUtama = skenarioList.find(x => x.skenario === 'Most likely') || skenarioList[0];
  const formatSk = sk => sk ? [
    sk.skenario || '',
    sk.pemicu ? 'Pemicu: ' + sk.pemicu : '',
    sk.dampak ? 'Dampak: ' + sk.dampak : '',
    sk.kebutuhan ? 'Kebutuhan: ' + sk.kebutuhan : '',
    sk.respons ? 'Respons: ' + sk.respons : '',
  ].filter(Boolean).join('. ') : '';
  return {
    judul: t.nama,
    lokasiTanggal: [t.wilayah, new Date().toISOString().slice(0, 10)].filter(Boolean).join(' · '),
    tim: t.tim,
    jenisKoordinasi: [t.jenisKrisis, t.tipeKoordinasi].filter(Boolean).join(' / '),
    konteks: t.nama ? t.nama + (t.wilayah ? ' — wilayah ' + t.wilayah : '') + '.' : '',
    alasan: t.alasan,
    tujuan: t.tujuan,
    kerangkaWaktu: t.tenggat,
    metode: (s.total ? `${s.total} temuan data (${s.sek} sekunder, ${s.pri} primer).` : '') +
      (secSources.length ? ` Data sekunder: ${secSources.join('; ')}.` : '') +
      (priSources.length ? ` Data primer: ${priSources.join('; ')}.` : ''),
    kondisi: (s.total ? `${s.total} temuan terkumpul (${s.sek} sekunder, ${s.pri} primer; ${s.tinggi} berkeyakinan tinggi). ` : '') +
      (pri[0] && pri[0].bukti ? `Temuan kunci: ${pri[0].bukti}` : (state.data[0] && state.data[0].temuan ? `Temuan kunci: ${state.data[0].temuan}` : '')),
    prioritas1: formatPri(pri[0]),
    prioritas2: formatPri(pri[1]),
    prioritas3: formatPri(pri[2]),
    skenarioUtama: formatSk(skUtama),
    opsiUtama: top ? `${top.o.opsi || '(tanpa nama)'} (skor ${top.total}/40, peringkat ${top.rank}` +
      (top.o.status ? `, ${top.o.status}` : '') + ')' + (top.o.hasil ? ` — ${top.o.hasil}` : '') : '',
    rencanaOperasi: top ? `${top.o.opsi || '(tanpa nama)'}: ${[top.o.hasil, top.o.waktu, top.o.sasaran].filter(Boolean).join('; ')}` +
      (top.o.biaya !== '' && top.o.biaya != null ? `; perkiraan biaya ${fmtRp(top.o.biaya)}` : '') + '.' : '',
  };
}

function laporanSummaryHtml() {
  const s = dataSummary();
  const top = topOpsi();
  const { ranks, totals } = computeOpsi();
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan otomatis laporan"><table class="summary"><tbody>
    <tr><td>Jumlah data terkumpul</td><td class="num"><strong>${s.total}</strong></td></tr>
    <tr><td>Data sekunder / primer</td><td class="num"><strong>${s.sek} / ${s.pri}</strong></td></tr>
    <tr><td>Kebutuhan prioritas terdaftar</td><td class="num"><strong>${state.prioritas.length}</strong></td></tr>
    <tr><td>Skenario &amp; faktor perubahan</td><td class="num"><strong>${state.skenario.length} / ${state.faktor.length}</strong></td></tr>
    <tr><td>Opsi respons (lengkap skornya)</td><td class="num"><strong>${totals.filter(t => t != null).length} dari ${state.opsi.length}</strong></td></tr>
    <tr><td>Opsi peringkat 1</td><td class="num"><strong>${top ? esc(top.o.opsi || '(tanpa nama)') + ' — skor ' + top.total + '/40' : '—'}</strong></td></tr>
  </tbody></table></div>`;
}

function renderStep6() {
  const sections = LAPORAN.map(sec => `<section class="panel">
      <h2>${esc(sec.title)}</h2>
      <div class="grid grid-2">
        ${sec.fields.map(f => field({
          label: f.label, path: `laporan.${f.key}`, type: f.type || 'text',
          full: !!f.full, rows: 2, help: f.help || '', rerender: false,
        })).join('')}
      </div>
    </section>`).join('');
  return `<section class="panel" data-print-hide="1">
      <div class="panel-head">
        <div><h2>Bantu isi laporan</h2>
          <p>Tombol ini mengisi kolom yang masih kosong dari langkah sebelumnya. Kolom yang sudah ditulis tidak ditimpa.</p></div>
        <div class="actions">
          <button type="button" class="btn btn-secondary" data-action="auto">Isi otomatis dari langkah sebelumnya</button>
          <button type="button" class="btn btn-primary" data-action="print">Cetak / Simpan PDF</button>
        </div>
      </div>
      <h3>Ringkasan otomatis</h3>
      <div id="laporanSummary">${laporanSummaryHtml()}</div>
    </section>
    ${sections}
    ${stepActions(6)}`;
}

function stepActions(step) {
  return `<div class="step-actions">
      <div>${step > 1 ? `<button type="button" class="btn btn-ghost" data-nav="${step - 1}">← Langkah ${step - 1}: ${STEP_TITLES[step - 2]}</button>` : ''}</div>
      <div>${step < 6 ? `<button type="button" class="btn btn-primary" data-nav="${step + 1}">Langkah ${step + 1}: ${STEP_TITLES[step]} →</button>` : ''}</div>
    </div>`;
}

/* ---------------------------------------------------------------- derived */

function stepDone() {
  const t = state.tujuan;
  const s1 = ['nama', 'wilayah', 'tujuan', 'sektor', 'keputusan'].every(k => String(t[k] || '').trim().length > 0);
  const s2 = state.data.length > 0;
  const s3 = state.prioritas.length > 0;
  const s4 = state.skenario.length > 0;
  const s5 = state.opsi.length > 0;
  const s6 = Object.values(state.laporan).some(v => String(v || '').trim().length > 0);
  return [s1, s2, s3, s4, s5, s6];
}

function renderNav() {
  const done = stepDone();
  nav.innerHTML = STEP_TITLES.map((title, i) => {
    const n = i + 1;
    const cls = (n === currentStep ? 'on ' : '') + (done[i] ? 'ok' : '');
    return `<li${cls ? ` class="${cls.trim()}"` : ''}><button type="button" class="flow-btn" data-step="${n}"${n === currentStep ? ' aria-current="step"' : ''}>` +
      `<span class="n" aria-hidden="true">${done[i] ? '✓' : n}</span><span>${esc(title)}</span>` +
      (done[i] ? '<span class="visually-hidden"> (selesai)</span>' : '') + '</button></li>';
  }).join('');
}

function updateProgress() {
  const done = stepDone();
  const count = done.filter(Boolean).length;
  const bar = $('#progressBar');
  const text = $('#progressText');
  if (bar) bar.value = count;
  if (text) text.textContent = count + ' dari 6 langkah';
}

function updateDerived() {
  updateProgress();
  renderNav();
  const tor = $('#torCheck');
  if (tor) tor.innerHTML = torCheckHtml();
  $$('[data-factor-score]').forEach(el => {
    const i = Number(el.dataset.factorScore);
    const f = state.faktor[i];
    const sc = f ? factorScore(f) : null;
    el.textContent = sc == null ? '—' : String(sc);
    const summaryMeta = el.closest('details.item') && $('.summary-meta', el.closest('details.item'));
    if (summaryMeta) summaryMeta.textContent = 'Skor ' + (sc == null ? '—' : sc);
  });
  const { totals, ranks } = computeOpsi();
  $$('[data-opsi-total]').forEach(el => {
    const i = Number(el.dataset.opsiTotal);
    el.textContent = totals[i] == null ? '—' : String(totals[i]);
  });
  $$('[data-opsi-rank]').forEach(el => {
    const i = Number(el.dataset.opsiRank);
    el.textContent = ranks[i] == null ? '—' : String(ranks[i]);
  });
  const summary = $('#opsiSummary');
  if (summary) summary.innerHTML = opsiSummaryHtml();
  const lap = $('#laporanSummary');
  if (lap) lap.innerHTML = laporanSummaryHtml();
}

/* ---------------------------------------------------------------- render */

function renderStep() {
  if (currentStep === 1) app.innerHTML = wrapHead(1) + renderStep1();
  else if (currentStep === 2) app.innerHTML = wrapHead(2) + renderStep2();
  else if (currentStep === 3) app.innerHTML = wrapHead(3) + renderStep3();
  else if (currentStep === 4) app.innerHTML = wrapHead(4) + renderStep4();
  else if (currentStep === 5) app.innerHTML = wrapHead(5) + renderStep5();
  else app.innerHTML = wrapHead(6) + renderStep6();
  updateDerived();
}

function wrapHead(step) {
  const [h, p] = STEP_HEADINGS[step - 1];
  return `<header class="step-head"><h1>${esc(h)}</h1><p>${esc(p)}</p></header>`;
}

function renderAll() {
  renderNav();
  renderStep();
}

function goStep(n) {
  n = Math.max(1, Math.min(6, Number(n)));
  currentStep = n;
  state.ui.step = n;
  saveState();
  renderStep();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------------------------------------------------------------- CRUD */

function addItem(coll) {
  let item;
  if (coll === 'data') {
    item = { id: uid(), tanggal: new Date().toISOString().slice(0, 10), jenis: '', sumber: '', lokasi: '',
      sektor: '', objek: '', temuan: '', angka: '', bukti: '', keyakinan: '', catatan: '' };
  } else if (coll === 'prioritas') {
    item = { id: uid(), sektor: '', wilayah: '', kelompok: '', bukti: '', skor: '', kebutuhan: '', prioritas: '' };
  } else if (coll === 'asumsi') {
    item = { id: uid(), asumsi: '', dasar: '', dampak: '', status: '' };
  } else if (coll === 'faktor') {
    item = { id: uid(), faktor: '', tipe: '', kemungkinan: '', dampak: '', catatan: '' };
  } else if (coll === 'asumsiInti') {
    item = { id: uid(), asumsi: '', dasar: '', implikasi: '' };
  } else if (coll === 'skenario') {
    item = { id: uid(), skenario: '', pemicu: '', asumsi: '', dampak: '', kebutuhan: '', respons: '' };
  } else if (coll === 'opsi') {
    item = { id: uid(), opsi: '', sektor: '', waktu: '', sasaran: '', hasil: '', skala: '', biaya: '',
      kriteria: ['', '', '', '', '', '', '', ''], status: '', catatan: '' };
  }
  state[coll].push(item);
  if (openCards[coll]) openCards[coll].add(item.id);
  saveState();
  renderStep();
  const el = app.querySelector(`details.item[data-id="${item.id}"]`);
  if (el) el.scrollIntoView({ behavior: 'auto', block: 'nearest' });
}

function delItem(coll, id) {
  const arr = state[coll] || [];
  const idx = arr.findIndex(x => x.id === id);
  if (idx < 0) return;
  if (!window.confirm('Hapus kartu ini? Data di dalamnya akan hilang.')) return;
  arr.splice(idx, 1);
  if (openCards[coll]) openCards[coll].delete(id);
  saveState();
  renderStep();
}

/* ---------------------------------------------------------------- auto report */

function autoFillLaporan() {
  const auto = buildLaporanAuto();
  let filled = 0;
  Object.keys(auto).forEach(k => {
    if (!(k in state.laporan)) return;
    const val = String(auto[k] || '').trim();
    if (!String(state.laporan[k] || '').trim() && val) {
      state.laporan[k] = val;
      filled++;
    }
  });
  saveState();
  renderStep();
  toast(filled ? filled + ' kolom kosong diisi dari langkah sebelumnya. Periksa dan lengkapi.' :
    'Tidak ada kolom kosong yang bisa diisi otomatis.');
}

/* ---------------------------------------------------------------- events */

app.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { addItem(add.dataset.add); return; }
  const del = e.target.closest('[data-del]');
  if (del) { delItem(del.dataset.del, del.dataset.id); return; }
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) { goStep(navBtn.dataset.nav); return; }
  const action = e.target.closest('[data-action]');
  if (action) {
    if (action.dataset.action === 'auto') autoFillLaporan();
    if (action.dataset.action === 'print') window.print();
  }
});

nav.addEventListener('click', e => {
  const tab = e.target.closest('[data-step]');
  if (tab) goStep(tab.dataset.step);
});

function handleFieldChange(target) {
  const path = target.dataset.path;
  if (!path) return false;
  setPath(state, path, target.value);
  saveState();
  if (target.dataset.rerender === '1') {
    renderStep();
  } else {
    updateDerived();
  }
  return true;
}

app.addEventListener('input', e => {
  if (e.target && e.target.dataset && e.target.dataset.path) handleFieldChange(e.target);
});

app.addEventListener('change', e => {
  const t = e.target;
  if (t && t.dataset && t.dataset.path && t.dataset.rerender === '1') {
    handleFieldChange(t);
  }
});

document.addEventListener('toggle', e => {
  const d = e.target;
  if (!d || !d.matches || !d.matches('details.item')) return;
  const coll = d.dataset.coll;
  if (!openCards[coll]) openCards[coll] = new Set();
  if (d.open) openCards[coll].add(d.dataset.id);
  else openCards[coll].delete(d.dataset.id);
}, true);

/* ---------------------------------------------------------------- data file ops */

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ena-toolkit-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('File JSON diunduh. Simpan sebagai cadangan.');
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('format');
      if (!window.confirm('Ganti seluruh data saat ini dengan isi file impor?')) return;
      state = mergeState(parsed);
      currentStep = Number(state.ui.step) || 1;
      COLLS.forEach(c => { openCards[c] = new Set(); });
      saveState();
      renderAll();
      toast('Data berhasil diimpor.');
    } catch (err) {
      toast('Gagal membaca file JSON. Pastikan file hasil ekspor ENA Toolkit.');
    }
  };
  reader.readAsText(file);
}

function resetAll() {
  if (!window.confirm('Hapus semua data di browser ini dan mulai dari kosong?')) return;
  state = defaultState();
  currentStep = 1;
  COLLS.forEach(c => { openCards[c] = new Set(); });
  try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
  saveState();
  renderAll();
  toast('Data direset. Mulai lagi dari langkah 1.');
}

$('#btnExport').addEventListener('click', exportJson);
$('#btnImport').addEventListener('click', () => $('#fileImport').click());
$('#fileImport').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (f) importJson(f);
  e.target.value = '';
});
$('#btnReset').addEventListener('click', resetAll);

const themeBtn = $('#theme-toggle');
function syncThemeButton() {
  if (!themeBtn) return;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const label = dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('theme', next); } catch (err) { /* ignore */ }
    syncThemeButton();
  });
  syncThemeButton();
}

let printThemeWasDark = false;
window.addEventListener('beforeprint', () => {
  printThemeWasDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (printThemeWasDark) document.documentElement.removeAttribute('data-theme');
});
window.addEventListener('afterprint', () => {
  if (printThemeWasDark) document.documentElement.setAttribute('data-theme', 'dark');
  printThemeWasDark = false;
});

/* ---------------------------------------------------------------- init */

renderAll();
saveState();
