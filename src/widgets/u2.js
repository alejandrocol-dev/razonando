// Gráficos de la unidad 2: diagramas de Venn, conjuntos concretos, potencia, particiones, encuestas, árboles de conteo y arreglos.

import { h, s, texto, vaciar, dos } from '../nucleo/dom.js';
import { m, fmt } from '../nucleo/mate.js';
import { rico } from '../temario/redaccion.js';
import { campo, teclado, SIMBOLOS_CONJUNTOS, estado, ejemplos, contador, segmentado, moneda } from './comunes.js';
import { intentar, regiones, formulaDe, aTex, tex, evaluar, potencia, esParticion, regionesDeEncuesta, analizar } from '../conjuntos/conjuntos.js';
import { P, Prep, C, factorial, factores, permutaciones, combinaciones } from '../conjuntos/conteo.js';

let serie = 0;
const GEO = {
  2: { c: [[140, 125], [220, 125]], r: 82, rot: [[78, 62], [282, 62]], pos: { 0: [36, 226], 1: [104, 128], 2: [256, 128], 3: [180, 128] } },
  3: { c: [[140, 98], [220, 98], [180, 164]], r: 72, rot: [[84, 40], [276, 40], [180, 246]], pos: { 0: [34, 228], 1: [106, 84], 2: [254, 84], 3: [180, 70], 4: [180, 206], 5: [134, 150], 6: [226, 150], 7: [180, 120] } },
};

// El diagrama: cada una de las 2ⁿ regiones es una pieza que se puede pintar por separado.
export function crearVenn(nombres, { alTocar = null } = {}) {
  const n = nombres.length;
  const g = GEO[n];
  const id = `venn${serie += 1}`;
  const W = 360; const H = 256;
  const circulo = (i, attrs = {}) => s('circle', { cx: g.c[i][0], cy: g.c[i][1], r: g.r, ...attrs });
  const defs = s('defs', {}, nombres.map((_, i) => s('clipPath', { id: `${id}c${i}` }, circulo(i))),
    Array.from({ length: 2 ** n }, (_, k) => s('mask', { id: `${id}m${k}`, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H },
      s('rect', { width: W, height: H, fill: '#fff' }), nombres.map((_, i) => ((k >> i) & 1 ? null : circulo(i, { fill: '#000' }))))));
  const piezas = Array.from({ length: 2 ** n }, (_, k) => {
    let pieza = s('rect', { x: 7, y: 7, width: W - 14, height: H - 14, rx: 4, class: 'venn-region', mask: `url(#${id}m${k})` });
    nombres.forEach((_, i) => { if ((k >> i) & 1) pieza = s('g', { 'clip-path': `url(#${id}c${i})` }, pieza); });
    return { k, nodo: pieza, relleno: pieza.querySelector?.('rect') ?? pieza };
  });
  const numeros = Array.from({ length: 2 ** n }, (_, k) => texto(g.pos[k][0], g.pos[k][1] + 6, '', { class: 'venn-numero' }));
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: `venn${alTocar ? ' venn-tocable' : ''}`, role: 'img' }, defs,
    s('rect', { x: 7, y: 7, width: W - 14, height: H - 14, rx: 4, class: 'venn-universo' }), piezas.map((p) => p.nodo),
    nombres.map((_, i) => circulo(i, { class: 'venn-borde' })), nombres.map((nom, i) => texto(g.rot[i][0], g.rot[i][1], nom, { class: 'venn-nombre' })),
    texto(W - 22, 30, 'U', { class: 'venn-nombre venn-u' }), numeros);
  const regionEn = (x, y) => g.c.reduce((k, [cx, cy], i) => k | ((x - cx) ** 2 + (y - cy) ** 2 <= g.r ** 2 ? 1 << i : 0), 0);
  if (alTocar) svg.addEventListener('click', (e) => {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    if (q.x >= 7 && q.x <= W - 7 && q.y >= 7 && q.y <= H - 7) alTocar(regionEn(q.x, q.y));
  });
  return {
    svg, n,
    pintar: (regs, clase = 'llena') => piezas.forEach((p) => { p.relleno.setAttribute('class', `venn-region${regs.includes(p.k) ? ` ${clase}` : ''}`); }),
    numerar: (valores) => numeros.forEach((t, k) => { t.textContent = valores[k] ?? ''; }),
    describir: (frase) => svg.setAttribute('aria-label', frase),
  };
}

// ——— De la expresión a la región ———
export function vennExpresion({ expresion = 'A ∩ B', conjuntos = ['A', 'B'], editable = false, lista = null, ancho = null } = {}) {
  const n = conjuntos.length;
  const venn = crearVenn(conjuntos);
  const linea = estado('venn-estado');
  const formula = h('div', { class: 'venn-formula' });
  function pintar(fuente) {
    const { arbol, error } = intentar(fuente);
    if (error) { venn.pintar([]); vaciar(formula); linea.textContent = error; linea.classList.add('w-error-linea'); return; }
    linea.classList.remove('w-error-linea');
    const regs = regiones(arbol, conjuntos);
    venn.pintar(regs);
    vaciar(formula, m(aTex(arbol)));
    venn.describir(`Diagrama de Venn de ${fuente}: ${regs.length} de ${2 ** n} regiones sombreadas`);
    linea.textContent = regs.length === 0 ? 'No sombrea nada: es el conjunto vacío.' : regs.length === 2 ** n ? 'Sombrea todo: es el universo.' : `Sombrea ${regs.length} de las ${2 ** n} regiones del diagrama.`;
  }
  const entrada = editable ? campo('Expresión', { valor: expresion, alCambiar: pintar, 'aria-label': 'Expresión con conjuntos' }) : null;
  pintar(expresion);
  const el = h('div', { class: 'w w-venn' },
    editable ? h('div', { class: 'w-controles apilados' }, entrada, teclado(SIMBOLOS_CONJUNTOS.filter((x) => n === 3 || x !== 'C'), entrada.entrada, pintar)) : null,
    lista ? ejemplos(lista, (f) => { entrada?.poner(f); pintar(f); }) : null,
    h('div', { class: 'venn-marco', style: ancho ? { 'max-width': ancho } : null }, venn.svg), formula, linea);
  el.poner = (f) => { entrada?.poner(f); pintar(f); };
  return el;
}

// Varias operaciones lado a lado, para comparar (una tarjeta por expresión).
export const vennGaleria = (expresiones, conjuntos = ['A', 'B']) => h('div', { class: 'venn-galeria' }, expresiones.map((e) => {
  const venn = crearVenn(conjuntos);
  const arbol = analizar(Array.isArray(e) ? e[0] : e);
  venn.pintar(regiones(arbol, conjuntos));
  return h('figure', { class: 'venn-tarjeta' }, venn.svg, h('figcaption', {}, m(aTex(arbol)), Array.isArray(e) ? h('span', {}, e[1]) : null));
}));

// ——— De la región a la expresión: se tocan las regiones y se lee su fórmula. Con objetivo, es un ejercicio. ———
export function vennPintar({ conjuntos = ['A', 'B', 'C'], objetivo = null, resolver = null } = {}) {
  const elegidas = new Set();
  const formula = h('p', { class: 'venn-formula-texto', 'aria-live': 'polite' });
  const venn = crearVenn(conjuntos, { alTocar: (k) => { if (elegidas.has(k)) elegidas.delete(k); else elegidas.add(k); pintar(); } });
  const casillas = Array.from({ length: 2 ** conjuntos.length }, (_, k) => h('label', {}, h('input', { type: 'checkbox', onchange: (e) => { if (e.target.checked) elegidas.add(k); else elegidas.delete(k); pintar(); } }), ` región ${formulaDe([k], conjuntos)}`));
  function pintar() {
    const regs = [...elegidas].sort((a, b) => a - b);
    venn.pintar(regs);
    casillas.forEach((c, k) => { c.firstChild.checked = elegidas.has(k); });
    if (!objetivo) vaciar(formula, regs.length ? m(tex(formulaDe(regs, conjuntos))) : 'Tocá una región del diagrama para sombrearla.');
  }
  pintar();
  const comprobar = objetivo ? h('button', { type: 'button', class: 'boton chico', onclick: () => {
    const meta = regiones(analizar(objetivo), conjuntos);
    const mias = [...elegidas].sort((a, b) => a - b);
    const sobran = mias.filter((k) => !meta.includes(k)).length; const faltan = meta.filter((k) => !mias.includes(k)).length;
    resolver?.(sobran === 0 && faltan === 0, sobran && faltan ? `Hay ${sobran} región${sobran === 1 ? '' : 'es'} de más y te falta${faltan === 1 ? '' : 'n'} ${faltan}.` : sobran ? `Sombreaste ${sobran} región${sobran === 1 ? '' : 'es'} de más.` : `Te falta${faltan === 1 ? '' : 'n'} ${faltan} región${faltan === 1 ? '' : 'es'}.`);
  } }, 'Comprobar') : null;
  return h('div', { class: 'w w-venn' }, h('div', { class: 'venn-marco' }, venn.svg), h('div', { class: 'sr-only' }, casillas), objetivo ? null : formula, comprobar);
}

// ——— Operaciones con conjuntos concretos: cada elemento del universo es una ficha ———
export function conjuntosConcretos({ U = Array.from({ length: 20 }, (_, i) => i + 1), conjuntos = {}, definiciones = {}, expresion = 'A ∩ B', lista = null } = {}) {
  const valores = { U, ...conjuntos };
  const fichas = U.map((x) => h('li', { class: 'cc-ficha' }, String(x)));
  const resultado = h('p', { class: 'cc-resultado' });
  const linea = estado();
  function pintar(fuente) {
    const { arbol, error } = intentar(fuente);
    if (error) { linea.textContent = error; return; }
    const r = evaluar(arbol, valores);
    fichas.forEach((li, i) => li.classList.toggle('en', r.includes(U[i])));
    vaciar(resultado, m(`${aTex(arbol)} = ${r.length ? `\\{${r.join(', ')}\\}` : '\\varnothing'}`));
    linea.textContent = `Tiene ${r.length} elemento${r.length === 1 ? '' : 's'}.`;
  }
  const entrada = campo('Operación', { valor: expresion, alCambiar: pintar });
  pintar(expresion);
  return h('div', { class: 'w w-cc' },
    h('dl', { class: 'cc-datos' }, Object.entries(conjuntos).map(([k, v]) => h('div', {}, h('dt', {}, m(`${k} =`)), h('dd', {}, definiciones[k] ? h('span', { class: 'cc-def' }, rico(definiciones[k])) : null, m(`\\{${v.join(', ')}\\}`))))),
    h('div', { class: 'w-controles apilados' }, entrada, teclado(SIMBOLOS_CONJUNTOS, entrada.entrada, pintar)),
    lista ? ejemplos(lista, (f) => { entrada.poner(f); pintar(f); }) : null,
    h('ol', { class: 'cc-fichas', 'aria-label': 'Elementos del universo; los resaltados están en el resultado' }, fichas), resultado, linea);
}

// ——— Conjunto potencia: cada elemento está o no está ———
export function potenciaVisor({ elementos = ['a', 'b', 'c'], max = 5 } = {}) {
  const TODOS = ['a', 'b', 'c', 'd', 'e'];
  let n = elementos.length;
  const zona = h('div', { class: 'pot-zona' });
  const linea = estado();
  function pintar() {
    const A = TODOS.slice(0, n);
    const subs = potencia(A);
    const porCardinal = Array.from({ length: n + 1 }, (_, k) => subs.filter((x) => x.length === k));
    vaciar(zona, porCardinal.map((grupo, k) => h('div', { class: 'pot-fila' }, h('span', { class: 'pot-k' }, `cardinal ${k}`), h('span', { class: 'pot-cuenta' }, `${grupo.length}`),
      h('div', { class: 'pot-subs' }, grupo.map((x) => h('span', { class: 'pot-sub' }, x.length ? `{${x.join(', ')}}` : '∅'))))));
    vaciar(linea, m(`A = \\{${A.join(', ')}\\},\\quad |A| = ${n},\\quad |P(A)| = 2^{${n}} = ${2 ** n}`), `. Para armar un subconjunto se decide, elemento por elemento, si está o no está: ${Array(n).fill('2').join(' · ')} = ${2 ** n} maneras.`);
  }
  pintar();
  return h('div', { class: 'w w-pot' }, h('div', { class: 'w-controles' }, contador('Elementos de A', n, { min: 0, max, alCambiar: (v) => { n = v; pintar(); } })), zona, linea);
}

// ——— ¿Es una partición? ———
const leerBloques = (t) => [...String(t).matchAll(/\{([^{}]*)\}/g)].map((x) => x[1].split(',').map((y) => y.trim()).filter(Boolean));
export function particionVisor({ A = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], bloques = '{0,1,2,3}, {4,5,6}, {7}, {8,9}', lista = null } = {}) {
  const fichas = A.map((x) => h('li', { class: 'cc-ficha' }, x));
  const veredicto = h('p', { class: 'tv-veredicto' });
  const MOTIVO = {
    repetido: (r) => `El elemento ${r.elemento} está en dos bloques: no son disjuntos.`, falta: (r) => `El elemento ${r.elemento} no quedó en ningún bloque: la unión no da todo el conjunto.`,
    vacio: () => 'Hay un bloque vacío, y los bloques de una partición no pueden ser vacíos.', fuera: (r) => `El elemento ${r.elemento} no pertenece al conjunto.`,
  };
  function pintar(fuente) {
    const bl = leerBloques(fuente);
    const r = esParticion(A, bl);
    fichas.forEach((li, i) => {
      const donde = bl.map((b, k) => (b.includes(A[i]) ? k : -1)).filter((k) => k >= 0);
      li.dataset.bloque = donde.length === 1 ? String(donde[0] % 6) : '';
      li.classList.toggle('choque', donde.length > 1); li.classList.toggle('suelto', donde.length === 0);
    });
    vaciar(veredicto, h('span', { class: `sello ${r.ok ? 'sello-taut' : 'sello-cont'}` }, r.ok ? 'es partición' : 'no es partición'),
      r.ok ? `Los ${bl.length} bloques no son vacíos, no comparten elementos y entre todos cubren el conjunto.` : MOTIVO[r.motivo](r));
  }
  const entrada = campo('Bloques', { valor: bloques, alCambiar: pintar });
  pintar(bloques);
  return h('div', { class: 'w w-part' }, h('div', { class: 'w-controles apilados' }, entrada), lista ? ejemplos(lista, (f) => { entrada.poner(f); pintar(f); }) : null,
    h('ol', { class: 'cc-fichas part-fichas' }, fichas), veredicto);
}

// ——— Producto cartesiano: una grilla de pares ———
export function productoVisor({ A = ['1', '2', '3'], B = ['a', 'b'] } = {}) {
  const linea = estado();
  const celdas = A.map((a) => B.map((b) => h('td', { tabindex: '0', onmouseenter: () => decir(a, b), onfocus: () => decir(a, b) }, `(${a}, ${b})`)));
  function decir(a, b) { vaciar(linea, m(`(${a}, ${b}) \\in A \\times B`), ` porque ${a} ∈ A y ${b} ∈ B. En cambio (${b}, ${a}) no pertenece: el orden del par importa.`); }
  vaciar(linea, m(`|A \\times B| = |A| \\cdot |B| = ${A.length} \\cdot ${B.length} = ${A.length * B.length}`), ' pares. Pasá por uno para leerlo.');
  return h('div', { class: 'w w-prod' }, h('div', { class: 'tabla-envoltura' }, h('table', { class: 'prod-tabla' },
    h('thead', {}, h('tr', {}, h('th', {}, m('A \\times B')), B.map((b) => h('th', { scope: 'col' }, b)))),
    h('tbody', {}, A.map((a, i) => h('tr', {}, h('th', { scope: 'row' }, a), celdas[i]))))), linea);
}

// ——— Encuesta con tres conjuntos: de los datos a las ocho regiones ———
export function encuesta({ nombres = ['A', 'B', 'C'], rotulos = null, datos = { A: 72, B: 60, C: 52, AB: 30, AC: 28, BC: 36, ABC: 16, U: 110 }, editable = true } = {}) {
  const d = { ...datos };
  const [a, b, c] = nombres;
  const venn = crearVenn(nombres);
  const linea = h('div', { class: 'enc-cuentas' });
  const CAMPOS = [['A', `|${a}|`], ['B', `|${b}|`], ['C', `|${c}|`], ['AB', `|${a} ∩ ${b}|`], ['AC', `|${a} ∩ ${c}|`], ['BC', `|${b} ∩ ${c}|`], ['ABC', `|${a} ∩ ${b} ∩ ${c}|`], ['U', '|U|']];
  function pintar() {
    const r = regionesDeEncuesta(d);
    const vals = { 0: r.ninguno, 1: r.soloA, 2: r.soloB, 3: r.soloAB, 4: r.soloC, 5: r.soloAC, 6: r.soloBC, 7: r.ABC };
    const malo = Object.values(vals).some((v) => v !== null && (v < 0 || Number.isNaN(v)));
    venn.numerar(malo ? {} : vals);
    venn.pintar(malo ? [] : [1, 2, 3, 4, 5, 6, 7], 'tenue');
    if (malo) { vaciar(linea, h('p', { class: 'w-error' }, 'Con esos datos alguna región quedaría con una cantidad negativa: revisalos.')); return; }
    vaciar(linea,
      h('p', {}, h('strong', {}, 'De adentro hacia afuera. '), `En el centro van los ${d.ABC} que están en los tres. Cada intersección de dos se completa restando el centro: ${d.AB} − ${d.ABC} = ${r.soloAB}, ${d.AC} − ${d.ABC} = ${r.soloAC}, ${d.BC} − ${d.ABC} = ${r.soloBC}.`),
      h('p', {}, `A cada conjunto se le resta lo que ya está ubicado: solo ${a} = ${d.A} − ${r.soloAB} − ${r.soloAC} − ${d.ABC} = ${r.soloA}; solo ${b} = ${r.soloB}; solo ${c} = ${r.soloC}.`),
      m(`|${a} \\cup ${b} \\cup ${c}| = ${d.A} + ${d.B} + ${d.C} - ${d.AB} - ${d.AC} - ${d.BC} + ${d.ABC} = ${r.union}`, { bloque: true }),
      h('p', {}, `Fuera de los tres quedan ${d.U} − ${r.union} = `, h('strong', {}, String(r.ninguno)), '.'));
  }
  pintar();
  return h('div', { class: 'w w-enc' }, rotulos ? h('p', { class: 'enc-rotulos' }, nombres.map((x, i) => h('span', {}, h('b', {}, x), ` = ${rotulos[i]}`))) : null,
    h('div', { class: 'enc-cuerpo' }, h('div', { class: 'venn-marco' }, venn.svg),
      editable ? h('div', { class: 'enc-campos' }, CAMPOS.map(([k, rot]) => campo(rot, { valor: d[k], tipo: 'number', min: '0', clase: 'chica', alCambiar: (v) => { d[k] = Number(v) || 0; pintar(); } }))) : null),
    linea);
}

// ——— Principio de multiplicación: el árbol de decisiones ———
export function arbolConteo({ etapas = [['María', 'Julia', 'Pedro'], ['Belén', 'Luis'], ['Vanesa', 'Carlos']], nombres = ['Presidente', 'Secretario', 'Tesorero'] } = {}) {
  const hojas = etapas.reduce((a, e) => a * e.length, 1);
  const paso = 26; const W = 150 * etapas.length + 110; const H = Math.max(hojas * paso + 30, 120);
  const lineas = []; const rotulos = [];
  const cx = (nivel) => 20 + nivel * 150;
  const dibujar = (nivel, y0, y1, xPadre, yPadre) => {
    if (nivel === etapas.length) return;
    const alto = (y1 - y0) / etapas[nivel].length;
    etapas[nivel].forEach((op, i) => {
      const y = y0 + alto * (i + 0.5);
      lineas.push(s('path', { d: `M${xPadre} ${yPadre} C${xPadre + 55} ${yPadre} ${cx(nivel + 1) - 75} ${y} ${cx(nivel + 1) - 20} ${y}`, class: 'ac-linea', style: `--n:${nivel}` }));
      rotulos.push(texto(cx(nivel + 1) - 14, y + 4, op, { class: 'ac-op', style: `--n:${nivel}` }));
      dibujar(nivel + 1, y0 + alto * i, y0 + alto * (i + 1), cx(nivel + 1) + Math.max(34, op.length * 7.4), y);
    });
  };
  dibujar(0, 24, H - 6, 20, (H + 18) / 2);
  return h('div', { class: 'w w-ac' }, h('div', { class: 'ac-marco' }, s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ac-svg', role: 'img', 'aria-label': `Diagrama de árbol con ${hojas} resultados`, style: `min-width:${Math.min(W, 520)}px` },
    nombres.map((nom, i) => texto(cx(i + 1) - 14, 14, `${nom} (${etapas[i].length})`, { class: 'ac-etapa' })), s('circle', { cx: 20, cy: (H + 18) / 2, r: 4, class: 'ac-raiz' }), lineas, rotulos)),
  h('p', { class: 'estado' }, 'Cada camino de izquierda a derecha es una elección completa. Las hojas se cuentan multiplicando: ', m(`${etapas.map((e) => e.length).join(' \\cdot ')} = ${hojas}`), '.'));
}

// ——— Arreglos: importa el orden, se puede repetir ———
export function seleccion({ n = 4, r = 2, orden = true, repetir = false } = {}) {
  const st = { n, r, orden, repetir };
  const LETRAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
  const zona = h('div', { class: 'sel-zona' });
  function pintar() {
    const { n: N, r: R } = st;
    const partes = [];
    if (!st.orden && st.repetir) { vaciar(zona, h('p', { class: 'w-error' }, 'Las combinaciones con repetición no se ven en este curso. Probá con otra combinación de opciones.')); return; }
    if (!st.repetir && R > N) { vaciar(zona, h('p', { class: 'w-error' }, `Sin repetir no se pueden elegir ${R} objetos de un conjunto de ${N}: hace falta r ≤ n.`)); return; }
    const casillas = Array.from({ length: R }, (_, i) => (st.repetir ? N : N - i));
    let total; let nombre; let cuenta;
    if (st.orden && !st.repetir) { total = P(N, R); nombre = 'Permutación sin repetición'; cuenta = `P(${N}, ${R}) = ${factores(N, R).join(' \\cdot ') || 1} = ${fmt(total)}`; }
    else if (st.orden) { total = Prep(N, R); nombre = 'Permutación con repetición'; cuenta = `P'(${N}, ${R}) = ${N}^{${R}} = ${fmt(total)}`; }
    else { total = C(N, R); nombre = 'Combinación'; cuenta = `C(${N}, ${R}) = \\dfrac{P(${N}, ${R})}{${R}!} = \\dfrac{${fmt(P(N, R))}}{${fmt(factorial(R))}} = ${fmt(total)}`; }
    partes.push(h('p', { class: 'sel-nombre' }, h('span', { class: 'sello sello-neutro' }, nombre), st.orden ? 'El orden importa: ab y ba cuentan como dos.' : 'El orden no importa: ab y ba son la misma selección.'));
    partes.push(h('div', { class: 'sel-casillas', 'aria-hidden': 'true' }, casillas.map((c, i) => h('span', { class: 'sel-casilla' }, h('b', {}, String(c)), h('small', {}, `${i + 1}.º lugar`))), st.orden ? null : h('span', { class: 'sel-divide' }, `÷ ${R}!`)));
    partes.push(m(cuenta, { bloque: true }));
    const A = LETRAS.slice(0, N);
    if (total <= 60n && N <= 6) {
      const lista = st.orden ? permutaciones(A, R, st.repetir) : combinaciones(A, R);
      partes.push(h('p', { class: 'sel-lista' }, h('span', { class: 'sel-lista-rotulo' }, `Con {${A.join(', ')}}:`), lista.map((x) => h('span', { class: 'sel-item' }, x.join('') || '∅'))));
    } else partes.push(h('p', { class: 'nota' }, 'Son demasiados para listarlos: para eso sirve la fórmula.'));
    vaciar(zona, partes);
  }
  pintar();
  return h('div', { class: 'w w-sel' }, h('div', { class: 'w-controles' },
    contador('n (objetos)', st.n, { min: 1, max: 10, alCambiar: (v) => { st.n = v; pintar(); } }), contador('r (se eligen)', st.r, { min: 0, max: 10, alCambiar: (v) => { st.r = v; pintar(); } }),
    h('div', { class: 'campo' }, h('span', {}, '¿Importa el orden?'), segmentado([[true, 'Sí'], [false, 'No']], st.orden, (v) => { st.orden = v; pintar(); })),
    h('div', { class: 'campo' }, h('span', {}, '¿Se puede repetir?'), segmentado([[false, 'No'], [true, 'Sí']], st.repetir, (v) => { st.repetir = v; pintar(); }))), zona);
}

// Una cadena de bits que se arma con monedas: para contar cadenas con posiciones fijas.
export function cadenaBits({ largo = 8, fijos = { 0: 1, 1: 1, 6: 0, 7: 0 } } = {}) {
  const libres = Array.from({ length: largo }, (_, i) => i).filter((i) => !(i in fijos));
  const linea = estado();
  const bits = Array.from({ length: largo }, (_, i) => (i in fijos ? moneda(fijos[i], null, { clase: 'fija' }) : moneda(0, () => decir())));
  function decir() { vaciar(linea, `Los ${largo - libres.length} bits fijos se eligen de 1 sola manera; cada uno de los ${libres.length} libres, de 2. En total: `, m(`2^{${libres.length}} = ${2 ** libres.length}`), ` cadenas. Esta es la ${bits.map((b) => b.valor()).join('')}.`); }
  decir();
  return h('div', { class: 'w w-bits' }, h('div', { class: 'bits-fila' }, bits.map((b, i) => h('span', { class: `bits-celda${i in fijos ? ' fijo' : ''}` }, b, h('small', {}, i in fijos ? 'fijo' : dos(i + 1))))), linea);
}
