import assert from 'node:assert/strict';
import { analizar, aTexto, aTex, regiones, mismasRegiones, evaluar, iguales, formulaDe, potencia, esParticion, producto, regionesDeEncuesta, nombres, intentar } from '../src/conjuntos/conjuntos.js';
import { factorial, P, Prep, C, permutaciones, combinaciones, pascal } from '../src/conjuntos/conteo.js';

const A = analizar;
assert.equal(aTexto(A("A n B' n C'")), 'A ∩ B′ ∩ C′');
assert.equal(aTexto(A('(A u B) n C')), '(A ∪ B) ∩ C');
assert.equal(aTexto(A('A - B - C')), 'A − B − C');
assert.equal(aTexto(A("(A u B)' - C")), '(A ∪ B)′ − C');
assert.equal(aTexto(A('A u B n C')), 'A ∪ (B ∩ C)');
assert.deepEqual(nombres(A('C ∪ (B ∩ A)')), ['A', 'B', 'C']);
// Regiones con dos conjuntos: bit 0 = A, bit 1 = B. Región 0 es afuera de los dos.
assert.deepEqual(regiones(A('A ∪ B'), ['A', 'B']), [1, 2, 3]);
assert.deepEqual(regiones(A('A ∩ B'), ['A', 'B']), [3]);
assert.deepEqual(regiones(A('A − B'), ['A', 'B']), [1]);
assert.deepEqual(regiones(A('A ⊕ B'), ['A', 'B']), [1, 2]);
assert.deepEqual(regiones(A('A′'), ['A', 'B']), [0, 2]);
assert.deepEqual(regiones(A('A ⊕ B ⊕ C'), ['A', 'B', 'C']), [1, 2, 4, 7]);
// Leyes.
assert.ok(iguales("(A u B)'", "A' n B'")); assert.ok(iguales("(A n B)'", "A' u B'")); assert.ok(iguales('A u (B n C)', '(A u B) n (A u C)'));
assert.ok(iguales('A - B', "A n B'")); assert.ok(iguales('A ⊕ B', '(A - B) u (B - A)')); assert.ok(iguales('A u (A n B)', 'A', ['A', 'B']));
assert.ok(!iguales("(A u B)'", "A' u B'")); assert.ok(iguales("B n A' n C'", 'B - A - C')); assert.ok(iguales("(A u B)' - C", "A' n B' n C'"));
assert.equal(formulaDe([1], ['A', 'B']), 'A ∩ B′'); assert.equal(formulaDe([1, 2], ['A', 'B']), '(A ∩ B′) ∪ (A′ ∩ B)'); assert.equal(formulaDe([], ['A', 'B']), '∅');
// El ejemplo de la cátedra (pág. 81): A = {n < 9}, B = {pares ≤ 16}, C = {impares < 15}, en U = {1, …, 20}.
const U = Array.from({ length: 20 }, (_, i) => i + 1);
const V = { U, A: U.filter((n) => n < 9), B: U.filter((n) => n % 2 === 0 && n <= 16), C: U.filter((n) => n % 2 === 1 && n < 15) };
assert.deepEqual(evaluar(A('A ∩ B'), V), [2, 4, 6, 8]);
assert.deepEqual(evaluar(A('A − B'), V), [1, 3, 5, 7]);
assert.deepEqual(evaluar(A('A − B − C'), V), []);
assert.deepEqual(evaluar(A('A ⊕ B'), V), [1, 3, 5, 7, 10, 12, 14, 16]);
assert.deepEqual(evaluar(A('A ⊕ B ⊕ C'), V), [9, 10, 11, 12, 13, 14, 16]);
// Potencia, partición y producto.
assert.equal(potencia(['u', 'v', 'x', 'y']).length, 16);
assert.deepEqual(potencia(['a', 'b']), [[], ['a'], ['b'], ['a', 'b']]);
const D = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
assert.equal(esParticion(D, [[0, 1, 2, 3], [3, 4, 5, 6], [6, 7, 8, 9]]).motivo, 'repetido');
assert.ok(esParticion(D, [[0, 1, 2, 3], [4, 5, 6], [7], [8, 9]]).ok);
assert.equal(esParticion(D, [[0, 2, 4, 6, 8], [0, 3, 6, 9]]).motivo, 'repetido');
assert.equal(esParticion([6, 12, 18, 24], [[12, 18], [24]]).motivo, 'falta');
assert.equal(esParticion([6, 12, 18, 24], [[6], [], [12], [18], [24]]).motivo, 'vacio');
assert.equal(producto([1, 2, 3], ['a', 'b']).length, 6);
// Encuestas: turismo (110 personas), inglés/web/office (900) y bebidas del TP 2 (150, 28 no beben).
assert.equal(regionesDeEncuesta({ A: 72, B: 60, C: 52, AB: 30, AC: 28, BC: 36, ABC: 16, U: 110 }).union, 106);
const e = regionesDeEncuesta({ A: 320, B: 225, C: 520, AB: 80, BC: 45, AC: 157, ABC: 35, U: 900 });
assert.deepEqual([e.union, e.soloA, e.soloAB, e.ninguno], [818, 118, 45, 82]);
// Conteo.
assert.equal(factorial(10), 3628800n); assert.equal(factorial(0), 1n);
assert.equal(P(26, 3), 15600n); assert.equal(P(8, 3), 336n); assert.equal(P(10, 3), 720n); assert.equal(P(365, 2), 132860n); assert.equal(P(36, 8), 1220096908800n);
assert.equal(Prep(26, 3), 17576n); assert.equal(Prep(36, 8), 2821109907456n);
assert.equal(C(4, 2), 6n); assert.equal(C(10, 3), 120n); assert.equal(C(10, 7), 120n); assert.equal(C(52, 5), 2598960n); assert.equal(C(30, 5), 142506n);
assert.equal(C(13, 2) * C(39, 3), 712842n);
assert.equal(C(13, 2) * C(39, 3) + C(13, 3) * C(39, 2) + C(13, 4) * C(39, 1) + C(13, 5), 953940n);
assert.equal(permutaciones(['a', 'b', 'c', 'd'], 3).length, 24); assert.equal(permutaciones(['a', 'b', 'c', 'd'], 2).length, 12);
assert.equal(permutaciones([1, 2], 3, true).length, 8);
assert.deepEqual(combinaciones(['a', 'b', 'c', 'd'], 2).map((x) => x.join('')), ['ab', 'ac', 'ad', 'bc', 'bd', 'cd']);
assert.deepEqual(pascal(4), [1, 4, 6, 4, 1]);
assert.ok(mismasRegiones(A("(A u B)'"), A("A' n B'")));
assert.ok(!mismasRegiones(A('A - B'), A('B - A')));
assert.equal(aTex(A("A n B'")), "A \\cap B'");
assert.equal(aTex(A('(A u B) - C')), '(A \\cup B) - C');
assert.equal(intentar('A ∪ B').error, undefined);
assert.equal(aTexto(intentar('A ∪ B').arbol), 'A ∪ B');
assert.ok(typeof intentar('A ∪').error === 'string');
assert.throws(() => P(10, -3)); assert.throws(() => A('A ∪')); assert.throws(() => A('a ∪ B'));
console.log('conjuntos: ok');
