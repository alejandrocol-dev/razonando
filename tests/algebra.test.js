import assert from 'node:assert/strict';
import { analizar, distributiva, anillo, subgrupo, desdeRegla, desdeTexto, operar, divisores, mcd, mcm, factorizar, esBooleD, complementoD, hasseD } from '../src/algebra/estructuras.js';

const T = (elementos, texto) => desdeTexto(elementos.split(''), texto);
// Tabla 3.2 de la cátedra: cerrada. Tabla 3.4: conmutativa. Tabla 3.6: el neutro es b.
assert.ok(analizar(T('abc', 'a c b / b a c / c b a')).cerrada);
const t34 = analizar(T('a0b', 'b 0 a / 0 0 0 / a 0 b'));
assert.ok(t34.conmutativa); assert.equal(t34.neutro, 'b');
assert.equal(analizar(T('a0b', 'a 0 b / 0 0 a / a 0 b')).neutro, null);
// Actividad 3.3 b: no conmutativa ni asociativa.
const a33 = analizar(T('ab', 'b b / a b'));
assert.ok(!a33.conmutativa); assert.ok(!a33.asociativa); assert.deepEqual(a33.noAsocia.terna, ['a', 'a', 'a']);
// Actividad 3.4 c: neutro b, a′ = c, b′ = b, c′ = a.
const a34 = analizar(T('abc', 'c a b / a b c / b c a'));
assert.equal(a34.neutro, 'b'); assert.deepEqual(a34.inversos, { a: 'c', b: 'b', c: 'a' }); assert.equal(a34.nombre, 'grupo abeliano');
// Actividad 3.7 b: monoide, no semigrupo (falla la terna 1, 1, 2).
const a37 = analizar(T('123', '3 2 1 / 2 3 1 / 1 1 1'));
assert.equal(a37.estructura, 'monoide'); assert.deepEqual(a37.noAsocia.terna, ['1', '1', '2']);
// Grupo de Klein (tabla 3.16) y sus subgrupos (actividad 3.10).
const klein = T('abcd', 'a b c d / b a d c / c d a b / d c b a');
assert.equal(analizar(klein).nombre, 'grupo abeliano');
assert.ok(subgrupo(klein, ['a', 'b']).ok); assert.equal(subgrupo(klein, ['a', 'b', 'c']).da, 'd');
// TP 3, ejercicio 4: (A, +) con A = {s, t, x, y}: conmutativa, neutro x, todos tienen inverso.
const tp4 = analizar(T('stxy', 'y x s t / x y t s / s t x y / t s y x'));
assert.ok(tp4.conmutativa); assert.equal(tp4.neutro, 'x'); assert.deepEqual(tp4.inversos, { s: 't', t: 's', x: 'x', y: 'y' }); assert.ok(tp4.esGrupo);
// TP 3, ejercicio 5: a) tiene neutro; b) no tiene neutro a los dos lados.
assert.equal(analizar(T('ab', 'a b / b a')).neutro, 'a'); assert.equal(analizar(T('ab', 'a b / a a')).neutro, null);
// TP 3, ejercicio 7: las dos tablas son grupos (Klein y cíclico de orden 4).
assert.ok(analizar(T('xyzt', 'x y z t / y x t z / z t x y / t z y x')).esGrupo);
assert.ok(analizar(T('xyzt', 'x y z t / y x t z / z t y x / t z x y')).esGrupo);
// Enteros módulo n.
const z4s = desdeRegla([0, 1, 2, 3], (a, b) => (a + b) % 4); const z4p = desdeRegla([0, 1, 2, 3], (a, b) => (a * b) % 4);
assert.equal(operar(z4s, '3', '2'), '1');
const r4 = anillo(z4s, z4p);
assert.ok(r4.esAnillo && r4.conmutativo && r4.conUnidad); assert.ok(!r4.esCuerpo); assert.deepEqual(r4.divisoresDeCero, [['2', '2']]);
assert.ok(anillo(desdeRegla([0, 1, 2], (a, b) => (a + b) % 3), desdeRegla([0, 1, 2], (a, b) => (a * b) % 3)).esCuerpo);
assert.ok(anillo(desdeRegla([0, 1], (a, b) => a ^ b), desdeRegla([0, 1], (a, b) => a & b)).esCuerpo);
// TP 3, ejercicio 13: + es la suma módulo 4, pero ∗ no tiene unidad: anillo conmutativo sin unidad.
const tp13 = anillo(z4s, T('0123', '0 0 0 0 / 0 2 0 2 / 0 0 0 0 / 0 2 0 2'));
assert.ok(tp13.esAnillo); assert.ok(tp13.conmutativo); assert.ok(!tp13.conUnidad);
// TP 3, ejercicio 12: (A, +) es grupo abeliano, pero ∗ no es asociativa: no es anillo.
const tp12 = anillo(T('abc', 'c a b / a b c / b c a'), T('abc', 'a b c / c a b / b c a'));
assert.ok(tp12.suma.esGrupo); assert.ok(!tp12.esAnillo);
// {0, 1} con ∨ y ∧: se distribuyen mutuamente.
const o = desdeRegla([0, 1], (a, b) => a | b); const y = desdeRegla([0, 1], (a, b) => a & b);
assert.ok(distributiva(y, o).ok); assert.ok(distributiva(o, y).ok);
// Divisores.
assert.deepEqual(divisores(30), [1, 2, 3, 5, 6, 10, 15, 30]); assert.equal(mcd(12, 18), 6); assert.equal(mcm(6, 10), 30);
assert.deepEqual(factorizar(1848), [[2, 3], [3, 1], [7, 1], [11, 1]]);
assert.deepEqual([6, 20, 30, 1848, 21, 25, 40, 60, 105].map(esBooleD), [true, false, true, false, true, false, false, false, true]);
assert.equal(complementoD(30, 6), 5); assert.equal(complementoD(30, 2), 15); assert.equal(complementoD(20, 2), null);
assert.equal(hasseD(30).length, 12); assert.equal(hasseD(6).length, 4);
console.log('algebra: ok');
