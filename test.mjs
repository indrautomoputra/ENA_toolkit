import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('app.js', import.meta.url), 'utf8');
const matriks = new Function(src.match(/function matriks\([\s\S]*?\r?\n}/)[0] + '; return matriks;')();

const m = matriks(
  [{ sektor: 'Kesehatan', lokasi: 'Desa A' }, { sektor: 'Kesehatan', lokasi: ' desa  a ' }, { sektor: '', lokasi: 'Desa A' }],
  [{ sektor: 'Kesehatan', wilayah: 'Desa A', skor: '2' }, { sektor: 'Kesehatan', wilayah: 'Desa A', skor: '4' },
    { sektor: 'Pendidikan', wilayah: 'Desa B', skor: '' }],
);
assert.deepEqual(m.wilayah, [['desa a', 'Desa A'], ['desa b', 'Desa B']]);
assert.deepEqual(m.sel['Kesehatan|desa a'], { temuan: 2, skor: 4 });
assert.deepEqual(m.sel['Pendidikan|desa b'], { temuan: 0, skor: 0 });
assert.equal(m.lepas, 1);
const pin = new Function(src.match(/function pin\([\s\S]*?\r?\n}/)[0] + '; return pin;')();
assert.equal(pin({}).butuh, null);
assert.equal(pin({ pinSedang: '100', pinBerat: '50' }).belum, null);
assert.equal(pin({ pinSedang: '100', pinBerat: '50', terjangkau: '0' }).belum, 150);
assert.equal(pin({ pinBerat: '50', terjangkau: '80' }).belum, 0);
const hitungPin = new Function(src.match(/function hitungPin\([\s\S]*?\r?\n}/)[0] + '; return hitungPin;')();
const k = { terdampak: '12500', satuan: 'Orang', jiwaKK: '', persenBerat: '36', persenSedang: '64', terjangkau: '2000' };
assert.deepEqual(hitungPin(k), { orang: 12500, pinBerat: 4500, pinSedang: 8000, tidak: 0, terjangkau: '2000' });
assert.equal(pin(hitungPin(k)).belum, 10500);
assert.equal(pin(hitungPin({ ...k, terjangkau: '' })).belum, null);
assert.equal(hitungPin({ ...k, satuan: 'KK', jiwaKK: '3.5', terdampak: '100' }).orang, 350);
assert.equal(hitungPin({ ...k, satuan: 'KK' }), null);
assert.equal(hitungPin({ ...k, persenSedang: '' }), null);
assert.ok(hitungPin({ ...k, persenBerat: '40' }).salah);
assert.ok(hitungPin({ ...k, terjangkau: '-1' }).salah);
assert.equal(hitungPin({ ...k, terdampak: '3', persenBerat: '50', persenSedang: '50' }).tidak, 0);
const ambil = nama => new Function(src.match(new RegExp(`function ${nama}\\([\\s\\S]*?\\r?\\n}`))[0] + `; return ${nama};`)();
const pilihUsulan = ambil('pilihUsulan');
const o = (opsi, kebutuhanId, status = '') => ({ opsi, kebutuhanId, status });
assert.equal(pilihUsulan([o('A', 'k1', 'Tidak direkomendasikan'), o('B', 'k1')], [40, 20], 'k1').o.opsi, 'B');
assert.equal(pilihUsulan([o('A', 'k1'), o('B', 'k1', 'Direkomendasikan')], [40, 20], 'k1').o.opsi, 'B');
assert.equal(pilihUsulan([o('A', 'k2'), o('B', 'k1')], [40, null], 'k1'), null);
assert.deepEqual(pilihUsulan([o('A', 'k1'), o('B', 'k1')], [30, 30], 'k1').seri.map(x => x.opsi), ['B']);
const bukti = ambil('buktiKebutuhan')(
  [{ sektor: 'Kesehatan', lokasi: ' desa  a', keyakinan: 'Rendah' }, { sektor: 'Kesehatan', lokasi: 'Desa A', jumlahSumber: '3 atau lebih' }, { sektor: 'Kesehatan', lokasi: 'Desa B' }],
  { sektor: 'Kesehatan', wilayah: 'Desa A' });
assert.deepEqual(bukti, { total: 2, tri: 1, keyakinan: [['Rendah', 1], ['Belum dinilai', 1]] });
const terbalik = ambil('urutanTerbalik');
const skor = (...n) => n.map(s => ({ skor: s }));
assert.deepEqual(terbalik(skor('4', '3', '5', '4')), { atas: 0, bawah: 2 });
assert.deepEqual(terbalik(skor('5', '3', '4')), { atas: 1, bawah: 2 });
assert.equal(terbalik(skor('5', '4', '4', '')), null);
assert.equal(terbalik(skor('', '5')), null);
const lap = (sumber, waktu, mengungsi, x = {}) => ({ wilayah: 'Desa A', jenis: 'Pemerintah', sumber, waktu, mengungsi, ...x });
const dampak = (...l) => ambil('ringkasDampak')(l, [['mengungsi', 'Mengungsi']], ['Pemerintah', 'Media']);
const media = { jenis: 'Media' };
let [r] = dampak(lap('BPBD', '2026-01-02', '1200'), lap('BPBD', '2026-01-01', '800', { wilayah: ' desa  a' }), lap('Koran', '2026-01-03', '2000', media));
assert.deepEqual([r.acuan.angka, r.acuan.ubah, r.lain.length, r.beda], [1200, 400, 1, true]);
// Media yang mengutip BPBD bukan sumber kedua.
[r] = dampak(lap('BPBD', '2026-01-02', '1200'), lap('Koran', '2026-01-02', '1200', { ...media, kutip: 'bpbd' }));
assert.deepEqual([r.lain.length, r.beda, r.acuan.laporan.sumber], [0, false, 'BPBD']);
assert.equal(dampak(lap('BPBD', '', ''), lap('Koran', '', '5', { status: 'Dibantah' })).length, 0);
assert.equal(dampak(lap('BPBD', '2026-01-02', '0'))[0].acuan.angka, 0);
const wash = { sektor: 'WASH', wilayah: 'Desa A' };
const peta = ambil('petaRespons')([{ ...wash, organisasi: 'PMI', status: 'Berjalan', orang: '800' }, { ...wash, wilayah: ' desa  a', organisasi: 'BPBD', status: 'Selesai', orang: '300' },
  { sektor: 'Pangan', wilayah: 'Desa A', organisasi: 'PMI', status: 'Direncanakan', orang: '9' }], [{ sektor: 'Hunian', wilayah: 'Desa B' }]);
assert.deepEqual([peta.sel['WASH|desa a'].org.length, peta.sel['WASH|desa a'].min, peta.sel['WASH|desa a'].maks], [2, 800, 1100]);
assert.deepEqual([peta.sel['Pangan|desa a'].org.length, peta.sel['Pangan|desa a'].min, peta.sel['Hunian|desa b'].butuh], [0, null, true]);
const hitungBantuan = ambil('hitungBantuan');
const barang = ['hari', 'per', 'bulan', 'kk', 'orang'].map(d => ({ key: d, label: d, dasar: d }));
const b = { orang: '101', jiwaKK: '4', hari: '30', standar: { hari: '15', per: '20', bulan: '250', kk: '2', orang: '1' }, harga: { kk: '1000' } };
assert.deepEqual(hitungBantuan(b, barang).baris.map(x => x.jumlah), [45450, 6, 26, 52, 101]);
assert.deepEqual([hitungBantuan(b, barang).total, hitungBantuan(b, barang).tanpaHarga], [52000, 4]);
assert.equal(hitungBantuan({ ...b, orang: '' }, barang), null);
assert.ok(hitungBantuan({ ...b, standar: { per: '0' } }, barang).salah);
assert.equal(hitungBantuan({ ...b, jiwaKK: '' }, barang).baris[3].jumlah, null);
const hitungSampel = ambil('hitungSampel');
const sm = { populasi: '1000', kepercayaan: '95', margin: '5', desain: '1', cadangan: '10' };
assert.deepEqual(hitungSampel(sm), { minimum: 278, target: 309 });
assert.equal(hitungSampel({ ...sm, populasi: '20', desain: '2' }).target, 20);
assert.equal(hitungSampel({ ...sm, margin: '' }), null);
assert.ok(hitungSampel({ ...sm, margin: '0' }).salah);
const jd = { tim: 'Tim A', tanggal: '2026-01-11', jam: '08:00' };
assert.deepEqual(ambil('bentrokJadwal')([jd, { ...jd, tim: 'tim a ' }, { ...jd, jam: '' }, { ...jd, tim: 'Tim B' }]), [true, true, false, false]);
assert.ok(hitungSampel({ ...sm, cadangan: '100' }).salah);
assert.ok(hitungPin({ ...k, satuan: 'KK', jiwaKK: '0' }).salah);
assert.equal(hitungPin({ ...k, persenBerat: '33.4', persenSedang: '66.6' }).tidak, 0);
const bacaAngka = ambil('bacaAngka');
assert.deepEqual(['12.500', '12500', 'Rp 437.500.000', '-50', '007', ''].map(v => bacaAngka(v, 'bulat')), ['12500', '12500', '437500000', '50', '7', '']);
assert.deepEqual(['3,8', '3.8', '-1'].map(v => bacaAngka(v, 'desimal')), ['3.8', '3.8', '-1']);
assert.equal(ambil('satuTitik')('Air minum.. Lalu... selesai.'), 'Air minum. Lalu... selesai.');
assert.deepEqual(ambil('teksSemua')({ a: 7, b: null, c: ['x', 4], d: {} }), { a: '7', b: '', c: ['x', '4'], d: '' });
console.log('ok');
