// Gráficos de la unidad 4: relaciones (matriz, digrafo, pares), funciones, matrices booleanas, composición y diagrama de Hasse.

import { h, vaciar } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { estado, ejemplos, segmentado, pasoAPaso } from './comunes.js';
import { crearLienzo, enCirculo, porNiveles } from './lienzo.js';
import { O, Y, producto, domina, leer, paresDe, dominio, imagen, relativo, esFuncion, propiedades, clases, puentes, etapasHasse, niveles, extremos, noComparables, hasse } from '../relaciones/relaciones.js';

const llaves = (lista) => (lista.length ? `\\{${lista.join(', ')}\\}` : '\\varnothing');
const PROPS = [['reflexiva', 'Reflexiva'], ['simetrica', 'Simétrica'], ['antisimetrica', 'Antisimétrica'], ['transitiva', 'Transitiva']];

// Una matriz booleana como tabla; con alTocar, cada casillero es un botón que cambia entre 0 y 1.
export function matrizTabla(M, { filas = null, columnas = null, alTocar = null, nombre = null } = {}) {
  const celdas = M.map((f, i) => f.map((x, j) => h(alTocar ? 'button' : 'span', { class: `mb-celda v${x}`, type: alTocar ? 'button' : null,
    'aria-label': alTocar ? `(${filas?.[i] ?? i + 1}, ${columnas?.[j] ?? j + 1}): ${x}` : null, onclick: alTocar ? () => alTocar(i, j) : null }, String(x))));
  const tabla = h('table', { class: 'mb-tabla' }, columnas ? h('thead', {}, h('tr', {}, h('th', {}, nombre ? m(nombre) : ''), columnas.map((c) => h('th', { scope: 'col' }, c)))) : null,
    h('tbody', {}, M.map((_, i) => h('tr', {}, filas ? h('th', { scope: 'row' }, filas[i]) : null, celdas[i].map((c) => h('td', {}, c))))));
  return { tabla, celdas };
}

// ——— Una relación en un conjunto: matriz, digrafo, pares, propiedades y clasificación ———
// ver: lista de paneles a mostrar ('pares', 'propiedades', 'tipo').
export function relacionEditor({ elementos = ['1', '2', '3', '4'], matriz = '1100/1100/0011/0011', editable = true, ver = ['pares', 'propiedades', 'tipo'], lista = null, foco = null } = {}) {
  let E = [...elementos]; let M = leer(matriz); let enFoco = foco;
  const zonaM = h('div', { class: 'rel-matriz' });
  const zonaG = h('div', { class: 'rel-grafo' });
  const datos = h('div', { class: 'rel-datos' });
  const fichas = h('div', { class: 'op-props', role: 'group', 'aria-label': 'Propiedades' });
  const linea = estado('rel-estado');
  const tipo = h('div', { class: 'rel-tipo' });
  let lienzo = null; let posiciones = null;

  function pintar(conservar = true) {
    const n = E.length;
    const pares = paresDe(M);
    const d = matrizTabla(M, { filas: E, columnas: E, nombre: 'M_R', alTocar: editable ? (i, j) => { M[i][j] ^= 1; pintar(); } : null });
    vaciar(zonaM, d.tabla);
    const previas = conservar && lienzo ? lienzo.posiciones() : null;
    lienzo = crearLienzo({ ancho: 340, alto: 280, dirigido: true, rotulo: `Digrafo de la relación, con ${pares.length} flechas` });
    const base = enCirculo(E.map((_, i) => i), { cx: 170, cy: 140, r: n <= 3 ? 82 : 98 });
    posiciones = base.map((v, i) => ({ ...v, etiqueta: E[i], ...(previas?.[v.id] ? { x: previas[v.id][0], y: previas[v.id][1] } : {}) }));
    lienzo.poner(posiciones, pares.map(([i, j]) => ({ id: `${i}-${j}`, u: String(i), v: String(j) })));
    vaciar(zonaG, lienzo.svg);
    const p = propiedades(M);
    const par = (i, j) => `(${E[i]}, ${E[j]})`;
    if (ver.includes('pares')) vaciar(datos, h('p', {}, m(`R = ${pares.length ? `\\{${pares.map(([i, j]) => `(${E[i]},${E[j]})`).join(',\\, ')}\\}` : '\\varnothing'}`)),
      h('p', { class: 'rel-dom' }, m(`\\text{Dom}\\,R = ${llaves(dominio(M).map((i) => E[i]))}`), m(`\\text{Im}\\,R = ${llaves(imagen(M).map((i) => E[i]))}`)));
    if (ver.includes('propiedades')) {
      vaciar(fichas, PROPS.map(([k, nombre]) => h('button', { type: 'button', class: `op-prop ${p[k].ok ? 'si' : 'no'}`, 'aria-pressed': String(enFoco === k), onclick: () => { enFoco = enFoco === k ? null : k; pintar(); } },
        h('span', { class: 'op-prop-marca', 'aria-hidden': 'true' }, p[k].ok ? '✓' : '✗'), nombre)));
      const marcarCelda = (i, j, clase) => d.celdas[i][j].classList.add(clase);
      const explica = {
        reflexiva: () => { E.forEach((_, i) => marcarCelda(i, i, 'mb-foco'));
          if (p.reflexiva.ok) { lienzo.marcarA(E.map((_, i) => `${i}-${i}`), 'camino'); return ['Todos los vértices tienen lazo y la diagonal de la matriz es toda 1: es ', h('strong', {}, 'reflexiva'), '.']; }
          const x = p.reflexiva.falta; lienzo.marcarV([x], 'mal'); marcarCelda(x, x, 'mb-mal'); return [`${par(x, x)} no está en la relación (a ${E[x]} le falta el lazo): `, h('strong', {}, 'no es reflexiva'), '.']; },
        simetrica: () => { if (p.simetrica.ok) return ['Cada flecha tiene su vuelta y la matriz es simétrica respecto de la diagonal: es ', h('strong', {}, 'simétrica'), '.'];
          const [i, j] = p.simetrica.contra; lienzo.marcarA([`${i}-${j}`], 'mal'); marcarCelda(i, j, 'mb-mal'); marcarCelda(j, i, 'mb-mal'); return [`${par(i, j)} está, pero ${par(j, i)} no: `, h('strong', {}, 'no es simétrica'), '.']; },
        antisimetrica: () => { if (p.antisimetrica.ok) return ['No hay dos elementos distintos unidos por flechas en los dos sentidos: es ', h('strong', {}, 'antisimétrica'), '. (Los lazos no molestan.)'];
          const [i, j] = p.antisimetrica.contra; lienzo.marcarA([`${i}-${j}`, `${j}-${i}`], 'mal'); marcarCelda(i, j, 'mb-mal'); marcarCelda(j, i, 'mb-mal'); return [`${par(i, j)} y ${par(j, i)} están las dos, y ${E[i]} ≠ ${E[j]}: `, h('strong', {}, 'no es antisimétrica'), '.']; },
        transitiva: () => { if (p.transitiva.ok) return ['Cada vez que se puede ir de x a z en dos pasos, también está la flecha directa: es ', h('strong', {}, 'transitiva'), '. Con matrices: ', m('M_R \\geq M_{R^2}'), '.'];
          const [i, j, k] = p.transitiva.contra; lienzo.marcarA([`${i}-${j}`, `${j}-${k}`], 'camino'); lienzo.marcarV([i, k], 'mal'); marcarCelda(i, k, 'mb-mal'); return [`${par(i, j)} y ${par(j, k)} están, pero falta ${par(i, k)}: `, h('strong', {}, 'no es transitiva'), '.']; },
      };
      vaciar(linea, enFoco ? explica[enFoco]() : ['Tocá una propiedad para ver la evidencia en el digrafo y en la matriz.', editable ? ' Tocá un casillero de la matriz para agregar o sacar un par.' : '']);
    }
    if (ver.includes('tipo')) {
      const eq = p.reflexiva.ok && p.simetrica.ok && p.transitiva.ok; const ord = p.reflexiva.ok && p.antisimetrica.ok && p.transitiva.ok;
      const partes = [];
      if (eq) { const cl = clases(M); if (!enFoco) cl.forEach((c, k) => lienzo.marcarV(c, `clase-${k % 6}`));
        partes.push(h('p', { class: 'tv-veredicto' }, h('span', { class: 'sello sello-taut' }, 'equivalencia'), 'Es reflexiva, simétrica y transitiva. Clases: ', m(cl.map((c) => `[${E[c[0]]}] = ${llaves(c.map((i) => E[i]))}`).join(',\\quad ')), '. Conjunto cociente: ', m(`A/R = \\{${cl.map((c) => llaves(c.map((i) => E[i]))).join(', ')}\\}`), '.')); }
      if (ord) { const nc = noComparables(M); const ex = extremos(M);
        partes.push(h('p', { class: 'tv-veredicto' }, h('span', { class: 'sello sello-taut' }, 'orden amplio'), 'Es reflexiva, antisimétrica y transitiva. ',
          nc.length ? `Es un orden parcial: ${nc.slice(0, 3).map(([i, j]) => `${E[i]} y ${E[j]}`).join('; ')}${nc.length > 3 ? '…' : ''} no son comparables. ` : 'Es un orden total: todos los elementos son comparables. ',
          `Máximo: ${ex.maximo === null ? 'no tiene' : E[ex.maximo]}. Mínimo: ${ex.minimo === null ? 'no tiene' : E[ex.minimo]}.`)); }
      if (!eq && !ord) partes.push(h('p', { class: 'tv-veredicto' }, h('span', { class: 'sello sello-cont' }, 'ni equivalencia ni orden'), `Le falta ser ${[!p.reflexiva.ok && 'reflexiva', !p.transitiva.ok && 'transitiva', !p.simetrica.ok && !p.antisimetrica.ok && 'simétrica o antisimétrica'].filter(Boolean).join(' y ') || 'simétrica o antisimétrica'}.`));
      vaciar(tipo, partes);
    }
  }
  pintar(false);
  return h('div', { class: 'w w-rel' }, lista ? ejemplos(lista.map((x) => [x[0], x]), ([, els, mat]) => { E = [...els]; M = leer(mat); enFoco = null; lienzo = null; pintar(false); }) : null,
    h('div', { class: 'rel-cuerpo' }, zonaM, zonaG), ver.includes('pares') ? datos : null, ver.includes('propiedades') ? h('div', {}, fichas) : null, ver.includes('propiedades') ? linea : null, ver.includes('tipo') ? tipo : null);
}

// ——— Una relación de A en B: flechas entre dos columnas, y si es función ———
export function relacionAB({ A = ['1', '3', '5'], B = ['a', 'b', 'c', 'd'], pares = [[0, 0], [1, 0], [2, 0]], lista = null } = {}) {
  let M = A.map((_, i) => B.map((__, j) => (pares.some(([x, y]) => x === i && y === j) ? 1 : 0)));
  const zona = h('div', { class: 'ab-zona' });
  const info = h('div', { class: 'ab-info' });
  function pintar() {
    const W = 300; const H = Math.max(A.length, B.length) * 46 + 30;
    const ya = (i) => 30 + (i + 0.5) * ((H - 30) / A.length); const yb = (j) => 30 + (j + 0.5) * ((H - 30) / B.length);
    const lienzo = crearLienzo({ ancho: W, alto: H, dirigido: true, arrastrable: false, rotulo: 'Relación de A en B' });
    lienzo.poner([...A.map((a, i) => ({ id: `a${i}`, x: 70, y: ya(i), etiqueta: a })), ...B.map((b, j) => ({ id: `b${j}`, x: W - 70, y: yb(j), etiqueta: b }))],
      paresDe(M).map(([i, j]) => ({ id: `${i}-${j}`, u: `a${i}`, v: `b${j}` })));
    const f = esFuncion(M);
    if (!f.ok) lienzo.marcarV([`a${f.elemento}`], 'mal');
    const d = matrizTabla(M, { filas: A, columnas: B, alTocar: (i, j) => { M[i][j] ^= 1; pintar(); } });
    vaciar(zona, lienzo.svg, d.tabla);
    vaciar(info, h('p', { class: 'rel-dom' }, m(`\\text{Dom}\\,R = ${llaves(dominio(M).map((i) => A[i]))}`), m(`\\text{Im}\\,R = ${llaves(imagen(M).map((j) => B[j]))}`)),
      h('p', { class: 'rel-dom' }, A.map((a, i) => m(`R(${a}) = ${llaves(relativo(M, i).map((j) => B[j]))}`))),
      h('p', { class: 'tv-veredicto' }, h('span', { class: `sello ${f.ok ? 'sello-taut' : 'sello-cont'}` }, f.ok ? 'es función' : 'no es función'),
        f.ok ? 'Cada elemento de A tiene exactamente una imagen.' : f.motivo === 'existencia' ? `${A[f.elemento]} no tiene imagen: falla la condición de existencia (Dom R ≠ A).` : `${A[f.elemento]} tiene ${f.imagenes.length} imágenes (${f.imagenes.map((j) => B[j]).join(' y ')}): falla la condición de unicidad.`));
  }
  pintar();
  return h('div', { class: 'w w-ab' }, lista ? ejemplos(lista.map((x) => [x[0], x[1]]), (ps) => { M = A.map((_, i) => B.map((__, j) => (ps.some(([x, y]) => x === i && y === j) ? 1 : 0))); pintar(); }) : null, zona, info);
}

// ——— Operaciones con matrices booleanas ———
export function matricesBool({ A = '10/01/10', B = '110/011', op = 'producto' } = {}) {
  const MA = leer(A); const MB = leer(B);
  const mismas = MA.length === MB.length && MA[0].length === MB[0].length;
  let actual = mismas ? op : 'producto';
  const zona = h('div', { class: 'mb-zona' });
  const linea = estado('mb-estado');
  function pintar() {
    const C = actual === 'o' ? O(MA, MB) : actual === 'y' ? Y(MA, MB) : producto(MA, MB);
    const a = matrizTabla(MA); const b = matrizTabla(MB);
    const signo = { o: '\\lor', y: '\\land', producto: '\\odot' }[actual];
    const c = matrizTabla(C, { alTocar: (i, j) => mostrar(i, j) });
    function mostrar(i, j) {
      [a, b, c].forEach((t) => t.tabla.querySelectorAll('.mb-foco, .mb-puente').forEach((x) => x.classList.remove('mb-foco', 'mb-puente')));
      c.celdas[i][j].classList.add('mb-foco');
      if (actual === 'producto') {
        MA[i].forEach((_, k) => { a.celdas[i][k].classList.add('mb-foco'); b.celdas[k][j].classList.add('mb-foco'); });
        const ps = puentes(MA, MB, i, j);
        ps.forEach((k) => { a.celdas[i][k].classList.add('mb-puente'); b.celdas[k][j].classList.add('mb-puente'); });
        vaciar(linea, m(`c_{${i + 1}${j + 1}} = ${MA[i].map((x, k) => `(${x} \\land ${MB[k][j]})`).join(' \\lor ')} = ${C[i][j]}`), ps.length ? `. Da 1 porque en la posición ${ps.map((k) => k + 1).join(' y ')} coinciden un 1 de la fila con un 1 de la columna.` : '. Da 0: en ninguna posición coinciden dos unos.');
      } else { a.celdas[i][j].classList.add('mb-foco'); b.celdas[i][j].classList.add('mb-foco'); vaciar(linea, m(`c_{${i + 1}${j + 1}} = ${MA[i][j]} ${signo} ${MB[i][j]} = ${C[i][j]}`), '. Se opera casillero por casillero, cada uno con el de su misma posición.'); }
    }
    vaciar(zona, h('span', { class: 'mb-nombre' }, m('A')), a.tabla, h('span', { class: 'mb-signo' }, m(signo)), h('span', { class: 'mb-nombre' }, m('B')), b.tabla, h('span', { class: 'mb-signo' }, m('=')), c.tabla);
    vaciar(linea, 'Tocá un casillero del resultado para ver cómo se calcula.', mismas ? ` Además, A ${domina(MA, MB) ? 'domina' : 'no domina'} a B, y B ${domina(MB, MA) ? 'domina' : 'no domina'} a A.` : '');
  }
  pintar();
  return h('div', { class: 'w w-mb' }, mismas ? h('div', { class: 'w-controles' }, segmentado([['o', 'A ∨ B'], ['y', 'A ∧ B'], ['producto', 'A ⊙ B']], actual, (v) => { actual = v; pintar(); }, { etiqueta: 'Operación' })) : null, zona, linea);
}

// ——— Composición: de x a z por R₁ y de z a y por R₂ ———
export function composicion({ elementos = ['1', '2', '3', '4', '5'], R1 = '01100/00010/00001/00010/10000', R2 = '00010/00000/00001/10100/01000' } = {}) {
  const E = elementos; const M1 = leer(R1); const M2 = leer(R2);
  let orden = '21';
  const zona = h('div', { class: 'comp-zona' });
  const linea = estado('comp-estado');
  const dibujo = (M, titulo, clase) => {
    const lz = crearLienzo({ ancho: 250, alto: 220, dirigido: true, rotulo: titulo });
    lz.poner(enCirculo(E.map((_, i) => i), { cx: 125, cy: 110, r: 78 }).map((v, i) => ({ ...v, etiqueta: E[i] })), paresDe(M).map(([i, j]) => ({ id: `${i}-${j}`, u: String(i), v: String(j) })));
    return { lz, el: h('figure', { class: `comp-fig ${clase}` }, lz.svg, h('figcaption', {}, m(titulo))) };
  };
  function pintar() {
    const [P, S, np, ns] = orden === '21' ? [M1, M2, 'R_1', 'R_2'] : [M2, M1, 'R_2', 'R_1'];
    const C = producto(P, S);
    const a = dibujo(P, np, 'uno'); const b = dibujo(S, ns, 'dos'); const c = dibujo(C, `${ns} \\circ ${np}`, 'tres');
    const pares = paresDe(C);
    const botones = pares.map(([i, j]) => h('button', { type: 'button', class: 'comp-par', onclick: () => {
      [a, b, c].forEach((x) => x.lz.limpiar());
      const k = puentes(P, S, i, j)[0];
      a.lz.marcarA([`${i}-${k}`], 'camino'); b.lz.marcarA([`${k}-${j}`], 'camino'); c.lz.marcarA([`${i}-${j}`], 'camino');
      botones.forEach((x) => x.setAttribute('aria-pressed', 'false')); botones[pares.findIndex(([x, y]) => x === i && y === j)].setAttribute('aria-pressed', 'true');
      vaciar(linea, m(`(${E[i]}, ${E[j]}) \\in ${ns} \\circ ${np}`), ' porque ', m(`(${E[i]}, ${E[k]}) \\in ${np}`), ' y ', m(`(${E[k]}, ${E[j]}) \\in ${ns}`), `: se va de ${E[i]} a ${E[k]} con la primera y de ${E[k]} a ${E[j]} con la segunda.`);
    } }, `(${E[i]}, ${E[j]})`));
    vaciar(zona, h('div', { class: 'comp-figs' }, a.el, b.el, c.el), h('p', { class: 'comp-pares' }, m(`${ns} \\circ ${np} =`), botones));
    vaciar(linea, 'Tocá un par del resultado para ver por dónde pasa. Con matrices: ', m(`M_{${ns} \\circ ${np}} = M_{${np}} \\odot M_{${ns}}`), '.');
  }
  pintar();
  return h('div', { class: 'w w-comp' }, h('div', { class: 'w-controles' }, segmentado([['21', 'R₂ ∘ R₁'], ['12', 'R₁ ∘ R₂']], orden, (v) => { orden = v; pintar(); }, { etiqueta: 'Qué componer' })), zona, linea);
}

// ——— Del digrafo al diagrama de Hasse, en tres pasos ———
export function hasseAnimado({ elementos = ['a', 'b', 'c', 'd'], matriz = '1111/0101/0111/0001', lista = null } = {}) {
  let E = [...elementos]; let M = leer(matriz);
  const zona = h('div', { class: 'hs-zona' });
  const linea = estado('hs-estado');
  const final = h('p', { class: 'tv-veredicto' });
  let controles = h('div');
  function armar() {
    const et = etapasHasse(M); const nv = niveles(M); const n = E.length;
    const lz = crearLienzo({ ancho: 340, alto: 300, dirigido: true, rotulo: 'Del digrafo al diagrama de Hasse' });
    const circulo = enCirculo(E.map((_, i) => i), { cx: 170, cy: 150, r: 105 });
    lz.poner(circulo.map((v, i) => ({ ...v, etiqueta: E[i] })), et.todos.map(([i, j]) => ({ id: `${i}-${j}`, u: String(i), v: String(j) })));
    const filas = Array.from({ length: Math.max(...nv) + 1 }, (_, k) => [...Array(n).keys()].filter((i) => nv[i] === k));
    const arriba = Object.fromEntries(porNiveles(filas, { ancho: 340, alto: 300, margen: 40, arriba: false }).map((v) => [v.id, [v.x, v.y]]));
    const enCirc = Object.fromEntries(circulo.map((v) => [v.id, [v.x, v.y]]));
    const ids = (pares) => pares.map(([i, j]) => `${i}-${j}`);
    const TEXTO = [
      'El digrafo completo de la relación de orden: tiene lazos en todos los vértices y muchas flechas.',
      `Paso 1: se quitan los ${et.lazos.length} lazos. En un orden amplio siempre están, así que no hace falta dibujarlos.`,
      `Paso 2: se quitan las ${et.transitivos.length} flechas que salen por transitividad (si a ≤ b y b ≤ c, la de a a c se sobreentiende).`,
      'Paso 3: se acomoda todo para que las flechas apunten hacia arriba y se borran las puntas. Lo que queda es el diagrama de Hasse.',
    ];
    let previo = 0;
    const nuevo = pasoAPaso(4, (i) => {
      lz.limpiar();
      if (i >= 1) lz.marcarA(ids(et.lazos), 'oculta');
      if (i >= 2) lz.marcarA(ids(et.transitivos), 'oculta');
      if (i === 1) lz.marcarA(ids(et.transitivos), 'tenue');
      lz.svg.classList.toggle('sin-puntas', i === 3);
      if ((i === 3) !== (previo === 3)) lz.animarA(i === 3 ? arriba : enCirc, 650);
      previo = i;
      linea.textContent = TEXTO[i];
      if (i === 3) { const ex = extremos(M); const nc = noComparables(M);
        vaciar(final, h('span', { class: 'sello sello-neutro' }, nc.length ? 'orden parcial' : 'orden total'), `Máximo: ${ex.maximo === null ? 'no tiene' : E[ex.maximo]}. Mínimo: ${ex.minimo === null ? 'no tiene' : E[ex.minimo]}. `,
          nc.length ? `No comparables: ${nc.map(([a, b]) => `${E[a]} y ${E[b]}`).join('; ')}.` : 'Todos los elementos son comparables: el diagrama es una cadena.'); } else final.replaceChildren();
    }, { ms: 2200 });
    controles.replaceWith(nuevo); controles = nuevo;
    vaciar(zona, lz.svg);
  }
  const el = h('div', { class: 'w w-hs' }, lista ? ejemplos(lista.map((x) => [x[0], x]), ([, els, mat]) => { E = [...els]; M = leer(mat); armar(); }) : null, zona, controles, linea, final);
  armar();
  return el;
}

// Un diagrama de Hasse ya armado, a partir de los pares «está justo debajo de» (para ejercicios).
export function hasseFijo({ elementos, cubre, alto = 260 }) {
  const n = elementos.length;
  const nv = Array(n).fill(0);
  for (let v = 0; v < n; v += 1) cubre.forEach(([i, j]) => { if (nv[j] < nv[i] + 1) nv[j] = nv[i] + 1; });
  const filas = Array.from({ length: Math.max(...nv) + 1 }, (_, k) => [...Array(n).keys()].filter((i) => nv[i] === k));
  const lz = crearLienzo({ ancho: 300, alto, dirigido: false, arrastrable: false, rotulo: 'Diagrama de Hasse' });
  lz.poner(porNiveles(filas, { ancho: 300, alto, margen: 34, arriba: false }).map((v) => ({ ...v, etiqueta: elementos[Number(v.id)] })), cubre.map(([i, j]) => ({ id: `${i}-${j}`, u: String(i), v: String(j) })));
  return h('div', { class: 'hs-fijo' }, lz.svg);
}
export { hasse };
