import assert from 'node:assert/strict';
import { crearAzar } from '../src/nucleo/azar.js';

const a1 = crearAzar(42);
const a2 = crearAzar(42);
const b = crearAzar(99);

const seq1 = Array.from({ length: 10 }, () => a1.siguiente());
const seq2 = Array.from({ length: 10 }, () => a2.siguiente());
assert.deepEqual(seq1, seq2);
assert.ok(seq1.every((x) => x >= 0 && x < 1));
assert.notDeepEqual(seq1, Array.from({ length: 10 }, () => b.siguiente()));

for (let i = 0; i < 50; i += 1) {
  const n = a1.entero(3, 7);
  assert.ok(Number.isInteger(n) && n >= 3 && n <= 7);
  assert.equal(a1.entero(5, 5), 5);
  assert.ok(['x', 'y', 'z'].includes(a1.elegir(['x', 'y', 'z'])));
  assert.equal(typeof a1.moneda(), 'boolean');
}

const original = [1, 2, 3, 4, 5];
const mezclada = a1.mezclar(original);
assert.deepEqual(original, [1, 2, 3, 4, 5]);
assert.deepEqual([...mezclada].sort((x, y) => x - y), original);

const muestra = a1.muestra(original, 3);
assert.equal(muestra.length, 3);
assert.equal(new Set(muestra).size, 3);
assert.ok(muestra.every((x) => original.includes(x)));

console.log('azar: ok');
