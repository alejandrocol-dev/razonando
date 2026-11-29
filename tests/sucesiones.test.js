import assert from 'node:assert/strict';
import { fr, mas, por, sobre, elevar, valor, aTexto, aritmetica, geometrica, reconocer, terminos, resolverOrden1, resolverOrden2, cantidadDeTerminos, sumaAritmetica, sumaGeometrica, sumar, palabras, descomponer } from '../src/sucesiones/sucesiones.js';

// Fracciones.
assert.equal(aTexto(mas(fr(1, 2), fr(1, 3))), '5/6'); assert.equal(aTexto(por(fr(-7, 2), 2)), '-7'); assert.equal(aTexto(sobre(3, fr(-6, 4))), '-2'); assert.equal(aTexto(elevar(fr(1, 2), 3)), '1/8');
// Progresiones de la cátedra: 3, 7, 11, 15 → a20 = 79; 2, 6, 18, 54.
assert.equal(aritmetica(3, 4, 20), 79); assert.equal(geometrica(2, 3, 4), 54); assert.equal(aritmetica(9000, 500, 4), 10500);
assert.deepEqual(reconocer([2, 7, 12, 17, 22]), { tipo: 'aritmética', d: 5 }); assert.equal(reconocer([3, -9, 27, -81]).tipo, 'geométrica'); assert.equal(reconocer([1, 1, 2, 3, 5]).tipo, 'ninguna');
// Fibonacci y c_n = −2·c_{n−1}, c_0 = 5.
assert.deepEqual(terminos([1, 1], (t, n) => t[n - 1] + t[n - 2], 8), [1, 1, 2, 3, 5, 8, 13, 21]);
assert.deepEqual(terminos([5], (t, n) => -2 * t[n - 1], 6), [5, -10, 20, -40, 80, -160]);
// Teorema 1: a_{n+1} = 3·a_n, a_0 = 2 → a_n = 2·3ⁿ. Y 3a_{n+1} − 5a_n = 0, a_1 = 4 → a_n = 4·(5/3)^(n−1).
assert.equal(valor(resolverOrden1(3, 2).en(4)), 162);
assert.equal(aTexto(resolverOrden1(fr(5, 3), 4, 1).en(3)), '100/9');
// Teorema 2, raíces distintas: a_n − 5a_{n−1} + 6a_{n−2} = 0, a_0 = 3, a_1 = 5 → a_n = 4·2ⁿ − 3ⁿ.
const s = resolverOrden2(-5, 6, 3, 5);
assert.equal(s.tipo, 'distintas'); assert.deepEqual([valor(s.r1), valor(s.r2), valor(s.u), valor(s.v)], [2, 3, 4, -1]);
assert.deepEqual([0, 1, 2, 3].map((n) => valor(s.en(n))), [3, 5, 7, 5]);
// Raíz doble: a_{n+2} = 4a_{n+1} − 4a_n, a_1 = −3, a_2 = 2 → a_n = 2ⁿ(−7/2 + 2n).
const d = resolverOrden2(-4, 4, -3, 2, 1);
assert.equal(d.tipo, 'doble'); assert.equal(aTexto(d.r), '2'); assert.equal(aTexto(d.u), '-7/2'); assert.equal(aTexto(d.v), '2');
assert.deepEqual([1, 2, 3].map((n) => valor(d.en(n))), [-3, 2, 20]);
// Actividad 5.7: 4) a_n + a_{n−1} − 6a_{n−2} = 0, a_1 = 1, a_2 = 3; 5) c_n − 6c_{n−1} + 9c_{n−2} = 0, c_0 = 1, c_1 = 2; 6) b_{n+2} − 5/2 b_{n+1} − 3/2 b_n = 0, b_0 = −1, b_1 = 1.
const a4 = resolverOrden2(1, -6, 1, 3, 1);
assert.deepEqual([valor(a4.r1), valor(a4.r2)], [-3, 2]); assert.deepEqual([1, 2, 3].map((n) => valor(a4.en(n))), [1, 3, 3]);
const a5 = resolverOrden2(-6, 9, 1, 2);
assert.equal(a5.tipo, 'doble'); assert.equal(aTexto(a5.u), '1'); assert.equal(aTexto(a5.v), '-1/3'); assert.equal(valor(a5.en(2)), 3);
const a6 = resolverOrden2(fr(-5, 2), fr(-3, 2), -1, 1);
assert.deepEqual([aTexto(a6.r1), aTexto(a6.r2)], ['-1/2', '3']); assert.equal(valor(a6.en(2)), 1);
// TP 5, ejercicio 7 d y e.
assert.deepEqual([0, 1, 2].map((n) => valor(resolverOrden2(1, -6, 1, -2).en(n))), [1, -2, 8]);
assert.deepEqual([0, 1, 2].map((n) => valor(resolverOrden2(-4, 4, 1, 3).en(n))), [1, 3, 8]);
// Fibonacci tiene raíces irracionales: se avisa.
assert.equal(resolverOrden2(-1, -1, 1, 1).tipo, 'irracionales'); assert.equal(resolverOrden2(0, 1, 1, 1).tipo, 'complejas');
// Sumas: 1 + 3 + … + 999 = 250000; Σ(1 − 4i), i = 0..30 = −1829; Σ(2 − k), k = 2..45 = −946; 1 + 2 + … + 10000.
assert.equal(cantidadDeTerminos(10, 500), 491); assert.equal(sumaAritmetica(1, 999, 500), 250000); assert.equal(sumaAritmetica(1, -119, 31), -1829); assert.equal(sumaAritmetica(0, -43, 44), -946);
assert.equal(sumar((i) => i, 1, 10000), 50005000); assert.equal(sumaAritmetica(7, 304, 100), 15550);
assert.equal(valor(sumaGeometrica(1, 3, 11)), 88573); assert.equal(sumar((i) => 3 ** i, 0, 10), 88573); assert.equal(valor(sumaGeometrica(1, 2, 5)), 31);
// Palabras: Σ = {a, b, c}: 9 de longitud 2 (10 con λ); 6 de longitud 3 con símbolos distintos. TP 5, ejercicio 2.
assert.equal(palabras(['a', 'b', 'c'], 2).length, 9); assert.equal(palabras(['a', 'b', 'c'], 3, true).length, 6); assert.equal(palabras(['a', 'b', 'c', 'd'], 2, true).length, 12);
const A = ['ab', 'bc', 'ba'];
assert.deepEqual(descomponer('ababab', A), ['ab', 'ab', 'ab']); assert.equal(descomponer('abc', A), null); assert.deepEqual(descomponer('abba', A), ['ab', 'ba']);
assert.deepEqual(descomponer('abbcbaba', A), ['ab', 'bc', 'ba', 'ba']); assert.equal(descomponer('bcabbab', A), null); assert.equal(descomponer('abbbcba', A), null);
console.log('sucesiones: ok');
