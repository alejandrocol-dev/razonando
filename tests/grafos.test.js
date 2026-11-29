import assert from 'node:assert/strict';
import { grafo, leer, grado, grados, esSimple, lazos, paralelas, antiparalelas, aislados, pendientes, sin, esSubgrafo, matrizAdyacencia, matrizIncidencia, potencia, caminos,
  clasificar, verticesDe, componentes, conexo, istmos, puentes, esCompleto, regular, biparticion, bipartitoCompleto, aristasDeK, K, Knm, C, euler, recorridoEuler,
  circuitosEuler, hamilton, suficientesHamilton, invariantes, isomorfismo, conserva, esArbol, tieneCiclo, gradosDirigidos, pozos, fuentes, asociado, raiz } from '../src/grafos/grafos.js';
import { arbol, desdeDigrafo, niveles, altura, hojas, internos, padreDe, hermanosDe, aridad, esCompleto as arbolCompleto, esTotal, subarbol, ab, preorden, entreorden, posorden,
  etiquetas, analizar, aPrefija, aPosfija, aInfija, aTex, desdePrefija, desdePosfija, reconocer, evaluar, reducir, formato, intentar } from '../src/grafos/arboles.js';

const suma = (g) => Object.values(grados(g)).reduce((a, b) => a + b, 0);

// TP 6, ejercicio 1: K4 dado por su función de incidencia, y un grafo de 8 vértices con uno aislado.
const g1 = leer('1 2 3 4', '1-2 1-3 1-4 2-3 2-4 3-4');
assert.ok(esSimple(g1)); assert.ok(esCompleto(g1)); assert.equal(regular(g1), 3); assert.equal(suma(g1), 2 * g1.A.length);
const g2 = leer('a b c d e f g h', 'a-c a-b d-c b-d e-a e-d f-e e-g f-g');
assert.deepEqual(grados(g2), { a: 3, b: 2, c: 2, d: 3, e: 4, f: 2, g: 2, h: 0 });
assert.equal(suma(g2), 18); assert.deepEqual(aislados(g2), ['h']); assert.ok(!conexo(g2));
// Lazos y paralelas: un multígrafo. El lazo suma 2 al grado.
const mg = leer('1 2 3', '1-2 1-2 2-3 3-3');
assert.ok(!esSimple(mg)); assert.equal(lazos(mg).length, 1); assert.equal(paralelas(mg).length, 1); assert.equal(grado(mg, '3'), 3); assert.equal(suma(mg), 8);
assert.deepEqual(pendientes(leer('1 2 3', '1-2 2-3')), ['1', '3']);

// TP 6, ejercicio 3: subgrafos que se obtienen suprimiendo vértices o aristas (aristas numeradas 1 a 12).
const E3 = [['a', 'b'], ['b', 'c'], ['a', 'd'], ['d', 'c'], ['c', 'f'], ['c', 'e'], ['e', 'f'], ['f', 'g'], ['a', 'c'], ['e', 'g'], ['b', 'f'], ['d', 'e']];
const g3 = grafo(['a', 'b', 'c', 'd', 'e', 'f', 'g'], E3.map(([u, v], i) => [u, v, String(i + 1)]));
const ids = (g) => g.A.map((a) => a.id).join(' ');
assert.equal(ids(sin(g3, { vertices: ['c'] })), '1 3 7 8 10 11 12');
assert.equal(ids(sin(g3, { aristas: ['9'] })), '1 2 3 4 5 6 7 8 10 11 12');
assert.equal(ids(sin(g3, { vertices: ['a', 'g'] })), '2 4 5 6 7 11 12');
assert.equal(ids(sin(g3, { aristas: ['7', '10', '8'] })), '1 2 3 4 5 6 9 11 12');
assert.ok(esSubgrafo(sin(g3, { vertices: ['c'] }), g3));

// TP 6, ejercicio 4: clasificar sucesiones de vértices o de aristas.
const g4 = grafo(['1', '2', '3', '4', '5', '6', '7'], [['2', '1', 'a1'], ['1', '5', 'a2'], ['2', '3', 'a3'], ['1', '4', 'a4'], ['4', '5', 'a5'], ['2', '4', 'a6'], ['3', '4', 'a7'], ['3', '5', 'a8'], ['6', '7', 'a9'], ['6', '1', 'a10'], ['7', '1', 'a11']]);
const tipo = (s) => { const c = clasificar(g4, s); return `${c.tipo} ${c.longitud}`; };
assert.equal(tipo([2, 3, 4, 2]), 'ciclo 3');
assert.deepEqual(verticesDe(g4, ['a1', 'a3', 'a8', 'a2']), ['1', '2', '3', '5', '1']);
assert.equal(tipo(verticesDe(g4, ['a1', 'a3', 'a8', 'a2'])), 'ciclo 4');
assert.equal(tipo([6, 1, 2, 4, 1, 7, 6]), 'circuito 6');
assert.equal(tipo(verticesDe(g4, ['a3', 'a7', 'a5', 'a2', 'a1'])), 'ciclo 5');
assert.equal(tipo([2, 3, 4, 2, 1, 4, 2]), 'camino cerrado 6');
assert.equal(tipo([4, 2, 3]), 'camino elemental 2');
assert.equal(tipo([5, 1, 4, 5, 3]), 'camino simple 4');
assert.equal(clasificar(g4, [6, 5]).valido, false);

// Matrices: la suma de una fila de la de incidencia es el grado; cada columna suma 2.
const MI = matrizIncidencia(g1);
assert.deepEqual(MI.map((f) => f.reduce((a, b) => a + b, 0)), [3, 3, 3, 3]);
assert.ok(MI[0].every((_, j) => MI.reduce((s, f) => s + f[j], 0) === 2));
// Teoría, pág. 14: en la matriz al cuadrado, el elemento (i, i) es el grado de i en un grafo simple.
const M2 = potencia(matrizAdyacencia(g1), 2);
assert.deepEqual(M2.map((f, i) => f[i]), [3, 3, 3, 3]);
assert.equal(potencia(matrizAdyacencia(g1), 3)[0][1], caminos(g1, '1', '2', 3).length);
assert.equal(caminos(g1, '1', '1', 2).length, 3);

// Conexidad, istmos y puentes.
const estrella = leer('1 2 3 4 5', '1-2 1-3 1-4 4-5');
assert.deepEqual(istmos(estrella), ['1', '4']); assert.equal(puentes(estrella).length, 4);
assert.deepEqual(istmos(C(5)), []); assert.deepEqual(puentes(C(5)), []);
assert.equal(componentes(g2).length, 2);

// Grafos especiales.
assert.deepEqual([1, 2, 3, 4, 5, 6].map(aristasDeK), [0, 1, 3, 6, 10, 15]);
assert.equal(K(6).A.length, 15); assert.ok(esCompleto(K(5))); assert.equal(regular(K(5)), 4);
assert.deepEqual(bipartitoCompleto(Knm(3, 4)), [3, 4]); assert.equal(Knm(3, 5).A.length, 15);
assert.ok(biparticion(C(6))); assert.equal(biparticion(C(5)), null); assert.equal(bipartitoCompleto(C(6)), null);
assert.equal(regular(C(7)), 2);

// Euler (teoría, págs. 22 y 23). Königsberg: cuatro vértices de grado impar, no tiene ni camino ni circuito.
const konig = leer('A B C D', 'A-B A-B A-C A-C A-D B-D C-D');
assert.ok(!euler(konig).camino && !euler(konig).circuito); assert.equal(euler(konig).impares.length, 4);
const casa = leer('1 2 3 4 5', '1-2 2-3 3-4 4-5 5-1 2-5');
const ec = euler(casa);
assert.ok(ec.camino && !ec.circuito); assert.deepEqual([ec.inicio, ec.fin].sort(), ['2', '5']);
const re = recorridoEuler(casa);
assert.equal(re.aristas.length, casa.A.length); assert.equal(new Set(re.aristas).size, casa.A.length); assert.ok(clasificar(casa, re.vertices).cubreAristas);
const rc = recorridoEuler(C(5), '3');
assert.ok(rc.cerrado); assert.equal(rc.vertices[0], '3'); assert.equal(rc.vertices.at(-1), '3');

// Hamilton: Kₙ siempre tiene ciclo; un vértice istmo lo impide (teoría, pág. 24).
const hk = hamilton(K(6));
assert.equal(hk.ciclo.length, 7); assert.equal(clasificar(K(6), hk.ciclo).tipo, 'ciclo');
const conIstmo = leer('1 2 3 4 5 6', '1-5 1-6 5-6 5-2 2-3 3-4 2-4');
const hi = hamilton(conIstmo);
assert.equal(hi.ciclo, null); assert.equal(hi.camino.length, 6); assert.equal(clasificar(conIstmo, hi.camino).tipo, 'camino elemental');
const sh = suficientesHamilton(K(5));
assert.ok(sh.porGrados && sh.porAristas); assert.equal(sh.cota, 8);
assert.equal(hamilton(estrella).camino, null);

// Isomorfismo: el mismo C5 dibujado como pentágono y como estrella.
const pent = leer('1 2 3 4 5', '1-2 2-3 3-4 4-5 5-1');
const est = leer('a b c d e', 'a-c c-e e-b b-d d-a');
const f = isomorfismo(pent, est);
assert.ok(f); assert.ok(conserva(pent, est, f).ok);
assert.equal(isomorfismo(C(6), leer('1 2 3 4 5 6', '1-2 2-3 3-1 4-5 5-6 6-4')), null);
assert.notDeepEqual(invariantes(C(6)), invariantes(leer('1 2 3 4 5 6', '1-2 2-3 3-1 4-5 5-6 6-4')));
assert.equal(conserva(pent, est, { 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e' }).ok, false);

// Árboles no dirigidos: |V| = |A| + 1 (TP 6, ejercicio 14).
assert.ok(esArbol(estrella)); assert.ok(!esArbol(C(5))); assert.ok(tieneCiclo(C(5))); assert.ok(!esArbol(g2));
assert.ok(!esArbol(leer('1 2 3', '1-2 2-3 3-3')));

// Digrafos (TP 6, ejercicio 6): (a, b) y (b, a) son antiparalelas.
const d6 = leer('a b c d e f', 'c>d a>b d>b c>b b>e a>e b>a', true);
assert.equal(antiparalelas(d6).length, 1); assert.ok(!esSimple(d6)); assert.deepEqual(aislados(d6), ['f']);
assert.deepEqual(pozos(d6), ['e']); assert.deepEqual(fuentes(d6), ['c']);
const gd = gradosDirigidos(d6);
assert.equal(gd.reduce((s, x) => s + x.mas, 0), d6.A.length); assert.equal(gd.reduce((s, x) => s + x.menos, 0), d6.A.length); assert.equal(gd.reduce((s, x) => s + x.neto, 0), 0);
assert.equal(asociado(d6).A.length, 6);
// TP 6, ejercicio 18: el digrafo dado por su matriz de incidencia tiene circuito de Euler.
const d18 = leer('1 2 3 4 5 6', '1>2 2>1 1>3 4>1 3>5 5>4 4>5 5>6 6>4', true);
assert.ok(euler(d18).circuito);
const r18 = recorridoEuler(d18);
assert.equal(r18.aristas.length, 9); assert.equal(r18.vertices[0], r18.vertices.at(-1));
assert.ok(circuitosEuler(d18, ['1']).length > 0);
// TP 6, ejercicio 17: digrafo simple dado por su matriz de adyacencia.
const d17 = grafo(['1', '2', '3', '4', '5', '6', '7'], [['1', '2'], ['2', '3'], ['2', '5'], ['3', '4'], ['3', '5'], ['4', '6'], ['5', '6'], ['5', '7']], true);
assert.deepEqual(fuentes(d17), ['1']); assert.deepEqual(pozos(d17), ['6', '7']); assert.ok(!euler(d17).circuito); assert.equal(hamilton(d17).ciclo, null);

// Árbol dirigido con raíz (teoría, pág. 51): R2 tiene raíz f; R1 no es árbol.
const R2 = leer('a b c d e f', 'a>b c>e f>a f>c f>d', true);
assert.deepEqual(raiz(R2), { ok: true, arbolDirigido: true, raiz: 'f' });
assert.equal(raiz(leer('a b c d e', 'a>b b>e c>d d>b c>a', true)).ok, false);
assert.equal(raiz(leer('1 2 3', '1>2 3>2', true)).ok, false);
const t2 = desdeDigrafo(R2);
assert.equal(t2.raiz, 'f'); assert.equal(altura(t2), 2); assert.deepEqual(hojas(t2).sort(), ['b', 'd', 'e']);

// Árboles con raíz: niveles, altura, hojas, internos, padre y hermanos.
const T = arbol('i', [['i', 'a'], ['i', 'f'], ['i', 'g'], ['a', 'c'], ['f', 'b'], ['g', 'h'], ['g', 'e'], ['h', 'd']]);
assert.equal(altura(T), 3); assert.equal(niveles(T).d, 3); assert.deepEqual(hojas(T).sort(), ['b', 'c', 'd', 'e']); assert.deepEqual(internos(T).sort(), ['a', 'f', 'g', 'h', 'i']);
assert.equal(padreDe(T, 'h'), 'g'); assert.deepEqual(hermanosDe(T, 'h'), ['e']); assert.equal(aridad(T), 3);
assert.deepEqual(Object.keys(subarbol(T, 'g').hijos).sort(), ['d', 'e', 'g', 'h']);
// Binario completo: h = i + 1; completo y total de altura a: h = 2^a.
const bc = arbol('1', [['1', '2'], ['1', '3'], ['2', '4'], ['2', '5'], ['3', '6'], ['3', '7']]);
assert.ok(arbolCompleto(bc, 2)); assert.ok(esTotal(bc, 2)); assert.equal(hojas(bc).length, internos(bc).length + 1); assert.equal(hojas(bc).length, 2 ** altura(bc));
assert.ok(!esTotal(arbol('1', [['1', '2'], ['1', '3'], ['2', '4'], ['2', '5']]), 2));

// Recorridos (teoría, págs. 55 y 56): T2 de la figura 6.77.
const T2 = ab('a', ab('b', 'g', 'f'), ab('d', 'e', 'c'));
assert.equal(etiquetas(preorden(T2)).join(' '), 'a b g f d e c');
assert.equal(etiquetas(entreorden(T2)).join(' '), 'g b f a e d c');
assert.equal(etiquetas(posorden(T2)).join(' '), 'g f b e c d a');
// TP 6, ejercicio 22, árbol T1.
const T1 = ab('a', ab('b', ab('d', 'h'), ab('e', null, 'j')), ab('c', 'f', ab('g', 'i', 'l')));
assert.equal(etiquetas(preorden(T1)).join(''), 'abdhejcfgil');
assert.equal(etiquetas(entreorden(T1)).join(''), 'hdbejafcigl');
assert.equal(etiquetas(posorden(T1)).join(''), 'hdjebfilgca');

// Expresiones (teoría, págs. 57 a 60).
const x1 = analizar('(4 + 5(1 + x)) − (z − 2) ÷ 3');
assert.equal(aPrefija(x1), '− + 4 × 5 + 1 x ÷ − z 2 3');
assert.equal(aPosfija(x1), '4 5 1 x + × + z 2 − 3 ÷ −');
assert.equal(aInfija(analizar('x ^ (m + n)')), 'x ↑ (m + n)');
assert.equal(aPrefija(analizar('x ^ (m + n)')), '↑ x + m n');
assert.equal(aTex(analizar('(2 + 3x) ^ (1/2) / (3/y - 1)')), String.raw`\dfrac{\sqrt{2 + 3x}}{\dfrac{3}{y} - 1}`);
assert.equal(aTex(analizar('5(1 + x)')), String.raw`5 \cdot \left(1 + x\right)`);
assert.equal(reconocer('÷ a 2'), 'prefija'); assert.equal(reconocer('a 2 ÷'), 'posfija'); assert.equal(reconocer('a ÷ 2'), 'infija');
assert.equal(aInfija(desdePrefija('− + 4 × 5 + 1 x ÷ − z 2 3')), aInfija(x1));
assert.equal(aInfija(desdePosfija('4 5 1 x + × + z 2 − 3 ÷ −')), aInfija(x1));
// TP 6, ejercicio 24 i: «2 5 2 a ↑ ÷ + b c − 2 ↑ −» es posfija.
const t24 = desdePosfija('2 5 2 a ↑ ÷ + b c − 2 ↑ −');
assert.equal(reconocer('2 5 2 a ↑ ÷ + b c − 2 ↑ −'), 'posfija');
assert.equal(aPrefija(t24), '− + 2 ÷ 5 ↑ 2 a ↑ − b c 2');
assert.equal(evaluar(t24, { a: 1, b: 3, c: 1 }), 2 + 5 / 2 - 4);
assert.ok(intentar('(1 + 2').error); assert.ok(intentar('− x').error); assert.equal(analizar('−3 + x').i.v, '-3');
// Evaluar por etapas (pág. 58, iii).
assert.equal(reducir('× − + 3 4 − 7 2 ÷ 12 × 3 − 6 4').valor, 4);
assert.equal(formato(reducir('÷ − × 3 x × 4 y + 15 × 2 − 6 y', { x: 2, y: 3 }).valor), '-2/7');
// TP 6, ejercicio 25: con a = 3 y b = 1, «a 2 ↑ b 7 × 2 + +» vale 9 + 9 = 18.
assert.equal(reducir('6 a ÷', { a: 3 }).valor, 2); assert.equal(reducir('+ a × b 2', { a: 3, b: 1 }).valor, 5);
assert.equal(reducir('a 2 ↑ b 7 × 2 + +', { a: 3, b: 1 }).valor, 18);
assert.equal(reducir('a 2 ↑ b 7 × 2 + +', { a: 3, b: 1 }).etapas.length, 4);

console.log('grafos: ok');
