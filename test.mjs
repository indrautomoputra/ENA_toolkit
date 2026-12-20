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
console.log('ok');
