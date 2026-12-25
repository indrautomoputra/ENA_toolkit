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
console.log('ok');
