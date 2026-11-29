// El emblema de cada unidad, dibujado con puntos, líneas y planos (48×48, toma el color de --t).

import { s } from '../nucleo/dom.js';

const punto = (cx, cy, lleno = true, r = 4) => s('circle', { cx, cy, r, class: lleno ? 'emb-lleno' : 'emb-hueco' });
const linea = (d) => s('path', { d, class: 'emb-linea' });

const DIBUJOS = {
  // Lógica: verdadero y falso, lleno y hueco.
  1: () => [linea('M14 14h20M14 34h20'), punto(14, 14, true, 5), punto(34, 14, false, 5), punto(14, 34, false, 5), punto(34, 34, true, 5)],
  // Conjuntos: dos planos que se cruzan.
  2: () => [s('path', { d: 'M24 13.6a13 13 0 0 1 0 20.8 13 13 0 0 1 0-20.8z', class: 'emb-plano' }), s('circle', { cx: 18, cy: 24, r: 13, class: 'emb-hueco' }), s('circle', { cx: 30, cy: 24, r: 13, class: 'emb-hueco' })],
  // Estructuras: la tabla de una operación, con su diagonal.
  3: () => [linea('M8 8h32v32H8zM8 18.7h32M8 29.3h32M18.7 8v32M29.3 8v32'), punto(13.3, 13.3, true, 2.6), punto(24, 24, true, 2.6), punto(34.7, 34.7, true, 2.6)],
  // Relaciones: flechas entre puntos, y un lazo.
  4: () => [linea('M15 30 31.5 17.5M27.5 16.5l5 .7-.9 4.9M12 33a6.5 6.5 0 1 1 6.5 4'), punto(12, 33), punto(36, 14)],
  // Sucesiones: cada término, un escalón más.
  5: () => [linea('M7 40h34'), ...[0, 1, 2, 3, 4].map((i) => s('rect', { x: 8.5 + i * 6.6, y: 36 - (i + 1) ** 1.45 * 2.9, width: 4.4, height: (i + 1) ** 1.45 * 2.9 + 4, class: 'emb-lleno' }))],
  // Grafos: un árbol.
  6: () => [linea('M24 10 13 24M24 10l11 14M13 24 8 38M13 24l6 14M35 24v14'), punto(24, 10), punto(13, 24), punto(35, 24), punto(8, 38, false), punto(19, 38, false), punto(35, 38, false)],
};

export const emblema = (n, clase = '') => s('svg', { viewBox: '0 0 48 48', class: `emblema ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' }, DIBUJOS[n]());
