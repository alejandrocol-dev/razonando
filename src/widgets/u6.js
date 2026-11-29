// Gráficos de la unidad 6: grafos (definición, grados, caminos, matrices), grafos especiales, istmos y puentes, Euler y
// Hamilton, isomorfismo, árboles, digrafos, árboles con raíz, árboles binarios, recorridos y expresiones.
// Un grafo se describe como { V: 'a b c', A: 'a-b b-c' } (o A: [[u, v, nombre]]), con pos: { a: [x, y] } opcional.

import { h, s, vaciar, reducido } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { estado, ejemplos, segmentado, contador, campo, teclado, pasoAPaso, secuencia } from './comunes.js';
import { crearLienzo, enCirculo } from './lienzo.js';
import { matrizTabla } from './u4.js';
import * as G from '../grafos/grafos.js';
import * as T from '../grafos/arboles.js';

// ——— Ayudantes ———
export function armar({ V, A = '', dirigido = false }) {
  const vs = Array.isArray(V) ? V.map(String) : String(V).trim().split(/[\s,]+/).filter(Boolean);
  const as = Array.isArray(A) ? A : String(A).trim().split(/[\s,;]+/).filter(Boolean).map((t) => { const [u, v] = t.split(/[-–>]+/); return [u, v || u]; });
  return G.grafo(vs, as, dirigido);
}
// a1 → a_{1}, v12 → v_{12}; lo demás queda igual.
export const nom = (id) => { const x = /^([a-zA-Z]+)(\d+)$/.exec(String(id)); return x ? `${x[1]}_{${x[2]}}` : String(id); };
const sucTex = (lista) => lista.map(nom).join(',\\ ');
const llaves = (lista) => (lista.length ? `\\{${lista.map(nom).join(', ')}\\}` : '\\varnothing');
// Una ficha con ✓ o ✗; con ok = null queda neutra (todavía no hay nada que evaluar).
const ficha = (ok, texto) => h('span', { class: `op-prop ${ok === null || ok === undefined ? 'neutra' : ok ? 'si' : 'no'}` }, h('span', { class: 'op-prop-marca', 'aria-hidden': 'true' }, ok === null || ok === undefined ? '·' : ok ? '✓' : '✗'), texto);
const fichas = (lista) => h('div', { class: 'op-props gr-fichas' }, lista.filter(Boolean).map(([ok, t]) => ficha(ok, t)));
const describir = (g) => `${g.dirigido ? 'Digrafo' : 'Grafo'} con ${g.V.length} vértices y ${g.A.length} aristas`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

// Si las posiciones dadas no entran en el lienzo, se escalan y se centran (las figuras están pensadas para 380 × 280).
function encuadrar(pos, ancho, alto, margen = 22) {
  const ps = Object.values(pos ?? {});
  if (!ps.length) return pos;
  const xs = ps.map((p) => p[0]); const ys = ps.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  if (x0 >= margen && x1 <= ancho - margen && y0 >= margen && y1 <= alto - margen) return pos;
  const k = Math.min(1, (ancho - 2 * margen) / (x1 - x0 || 1), (alto - 2 * margen) / (y1 - y0 || 1));
  const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2;
  return Object.fromEntries(Object.entries(pos).map(([v, [x, y]]) => [v, [ancho / 2 + (x - cx) * k, alto / 2 + (y - cy) * k]]));
}

export function dibujar(g, { ancho = 380, alto = 280, pos: dada = null, etiquetas = false, rotulo = null, ...op } = {}) {
  const pos = encuadrar(dada, ancho, alto);
  const lz = crearLienzo({ ancho, alto, dirigido: g.dirigido, rotulo: rotulo ?? describir(g), ...op });
  const base = g.V.length === 1 ? [{ id: g.V[0], x: ancho / 2, y: alto / 2 }] : enCirculo(g.V, { cx: ancho / 2, cy: alto / 2, r: Math.min(ancho, alto) / 2 - 36 });
  lz.poner(base.map((v) => (pos?.[v.id] ? { ...v, x: pos[v.id][0], y: pos[v.id][1] } : v)), g.A.map((a) => ({ id: a.id, u: a.u, v: a.v, etiqueta: etiquetas ? a.id : null })));
  if (ancho > 470) { lz.svg.classList.add('ancho'); lz.svg.style.maxWidth = `${Math.round(ancho * 1.15)}px`; }
  return lz;
}
// Un numerito al lado de cada vértice (su grado, su nivel…). valor(v) = null no pone nada.
function insignias(lz, V, valor) {
  V.forEach((v) => {
    const n = lz.vertice(v);
    if (!n) return;
    n.querySelector('.gr-insignia')?.remove();
    const t = valor(v);
    if (t !== null && t !== undefined) n.append(s('text', { x: 17, y: -12, class: 'gr-insignia' }, String(t)));
  });
}
// Las aristas que usa una sucesión de vértices: si hay paralelas, primero las que no se usaron.
function aristasDe(g, seq) {
  const usadas = []; const repetidas = [];
  for (let i = 1; i < seq.length; i += 1) {
    const op = G.entre(g, seq[i - 1], seq[i]);
    if (!op.length) break;
    const libre = op.find((a) => !usadas.includes(a.id));
    if (libre) usadas.push(libre.id); else { usadas.push(op[0].id); repetidas.push(op[0].id); }
  }
  return { usadas, repetidas };
}
// Una matriz de números (o de 0 y 1) como tabla; lo distinto de 0 se resalta.
function tablaM(M, op) {
  const t = matrizTabla(M, op);
  M.forEach((f, i) => f.forEach((x, j) => { t.celdas[i][j].classList.toggle('v1', x !== 0); t.celdas[i][j].classList.toggle('v0', x === 0); }));
  return t;
}
// Las aristas de algún ciclo (un lazo cuenta), o null si no hay.
export function unCiclo(g) {
  const visto = new Set(); const padre = {}; const via = {};
  let hallado = null;
  const dfs = (v, llegada) => {
    visto.add(v);
    for (const a of g.A) {
      if (hallado) return;
      if (a.id === llegada || (a.u !== v && a.v !== v)) continue;
      const w = a.u === v ? a.v : a.u;
      if (!visto.has(w)) { padre[w] = v; via[w] = a.id; dfs(w, a.id); continue; }
      const ids = [a.id]; let x = v;
      while (x !== w && x !== undefined) { ids.push(via[x]); x = padre[x]; }
      if (x === w) hallado = ids;
    }
  };
  g.V.forEach((v) => { if (!visto.has(v) && !hallado) dfs(v, null); });
  return hallado;
}

// ——— Árboles: posiciones ———
// Árbol con raíz: las hojas en fila, cada padre centrado sobre sus hijos; un nivel por renglón.
export function posArbol(t, { ancho = 380, alto = 280, izq = 30, der = 30, arriba = 30, abajo = 30 } = {}) {
  const nv = T.niveles(t); const H = Math.max(0, ...Object.values(nv));
  const x = {}; let hoja = 0;
  const rec = (v) => { const hs = T.hijosDe(t, v); if (!hs.length) { x[v] = hoja; hoja += 1; return; } hs.forEach(rec); x[v] = (x[hs[0]] + x[hs[hs.length - 1]]) / 2; };
  rec(t.raiz);
  const n = Math.max(1, hoja - 1);
  return Object.fromEntries(Object.keys(x).map((v) => [v, [hoja === 1 ? (izq + ancho - der) / 2 : izq + (x[v] / n) * (ancho - izq - der), H ? arriba + (nv[v] * (alto - arriba - abajo)) / H : alto / 2]]));
}
// Árbol binario posicional: x según el entreorden (así el hijo izquierdo queda a la izquierda), y según la profundidad.
function posBinario(raiz, { ancho = 380, alto = 260, margen = 26 } = {}) {
  const orden = T.entreorden(raiz); const prof = new Map();
  const rec = (n, d) => { if (!n) return; prof.set(n, d); rec(n.i, d + 1); rec(n.d, d + 1); };
  rec(raiz, 0);
  const H = Math.max(...prof.values());
  return new Map(orden.map((n, k) => [n, [orden.length === 1 ? ancho / 2 : margen + (k * (ancho - 2 * margen)) / (orden.length - 1), H ? margen + (prof.get(n) * (alto - 2 * margen)) / H : alto / 2]]));
}
// Dibuja un árbol binario (de arboles.js). Devuelve el lienzo y el id de cada vértice (n0, n1… en preorden).
function dibujarBinario(raiz, { alto = 250, dirigido = false, rotulo = 'Árbol binario', ...op } = {}) {
  const nodos = T.preorden(raiz);
  const ancho = Math.max(340, Math.min(760, T.entreorden(raiz).length * 36 + 40));
  const id = new Map(nodos.map((n, k) => [n, `n${k}`]));
  const p = posBinario(raiz, { ancho, alto });
  const lz = crearLienzo({ ancho, alto, dirigido, arrastrable: false, rotulo, ...op });
  lz.poner(nodos.map((n) => ({ id: id.get(n), x: p.get(n)[0], y: p.get(n)[1], etiqueta: n.v })),
    nodos.flatMap((n) => [n.i, n.d].filter(Boolean).map((c) => ({ id: `${id.get(n)}-${id.get(c)}`, u: id.get(n), v: id.get(c) }))));
  if (ancho > 470) { lz.svg.classList.add('ancho'); lz.svg.style.maxWidth = `${Math.round(ancho * 1.15)}px`; }
  lz.svg.classList.add('gr-arbol');
  return { lz, id, ancho, alto };
}

// ——— 1. De la definición al dibujo: la tabla de φ y el grafo ———
export function grafoDefinicion({ V, A, pos = null, ancho = 380, alto = 260 } = {}) {
  const g = armar({ V, A });
  let sel = null;
  const linea = estado('gr-estado');
  const lz = dibujar(g, { ancho, alto, pos, etiquetas: true, alTocarArista: (id) => elegir(id) });
  const botones = new Map();
  const cabeza = h('tr', {}, h('th', { scope: 'row' }, m('a_i')), g.A.map((a) => {
    const b = h('button', { type: 'button', class: 'gr-phi-boton', 'aria-pressed': 'false', onclick: () => elegir(a.id) }, m(nom(a.id)));
    botones.set(a.id, b);
    return h('th', { scope: 'col' }, b);
  }));
  const fila = h('tr', {}, h('th', { scope: 'row' }, m('\\varphi(a_i)')), g.A.map((a) => h('td', {}, m(a.u === a.v ? `\\{${nom(a.u)}\\}` : `\\{${nom(a.u)}, ${nom(a.v)}\\}`))));
  function elegir(id) {
    sel = sel === id ? null : id;
    lz.limpiar();
    botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === sel)));
    if (!sel) { pintarLinea(); return; }
    const a = g.A.find((x) => x.id === id);
    lz.marcarA([id], 'camino'); lz.marcarV([a.u, a.v], 'activo');
    const par = G.paralelas(g).find((gr) => gr.some((x) => x.id === id));
    const ady = G.aristasAdyacentes(g, id).map((x) => x.id);
    lz.marcarA(ady, 'hecha');
    vaciar(linea, a.u === a.v ? [m(nom(id)), ` es un lazo: sus dos extremos son el mismo vértice, ${a.u}.`]
      : [m(`\\varphi(${nom(id)}) = \\{${nom(a.u)}, ${nom(a.v)}\\}`), `: la arista une ${a.u} con ${a.v}, que son vértices adyacentes. `],
    par ? [' Es paralela a ', m(par.filter((x) => x.id !== id).map((x) => nom(x.id)).join(',\\ ')), ' (mismos extremos). '] : null,
    ady.length ? ['Aristas adyacentes (comparten un extremo): ', m(sucTex(ady)), '.'] : 'No tiene aristas adyacentes.');
  }
  function pintarLinea() { vaciar(linea, 'Tocá una columna de la tabla o una arista del dibujo: se marcan sus extremos y las aristas adyacentes.'); }
  const lazos = G.lazos(g).map((a) => a.id); const pars = G.paralelas(g); const ais = G.aislados(g);
  insignias(lz, g.V, (v) => G.grado(g, v));
  const gs = g.V.map((v) => G.grado(g, v));
  pintarLinea();
  return h('div', { class: 'w w-gr' },
    h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla compacta centrada gr-phi' }, h('thead', {}, cabeza), h('tbody', {}, fila))),
    h('div', { class: 'gr-cuerpo' }, lz.svg, h('div', { class: 'gr-panel' },
      fichas([[!lazos.length, lazos.length ? `Lazos: ${lazos.join(', ')}` : 'Sin lazos'], [!pars.length, pars.length ? `Paralelas: ${pars.map((p) => p.map((x) => x.id).join(' y ')).join('; ')}` : 'Sin aristas paralelas'],
        [!ais.length, ais.length ? `Aislados: ${ais.join(', ')}` : 'Sin vértices aislados']]),
      h('p', { class: 'gr-veredicto' }, h('span', { class: 'sello sello-neutro' }, G.esSimple(g) ? 'grafo simple' : 'multígrafo'), G.esSimple(g) ? 'No tiene lazos ni aristas paralelas.' : 'Tiene lazos o aristas paralelas.'),
      h('p', { class: 'gr-suma' }, m(`\\sum g(v) = ${gs.join(' + ')} = ${gs.reduce((x, y) => x + y, 0)} = 2 \\cdot ${g.A.length}`)),
      h('p', { class: 'gr-nota' }, 'El número junto a cada vértice es su grado.'))),
    linea);
}

// ——— 2. Grados: cada arista suma 2 ———
export function gradosVisor({ V, A, pos = null, ancho = 380, alto = 260 } = {}) {
  const g = armar({ V, A });
  const fuera = new Set();
  const lz = dibujar(g, { ancho, alto, pos, alTocarArista: (id) => { if (fuera.has(id)) fuera.delete(id); else fuera.add(id); pintar(); } });
  const suma = h('p', { class: 'gr-suma' });
  const linea = estado('gr-estado');
  function pintar() {
    const hg = G.sin(g, { aristas: [...fuera] });
    lz.limpiar(); lz.marcarA([...fuera], 'fuera');
    const gs = g.V.map((v) => G.grado(hg, v));
    const imp = g.V.filter((v) => G.grado(hg, v) % 2 === 1);
    lz.marcarV(imp, 'impar');
    insignias(lz, g.V, (v) => G.grado(hg, v));
    vaciar(suma, m(`\\sum_{v \\in V} g(v) = ${gs.join(' + ')} = ${gs.reduce((x, y) => x + y, 0)} = 2 \\cdot ${hg.A.length}`));
    vaciar(linea, fuera.size ? `Sacaste ${plural(fuera.size, 'arista', 'aristas')}: la suma de los grados bajó ${2 * fuera.size}, de a 2 por arista. ` : 'Tocá una arista para sacarla, y otra vez para devolverla. ',
      h('b', {}, `Vértices de grado impar: ${imp.length}`), imp.length ? ` (${imp.join(', ')}).` : '.', ' Siempre son una cantidad par: la suma total es par.');
  }
  pintar();
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-cuerpo' }, lz.svg, h('div', { class: 'gr-panel' }, suma,
    h('p', { class: 'gr-nota' }, 'Cada arista suma 1 al grado de cada uno de sus extremos. Un lazo suma 2 a su único vértice. Los de grado impar están resaltados.'))), linea);
}

// ——— 3. Trazar un camino tocando vértices: se clasifica solo ———
export function caminoTrazador({ V, A, pos = null, ancho = 380, alto = 280, etiquetas = true, lista = null, dirigido = false } = {}) {
  const g = armar({ V, A, dirigido });
  let seq = [];
  let aviso = '';
  const lz = dibujar(g, { ancho, alto, pos, etiquetas, alTocarVertice: (v) => tocar(v) });
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  function tocar(v) {
    aviso = '';
    if (seq.length && !G.entre(g, seq[seq.length - 1], v).length) {
      aviso = `No hay arista ${g.dirigido ? 'que vaya' : ''} de ${seq[seq.length - 1]} a ${v}: un camino solo avanza por aristas.`;
      lz.marcarV([v], 'mal'); setTimeout(pintar, 650);
      vaciar(linea, aviso);
      return;
    }
    seq.push(v);
    pintar();
  }
  function cargar(x) {
    const vs = x.every((t) => g.V.includes(String(t))) ? x.map(String) : G.verticesDe(g, x.map(String));
    aviso = vs ? '' : `Las aristas ${x.join(', ')} no se pueden encadenar.`;
    seq = vs ?? [];
    pintar();
  }
  function pintar() {
    lz.limpiar();
    const { usadas, repetidas } = aristasDe(g, seq);
    lz.marcarA(usadas, 'camino'); lz.marcarA(repetidas, 'mal');
    lz.marcarV(seq, 'visitado');
    const vistos = new Set(); const repV = new Set();
    (seq.length > 1 && seq[0] === seq[seq.length - 1] ? seq.slice(0, -1) : seq).forEach((v) => { if (vistos.has(v)) repV.add(v); vistos.add(v); });
    lz.marcarV([...repV], 'repetido');
    if (seq.length) lz.marcarV([seq[seq.length - 1]], 'activo');
    const c = seq.length > 1 ? G.clasificar(g, seq) : null;
    vaciar(panel,
      h('p', { class: 'gr-sucesion' }, seq.length ? m(`${sucTex(seq)}`) : h('span', { class: 'gr-vacio' }, 'Todavía no hay camino')),
      usadas.length ? h('p', { class: 'gr-aristas' }, 'Aristas: ', m(sucTex(usadas))) : null,
      fichas([[c ? true : null, c ? `Longitud ${c.longitud}` : 'Camino'], [c?.simple, 'Simple: no repite aristas'], [c?.elemental, 'Elemental: no repite vértices'], [c?.cerrado, 'Cerrado'],
        [c?.cubreAristas, 'Cubre todas las aristas'], [c?.elemental && c?.cubreVertices, 'Pasa una vez por cada vértice']]),
      h('p', { class: 'gr-veredicto' }, c ? h('span', { class: 'sello sello-neutro' }, c.tipo) : null, c ? nota(c) : null));
    if (aviso) vaciar(linea, aviso);
    else if (!seq.length) vaciar(linea, 'Tocá un vértice para empezar y después los vértices por donde quieras pasar. Se puede volver a un vértice ya visitado.');
    else if (seq.length === 1) vaciar(linea, 'Un solo vértice ya es un camino, de longitud 0. Seguí tocando vértices adyacentes.');
    else vaciar(linea, `La longitud es la cantidad de aristas: ${c.longitud}.`);
  }
  const nota = (c) => {
    if (c.cerrado && c.simple && !c.elemental) return `Es un circuito pero no un ciclo: repite un vértice sin repetir aristas.`;
    if (c.cerrado && c.elemental) return `${c.cubreVertices ? 'Es un ciclo de Hamilton: pasa una vez por cada vértice y vuelve. ' : ''}${c.cubreAristas ? 'Y como cubre todas las aristas, también es un circuito de Euler.' : 'Ciclo: cerrado y sin repetir vértices.'}`;
    if (c.cubreAristas) return c.cerrado ? 'Es un circuito de Euler: recorre cada arista una vez y vuelve al inicio.' : 'Es un camino de Euler: recorre cada arista exactamente una vez.';
    if (c.elemental && c.cubreVertices) return 'Es un camino de Hamilton: pasa exactamente una vez por cada vértice.';
    if (!c.simple) return 'Repite una arista (en rojo): no es simple.';
    return c.elemental ? 'No repite vértices ni aristas.' : 'Repite un vértice, pero no aristas.';
  };
  pintar();
  return h('div', { class: 'w w-gr' },
    lista ? ejemplos(lista, (x) => cargar(x), 'Cargá') : null,
    h('div', { class: 'gr-cuerpo' }, lz.svg, panel),
    h('div', { class: 'w-controles' },
      h('button', { type: 'button', class: 'boton chico secundario', onclick: () => { seq.pop(); aviso = ''; pintar(); } }, 'Deshacer'),
      h('button', { type: 'button', class: 'boton chico secundario', onclick: () => { seq = []; aviso = ''; pintar(); } }, 'Empezar de nuevo')),
    linea);
}

// ——— 4. Matrices de adyacencia y de incidencia ———
export function matricesGrafo({ V, A, pos = null, dirigido = false, ancho = 380, alto = 280 } = {}) {
  const g = armar({ V, A, dirigido });
  const lz = dibujar(g, { ancho, alto, pos, etiquetas: true });
  const linea = estado('gr-estado');
  const Ma = G.matrizAdyacencia(g); const Mi = G.matrizIncidencia(g);
  let celda = null;
  const quitar = () => { celda?.classList.remove('mb-foco'); lz.limpiar(); };
  const ta = tablaM(Ma, { filas: g.V, columnas: g.V, nombre: 'M_a', alTocar: (i, j) => {
    quitar(); celda = ta.celdas[i][j]; celda.classList.add('mb-foco');
    const ids = G.entre(g, g.V[i], g.V[j]).map((a) => a.id);
    lz.marcarV([g.V[i], g.V[j]], 'activo'); lz.marcarA(ids, 'camino');
    vaciar(linea, m(`m_{${i + 1}${j + 1}} = ${Ma[i][j]}`), Ma[i][j] ? `: hay arista de ${g.V[i]} a ${g.V[j]}${ids.length > 1 ? ` (en realidad ${ids.length}, paralelas: la matriz de adyacencia no las cuenta)` : ''}.` : `: no hay arista de ${g.V[i]} a ${g.V[j]}.`);
  } });
  const ti = tablaM(Mi, { filas: g.V, columnas: g.A.map((a) => a.id), nombre: 'M_i', alTocar: (i, j) => {
    quitar(); celda = ti.celdas[i][j]; celda.classList.add('mb-foco');
    const a = g.A[j];
    lz.marcarA([a.id], 'camino'); lz.marcarV([g.V[i]], Mi[i][j] ? 'activo' : 'mal');
    const que = !Mi[i][j] ? `no incide en ${g.V[i]}` : g.dirigido ? (Mi[i][j] === 1 ? `sale de ${g.V[i]} (vértice inicial)` : `llega a ${g.V[i]} (vértice terminal)`) : `incide en ${g.V[i]}`;
    vaciar(linea, m(`m_{${i + 1}${j + 1}} = ${Mi[i][j]}`), `: la arista ${a.id} ${que}.`);
  } });
  const sumas = (M) => M.map((f) => f.reduce((x, y) => x + Math.abs(y), 0)).join(', ');
  vaciar(linea, 'Tocá un casillero de cualquiera de las dos matrices para ver qué dice del grafo.');
  return h('div', { class: 'w w-gr' },
    h('div', { class: 'gr-cuerpo gr-cuerpo-matrices' }, lz.svg,
      h('div', { class: 'gr-matrices' },
        h('figure', { class: 'gr-matriz' }, h('figcaption', {}, 'Adyacencia · vértices × vértices'), h('div', { class: 'rel-matriz' }, ta.tabla)),
        h('figure', { class: 'gr-matriz' }, h('figcaption', {}, 'Incidencia · vértices × aristas'), h('div', { class: 'rel-matriz' }, ti.tabla)))),
    h('p', { class: 'gr-nota' }, g.dirigido ? `Cada columna de la de incidencia tiene un 1 (de donde sale) y un −1 (adonde llega). Filas de la de adyacencia: suman el grado de salida (${sumas(Ma)}).`
      : `Las filas de la de incidencia suman el grado de cada vértice (${sumas(Mi)}) y cada columna suma 2 (1 si es un lazo).${G.paralelas(g).length ? ' Este grafo tiene paralelas: solo la de incidencia lo representa por completo.' : ''}`),
    linea);
}

// ——— 5. Potencias de la matriz de adyacencia: contar caminos de longitud k ———
export function potencias({ V, A, pos = null, k = 2, ancho = 380, alto = 280, dirigido = false } = {}) {
  const g = armar({ V, A, dirigido });
  const M = G.matrizAdyacencia(g);
  let kk = k; let sel = null;
  const lz = dibujar(g, { ancho, alto, pos });
  const zona = h('div', { class: 'rel-matriz' });
  const lista = h('div', { class: 'gr-caminos' });
  const linea = estado('gr-estado');
  function marcar(c) {
    lz.limpiar();
    lz.marcarA(aristasDe(g, c).usadas, 'camino'); lz.marcarV(c, 'visitado'); lz.marcarV([c[0], c[c.length - 1]], 'activo');
  }
  function pintar() {
    const P = G.potencia(M, kk);
    const t = tablaM(P, { filas: g.V, columnas: g.V, nombre: kk === 1 ? 'M_a' : `M_a^{${kk}}`, alTocar: (i, j) => { sel = [i, j]; pintar(); } });
    vaciar(zona, t.tabla);
    lz.limpiar();
    if (!sel) { lista.replaceChildren(); vaciar(linea, 'Tocá un casillero: su número es la cantidad de caminos de esa longitud entre los dos vértices. Abajo aparecen todos.'); return; }
    const [i, j] = sel;
    t.celdas[i][j].classList.add('mb-foco');
    const cs = G.caminos(g, g.V[i], g.V[j], kk);
    const botones = cs.map((c) => h('button', { type: 'button', class: 'comp-par', onclick: (e) => { botones.forEach((b) => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); marcar(c); } }, c.join(', ')));
    vaciar(lista, botones.length ? botones : h('span', { class: 'gr-vacio' }, 'Ninguno'));
    if (cs.length) { botones[0].setAttribute('aria-pressed', 'true'); marcar(cs[0]); }
    vaciar(linea, m(`(M_a^{${kk}})_{${i + 1}${j + 1}} = ${P[i][j]}`), `: hay ${plural(cs.length, 'camino', 'caminos')} de longitud ${kk} de ${g.V[i]} a ${g.V[j]}. Tocá cada uno para verlo.`);
  }
  pintar();
  return h('div', { class: 'w w-gr' },
    h('div', { class: 'w-controles' }, contador('Longitud k', kk, { min: 1, max: 4, alCambiar: (v) => { kk = v; pintar(); } })),
    h('div', { class: 'gr-cuerpo' }, lz.svg, h('div', { class: 'gr-panel' }, zona, lista)), linea);
}

// ——— 6. Grafos especiales: completos, bipartitos completos y ciclos ———
export function especiales({ tipo = 'K', n = 5, m: mm = 3 } = {}) {
  const st = { tipo, n, m: mm };
  const zona = h('div', { class: 'gr-dibujo' });
  const datos = h('div', { class: 'gr-panel' });
  const cn = contador('n', st.n, { min: 1, max: 8, alCambiar: (v) => { st.n = v; pintar(); } });
  const cm = contador('m', st.m, { min: 1, max: 5, alCambiar: (v) => { st.m = v; pintar(); } });
  function pintar() {
    const lim = { K: [1, 8], Knm: [1, 5], C: [3, 9] }[st.tipo];
    st.n = Math.min(lim[1], Math.max(lim[0], st.n)); cn.poner(st.n);
    cm.hidden = st.tipo !== 'Knm';
    const g = st.tipo === 'K' ? G.K(st.n) : st.tipo === 'Knm' ? G.Knm(st.n, st.m) : G.C(st.n);
    const W = 360; const H = 260;
    let pos = null;
    if (st.tipo === 'Knm') {
      const fila = (k, total, y) => [k, [(W * (k + 1)) / (total + 1), y]];
      pos = Object.fromEntries([...Array.from({ length: st.n }, (_, i) => [`a${i + 1}`, fila(i, st.n, 60)[1]]), ...Array.from({ length: st.m }, (_, i) => [`b${i + 1}`, fila(i, st.m, 200)[1]])]);
    }
    const lz = dibujar(g, { ancho: W, alto: H, pos, rotulo: `${{ K: `K${st.n}`, Knm: `K${st.n},${st.m}`, C: `C${st.n}` }[st.tipo]}: ${describir(g)}` });
    if (st.tipo === 'Knm') { lz.marcarV(g.V.filter((v) => v.startsWith('a')), 'lado-0'); lz.marcarV(g.V.filter((v) => v.startsWith('b')), 'lado-1'); }
    if (!reducido()) {
      lz.svg.classList.add('gr-nace');
      lz.svg.querySelectorAll('.lz-trazo').forEach((p, i) => { p.setAttribute('pathLength', '1'); p.style.setProperty('--i', i); });
      setTimeout(() => { lz.svg.classList.remove('gr-nace'); lz.svg.querySelectorAll('.lz-trazo').forEach((p) => p.removeAttribute('pathLength')); }, 700 + g.A.length * 35);
    }
    vaciar(zona, lz.svg);
    const N = st.n; const Mm = st.m;
    const filas = {
      K: [[`\\text{Aristas: } |A| = \\dfrac{n(n-1)}{2} = \\dfrac{${N} \\cdot ${N - 1}}{2} = ${g.A.length}`],
        [`\\text{Cada vértice tiene grado } n - 1 = ${N - 1}`], [G.regular(g) !== null, `Es ${N - 1}-regular`], [Boolean(G.biparticion(g)), N <= 2 ? 'Es bipartito' : 'No es bipartito: tiene triángulos']],
      Knm: [[`\\text{Aristas: } |A| = n \\cdot m = ${N} \\cdot ${Mm} = ${g.A.length}`],
        [`V_1 = ${llaves(g.V.filter((v) => v.startsWith('a')))},\\quad V_2 = ${llaves(g.V.filter((v) => v.startsWith('b')))}`], [true, 'Bipartito completo: cada vértice de V₁ unido a cada uno de V₂'],
        [N === Mm, N === Mm ? `Es ${N}-regular` : `No es regular: grados ${Mm} y ${N}`]],
      C: [[`\\text{Aristas: } |A| = n = ${g.A.length}`], [true, 'Es 2-regular'], [N % 2 === 0, N % 2 === 0 ? 'Es bipartito (n par)' : 'No es bipartito (n impar)'], [true, 'Es un ciclo: conexo y cerrado']],
    }[st.tipo];
    vaciar(datos, filas.map((f) => (f.length === 1 ? h('p', { class: 'gr-suma' }, m(f[0])) : ficha(f[0], f[1]))),
      h('p', { class: 'gr-nota' }, st.tipo === 'K' ? 'En Kₙ cada par de vértices distintos está unido por una arista.' : st.tipo === 'Knm' ? 'Ninguna arista une dos vértices del mismo color.' : 'Cₙ es el grafo de un polígono de n lados.'));
  }
  pintar();
  return h('div', { class: 'w w-gr' },
    h('div', { class: 'w-controles' }, segmentado([['K', 'Completo Kₙ'], ['Knm', 'Bipartito Kₙ,ₘ'], ['C', 'Ciclo Cₙ']], st.tipo, (v) => { st.tipo = v; pintar(); }, { etiqueta: 'Tipo de grafo' }), cn, cm),
    h('div', { class: 'gr-cuerpo' }, zona, datos));
}

// ——— 7. ¿Bipartito? Pintar con dos colores, de a un vértice ———
function colorear(g) {
  const color = {}; const pasos = [];
  for (const inicio of g.V) {
    if (inicio in color) continue;
    color[inicio] = 0; pasos.push({ v: inicio, c: 0 });
    const cola = [inicio];
    while (cola.length) {
      const x = cola.shift();
      for (const w of G.adyacentes(g, x)) {
        if (!(w in color)) { color[w] = 1 - color[x]; pasos.push({ v: w, c: color[w], desde: x }); cola.push(w); } else if (color[w] === color[x]) { pasos.push({ choque: [x, w] }); return { pasos, ok: false }; }
      }
    }
  }
  return { pasos, ok: true, color };
}
export function bipartitoVisor({ V, A, pos = null, ancho = 380, alto = 280, lista = null } = {}) {
  const zona = h('div', { class: 'gr-dibujo' });
  const linea = estado('gr-estado');
  const final = h('p', { class: 'gr-veredicto' });
  let controles = h('div');
  function armarTodo(spec) {
    const g = armar(spec);
    const lz = dibujar(g, { ancho, alto, pos: spec.pos });
    const original = lz.posiciones();
    const { pasos, ok, color } = colorear(g);
    const V1 = ok ? g.V.filter((v) => color[v] === 0) : []; const V2 = ok ? g.V.filter((v) => color[v] === 1) : [];
    const columnas = Object.fromEntries([...V1.map((v, i) => [v, [ancho * 0.3, (alto * (i + 1)) / (V1.length + 1)]]), ...V2.map((v, i) => [v, [ancho * 0.7, (alto * (i + 1)) / (V2.length + 1)]])]);
    let separado = false;
    const total = pasos.length + 1 + (ok ? 1 : 0);
    const nuevo = pasoAPaso(total, (i) => {
      lz.limpiar();
      const hechos = pasos.slice(0, i);
      hechos.forEach((p) => { if (p.v !== undefined) lz.marcarV([p.v], `lado-${p.c}`); });
      const ult = hechos[hechos.length - 1];
      const quiereSeparar = ok && i === total - 1;
      if (quiereSeparar !== separado) { lz.animarA(quiereSeparar ? columnas : original, 800); separado = quiereSeparar; }
      final.replaceChildren();
      if (i === 0) vaciar(linea, 'Se elige un vértice cualquiera y se lo pinta de un color. Después, cada vecino de un vértice pintado va del otro color.');
      else if (ult?.choque) {
        const [x, w] = ult.choque;
        lz.marcarA(G.entre(g, x, w).map((a) => a.id), 'mal'); lz.marcarV([x, w], 'mal');
        vaciar(linea, `${x} y ${w} son adyacentes y les tocó el mismo color: no hay manera de pintarlo con dos.`);
        vaciar(final, h('span', { class: 'sello sello-cont' }, 'no es bipartito'), 'Hay un ciclo de longitud impar.');
      } else if (quiereSeparar) {
        vaciar(linea, 'Se acomodan los de cada color en una columna: todas las aristas cruzan de un lado al otro.');
        vaciar(final, h('span', { class: 'sello sello-taut' }, 'bipartito'), m(`V_1 = ${llaves(V1)},\\ V_2 = ${llaves(V2)}`), G.bipartitoCompleto(g) ? ' Y es bipartito completo.' : '');
      } else if (ult) {
        if (ult.desde !== undefined) lz.marcarA(G.entre(g, ult.desde, ult.v).map((a) => a.id), 'camino');
        vaciar(linea, ult.desde === undefined ? `Se empieza por ${ult.v}.` : `${ult.v} es vecino de ${ult.desde}: va del otro color.`);
        if (i === pasos.length && ok) vaciar(final, 'Todos pintados y ninguna arista une dos del mismo color.');
      }
    }, { ms: 900 });
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, lz.svg);
  }
  armarTodo({ V, A, pos });
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, (spec) => armarTodo(spec)) : null, zona, controles, linea, final);
}

// ——— 8. Istmos y puentes: suprimir y mirar si se desconecta ———
export function istmosPuentes({ V, A, pos = null, ancho = 380, alto = 280 } = {}) {
  const g = armar({ V, A });
  let fuera = null;
  const lz = dibujar(g, { ancho, alto, pos, alTocarVertice: (v) => cambiar('v', v), alTocarArista: (a) => cambiar('a', a) });
  const linea = estado('gr-estado');
  const todos = h('p', { class: 'gr-veredicto' });
  function cambiar(tipo, id) { fuera = fuera?.tipo === tipo && fuera.id === id ? null : { tipo, id }; todos.replaceChildren(); pintar(); }
  function pintar() {
    lz.limpiar();
    if (!fuera) { vaciar(linea, 'Tocá un vértice o una arista para suprimirlo (otra vez, para devolverlo). Si lo que queda se parte en pedazos, era un istmo o un puente.'); return; }
    const resto = fuera.tipo === 'v' ? G.sin(g, { vertices: [fuera.id] }) : G.sin(g, { aristas: [fuera.id] });
    if (fuera.tipo === 'v') { lz.marcarV([fuera.id], 'fuera'); lz.marcarA(g.A.filter((a) => G.incide(a, fuera.id)).map((a) => a.id), 'oculta'); } else lz.marcarA([fuera.id], 'fuera');
    const comps = G.componentes(resto);
    if (comps.length > 1) comps.forEach((c, k) => lz.marcarV(c, `clase-${k % 6}`));
    const quien = fuera.tipo === 'v' ? `el vértice ${fuera.id}` : `la arista ${fuera.id}`;
    vaciar(linea, comps.length > 1 ? [`Sin ${quien}, el grafo queda en ${comps.length} partes (cada una de un color): `, h('strong', {}, fuera.tipo === 'v' ? 'es un vértice istmo' : 'es una arista puente'), '.']
      : [`Sin ${quien}, el grafo sigue conexo: `, h('strong', {}, fuera.tipo === 'v' ? 'no es istmo' : 'no es puente'), '.']);
  }
  const verTodos = () => {
    fuera = null; pintar();
    const is = G.istmos(g); const pu = G.puentes(g).map((a) => a.id);
    lz.marcarV(is, 'mal'); lz.marcarA(pu, 'mal');
    vaciar(todos, `Istmos: ${is.length ? is.join(', ') : 'ninguno'}. Puentes: ${pu.length ? pu.join(', ') : 'ninguno'}.`);
  };
  pintar();
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-dibujo' }, lz.svg),
    h('div', { class: 'w-controles' }, h('button', { type: 'button', class: 'boton chico secundario', onclick: verTodos }, 'Mostrar todos')), linea, todos);
}

// ——— 9. Euler: paridad de los grados y el recorrido, arista por arista ———
export function eulerVisor({ V, A, pos = null, dirigido = false, ancho = 380, alto = 280, lista = null, desde = null } = {}) {
  const zona = h('div', { class: 'gr-dibujo' });
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  let controles = h('div');
  function armarTodo(spec) {
    const g = armar({ dirigido, ...spec });
    const lz = dibujar(g, { ancho, alto, pos: spec.pos });
    const e = G.euler(g);
    const r = G.recorridoEuler(g, spec.desde ?? desde);
    const raros = g.dirigido ? e.desparejos : e.impares;
    const marcas = () => lz.marcarV(raros, 'impar');
    insignias(lz, g.V, (v) => (g.dirigido ? `${G.gradoSalida(g, v)}|${G.gradoEntrada(g, v)}` : G.grado(g, v)));
    marcas();
    const cond = g.dirigido
      ? [[e.conexo, 'Conexo'], [raros.length === 0, raros.length ? `Con g⁺ ≠ g⁻: ${raros.join(', ')}` : 'En todos, g⁺ = g⁻']]
      : [[e.conexo, 'Conexo'], [raros.length === 0 || raros.length === 2, `Vértices de grado impar: ${raros.length}${raros.length ? ` (${raros.join(', ')})` : ''}`]];
    const veredicto = e.circuito ? 'tiene circuito de Euler' : e.camino ? 'tiene camino de Euler' : 'no tiene camino ni circuito de Euler';
    const por = !e.conexo ? 'No es conexo.' : e.circuito ? (g.dirigido ? 'Es conexo y en cada vértice entran tantas aristas como salen.' : 'Es conexo y todos los grados son pares.')
      : e.camino ? (g.dirigido ? `Solo ${e.inicio} tiene una salida de más y ${e.fin} una llegada de más: el camino va de ${e.inicio} a ${e.fin}.` : `Exactamente dos vértices de grado impar, ${e.inicio} y ${e.fin}: el camino empieza en uno y termina en el otro.`)
        : g.dirigido ? 'Hay vértices desparejos de más.' : `Tiene ${raros.length} vértices de grado impar (se necesitan 0 o 2).`;
    const suc = h('p', { class: 'gr-sucesion gr-avance' });
    vaciar(panel, fichas(cond), h('p', { class: 'gr-veredicto' }, h('span', { class: `sello ${e.circuito || e.camino ? 'sello-taut' : 'sello-cont'}` }, veredicto), por),
      r ? suc : null, h('p', { class: 'gr-nota' }, g.dirigido ? 'Junto a cada vértice: aristas que salen | aristas que llegan.' : 'El número junto a cada vértice es su grado; los impares están resaltados.'));
    const nuevo = r ? pasoAPaso(r.aristas.length + 1, (i) => {
      lz.limpiar(); marcas();
      lz.marcarA(r.aristas.slice(0, Math.max(0, i - 1)), 'hecha');
      if (i) lz.marcarA([r.aristas[i - 1]], 'camino');
      lz.marcarV([r.vertices[i]], 'activo');
      vaciar(suc, r.vertices.map((v, k) => h('span', { class: k < i ? 'si' : k === i ? 'aqui' : '' }, v)));
      vaciar(linea, i === 0 ? `Arranca en ${r.vertices[0]}${e.camino && !e.circuito ? ', uno de los vértices impares' : ''}. Reproducí para recorrerlo.`
        : i === r.aristas.length ? `Listo: ${r.aristas.length} aristas, cada una una sola vez${r.cerrado ? ', y volvió al punto de partida' : ''}.` : `Paso ${i}: por ${r.aristas[i - 1]} hasta ${r.vertices[i]}.`);
    }, { ms: 750 }) : h('div');
    if (!r) vaciar(linea, e.conexo ? `Para que hubiera un recorrido de Euler tendrían que quedar 0 o 2 vértices de grado impar${g.dirigido ? ' (o desparejos)' : ''}.` : 'Un grafo no conexo no se puede recorrer entero.');
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, lz.svg);
  }
  armarTodo({ V, A, pos, desde });
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, (spec) => armarTodo(spec)) : null, h('div', { class: 'gr-cuerpo' }, zona, panel), controles, linea);
}

// ——— 10. Hamilton: buscar el ciclo, y las condiciones suficientes ———
export function hamiltonVisor({ V, A, pos = null, dirigido = false, ancho = 380, alto = 280, lista = null } = {}) {
  const zona = h('div', { class: 'gr-dibujo' });
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  let controles = h('div');
  function armarTodo(spec) {
    const g = armar({ dirigido, ...spec });
    const lz = dibujar(g, { ancho: spec.ancho ?? ancho, alto: spec.alto ?? alto, pos: spec.pos });
    const r = G.hamilton(g);
    const sh = G.suficientesHamilton(g);
    const seq = r.ciclo ?? r.camino;
    const is = g.dirigido ? [] : G.istmos(g); const pend = g.dirigido ? [] : G.pendientes(g);
    const porque = r.ciclo ? '' : g.dirigido ? (G.pozos(g).length || G.fuentes(g).length ? 'Tiene pozos o fuentes: de un pozo no se puede salir, a una fuente no se puede volver.' : '')
      : is.length ? `${is.join(', ')} ${is.length === 1 ? 'es un istmo' : 'son istmos'}: para volver habría que pasar dos veces por ${is.length === 1 ? 'él' : 'ellos'}.` : pend.length ? `Hay vértices de grado 1 (${pend.join(', ')}): se entra y no se puede salir.` : '';
    const suc = h('p', { class: 'gr-sucesion gr-avance' });
    vaciar(panel,
      h('p', { class: 'gr-veredicto' }, h('span', { class: `sello ${seq ? 'sello-taut' : 'sello-cont'}` }, r.ciclo ? 'tiene ciclo de Hamilton' : r.camino ? 'camino de Hamilton, sin ciclo' : 'sin camino de Hamilton'), porque),
      seq ? suc : null,
      sh.aplica ? h('div', { class: 'gr-suficientes' }, h('p', { class: 'gr-nota' }, `Condiciones suficientes (grafo simple, n = ${sh.n} ≥ 3):`),
        fichas([[sh.porGrados, `g(v) ≥ n/2 = ${sh.n / 2} en todos (el menor es ${sh.minimo})`], [sh.porAristas, `|A| ≥ (n² − 3n + 6)/2 = ${sh.cota} (tiene ${g.A.length})`]]),
        h('p', { class: 'gr-nota' }, sh.porGrados || sh.porAristas ? 'Se cumple alguna: seguro tiene ciclo de Hamilton.' : r.ciclo ? 'No se cumple ninguna y aun así tiene ciclo: son suficientes, no necesarias.' : 'No se cumple ninguna; eso solo no prueba nada, pero la búsqueda no encontró ciclo.')) : null);
    const nuevo = seq ? pasoAPaso(seq.length, (i) => {
      lz.limpiar();
      lz.marcarV(seq.slice(0, i + 1), 'visitado'); lz.marcarV([seq[i]], 'activo');
      lz.marcarA(aristasDe(g, seq.slice(0, i + 1)).usadas, 'camino');
      vaciar(suc, seq.map((v, k) => h('span', { class: k < i ? 'si' : k === i ? 'aqui' : '' }, v)));
      vaciar(linea, i === seq.length - 1 ? (r.ciclo ? 'Pasó una vez por cada vértice y volvió al inicio: ciclo de Hamilton.' : 'Pasó una vez por cada vértice: camino de Hamilton.') : `Vértice ${i + 1} de ${g.V.length}: ${seq[i]}.`);
    }, { ms: 650 }) : h('div');
    if (!seq) vaciar(linea, 'Ni siquiera hay un camino que pase una vez por cada vértice.');
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, lz.svg);
  }
  armarTodo({ V, A, pos });
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, (spec) => armarTodo(spec)) : null, h('div', { class: 'gr-cuerpo' }, zona, panel), controles, linea);
}

// ——— 11. Isomorfismo: los invariantes y la función que lleva un dibujo al otro ———
export function isomorfismoVisor({ uno, dos, lista = null } = {}) {
  const zona = h('div', { class: 'gr-par' });
  const panel = h('div', { class: 'gr-iso' });
  const linea = estado('gr-estado');
  function armarTodo([s1, s2]) {
    const g1 = armar(s1); const g2 = armar(s2);
    const W = 300; const H = 240;
    const lz2 = dibujar(g2, { ancho: W, alto: H, pos: s2.pos, arrastrable: false, alTocarVertice: (v) => { const u = f ? Object.keys(f).find((k) => f[k] === v) : null; if (u) tocar(u); } });
    const lz1 = dibujar(g1, { ancho: W, alto: H, pos: s1.pos, alTocarVertice: (v) => tocar(v) });
    const original = lz1.posiciones(); const destino2 = lz2.posiciones();
    const f = G.isomorfismo(g1, g2);
    const i1 = G.invariantes(g1); const i2 = G.invariantes(g2);
    const FILAS = [['vertices', 'Vértices'], ['aristas', 'Aristas'], ['grados', 'Grados'], ['lazos', 'Lazos'], ['paralelas', 'Grupos de paralelas'], ['triangulos', 'Ciclos de longitud 3'], ['cuadrados', 'Ciclos de longitud 4'], ['conexo', 'Conexo']];
    const ver = (x) => (Array.isArray(x) ? x.join(', ') : typeof x === 'boolean' ? (x ? 'sí' : 'no') : String(x));
    const falla = FILAS.find(([k]) => JSON.stringify(i1[k]) !== JSON.stringify(i2[k]));
    let encima = false;
    function tocar(v) {
      lz1.limpiar(); lz2.limpiar();
      lz1.marcarV([v], 'activo');
      const vec = G.adyacentes(g1, v);
      lz1.marcarV(vec, 'visitado'); lz1.marcarA(g1.A.filter((a) => G.incide(a, v)).map((a) => a.id), 'camino');
      if (!f) { vaciar(linea, `${v} tiene grado ${G.grado(g1, v)}.`); return; }
      lz2.marcarV([f[v]], 'activo'); lz2.marcarV(vec.map((w) => f[w]), 'visitado'); lz2.marcarA(g2.A.filter((a) => G.incide(a, f[v])).map((a) => a.id), 'camino');
      vaciar(linea, m(`f(${nom(v)}) = ${nom(f[v])}`), `. Los vecinos de ${v} (${vec.join(', ') || 'ninguno'}) van a los vecinos de ${f[v]} (${vec.map((w) => f[w]).join(', ') || 'ninguno'}): la adyacencia se conserva.`);
    }
    const mover = h('button', { type: 'button', class: 'boton chico', onclick: () => {
      encima = !encima;
      lz1.animarA(encima ? Object.fromEntries(g1.V.map((v) => [v, destino2[f[v]]])) : original, 900);
      mover.textContent = encima ? 'Volver al dibujo original' : 'Llevar el primer dibujo a la forma del segundo';
    } }, 'Llevar el primer dibujo a la forma del segundo');
    vaciar(zona, h('figure', { class: 'gr-fig' }, lz1.svg, h('figcaption', {}, m('G_1'))), h('figure', { class: 'gr-fig' }, lz2.svg, h('figcaption', {}, m('G_2'))));
    vaciar(panel,
      h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla compacta gr-inv' }, h('thead', {}, h('tr', {}, h('th', {}, 'Invariante'), h('th', {}, m('G_1')), h('th', {}, m('G_2')), h('th', {}, ''))),
        h('tbody', {}, FILAS.map(([k, t]) => { const ok = JSON.stringify(i1[k]) === JSON.stringify(i2[k]); return h('tr', { class: ok ? '' : 'falla' }, h('td', {}, t), h('td', {}, ver(i1[k])), h('td', {}, ver(i2[k])), h('td', { class: ok ? 'si' : 'no' }, ok ? '✓' : '✗')); })))),
      h('p', { class: 'gr-veredicto' }, h('span', { class: `sello ${f ? 'sello-taut' : 'sello-cont'}` }, f ? 'isomorfos' : 'no isomorfos'),
        f ? 'Hay una biyección que conserva las adyacencias:' : falla ? `No coincide «${falla[1].toLowerCase()}»: con un invariante distinto alcanza para decir que no.` : 'Coinciden los invariantes que miramos, pero ninguna biyección conserva las adyacencias.'),
      f ? h('p', { class: 'gr-funcion' }, g1.V.map((v) => h('span', {}, m(`${nom(v)} \\mapsto ${nom(f[v])}`)))) : null,
      f ? mover : null);
    vaciar(linea, f ? 'Tocá un vértice de cualquiera de los dos: se marcan él, su imagen y sus vecinos.' : 'Tocá un vértice para ver su grado.');
  }
  armarTodo([uno, dos]);
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, (par) => armarTodo(par)) : null, zona, panel, linea);
}

// ——— 12. ¿Es un árbol? Poner y sacar aristas ———
export function arbolProbador({ V, candidatas, iniciales = null, pos = null, ancho = 380, alto = 260 } = {}) {
  const todas = armar({ V, A: candidatas });
  const activas = new Set(iniciales ?? todas.A.map((a) => a.id));
  const lz = dibujar(todas, { ancho, alto, pos, alTocarArista: (id) => { if (activas.has(id)) activas.delete(id); else activas.add(id); pintar(); } });
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  function pintar() {
    lz.limpiar();
    const fuera = todas.A.filter((a) => !activas.has(a.id)).map((a) => a.id);
    lz.marcarA(fuera, 'fuera');
    const g = G.sin(todas, { aristas: fuera });
    const comps = G.componentes(g); const ciclo = unCiclo(g);
    if (comps.length > 1) comps.forEach((c, k) => lz.marcarV(c, `clase-${k % 6}`));
    if (ciclo) lz.marcarA(ciclo, 'mal');
    const arbol = comps.length === 1 && !ciclo;
    vaciar(panel, fichas([[comps.length === 1, comps.length === 1 ? 'Conexo' : `No conexo: ${comps.length} partes`], [!ciclo, ciclo ? 'Tiene un ciclo (en rojo)' : 'Sin ciclos']]),
      h('p', { class: 'gr-suma' }, m(`|V| = ${g.V.length},\\quad |A| + 1 = ${g.A.length + 1}`), g.V.length === g.A.length + 1 ? ' ✓' : ''),
      h('p', { class: 'gr-veredicto' }, h('span', { class: `sello ${arbol ? 'sello-taut' : 'sello-cont'}` }, arbol ? 'es un árbol' : 'no es un árbol'),
        arbol ? 'Conexo y sin ciclos. Sacale cualquier arista: se desconecta (todas son puentes). Agregale una: aparece un ciclo.' : ''));
    vaciar(linea, 'Tocá una arista para sacarla o para volver a ponerla (las punteadas están afuera).');
  }
  pintar();
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-cuerpo' }, lz.svg, panel), linea);
}

// ——— 13. Digrafos: grados de entrada y salida, pozos, fuentes y grafo asociado ———
export function digrafoVisor({ V, A, pos = null, ancho = 380, alto = 280, lista = null } = {}) {
  const zona = h('div', { class: 'gr-cuerpo' });
  function armarTodo(spec) {
    const g = armar({ ...spec, dirigido: true });
    const lz = dibujar(g, { ancho, alto, pos: spec.pos, etiquetas: spec.etiquetas ?? true });
    const gd = G.gradosDirigidos(g);
    const pz = G.pozos(g); const fu = G.fuentes(g);
    lz.marcarV(pz, 'pozo'); lz.marcarV(fu, 'fuente');
    const as = G.asociado(g); const quedan = new Set(as.A.map((a) => a.id));
    const lazos = G.lazos(g).map((a) => a.id); const pars = G.paralelas(g); const anti = G.antiparalelas(g);
    const sum = (k) => gd.reduce((x, y) => x + y[k], 0);
    const vista = segmentado([['d', 'Digrafo'], ['g', 'Grafo asociado']], 'd', (v) => {
      lz.svg.classList.toggle('sin-puntas', v === 'g');
      lz.limpiar();
      if (v === 'g') lz.marcarA(g.A.filter((a) => !quedan.has(a.id)).map((a) => a.id), 'oculta'); else { lz.marcarV(pz, 'pozo'); lz.marcarV(fu, 'fuente'); }
    }, { etiqueta: 'Qué mostrar' });
    vaciar(zona, h('div', { class: 'gr-dibujo' }, lz.svg, vista),
      h('div', { class: 'gr-panel' },
        h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla compacta centrada gr-grados' },
          h('thead', {}, h('tr', {}, ['v', 'g^+(v)', 'g^-(v)', 'g(v)', 'g_n(v)'].map((t) => h('th', {}, m(t))))),
          h('tbody', {}, gd.map((x) => h('tr', { class: pz.includes(x.v) ? 'pozo' : fu.includes(x.v) ? 'fuente' : '' }, h('th', { scope: 'row' }, m(nom(x.v))), h('td', {}, x.mas), h('td', {}, x.menos), h('td', {}, x.total), h('td', {}, String(x.neto).replace('-', '−'))))),
          h('tfoot', {}, h('tr', {}, h('th', {}, m('\\sum')), h('td', {}, sum('mas')), h('td', {}, sum('menos')), h('td', {}, sum('total')), h('td', {}, sum('neto')))))),
        h('p', { class: 'gr-nota' }, m(`\\sum g^+ = \\sum g^- = |A| = ${g.A.length}`), ' y la suma de los grados netos es 0.'),
        fichas([[fu.length > 0, fu.length ? `Fuentes: ${fu.join(', ')}` : 'Sin fuentes'], [pz.length > 0, pz.length ? `Pozos: ${pz.join(', ')}` : 'Sin pozos']]),
        h('p', { class: 'gr-nota' }, [lazos.length ? `Lazos: ${lazos.join(', ')}. ` : 'Sin lazos. ', pars.length ? `Paralelas: ${pars.map((p) => p.map((x) => x.id).join(' y ')).join('; ')}. ` : 'Sin paralelas. ',
          anti.length ? `Antiparalelas: ${anti.map(([a, b]) => `${a.id} y ${b.id}`).join('; ')}.` : 'Sin antiparalelas.'].join(''))));
  }
  armarTodo({ V, A, pos });
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, (spec) => armarTodo(spec)) : null, zona,
    h('p', { class: 'gr-nota' }, 'Fuente: no le llega ninguna arista (borde punteado). Pozo: no sale ninguna (relleno). En el grafo asociado se ignora el sentido y las paralelas o antiparalelas quedan como una sola arista.'));
}

// ——— 14. Árbol con raíz: cualquier vértice puede ser la raíz ———
export function arbolRaiz({ V, A, raiz, ancho = 400, alto = 280 } = {}) {
  const g = armar({ V, A });
  let r = String(raiz ?? g.V[0]);
  const lz = crearLienzo({ ancho, alto, dirigido: true, rotulo: 'Árbol con raíz', alTocarVertice: (v) => { if (v !== r) { r = v; acomodar(true); } } });
  const guias = s('g', { class: 'gr-niveles' });
  lz.svg.insertBefore(guias, lz.svg.children[1]);
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  const DIM = { ancho, alto, izq: 78, der: 26, arriba: 28, abajo: 28 };
  function arbolDesde(raizV) {
    const pares = []; const visto = new Set([raizV]); const cola = [raizV];
    while (cola.length) { const x = cola.shift(); G.adyacentes(g, x).forEach((w) => { if (!visto.has(w)) { visto.add(w); pares.push([x, w]); cola.push(w); } }); }
    return T.arbol(raizV, pares);
  }
  function acomodar(animar) {
    const t = arbolDesde(r);
    const destino = posArbol(t, DIM);
    const antes = animar ? lz.posiciones() : destino;
    const aristas = Object.entries(t.hijos).flatMap(([p, hs]) => hs.map((c) => ({ id: `${p}-${c}`, u: p, v: c })));
    lz.poner(g.V.map((v) => ({ id: v, x: (antes[v] ?? destino[v])[0], y: (antes[v] ?? destino[v])[1] })), aristas);
    lz.marcarV([r], 'activo'); lz.marcarV(T.hojas(t), 'hoja');
    const nv = T.niveles(t); const H = T.altura(t);
    guias.replaceChildren(...Array.from({ length: H + 1 }, (_, k) => {
      const y = H ? DIM.arriba + (k * (alto - DIM.arriba - DIM.abajo)) / H : alto / 2;
      return s('g', {}, s('line', { x1: 8, x2: ancho - 8, y1: y, y2: y }), s('text', { x: 10, y: y - 6 }, `nivel ${k}`));
    }));
    if (animar) lz.animarA(destino, 750); else lz.redibujar();
    const porNivel = Array.from({ length: H + 1 }, (_, k) => g.V.filter((v) => nv[v] === k));
    vaciar(panel,
      h('p', { class: 'gr-veredicto' }, h('span', { class: 'sello sello-neutro' }, `raíz ${r}`), `Altura ${H}: el nivel más alto.`),
      h('dl', { class: 'suc-formulas' },
        h('div', {}, h('dt', {}, 'Hojas'), h('dd', {}, m(llaves(T.hojas(t))), ' · sin hijos')),
        h('div', {}, h('dt', {}, 'Internos'), h('dd', {}, m(llaves(T.internos(t))))),
        porNivel.map((fila, k) => h('div', {}, h('dt', {}, `Nivel ${k}`), h('dd', {}, m(llaves(fila)))))),
      h('p', { class: 'gr-nota' }, m(`g^-(${nom(r)}) = 0`), ' y a todos los demás les llega exactamente una arista.'));
  }
  vaciar(linea, 'Tocá cualquier vértice para que sea la raíz: el árbol se cuelga de él y se reacomoda por niveles.');
  acomodar(false);
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-cuerpo' }, lz.svg, panel), linea);
}

// ——— 15. Árbol binario completo que crece: h = i + 1 ———
export function binarioCrecer({ maximo = 4 } = {}) {
  const W = 420; const H = 250;
  let raiz; let cuenta;
  const lz = crearLienzo({ ancho: W, alto: H, dirigido: true, arrastrable: false, rotulo: 'Árbol binario completo', alTocarVertice: (v) => crecer(v) });
  lz.svg.classList.add('gr-arbol');
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  const nodos = () => T.preorden(raiz);
  const buscar = (id) => nodos().find((n) => n.v === id);
  const prof = (n, d = 0, x = raiz) => (x === n ? d : x ? Math.max(prof(n, d + 1, x.i), prof(n, d + 1, x.d)) : -Infinity);
  function reiniciar() { cuenta = 1; raiz = T.ab('1'); pintar(null); }
  function crecer(id) {
    const n = buscar(id);
    if (!n || !T.esHoja(n)) { vaciar(linea, 'Ese vértice ya tiene sus dos hijos: tocá una hoja.'); return; }
    if (prof(n) >= maximo) { vaciar(linea, `Hasta el nivel ${maximo}: no entra más en el dibujo.`); return; }
    n.i = T.ab(String(cuenta += 1)); n.d = T.ab(String(cuenta += 1));
    pintar(n);
  }
  function pintar(padre) {
    const lista = nodos();
    const p = posBinario(raiz, { ancho: W, alto: H, margen: 24 });
    const desde = padre ? p.get(padre) : null;
    const antes = lz.posiciones();
    lz.poner(lista.map((n) => { const q = antes[n.v] ?? desde ?? p.get(n); return { id: n.v, x: q[0], y: q[1] }; }),
      lista.flatMap((n) => [n.i, n.d].filter(Boolean).map((c) => ({ id: `${n.v}-${c.v}`, u: n.v, v: c.v }))));
    const hojas = lista.filter(T.esHoja);
    lz.marcarV(hojas.map((n) => n.v), 'hoja');
    lz.animarA(Object.fromEntries(lista.map((n) => [n.v, p.get(n)])), 450);
    const i = lista.length - hojas.length; const hh = hojas.length; const n = lista.length;
    const a = T.alturaAB(raiz);
    const total = new Set(hojas.map((x) => prof(x))).size === 1;
    vaciar(panel,
      h('div', { class: 'gr-cuentas' }, [['internos', 'i', i], ['hojas', 'h', hh], ['vértices', 'n', n], ['altura', 'a', a]].map(([t, l, v]) => h('div', {}, h('b', {}, String(v)), h('span', {}, m(l), ` ${t}`)))),
      h('p', { class: 'gr-suma' }, m(`h = i + 1:\\quad ${hh} = ${i} + 1`), ' ✓'),
      h('p', { class: 'gr-suma' }, m(`n = 2i + 1:\\quad ${n} = 2 \\cdot ${i} + 1`), ' ✓'),
      total ? h('p', { class: 'gr-suma' }, m(`\\text{Total: } h = 2^{a}:\\quad ${hh} = 2^{${a}}`), ' ✓') : h('p', { class: 'gr-nota' }, 'No es total: hay hojas en niveles distintos.'),
      h('p', { class: 'gr-veredicto' }, h('span', { class: 'sello sello-neutro' }, total ? 'completo y total' : 'completo'), 'Cada vértice interno tiene exactamente dos hijos.'));
    vaciar(linea, padre ? `La hoja ${padre.v} pasó a ser interna con dos hijos: una hoja menos y dos más. Por eso las hojas siempre son una más que los internos.` : 'Tocá una hoja (los vértices rellenos) para darle dos hijos.');
  }
  reiniciar();
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-cuerpo' }, lz.svg, panel),
    h('div', { class: 'w-controles' }, h('button', { type: 'button', class: 'boton chico secundario', onclick: reiniciar }, 'Empezar de nuevo')), linea);
}

// ——— 16. Recorridos de un árbol binario: preorden, entreorden y posorden ———
const REGLAS = { pre: ['Preorden', 'raíz → izquierdo → derecho', 'a la izquierda'], entre: ['Entreorden', 'izquierdo → raíz → derecho', 'por debajo'], pos: ['Posorden', 'izquierdo → derecho → raíz', 'a la derecha'] };
export function recorridos({ arbol, modo = 'pre', lista = null } = {}) {
  let t = arbol; let md = modo;
  const zona = h('div', { class: 'gr-dibujo' });
  const regla = h('p', { class: 'gr-regla' });
  const salida = h('p', { class: 'gr-sucesion gr-avance' });
  const linea = estado('gr-estado');
  let controles = h('div');
  function armarTodo() {
    const { lz, id } = dibujarBinario(t, { rotulo: 'Árbol binario posicional' });
    const OFS = { pre: [-19, 4], entre: [0, 21], pos: [19, 4] }[md];
    const orden = { pre: T.preorden, entre: T.entreorden, pos: T.posorden }[md](t);
    orden.forEach((n) => lz.vertice(id.get(n)).append(s('circle', { class: 'gr-punto', cx: OFS[0], cy: OFS[1], r: 3.2 })));
    vaciar(regla, h('strong', {}, REGLAS[md][0]), `: ${REGLAS[md][1]}. Truco: rodeá el árbol por afuera empezando a la izquierda de la raíz y anotá cada vértice cuando pasás ${REGLAS[md][2]} de él (el puntito).`);
    const nuevo = pasoAPaso(orden.length + 1, (i) => {
      lz.limpiar();
      lz.marcarV(orden.slice(0, i).map((n) => id.get(n)), 'visitado');
      if (i) lz.marcarV([id.get(orden[i - 1])], 'activo');
      vaciar(salida, orden.map((n, k) => h('span', { class: k < i - 1 ? 'si' : k === i - 1 ? 'aqui' : '' }, k < i ? n.v : '·')));
      vaciar(linea, i === 0 ? 'Reproducí o avanzá de a un paso.' : i === orden.length ? `${REGLAS[md][0]}: ${orden.map((n) => n.v).join(' ')}` : `Se visita ${orden[i - 1].v}.`);
    }, { ms: 800 });
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, lz.svg);
  }
  armarTodo();
  return h('div', { class: 'w w-gr' },
    lista ? ejemplos(lista, (x) => { t = x; armarTodo(); }) : null,
    h('div', { class: 'w-controles' }, segmentado([['pre', 'Preorden'], ['entre', 'Entreorden'], ['pos', 'Posorden']], md, (v) => { md = v; armarTodo(); }, { etiqueta: 'Recorrido' })),
    regla, zona, controles, salida, linea);
}

// ——— 17. Expresiones algebraicas: el árbol y las tres notaciones ———
export function expresionVisor({ expresion = '(4 + 5(1 + x)) − (z − 2) ÷ 3', editable = true, lista = null, valores = null } = {}) {
  let texto = expresion;
  const zona = h('div', { class: 'gr-expresion' });
  const linea = estado('gr-estado');
  const vals = { ...(valores ?? {}) };
  let animacion = null;
  const entrada = campo('Expresión', { valor: texto, alCambiar: (v) => { texto = v; pintar(); }, ancho: '100%' });
  function leer(x) {
    const tipo = T.reconocer(x);
    const lector = tipo === 'prefija' && /\s/.test(x.trim()) ? T.desdePrefija : tipo === 'posfija' && /\s/.test(x.trim()) ? T.desdePosfija : T.analizar;
    const r = T.intentar(x, lector);
    if (r.error && lector !== T.analizar) return { ...T.intentar(x), tipo: 'usual' };
    return { ...r, tipo: lector === T.analizar ? 'usual' : tipo };
  }
  function pintar() {
    animacion?.detener();
    const r = leer(texto);
    if (r.error) { vaciar(linea, h('span', { class: 'w-error-linea' }, r.error)); zona.classList.add('con-error'); return; }
    zona.classList.remove('con-error');
    const t = r.arbol;
    const { lz, id } = dibujarBinario(t, { alto: Math.min(320, 70 + T.alturaAB(t) * 52), rotulo: 'Árbol de la expresión' });
    const filas = [['pre', 'Prefija (polaca) · preorden', T.preorden(t)], ['entre', 'Infija · entreorden', null], ['pos', 'Posfija · posorden', T.posorden(t)]];
    const fichas2 = new Map();
    const rows = filas.map(([k, rot, orden]) => {
      if (!orden) return h('div', {}, h('dt', {}, rot), h('dd', { class: 'gr-tokens' }, T.aInfija(t)));
      const toks = orden.map((n) => h('span', {}, n.v));
      fichas2.set(k, toks);
      const ver = h('button', { type: 'button', class: 'boton-icono gr-ver', 'aria-label': `Ver el recorrido en ${rot}`, onclick: () => {
        animacion?.detener(); lz.limpiar(); toks.forEach((x) => x.classList.remove('si', 'aqui'));
        animacion = secuencia(orden.map((n, j) => () => { lz.limpiar(); lz.marcarV(orden.slice(0, j).map((x) => id.get(x)), 'visitado'); lz.marcarV([id.get(n)], 'activo'); toks.forEach((x, q) => { x.classList.toggle('si', q < j); x.classList.toggle('aqui', q === j); }); }), 520,
          () => { toks.forEach((x) => { x.classList.remove('aqui'); x.classList.add('si'); }); });
      } }, h('span', { 'aria-hidden': 'true' }, '▶'));
      return h('div', {}, h('dt', {}, rot), h('dd', { class: 'gr-tokens' }, toks, ver));
    });
    const vars = T.variablesDe(t);
    vars.forEach((v, k) => { if (!(v in vals)) vals[v] = k + 2; });
    let valor = null;
    const valorEl = h('output', { class: 'gr-valor' });
    const calcular = () => { try { valor = T.evaluar(t, vals); vaciar(valorEl, m(`= ${T.formato(valor)}`)); } catch (e) { vaciar(valorEl, h('span', { class: 'w-error-linea' }, e.message)); } };
    calcular();
    vaciar(zona,
      h('div', { class: 'gr-usual' }, h('span', { class: 'gr-rot' }, r.tipo === 'usual' ? 'Notación usual' : `Leída como ${r.tipo}; en notación usual`), m(T.aTex(t), { bloque: true })),
      lz.svg,
      h('dl', { class: 'suc-formulas gr-notaciones' }, rows),
      h('div', { class: 'gr-evaluar' }, vars.length ? vars.map((v) => campo(m(v), { valor: vals[v], ancho: '4.2rem', inputmode: 'decimal', alCambiar: (x) => { vals[v] = Number(String(x).replace(',', '.')); calcular(); } })) : h('span', { class: 'gr-rot' }, 'Valor'), valorEl));
    vaciar(linea, 'La raíz es la última operación que se hace. Tocá ▶ para ver cómo cada recorrido genera su notación.');
  }
  pintar();
  return h('div', { class: 'w w-gr' },
    lista ? ejemplos(lista, (x) => { texto = x; entrada.poner(x); pintar(); }) : null,
    editable ? h('div', { class: 'gr-entrada' }, entrada, teclado([['+', ' + '], ['−', ' − ', 'menos'], ['×', ' × ', 'por (también *)'], ['÷', ' ÷ ', 'dividido (también /)'], ['↑', ' ↑ ', 'potencia (también ^)'], '(', ')'], entrada.entrada, (v) => { texto = v; pintar(); })) : null,
    zona, linea);
}

// ——— 18. Evaluar una expresión prefija o posfija por etapas ———
export function reduccionVisor({ texto = '× − + 3 4 − 7 2 ÷ 12 × 3 − 6 4', valores = {}, lista = null } = {}) {
  const zona = h('div', { class: 'gr-etapas' });
  const linea = estado('gr-estado');
  let controles = h('div');
  function armarTodo(x, vals) {
    let r;
    try { r = T.reducir(x, vals); } catch (e) { vaciar(zona, h('p', { class: 'w-error' }, e.message)); return; }
    const notacion = T.reconocer(x);
    const filas = r.etapas.map((et, k) => h('li', {}, h('span', { class: 'gr-etapa-n' }, k === 0 ? 'Inicio' : `Etapa ${k}`),
      h('span', { class: 'gr-tokens' }, et.simbolos.map((sim, j) => { const g = et.grupos.find((p) => j >= p && j < p + 3); return h('span', { class: g !== undefined ? 'grupo' : '', dataset: g === j ? { ini: '1' } : null }, sim); }))));
    const nuevo = pasoAPaso(filas.length, (i) => {
      filas.forEach((f, k) => { f.hidden = k > i; f.classList.toggle('actual', k === i); });
      vaciar(linea, i === filas.length - 1 ? ['Queda un solo número: ', m(`${T.formato(r.valor)}`), '.']
        : `${notacion === 'prefija' ? 'Prefija: se busca cada operador seguido de dos números' : 'Posfija: se buscan dos números seguidos de un operador'} (marcados) y se resuelven todos a la vez.`);
    }, { ms: 1500 });
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, h('ol', { class: 'gr-etapas-lista' }, filas));
    nuevo.ir(0);
  }
  armarTodo(texto, valores);
  return h('div', { class: 'w w-gr' }, lista ? ejemplos(lista, ([x, v]) => armarTodo(x, v ?? {})) : null, zona, controles, linea);
}

// ——— Laboratorio: un grafo libre, con todos los análisis ———
export function grafoLibre({ V = '1 2 3 4 5', A = '1-2 2-3 3-4 4-5 5-1 1-3', dirigido = false, lista = null } = {}) {
  const st = { V, A, dirigido, vista: 'grados' };
  const resumen = h('div', { class: 'gr-resumen' });
  const zona = h('div', { class: 'gr-lab-vista' });
  const linea = estado('gr-estado');
  const cV = campo('Vértices', { valor: st.V, alCambiar: (v) => { st.V = v; pintar(); }, ancho: '100%' });
  const cA = campo(dirigido ? 'Aristas (u>v)' : 'Aristas (u-v)', { valor: st.A, alCambiar: (v) => { st.A = v; pintar(); }, ancho: '100%' });
  const tipo = segmentado([[false, 'Grafo'], [true, 'Digrafo']], st.dirigido, (v) => { st.dirigido = v; cA.querySelector('span').textContent = v ? 'Aristas (u>v)' : 'Aristas (u-v)'; pintar(); }, { etiqueta: 'Tipo' });
  const vistas = segmentado([['grados', 'Grados'], ['caminos', 'Caminos'], ['matrices', 'Matrices'], ['euler', 'Euler'], ['hamilton', 'Hamilton']], st.vista, (v) => { st.vista = v; pintar(); }, { etiqueta: 'Qué mirar' });
  let reloj = 0;
  function pintar() { clearTimeout(reloj); reloj = setTimeout(armarTodo, 220); }
  function armarTodo() {
    let g;
    try { g = armar(st); } catch (e) { vaciar(linea, h('span', { class: 'w-error-linea' }, e.message)); return; }
    if (!g.V.length) { vaciar(linea, h('span', { class: 'w-error-linea' }, 'Escribí al menos un vértice.')); return; }
    if (g.V.length > 12) { vaciar(linea, h('span', { class: 'w-error-linea' }, 'Hasta 12 vértices, para que entre en el dibujo.')); return; }
    vaciar(linea, 'Las aristas se escriben separadas por espacios: «1-2 2-3 3-3» (un lazo es v-v). Repetir una arista la hace paralela. Los vértices se pueden arrastrar.');
    const bi = g.dirigido ? null : G.biparticion(g); const reg = g.dirigido ? null : G.regular(g);
    const rz = g.dirigido ? G.raiz(g) : null;
    vaciar(resumen, fichas([[G.esSimple(g), G.esSimple(g) ? (g.dirigido ? 'Digrafo simple' : 'Grafo simple') : 'Multígrafo'], [G.conexo(g), G.conexo(g) ? 'Conexo' : `No conexo (${G.componentes(g).length} partes)`],
      !g.dirigido && [G.esCompleto(g), G.esCompleto(g) ? `Completo K${g.V.length}` : 'No completo'], !g.dirigido && [reg !== null, reg !== null ? `${reg}-regular` : 'No regular'],
      !g.dirigido && [Boolean(bi), bi ? 'Bipartito' : 'No bipartito'], !g.dirigido && [G.esArbol(g), G.esArbol(g) ? 'Árbol' : 'No es árbol'],
      g.dirigido && [rz.ok, rz.ok ? `Árbol con raíz ${rz.raiz}` : rz.arbolDirigido ? 'Árbol dirigido sin raíz' : 'No es árbol dirigido']]));
    const spec = { V: g.V, A: g.A.map((a) => [a.u, a.v, a.id]), dirigido: g.dirigido };
    const w = { grados: () => (g.dirigido ? digrafoVisor(spec) : grafoDefinicion(spec)), caminos: () => caminoTrazador(spec), matrices: () => matricesGrafo(spec), euler: () => eulerVisor(spec), hamilton: () => hamiltonVisor(spec) }[st.vista];
    vaciar(zona, w());
  }
  armarTodo();
  return h('div', { class: 'w w-gr w-lab-grafos' },
    lista ? ejemplos(lista, ([v, a, d = false]) => { st.V = v; st.A = a; st.dirigido = d; cV.poner(v); cA.poner(a); tipo.elegir(d); cA.querySelector('span').textContent = d ? 'Aristas (u>v)' : 'Aristas (u-v)'; armarTodo(); }) : null,
    h('div', { class: 'gr-lab-campos' }, cV, cA, h('div', { class: 'campo' }, h('span', {}, 'Tipo'), tipo)),
    resumen, h('div', { class: 'w-controles' }, vistas), zona, linea);
}

// ——— Subgrafos: suprimir vértices (con sus aristas) o aristas ———
export function subgrafoVisor({ V, A, pos = null, ancho = 380, alto = 280 } = {}) {
  const g = armar({ V, A });
  const fv = new Set(); const fa = new Set();
  const alternar = (c, x) => { if (c.has(x)) c.delete(x); else c.add(x); pintar(); };
  const lz = dibujar(g, { ancho, alto, pos, etiquetas: true, alTocarVertice: (v) => alternar(fv, v), alTocarArista: (a) => alternar(fa, a) });
  const panel = h('div', { class: 'gr-panel' });
  const linea = estado('gr-estado');
  function pintar() {
    const sub = G.sin(g, { vertices: [...fv], aristas: [...fa] });
    const quedan = new Set(sub.A.map((a) => a.id));
    lz.limpiar(); lz.marcarV([...fv], 'fuera');
    g.A.forEach((a) => { if (!quedan.has(a.id)) lz.marcarA([a.id], fa.has(a.id) && sub.V.includes(a.u) && sub.V.includes(a.v) ? 'fuera' : 'oculta'); });
    const lista = (c) => (c.size === 1 ? nom([...c][0]) : llaves([...c]));
    const nombre = !fv.size && !fa.size ? 'G' : fv.size && fa.size ? `\left(\widetilde{G}_{${lista(fv)}}\right)_{${lista(fa)}}` : `\widetilde{G}_{${lista(fv.size ? fv : fa)}}`;
    vaciar(panel, h('p', { class: 'gr-suma' }, m(nombre)),
      h('p', { class: 'gr-suma' }, m(`V_1 = ${llaves(sub.V)}`)), h('p', { class: 'gr-suma' }, m(`A_1 = ${llaves(sub.A.map((a) => a.id))}`)),
      fichas([[true, 'V₁ ⊆ V y A₁ ⊆ A: es un subgrafo'], [G.conexo(sub), G.conexo(sub) ? 'Conexo' : `No conexo (${G.componentes(sub).length} partes)`]]));
    vaciar(linea, fv.size ? `Al suprimir ${fv.size === 1 ? 'un vértice' : 'vértices'} se van también todas las aristas que inciden en ${fv.size === 1 ? 'él' : 'ellos'}. ` : '',
      fa.size ? 'Al suprimir una arista, sus extremos se quedan. ' : '', !fv.size && !fa.size ? 'Tocá vértices o aristas para suprimirlos (otra vez, para devolverlos). Todo grafo es subgrafo de sí mismo.' : '');
  }
  pintar();
  return h('div', { class: 'w w-gr' }, h('div', { class: 'gr-cuerpo' }, lz.svg, panel), linea);
}

// Un árbol binario dibujado, quieto (para enunciados de ejercicios).
export const arbolBinarioFijo = (t, op = {}) => h('div', { class: 'gr-dibujo' }, dibujarBinario(t, { alto: 70 + T.alturaAB(t) * 50, ...op }).lz.svg);
