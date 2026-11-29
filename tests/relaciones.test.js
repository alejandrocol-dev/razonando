import assert from 'node:assert/strict';
import { O, Y, producto, domina, leer, matrizDe, paresDe, dominio, imagen, relativo, esFuncion, componer, potencia, propiedades, esEquivalencia, esOrden, clases, deParticion,
  hasse, etapasHasse, niveles, extremos, noComparables, esTotal, ordenDesdeHasse, puentes } from '../src/relaciones/relaciones.js';

const s = (M) => M.map((f) => f.join('')).join('/');
// Ejemplos de la cátedra (págs. 8 a 10).
const A = leer('110/010/011'); const B = leer('101/100/011');
assert.equal(s(O(A, B)), '111/110/011'); assert.equal(s(Y(A, B)), '100/000/011');
assert.equal(s(producto(leer('10/01/10'), leer('110/011'))), '110/011/110');
assert.ok(domina(leer('10/01/10'), leer('00/01/10'))); assert.ok(!domina(leer('00/01/10'), leer('10/01/10')));
assert.deepEqual(puentes(leer('10/01/10'), leer('110/011'), 1, 2), [1]);
// TP 4, ejercicio 3.
const TA = leer('1001/0111/0011/0001'); const TB = leer('1101/1111/0011/1001');
assert.equal(s(O(TA, TB)), '1101/1111/0011/1001'); assert.equal(s(Y(TA, TB)), '1001/0111/0011/0001');
assert.ok(domina(TB, TA)); assert.ok(!domina(TA, TB));
assert.equal(s(producto(TA, TB)), '1101/1111/1011/1001'); assert.equal(s(producto(TB, TA)), '1111/1111/0011/1001');
// x R y ⇔ y ≥ x en {1, 2, 4}; dominio, imagen y relativos de x < y con A = {2, 4, 6}, B = {1, 6, 8, 9}.
assert.equal(s(matrizDe(3, [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 2]])), '111/011/001');
const R = matrizDe(3, [[0, 1], [0, 2], [0, 3], [1, 1], [1, 2], [1, 3], [2, 2], [2, 3]], 4);
assert.deepEqual(dominio(R), [0, 1, 2]); assert.deepEqual(imagen(R), [1, 2, 3]); assert.deepEqual(relativo(R, 2), [2, 3]);
// Funciones (pág. 6): R1 falla existencia, R2 unicidad, R3 y R4 son funciones.
assert.equal(esFuncion(matrizDe(3, [[1, 0], [2, 0]], 4)).motivo, 'existencia');
assert.equal(esFuncion(matrizDe(3, [[1, 0], [1, 1], [0, 1], [2, 2]], 4)).motivo, 'unicidad');
assert.ok(esFuncion(matrizDe(3, [[0, 0], [1, 0], [2, 0]], 4)).ok);
// Composición (pág. 15): A = {1, …, 5}.
const p = (pares) => matrizDe(5, pares.map(([a, b]) => [a - 1, b - 1]));
const R1 = p([[1, 2], [1, 3], [2, 4], [3, 5], [5, 1], [4, 4]]); const R2 = p([[1, 4], [3, 5], [4, 1], [4, 3], [5, 2]]);
const mas1 = (M) => paresDe(M).map(([a, b]) => `${a + 1}${b + 1}`).sort().join(' ');
assert.equal(mas1(componer(R1, R2)), '15 21 23 32 41 43 54');
assert.equal(mas1(componer(R2, R1)), '14 31 42 43 45 54');
assert.equal(s(potencia(leer('01/10'), 2)), '10/01');
// Propiedades (págs. 19 a 25).
assert.ok(propiedades(leer('101/110/101')).reflexiva.ok); assert.equal(propiedades(leer('101/100/101')).reflexiva.falta, 1); assert.ok(propiedades(leer('001/100/100')).arreflexiva.ok);
assert.ok(propiedades(leer('011/110/100')).simetrica.ok); assert.ok(propiedades(leer('001/101/000')).asimetrica.ok); assert.ok(propiedades(leer('001/111/000')).antisimetrica.ok);
assert.ok(!propiedades(leer('001/111/000')).asimetrica.ok);
assert.ok(propiedades(leer('001/111/000')).transitiva.ok); assert.deepEqual(propiedades(leer('011/111/100')).transitiva.contra.length, 3);
const Mp25 = leer('11111/01100/00000/00011/00001');
const q = propiedades(Mp25);
assert.deepEqual([q.reflexiva.ok, q.arreflexiva.ok, q.simetrica.ok, q.asimetrica.ok, q.antisimetrica.ok, q.transitiva.ok], [false, false, false, false, true, true]);
// Equivalencia (pág. 27) y conjunto cociente.
const E = leer('1100/1100/0011/0011');
assert.ok(esEquivalencia(E)); assert.deepEqual(clases(E), [[0, 1], [2, 3]]);
assert.deepEqual(clases(leer('100/011/011')), [[0], [1, 2]]);
assert.equal(s(deParticion(4, [[0, 1, 2], [3]])), '1110/1110/1110/0001');
assert.ok(!esEquivalencia(leer('00/00')));
// TP 4, ejercicio 9: a) equivalencia con clases {1,4} y {2,3}; b) la identidad.
assert.deepEqual(clases(leer('1001/0110/0110/1001')), [[0, 3], [1, 2]]);
// Orden (pág. 35): relación en {1, 2, 3, 4} y los diagramas de Hasse de la pág. 37.
const Or = leer('1111/0111/0011/0001');
assert.ok(esOrden(Or)); assert.ok(esTotal(Or)); assert.deepEqual(hasse(Or), [[0, 1], [1, 2], [2, 3]]);
// ≤₁ en {a, b, c, d}: a ≤ c ≤ b ≤ d.
const O1 = matrizDe(4, [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [2, 1], [1, 3], [2, 2], [2, 3], [3, 3]]);
assert.ok(esOrden(O1)); assert.deepEqual(hasse(O1), [[0, 2], [1, 3], [2, 1]]); assert.deepEqual(extremos(O1).maximo, 3); assert.equal(extremos(O1).minimo, 0);
// (P({a, b, c}), ⊆): 8 elementos, 12 aristas en el diagrama, 4 niveles.
const sub = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (__, j) => ((i & j) === i ? 1 : 0)));
assert.ok(esOrden(sub)); assert.equal(hasse(sub).length, 12); assert.deepEqual(niveles(sub), [0, 1, 1, 2, 1, 2, 2, 3]); assert.equal(noComparables(sub).length, 9);
const et = etapasHasse(sub);
assert.equal(et.lazos.length, 8); assert.equal(et.transitivos.length, 27 - 8 - 12);
// TP 4, ejercicio 12 b: la matriz de orden estricto del TP; y un orden armado desde su diagrama.
const H = ordenDesdeHasse(4, [[0, 1], [0, 2], [1, 3], [2, 3]]);
assert.ok(esOrden(H)); assert.deepEqual(noComparables(H), [[1, 2]]); assert.equal(extremos(H).maximo, 3);
assert.equal(extremos(ordenDesdeHasse(3, [[0, 2], [1, 2]])).minimo, null);
console.log('relaciones: ok');
