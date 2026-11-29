// Grafos de la unidad 6 que se usan en varias lecciones y en el TP: los del TP 6 y los de la teoría, transcriptos de
// las figuras, con posiciones para un lienzo de 380 × 280. La forma del dibujo no importa: solo los vértices y las aristas.

import { ab } from '../../grafos/arboles.js';

const numeradas = (pares, prefijo = 'a') => pares.map(([u, v], i) => [u, v, `${prefijo}${i + 1}`]);

// TP 6, ejercicio 1: K4 dado por su función de incidencia, y un grafo de 8 vértices con uno aislado.
export const TP1_I = { V: '1 2 3 4', A: numeradas([['1', '2'], ['1', '3'], ['1', '4'], ['2', '3'], ['2', '4'], ['3', '4']]),
  pos: { 1: [80, 60], 2: [300, 60], 3: [80, 220], 4: [300, 220] } };
export const TP1_II = { V: 'a b c d e f g h', A: numeradas([['a', 'c'], ['a', 'b'], ['d', 'c'], ['b', 'd'], ['e', 'a'], ['e', 'd'], ['f', 'e'], ['e', 'g'], ['f', 'g']]),
  pos: { a: [50, 140], b: [130, 50], c: [130, 230], d: [210, 140], e: [130, 140], f: [300, 60], g: [300, 220], h: [350, 140] } };

// TP 6, ejercicio 3: aristas numeradas del 1 al 12.
export const TP3 = { V: 'a b c d e f g', A: [['a', 'b', '1'], ['b', 'c', '2'], ['a', 'd', '3'], ['d', 'c', '4'], ['c', 'f', '5'], ['c', 'e', '6'], ['e', 'f', '7'], ['f', 'g', '8'], ['a', 'c', '9'], ['e', 'g', '10'], ['b', 'f', '11'], ['d', 'e', '12']],
  pos: { a: [40, 125], d: [115, 42], e: [265, 52], c: [180, 135], g: [348, 148], b: [115, 222], f: [266, 238] } };

// TP 6, ejercicio 4 (y actividad 6.3 de la teoría): siete vértices, once aristas.
export const TP4 = { V: '1 2 3 4 5 6 7', A: numeradas([['2', '1'], ['1', '5'], ['2', '3'], ['1', '4'], ['4', '5'], ['2', '4'], ['3', '4'], ['3', '5'], ['6', '7'], ['6', '1'], ['7', '1']]),
  pos: { 3: [270, 40], 2: [150, 82], 6: [92, 70], 4: [348, 92], 7: [40, 175], 1: [150, 245], 5: [272, 240] } };
export const SUCESIONES_TP4 = [['2, 3, 4, 2', ['2', '3', '4', '2']], ['a1, a3, a8, a2', ['a1', 'a3', 'a8', 'a2']], ['6, 1, 2, 4, 1, 7, 6', ['6', '1', '2', '4', '1', '7', '6']],
  ['a3, a7, a5, a2, a1', ['a3', 'a7', 'a5', 'a2', 'a1']], ['2, 3, 4, 2, 1, 4, 2', ['2', '3', '4', '2', '1', '4', '2']]];

// TP 6, ejercicio 6: un digrafo; (a, b) y (b, a) son antiparalelas, f queda aislado.
export const TP6 = { V: 'a b c d e f', A: numeradas([['c', 'd'], ['a', 'b'], ['d', 'b'], ['c', 'b'], ['b', 'e'], ['a', 'e'], ['b', 'a']]), dirigido: true,
  pos: { a: [70, 70], b: [200, 140], c: [330, 70], d: [330, 220], e: [70, 220], f: [200, 255] } };

// TP 6, ejercicio 17: digrafo simple dado por su matriz de adyacencia (filas 1 a 7).
export const TP17 = { V: '1 2 3 4 5 6 7', A: [['1', '2'], ['2', '3'], ['2', '5'], ['3', '4'], ['3', '5'], ['4', '6'], ['5', '6'], ['5', '7']], dirigido: true,
  pos: { 1: [40, 140], 2: [120, 140], 3: [200, 60], 5: [200, 220], 4: [280, 60], 6: [345, 140], 7: [280, 245] } };
export const M17 = '0100000/0010100/0001100/0000010/0000011/0000000/0000000';

// TP 6, ejercicio 18: digrafo dado por su matriz de incidencia (1: vértice inicial, −1: terminal), aristas a a i.
export const TP18 = { V: '1 2 3 4 5 6', A: [['1', '2', 'a'], ['2', '1', 'b'], ['1', '3', 'c'], ['4', '1', 'd'], ['3', '5', 'e'], ['5', '4', 'f'], ['4', '5', 'g'], ['5', '6', 'h'], ['6', '4', 'i']], dirigido: true,
  pos: { 2: [50, 140], 1: [150, 140], 3: [230, 50], 4: [230, 230], 5: [320, 140], 6: [345, 245] } };

// Teoría, págs. 22 y 23: camino de Euler (fig. 6.28), circuito (6.29) y camino (6.30). Königsberg y la casita.
export const EULER_628 = { V: '1 2 3 4 5 6', A: '1-5 5-2 2-1 1-6 6-2 2-3 3-6 6-4 4-3 3-5 5-4' };
export const EULER_629 = { V: '1 2 3 4 5 6', A: '1-6 6-5 5-2 2-6 6-4 4-1 1-3 3-5 5-1' };
export const EULER_630 = { V: '1 2 3 4 5 6 7 8', A: '5-1 1-4 4-7 7-3 3-5 5-2 2-8 8-6 6-4 4-3 3-2 2-6 6-1' };
export const KONIGSBERG = { V: 'N I E S', A: 'N-I N-I I-S I-S N-E I-E S-E', pos: { N: [170, 45], I: [130, 140], E: [310, 140], S: [170, 240] } };
export const CASITA = { V: '1 2 3 4 5', A: '2-3 3-4 4-5 5-2 2-4 3-5 1-2 1-5', pos: { 1: [190, 32], 2: [110, 110], 5: [270, 110], 3: [110, 245], 4: [270, 245] } };
export const LISTA_EULER = [['La casita', CASITA], ['Königsberg', KONIGSBERG], ['Fig. 6.28', EULER_628], ['Fig. 6.29', EULER_629], ['Fig. 6.30', EULER_630]];

// TP 6, ejercicio 11: un hexágono con una hoja colgada de cada vértice.
export const HEXA_HOJAS = { V: '1 2 3 4 5 6 7 8 9 10 11 12', A: '1-2 2-3 3-4 4-5 5-6 6-1 1-7 2-8 3-9 4-10 5-11 6-12',
  pos: { 1: [130, 95], 2: [190, 60], 3: [250, 95], 4: [250, 175], 5: [190, 210], 6: [130, 175], 7: [60, 55], 8: [190, 18], 9: [320, 55], 10: [320, 215], 11: [190, 262], 12: [60, 215] } };

// Hamilton (teoría, pág. 24): K6, un grafo con istmo, y el dodecaedro del juego de Hamilton (20 vértices).
const DODE = (() => {
  const V = Array.from({ length: 20 }, (_, i) => String(i + 1));
  const ang = (k) => ((-90 + k) * Math.PI) / 180;
  const pos = {}; const A = [];
  for (let i = 0; i < 5; i += 1) {
    pos[i + 1] = [200 + 150 * Math.cos(ang(72 * i)), 162 + 150 * Math.sin(ang(72 * i))];
    pos[i + 16] = [200 + 52 * Math.cos(ang(72 * i + 36)), 162 + 52 * Math.sin(ang(72 * i + 36))];
    A.push([i + 1, ((i + 1) % 5) + 1], [i + 16, ((i + 1) % 5) + 16], [i + 1, 6 + 2 * i], [7 + 2 * i, i + 16]);
  }
  for (let k = 0; k < 10; k += 1) {
    pos[k + 6] = [200 + 100 * Math.cos(ang(36 * k)), 162 + 100 * Math.sin(ang(36 * k))];
    A.push([k + 6, ((k + 1) % 10) + 6]);
  }
  return { V, A: A.map(([u, v]) => [String(u), String(v)]), pos, ancho: 400, alto: 324 };
})();
export const K6 = { V: '1 2 3 4 5 6', A: '1-2 1-3 1-4 1-5 1-6 2-3 2-4 2-5 2-6 3-4 3-5 3-6 4-5 4-6 5-6' };
export const CON_ISTMO = { V: '1 2 3 4 5 6', A: '1-5 1-6 5-6 5-2 2-3 3-4 2-4', pos: { 6: [50, 80], 1: [50, 200], 5: [140, 140], 2: [240, 140], 3: [330, 80], 4: [330, 200] } };
export const LISTA_HAMILTON = [['K6', K6], ['Con un istmo', CON_ISTMO], ['El dodecaedro', DODE], ['Estrella', { V: '1 2 3 4 5', A: '1-2 1-3 1-4 1-5' }], ['C6 con una cuerda', { V: '1 2 3 4 5 6', A: '1-2 2-3 3-4 4-5 5-6 6-1 1-4' }]];

// Isomorfismo: pares de dibujos.
const HEX = { 1: [190, 30], 2: [290, 85], 3: [290, 195], 4: [190, 250], 5: [90, 195], 6: [90, 85] };
export const ISO_PENTAGONO = [{ V: '1 2 3 4 5', A: '1-2 2-3 3-4 4-5 5-1' }, { V: 'a b c d e', A: 'a-c c-e e-b b-d d-a' }];
export const ISO_K33 = [{ V: '1 2 3 4 5 6', A: '1-2 2-3 3-4 4-5 5-6 6-1 1-4 2-5 3-6', pos: HEX },
  { V: 'a b c x y z', A: 'a-x a-y a-z b-x b-y b-z c-x c-y c-z', pos: { a: [80, 50], b: [190, 50], c: [300, 50], x: [80, 230], y: [190, 230], z: [300, 230] } }];
export const ISO_PRISMA = [{ V: 'a b c x y z', A: 'a-x a-y a-z b-x b-y b-z c-x c-y c-z', pos: ISO_K33[1].pos },
  { V: '1 2 3 4 5 6', A: '1-2 2-3 3-1 4-5 5-6 6-4 1-4 2-5 3-6', pos: { 1: [150, 40], 2: [60, 240], 3: [240, 240], 4: [150, 110], 5: [115, 185], 6: [190, 185] } }];
export const ISO_C6 = [{ V: '1 2 3 4 5 6', A: '1-2 2-3 3-4 4-5 5-6 6-1', pos: HEX }, { V: 'a b c d e f', A: 'a-b b-c c-a d-e e-f f-d' }];
export const LISTA_ISO = [['Pentágono y estrella', ISO_PENTAGONO], ['Hexágono y K3,3', ISO_K33], ['K3,3 y prisma', ISO_PRISMA], ['C6 y dos triángulos', ISO_C6]];

// Árboles con raíz: el de la fig. 6.64 (TP 6, ejercicio 20 c), como grafo no dirigido.
export const ARBOL_664 = { V: 'i a f g c b h e d', A: 'i-a i-f i-g a-c f-b g-h g-e h-d', raiz: 'i' };

// Árboles binarios posicionales: el de la fig. 6.77 de la teoría y los del ejercicio 22 del TP 6.
export const T677 = ab('a', ab('b', 'g', 'f'), ab('d', 'e', 'c'));
export const TP22_T1 = ab('a', ab('b', ab('d', 'h'), ab('e', null, 'j')), ab('c', 'f', ab('g', 'i', 'l')));
export const TP22_T2 = ab('b', ab('e', ab('d', null, 'h'), 'j'), ab('a', null, ab('c', 'f', ab('g', 'i'))));
export const LISTA_RECORRIDOS = [['Fig. 6.77', T677], ['TP 6 · T₁', TP22_T1], ['TP 6 · T₂', TP22_T2]];

export const EXPRESIONES = [['(4 + 5(1 + x)) − (z − 2) ÷ 3', '(4 + 5(1 + x)) − (z − 2) ÷ 3'], ['x ↑ (m + n)', 'x ↑ (m + n)'], ['3 − (x + 6 × (4 ÷ (2 − 3)))', '3 − (x + 6 × (4 ÷ (2 − 3)))'],
  ['TP 23 a', '(2 + 3x) ↑ (1 ÷ 2) ÷ (3 ÷ y − 1)'], ['TP 23 b', '(3 − y − 2x) ÷ x ↑ 2 − 5'], ['Una prefija', '÷ − × 3 x × 4 y + 15 × 2 − 6 y'], ['Una posfija', '2 5 2 a ↑ ÷ + b c − 2 ↑ −']];
