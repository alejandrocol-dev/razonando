// Las demos de la vitrina, una por unidad. Cada una devuelve { el, latir, reiniciar }: latir avanza un paso (lo llama
// la vitrina mientras está en vivo) y reiniciar la deja como al principio. Usan los mismos motores que las lecciones.

import { h, s, vaciar, reducido } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { analizar as formula, tabla, tex as texLogica } from '../logica/formulas.js';
import { analizar as expresion, regiones, tex as texConjuntos } from '../conjuntos/conjuntos.js';
import { leer, etapasHasse, niveles } from '../relaciones/relaciones.js';
import { grafo, grado, euler, recorridoEuler } from '../grafos/grafos.js';
import { crearVenn } from '../widgets/u2.js';
import { crearLienzo, enCirculo, porNiveles } from '../widgets/lienzo.js';

// Una fila de botones para elegir una variante de la demo. elegir(i) también se puede llamar desde la demo.
function selector(opciones, alElegir) {
  const botones = opciones.map((t, i) => h('button', { type: 'button', class: 'demo-opcion', 'aria-pressed': 'false', onclick: () => alElegir(i) }, t));
  const el = h('div', { class: 'demo-opciones', role: 'group', 'aria-label': 'Elegí un ejemplo' }, botones);
  el.marcar = (i) => botones.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  return el;
}
const estado = () => h('p', { class: 'demo-estado', 'aria-live': 'off' });
const marco = (clase, ...hijos) => h('div', { class: `demo demo--${clase}` }, ...hijos);

// ——— Unidad 1: una tabla de verdad que se llena sola ———
function demoVerdad() {
  const FORMULAS = [['Modus ponens', '((p → q) ∧ p) → q'], ['Contingencia', 'p → (q ∧ r)'], ['Contradicción', '(p ∨ q) ∧ ¬p ∧ ¬q']];
  let f = 0; let fila = 0; let datos;
  const zona = h('div', { class: 'demo-tabla' });
  const linea = estado();
  const sel = selector(FORMULAS.map(([t]) => t), (i) => cargar(i));
  function cargar(i) {
    f = i; fila = 0; sel.marcar(i);
    const arbol = formula(FORMULAS[i][1]);
    const t = tabla(arbol);
    const cols = t.columnas.map((c, j) => ({ c, j })).filter(({ c }) => c.t !== 'var');
    const celdas = t.filas.map((r) => [...t.vars.map((v) => r.asig[v]), ...cols.map(({ j }) => r.valores[j])]);
    const filas = celdas.map((vals) => h('tr', { class: 'oculta' }, vals.map((x, k) => h('td', { class: k === vals.length - 1 ? 'final' : '' }, h('span', { class: `moneda chica${x ? ' v1' : ''}` }, String(x))))));
    datos = { filas, final: t.final };
    vaciar(zona, h('table', { class: 'demo-tv' },
      h('thead', {}, h('tr', {}, t.vars.map((v) => h('th', {}, m(v))), cols.map(({ c }, k) => h('th', { class: k === cols.length - 1 ? 'final' : '' }, m(texLogica(c)))))),
      h('tbody', {}, filas)));
    vaciar(linea, `${t.filas.length} casos posibles: uno por cada combinación de valores de las variables.`);
    if (reducido()) while (fila <= filas.length) latir();
  }
  function latir() {
    const { filas, final } = datos;
    if (fila < filas.length) { filas[fila].classList.remove('oculta'); filas[fila].classList.add('nueva'); filas[fila - 1]?.classList.remove('nueva'); fila += 1; vaciar(linea, `Caso ${fila} de ${filas.length}.`); return; }
    if (fila === filas.length) {
      filas[fila - 1].classList.remove('nueva');
      const todas = final.every(Boolean); const ninguna = final.every((x) => !x);
      vaciar(linea, h('span', { class: `sello ${todas ? 'sello-taut' : ninguna ? 'sello-cont' : 'sello-contingencia'}` }, todas ? 'tautología' : ninguna ? 'contradicción' : 'contingencia'),
        todas ? 'La última columna es toda 1: verdadera en todos los casos.' : ninguna ? 'Ningún caso la hace verdadera.' : 'Verdadera en algunos casos y falsa en otros.');
      fila += 1; return;
    }
    cargar((f + 1) % FORMULAS.length);
  }
  cargar(0);
  return { el: marco('verdad', sel, zona, linea), latir, reiniciar: () => cargar(0) };
}

// ——— Unidad 2: la región de una expresión en un diagrama de Venn ———
function demoVenn() {
  const EXPR = ['A ∩ B', 'A ∪ B ∪ C', 'A − (B ∪ C)', '(A ∩ B) ∪ C′', 'A ⊕ B ⊕ C'];
  let i = 0;
  const venn = crearVenn(['A', 'B', 'C']);
  const formulaEl = h('p', { class: 'demo-formula' });
  const linea = estado();
  const sel = selector(EXPR, (k) => pintar(k));
  function pintar(k) {
    i = k; sel.marcar(k);
    const regs = regiones(expresion(EXPR[k]), ['A', 'B', 'C']);
    venn.pintar(regs);
    venn.describir(`Diagrama de Venn: región de ${EXPR[k]}`);
    vaciar(formulaEl, m(texConjuntos(EXPR[k])));
    vaciar(linea, `${regs.length} de las 8 regiones del diagrama quedan sombreadas.`);
  }
  pintar(0);
  return { el: marco('venn', sel, formulaEl, h('div', { class: 'demo-figura' }, venn.svg), linea), latir: () => pintar((i + 1) % EXPR.length), reiniciar: () => pintar(0) };
}

// ——— Unidad 3: lo que se lee en la tabla de un grupo ———
function demoGrupo() {
  const E = ['e', 'a', 'b', 'c'];
  const T = [['e', 'a', 'b', 'c'], ['a', 'b', 'c', 'e'], ['b', 'c', 'e', 'a'], ['c', 'e', 'a', 'b']];
  const FASES = [
    ['Neutro', (i, j) => i === 0 || j === 0, 'La fila y la columna de e repiten los encabezados: e es el neutro.'],
    ['Inversos', (i, j) => T[i][j] === 'e', 'Donde el resultado es e, los dos son inversos: a′ = c, b′ = b, c′ = a.'],
    ['Conmutativa', (i, j) => i !== j && ((i === 1 && j === 2) || (i === 2 && j === 1) || (i === 1 && j === 3) || (i === 3 && j === 1)), 'La tabla es simétrica respecto de la diagonal: a ∗ b = b ∗ a.'],
    ['Una vez por fila', (i, j) => T[i][j] === 'b', 'Cada elemento aparece una vez en cada fila y en cada columna.'],
  ];
  let f = 0;
  const celdas = T.map((fila) => fila.map((x) => h('td', {}, x)));
  const linea = estado();
  const sel = selector(FASES.map(([t]) => t), (k) => fase(k));
  function fase(k) {
    f = k; sel.marcar(k);
    celdas.forEach((fila, i) => fila.forEach((c, j) => c.classList.toggle('foco', FASES[k][1](i, j))));
    vaciar(linea, FASES[k][2]);
  }
  fase(0);
  const tablaEl = h('table', { class: 'demo-op' }, h('thead', {}, h('tr', {}, h('th', {}, m('*')), E.map((x) => h('th', {}, x)))),
    h('tbody', {}, celdas.map((fila, i) => h('tr', {}, h('th', {}, E[i]), fila))));
  return { el: marco('grupo', sel, h('div', { class: 'demo-figura' }, tablaEl, h('p', { class: 'demo-sello' }, h('span', { class: 'sello sello-neutro' }, 'grupo abeliano'))), linea),
    latir: () => fase((f + 1) % FASES.length), reiniciar: () => fase(0) };
}

// ——— Unidad 4: del digrafo de un orden a su diagrama de Hasse ———
function demoHasse() {
  const D12 = [1, 2, 3, 4, 6, 12];
  const RELS = [['Divisores de 12', D12.map(String), D12.map((i) => D12.map((j) => (j % i === 0 ? 1 : 0)).join('')).join('/')],
    ['Subconjuntos de {a, b}', ['∅', 'a', 'b', 'ab'], '1111/0101/0011/0001']];
  const TEXTO = ['El digrafo de la relación «divide a»: lazos en todos y muchas flechas.', 'Paso 1: se sacan los lazos. En un orden amplio están siempre.',
    'Paso 2: se sacan las flechas que salen por transitividad.', 'Paso 3: todo apunta hacia arriba y se borran las puntas. Es el diagrama de Hasse.'];
  let r = 0; let paso = 0; let lz; let et; let arriba; let circulo;
  const zona = h('div', { class: 'demo-figura' });
  const linea = estado();
  const sel = selector(RELS.map(([t]) => t), (k) => cargar(k));
  function cargar(k) {
    r = k; paso = 0; sel.marcar(k);
    const [, E, mat] = RELS[k]; const M = leer(mat); et = etapasHasse(M); const nv = niveles(M);
    lz = crearLienzo({ ancho: 320, alto: 230, dirigido: true, arrastrable: false, rotulo: 'Del digrafo al diagrama de Hasse' });
    const pos = enCirculo(E.map((_, i) => i), { cx: 160, cy: 115, r: 88 });
    circulo = Object.fromEntries(pos.map((v) => [v.id, [v.x, v.y]]));
    const filas = Array.from({ length: Math.max(...nv) + 1 }, (_, n) => E.map((_, i) => i).filter((i) => nv[i] === n));
    arriba = Object.fromEntries(porNiveles(filas, { ancho: 320, alto: 230, margen: 30, arriba: false }).map((v) => [v.id, [v.x, v.y]]));
    lz.poner(pos.map((v, i) => ({ ...v, etiqueta: E[i] })), et.todos.map(([i, j]) => ({ id: `${i}-${j}`, u: String(i), v: String(j) })));
    vaciar(zona, lz.svg);
    mostrar();
  }
  const ids = (pares) => pares.map(([i, j]) => `${i}-${j}`);
  function mostrar() {
    lz.limpiar();
    if (paso >= 1) lz.marcarA(ids(et.lazos), 'oculta');
    if (paso >= 2) lz.marcarA(ids(et.transitivos), 'oculta');
    if (paso === 1) lz.marcarA(ids(et.transitivos), 'tenue');
    lz.svg.classList.toggle('sin-puntas', paso === 3);
    vaciar(linea, TEXTO[paso].replace('«divide a»', r === 0 ? '«divide a»' : '«está incluido en»'));
  }
  function latir() {
    if (paso === 3) { paso = 0; lz.animarA(circulo, 700); mostrar(); return; }
    paso += 1;
    if (paso === 3) lz.animarA(arriba, 700);
    mostrar();
  }
  cargar(0);
  return { el: marco('hasse', sel, zona, linea), latir, reiniciar: () => cargar(r) };
}

// ——— Unidad 5: una recurrencia que crece término a término ———
function demoRecurrencia() {
  const RECS = [
    ['Fibonacci', 'a_1 = a_2 = 1,\\quad a_n = a_{n-1} + a_{n-2}', [1, 1], (t, n) => t[n - 1] + t[n - 2], (t, n) => `a_{${n + 1}} = a_{${n}} + a_{${n - 1}} = ${t[n - 1]} + ${t[n - 2]} = ${t[n]}`],
    ['Duplicar y sumar 1', 'a_1 = 1,\\quad a_n = 2a_{n-1} + 1', [1], (t, n) => 2 * t[n - 1] + 1, (t, n) => `a_{${n + 1}} = 2 \\cdot ${t[n - 1]} + 1 = ${t[n]}`],
    ['Los cuadrados', 'a_1 = 1,\\quad a_n = a_{n-1} + 2n - 1', [1], (t, n) => t[n - 1] + 2 * (n + 1) - 1, (t, n) => `a_{${n + 1}} = ${t[n - 1]} + ${2 * (n + 1) - 1} = ${t[n]}`],
  ];
  const N = 9;
  let r = 0; let k = 0; let items = []; let terminos = [];
  const def = h('p', { class: 'demo-formula' });
  const barras = h('ol', { class: 'suc-barras demo-barras' });
  const linea = estado();
  const sel = selector(RECS.map(([t]) => t), (i) => cargar(i));
  function cargar(i) {
    r = i; sel.marcar(i);
    const [, tx, ini, regla] = RECS[i];
    terminos = [...ini];
    while (terminos.length < N) terminos.push(regla(terminos, terminos.length));
    const max = Math.max(...terminos);
    items = terminos.map((v, j) => h('li', { class: j < ini.length ? '' : 'oculta' }, h('span', { class: 'suc-valor' }, String(v)),
      h('span', { class: 'suc-barra', style: { '--alto': `${(v / max) * 100}%` } }), h('span', { class: 'suc-indice' }, m(`a_{${j + 1}}`))));
    k = ini.length;
    vaciar(def, m(tx));
    vaciar(barras, items);
    vaciar(linea, 'Las condiciones iniciales se dan; cada término nuevo sale de los anteriores.');
    if (reducido()) while (k < N) latir();
  }
  function latir() {
    if (k >= N) { cargar((r + 1) % RECS.length); return; }
    items[k].classList.remove('oculta');
    vaciar(linea, m(RECS[r][4](terminos, k)));
    k += 1;
  }
  cargar(0);
  return { el: marco('suc', sel, def, h('div', { class: 'demo-figura' }, barras), linea), latir, reiniciar: () => cargar(0) };
}

// ——— Unidad 6: dibujar sin levantar el lápiz ———
function demoEuler() {
  const GRAFOS = [
    ['La casita', ['1', '2', '3', '4', '5'], [['2', '3'], ['3', '4'], ['4', '5'], ['5', '2'], ['2', '4'], ['3', '5'], ['1', '2'], ['1', '5']], { 1: [160, 26], 2: [95, 88], 5: [225, 88], 3: [95, 205], 4: [225, 205] }],
    ['Königsberg', ['N', 'I', 'E', 'S'], [['N', 'I'], ['N', 'I'], ['I', 'S'], ['I', 'S'], ['N', 'E'], ['I', 'E'], ['S', 'E']], { N: [140, 32], I: [100, 116], E: [260, 116], S: [140, 200] }],
    ['Un circuito', ['1', '2', '3', '4', '5', '6'], [['1', '6'], ['6', '5'], ['5', '2'], ['2', '6'], ['6', '4'], ['4', '1'], ['1', '3'], ['3', '5'], ['5', '1']], null],
  ];
  let gi = 0; let paso = 0; let lz; let g; let rec;
  const zona = h('div', { class: 'demo-figura' });
  const linea = estado();
  const sel = selector(GRAFOS.map(([t]) => t), (i) => cargar(i));
  function cargar(i) {
    gi = i; paso = 0; sel.marcar(i);
    const [, V, A, pos] = GRAFOS[i];
    g = grafo(V, A);
    rec = recorridoEuler(g);
    lz = crearLienzo({ ancho: 320, alto: 230, arrastrable: false, rotulo: `${GRAFOS[i][0]}: grafo con ${V.length} vértices y ${A.length} aristas` });
    const base = enCirculo(V, { cx: 160, cy: 115, r: 90 });
    lz.poner(base.map((v) => (pos?.[v.id] ? { ...v, x: pos[v.id][0], y: pos[v.id][1] } : v)), g.A.map((a) => ({ id: a.id, u: a.u, v: a.v })));
    V.forEach((v) => lz.vertice(v).append(s('text', { x: 17, y: -12, class: 'gr-insignia' }, String(grado(g, v)))));
    const impares = euler(g).impares;
    lz.marcarV(impares, 'impar');
    vaciar(zona, lz.svg);
    vaciar(linea, rec ? `${impares.length ? `Dos vértices de grado impar (${impares.join(' y ')}): hay camino de Euler, de uno al otro.` : 'Todos los grados son pares: hay circuito de Euler.'}` : `${impares.length} vértices de grado impar: no se puede recorrer cada arista una sola vez.`);
  }
  function latir() {
    if (!rec || paso > rec.aristas.length) { cargar((gi + 1) % GRAFOS.length); return; }
    lz.limpiar(); lz.marcarV(euler(g).impares, 'impar');
    lz.marcarA(rec.aristas.slice(0, Math.max(0, paso - 1)), 'hecha');
    if (paso) lz.marcarA([rec.aristas[paso - 1]], 'camino');
    lz.marcarV([rec.vertices[paso]], 'activo');
    if (paso === rec.aristas.length) vaciar(linea, `Listo: ${rec.aristas.length} aristas, cada una una sola vez: ${rec.vertices.join(', ')}.`);
    else if (paso) vaciar(linea, `Arista ${paso} de ${rec.aristas.length}.`);
    paso += 1;
  }
  cargar(0);
  return { el: marco('euler', sel, zona, linea), latir, reiniciar: () => cargar(0) };
}

export const DEMOS = [
  { u: 1, titulo: 'Una tabla de verdad, caso por caso', pista: 'Cada fila es una combinación de valores; la última columna decide si es tautología.', href: '#/u/1/tablas', crear: demoVerdad, latido: 900, duracion: 16000 },
  { u: 2, titulo: 'Cada expresión, una región', pista: 'Unión, intersección, diferencia y complemento, pintados sobre el diagrama.', href: '#/u/2/operaciones', crear: demoVenn, latido: 2200, duracion: 12000 },
  { u: 3, titulo: 'Lo que dice la tabla de un grupo', pista: 'El neutro, los inversos y la conmutatividad se leen sin hacer cuentas.', href: '#/u/3/grupos', crear: demoGrupo, latido: 2600, duracion: 12000 },
  { u: 4, titulo: 'Del digrafo al diagrama de Hasse', pista: 'Sin lazos, sin flechas transitivas y todo hacia arriba.', href: '#/u/4/orden', crear: demoHasse, latido: 2300, duracion: 14000 },
  { u: 5, titulo: 'Una recurrencia que crece', pista: 'Cada término sale de los anteriores: así se define una sucesión por recurrencia.', href: '#/u/5/recurrencia', crear: demoRecurrencia, latido: 1200, duracion: 13000 },
  { u: 6, titulo: 'Dibujar sin levantar el lápiz', pista: 'Euler: se puede si hay cero o dos vértices de grado impar.', href: '#/u/6/euler', crear: demoEuler, latido: 900, duracion: 14000 },
];
