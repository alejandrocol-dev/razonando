import assert from 'node:assert/strict';
import { analizar, aTexto, aTex, evaluar, tabla, clasificar, equivalentes, implica, razonamiento, variables, principal, casos, equivale, tex, prolijo, subformulas, intentar } from '../src/logica/formulas.js';

const F = analizar;
// Jerarquía de la cátedra (actividad 1.2): el conectivo principal.
assert.equal(principal(F('p ∨ q ∧ ¬r')), 'o');
assert.equal(principal(F('¬p ∧ q → r')), 'si');
assert.equal(principal(F('p ∨ q ↔ r ∧ ¬s')), 'sii');
assert.equal(aTexto(F('p v q ^ ~r')), 'p ∨ (q ∧ ¬r)');
assert.equal(aTexto(F('p v q ^ ~r'), { minimo: true }), 'p ∨ q ∧ ¬r');
assert.equal(aTexto(F('p -> q -> r')), 'p → (q → r)');
assert.equal(aTexto(F('(p -> q) -> r')), '(p → q) → r');
assert.equal(aTexto(F('p ∧ q ∧ r')), 'p ∧ q ∧ r');
assert.equal(aTexto(F('p ∧ (q ∧ r)')), 'p ∧ (q ∧ r)');
assert.equal(aTexto(F('~(p & q) <-> ~p | ~q')), '¬(p ∧ q) ↔ (¬p ∨ ¬q)');
assert.equal(tex('p -> q'), 'p ' + String.fromCharCode(92) + 'to q');
assert.deepEqual(variables(F('r → (q ∧ p)')), ['p', 'q', 'r']);

// Actividad 1.2 ii: q ∧ (¬r → p) es verdadera en los renglones 4, 7 y 8.
const t = tabla(F('q ∧ (¬r → p)'));
assert.deepEqual(t.final, [0, 0, 0, 1, 0, 0, 1, 1]);
assert.deepEqual(t.columnas.map((c) => aTexto(c)), ['¬r', '¬r → p', 'q ∧ (¬r → p)']);
// Los conectivos, fila por fila.
const dos = (f) => tabla(F(f)).final.join('');
assert.equal(dos('p ∧ q'), '0001'); assert.equal(dos('p ∨ q'), '0111'); assert.equal(dos('p ⊻ q'), '0110');
assert.equal(dos('p → q'), '1101'); assert.equal(dos('p ↔ q'), '1001');

// Actividad 1.3 y TP 1, ejercicio 4.
assert.equal(clasificar(F('(p → (q → r)) ↔ ((p → q) → (p → r))')), 'tautología');
assert.equal(clasificar(F('((p → (q → r)) ∧ p ∧ q) → r')), 'tautología');
assert.equal(clasificar(F('((p → q) ∧ (q → ¬r) ∧ p) → ¬r')), 'tautología');
assert.equal(clasificar(F('¬(p → ¬q) ↔ (q → ¬p)')), 'contradicción');
assert.equal(clasificar(F('(p ⊻ q) ↔ ((p ∨ q) ∧ ¬(p ∧ q))')), 'tautología');
assert.equal(clasificar(F('p → q')), 'contingencia');

// Leyes.
const eq = (a, b) => equivalentes(F(a), F(b)).si;
assert.ok(eq('p → q', '¬p ∨ q')); assert.ok(eq('p → q', '¬q → ¬p')); assert.ok(eq('¬(p → q)', 'p ∧ ¬q'));
assert.ok(eq('¬(p ∧ q)', '¬p ∨ ¬q')); assert.ok(eq('(p ∧ q) ∨ p', 'p')); assert.ok(eq('(p ⊻ q) ⊻ r', 'p ⊻ (q ⊻ r)'));
assert.ok(eq('p → (q → r)', '(p ∧ q) → r')); assert.ok(eq('(p → q) ∧ (p → r)', 'p → (q ∧ r)'));
assert.ok(eq('¬((r ∨ p) ∧ ¬p)', '¬r ∨ p')); assert.ok(eq('(¬p ∧ ¬q ∧ ¬r) ∧ (p ∨ q ∨ r)', 'F'));
assert.ok(!eq('p → q', 'q → p'));
assert.deepEqual(equivalentes(F('p → q'), F('q → p')).contra, { p: 0, q: 1 });
assert.ok(equivale('p ^ ~q', '~(p -> q)')); assert.ok(!equivale('p ^', 'p'));

// Implicaciones lógicas (reglas de inferencia).
assert.ok(implica(F('(p → q) ∧ p'), F('q')).si);
assert.ok(implica(F('(p → q) ∧ ¬q'), F('¬p')).si);
assert.ok(implica(F('(p ∨ q) ∧ ¬q'), F('p')).si);
assert.ok(!implica(F('(p → q) ∧ q'), F('p')).si);

// Razonamientos: actividad 1.8 y TP 1, ejercicios 9 y 10.
const R = (ps, c) => razonamiento(ps.map(F), F(c));
assert.ok(R(['p → q', 'p → ¬q'], '¬p').valido);
assert.ok(!R(['p → (q ∨ r)', 'p → ¬q', 'p'], '¬r').valido);
assert.ok(!R(['¬p', '¬p → q'], '¬q').valido);
assert.ok(!R(['¬r', 'p → q', 'q → r'], '¬p').valido === false);
assert.ok(R(['(p ∨ q) → r', '¬r'], '¬q ∧ ¬p').valido);
assert.ok(R(['p → ¬t', '¬q → t', '¬q'], '¬p').valido);
assert.ok(!R(['¬p → q', 'p'], 'q').valido);
assert.ok(R(['(p ∧ q) → r', '¬q → s', '¬r ∧ ¬s'], '¬p').valido);
assert.deepEqual(R(['¬p', '¬p → q'], '¬q').contraejemplo, { p: 0, q: 1 });

// Deducir valores sin tabla: (¬p ∧ r) → q falsa obliga p = 0, q = 0, r = 1.
assert.deepEqual(casos(F('(¬p ∧ r) → q'), 0), [{ p: 0, q: 0, r: 1 }]);
assert.deepEqual(casos(F('(p ∧ q ∧ r) → (s ∨ t)'), 0), [{ p: 1, q: 1, r: 1, s: 0, t: 0 }]);
assert.equal(evaluar(F('V ∧ ¬F'), {}), 1);
assert.deepEqual(subformulas(F('(p ∧ q) ∨ (p ∧ q)')).map((x) => aTexto(x)), ['p ∧ q', '(p ∧ q) ∨ (p ∧ q)']);
assert.deepEqual(subformulas(F('p')), []);
assert.equal(aTex(F('~(p & q) -> r')), '\\neg (p \\land q) \\to r');
assert.equal(aTex(F('p v q ^ r'), { minimo: true }), 'p \\lor q \\land r');
assert.equal(prolijo('p v q ^ ~r'), 'p ∨ (q ∧ ¬r)');
assert.equal(prolijo('p v q ^ ~r', { minimo: true }), 'p ∨ q ∧ ¬r');
assert.equal(intentar('p → q').error, undefined);
assert.equal(aTexto(intentar('p → q').arbol), 'p → q');
assert.match(intentar('p ∧').error, /incompleta/);
assert.throws(() => F('p ∧'), /incompleta/); assert.throws(() => F('(p ∧ q'), /cerrar/); assert.throws(() => F('p q'), /conectivo/);
console.log('logica: ok');
