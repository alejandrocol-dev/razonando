// Gráficos de la unidad 3: la tabla de una operación y sus propiedades, operaciones por fórmula, anillos y cuerpos, y los divisores de n.

import { h, s, texto, vaciar } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { estado, ejemplos, contador, campo } from './comunes.js';
import { analizar, anillo, operar, divisores, mcd, mcm, factorizar, esBooleD, complementoD, hasseD, desdeTexto } from '../algebra/estructuras.js';

const PROPS = [['cerrada', 'Cerrada'], ['asociativa', 'Asociativa'], ['neutro', 'Neutro'], ['inversos', 'Inversos'], ['conmutativa', 'Conmutativa']];

// Dibuja la tabla de una operación. Devuelve la tabla y sus celdas, para poder resaltarlas.
function dibujarTabla(op, simbolo, alTocar) {
  const E = op.elementos;
  const cab = E.map((x) => h('th', { scope: 'col' }, x));
  const lat = E.map((x) => h('th', { scope: 'row' }, x));
  const celdas = E.map((_, i) => E.map((__, j) => h(alTocar ? 'button' : 'span', { class: 'op-celda', type: alTocar ? 'button' : null, 'aria-label': alTocar ? `${E[i]} ${simbolo} ${E[j]}: ${op.tabla[i][j] ?? 'vacío'}. Tocá para cambiar.` : null,
    onclick: alTocar ? () => alTocar(i, j) : null }, op.tabla[i][j] ?? '')));
  const tabla = h('table', { class: 'op-tabla' }, h('thead', {}, h('tr', {}, h('th', { class: 'op-signo' }, simbolo), cab)),
    h('tbody', {}, E.map((_, i) => h('tr', {}, lat[i], celdas[i].map((c) => h('td', {}, c))))));
  return { tabla, celdas, cab, lat };
}

// ——— La tabla de una operación: qué propiedades cumple y qué estructura es ———
// editable: las celdas se cambian tocándolas. lista: ejemplos [nombre, 'abc', 'a b c / b c a / c a b'].
export function tablaOperacion({ elementos = ['a', 'b', 'c'], tabla = 'a b c / b c a / c a b', simbolo = '∗', editable = false, lista = null, foco = null } = {}) {
  let op = desdeTexto([...elementos], tabla);
  let enFoco = foco;
  const zona = h('div', { class: 'op-zona' });
  const fichas = h('div', { class: 'op-props', role: 'group', 'aria-label': 'Propiedades' });
  const linea = estado('op-estado');
  const escalera = h('ol', { class: 'op-escalera', 'aria-label': 'Estructura' });

  function pintar() {
    const a = analizar(op);
    const E = op.elementos;
    const d = dibujarTabla(op, simbolo, editable ? (i, j) => { op.tabla[i][j] = E[(E.indexOf(op.tabla[i][j]) + 1) % E.length]; pintar(); } : null);
    vaciar(zona, d.tabla);
    const ok = { cerrada: a.cerrada, asociativa: a.asociativa, neutro: a.neutro !== null, inversos: a.neutro !== null && a.sinInverso.length === 0, conmutativa: a.conmutativa };
    vaciar(fichas, PROPS.map(([k, nombre]) => h('button', { type: 'button', class: `op-prop ${ok[k] ? 'si' : 'no'}`, 'aria-pressed': String(enFoco === k), onclick: () => { enFoco = enFoco === k ? null : k; pintar(); } },
      h('span', { class: 'op-prop-marca', 'aria-hidden': 'true' }, ok[k] ? '✓' : '✗'), nombre)));
    const marcar = (i, j, clase) => d.celdas[i][j].classList.add(clase);
    const ix = (x) => E.indexOf(x);
    const explica = {
      cerrada: () => { a.fuera.forEach(([x, y]) => marcar(ix(x), ix(y), 'op-mal'));
        return a.cerrada ? ['Todos los resultados de la tabla son elementos del conjunto: la operación es ', h('strong', {}, 'cerrada'), ' (ley de composición interna).']
          : [`${a.fuera[0][0]} ${simbolo} ${a.fuera[0][1]} = ${a.fuera[0][2]}, que no pertenece al conjunto: la operación `, h('strong', {}, 'no es cerrada'), '.']; },
      conmutativa: () => { E.forEach((_, i) => marcar(i, i, 'op-diag'));
        if (a.noConmuta) { const [x, y] = a.noConmuta; marcar(ix(x), ix(y), 'op-mal'); marcar(ix(y), ix(x), 'op-mal'); return [`${x} ${simbolo} ${y} = ${operar(op, x, y)} pero ${y} ${simbolo} ${x} = ${operar(op, y, x)}: `, h('strong', {}, 'no es conmutativa'), '. La tabla no es simétrica respecto de la diagonal.']; }
        return ['La tabla es simétrica respecto de la diagonal (cada celda es igual a su espejo): es ', h('strong', {}, 'conmutativa'), '.']; },
      asociativa: () => { if (!a.cerrada) return ['No es cerrada, así que no tiene sentido revisar la asociatividad.'];
        if (a.noAsocia) { const [x, y, z] = a.noAsocia.terna; return [`Falla con la terna (${x}, ${y}, ${z}): (${x} ${simbolo} ${y}) ${simbolo} ${z} = ${a.noAsocia.izq}, pero ${x} ${simbolo} (${y} ${simbolo} ${z}) = ${a.noAsocia.der}. `, h('strong', {}, 'No es asociativa'), '.']; }
        return [`Se revisaron las ${E.length ** 3} ternas posibles y en todas (x ${simbolo} y) ${simbolo} z = x ${simbolo} (y ${simbolo} z): es `, h('strong', {}, 'asociativa'), '.']; },
      neutro: () => { if (a.neutro === null) return ['Ningún elemento reproduce a la vez los encabezados en su fila y en su columna: ', h('strong', {}, 'no hay neutro'), a.neutroIzq.length || a.neutroDer.length ? ` (${a.neutroIzq[0] ?? a.neutroDer[0]} funciona de un solo lado, y no alcanza).` : '.'];
        const e = ix(a.neutro); E.forEach((_, k) => { marcar(e, k, 'op-foco'); marcar(k, e, 'op-foco'); }); d.cab[e].classList.add('op-foco'); d.lat[e].classList.add('op-foco');
        return ['La fila y la columna de ', h('strong', {}, a.neutro), ' repiten los encabezados: operar con él no cambia nada. Es el ', h('strong', {}, 'neutro'), '.']; },
      inversos: () => { if (a.neutro === null) return ['Sin neutro no se puede hablar de inversos.'];
        E.forEach((x, i) => E.forEach((y, j) => { if (op.tabla[i][j] === a.neutro) marcar(i, j, 'op-foco'); }));
        const pares = E.map((x) => `${x}′ = ${a.inversos[x] ?? 'no tiene'}`).join(', ');
        return [`Cada vez que aparece el neutro (${a.neutro}) en la tabla, la fila y la columna señalan dos inversos: ${pares}. `, a.sinInverso.length ? h('strong', {}, `Sin inverso: ${a.sinInverso.join(', ')}.`) : h('strong', {}, 'Todos tienen inverso.')]; },
    };
    vaciar(linea, enFoco ? explica[enFoco]() : ['Tocá una propiedad para ver en la tabla por qué se cumple o no.', editable ? ' Tocá una celda para cambiar su valor.' : '']);
    const nivel = a.esGrupo ? 3 : a.asociativa ? 2 : a.cerrada ? 1 : 0;
    vaciar(escalera, [['Monoide', 'cerrada'], ['Semigrupo', '+ asociativa'], ['Grupo', '+ neutro e inversos']].map(([nombre, pide], i) => h('li', { class: i < nivel ? 'si' : '' }, h('strong', {}, nombre), h('small', {}, pide))),
      h('li', { class: `op-extra ${a.abeliano && nivel ? 'si' : ''}` }, h('strong', {}, nivel === 3 ? 'Abeliano' : 'Conmutativo'), h('small', {}, '+ conmutativa')),
      nivel === 2 && a.neutro !== null ? h('li', { class: 'op-extra si' }, h('strong', {}, 'Con unidad'), h('small', {}, 'tiene neutro')) : null);
  }
  pintar();
  const el = h('div', { class: 'w w-op' }, lista ? ejemplos(lista.map((x) => [x[0], x]), ([, els, t]) => { op = desdeTexto([...els], t); enFoco = null; pintar(); }) : null,
    h('div', { class: 'op-cuerpo' }, zona, h('div', { class: 'op-lado' }, fichas, escalera)), linea);
  return el;
}

// Una tabla con casillas en blanco para completar (ejercicio). pista: celdas dadas, como 'a b c / b · · / c · ·'.
export function tablaParaCompletar({ elementos, tabla, simbolo = '∗', condicion = () => true, resolver }) {
  const op = desdeTexto([...elementos], tabla);
  const E = op.elementos;
  const fija = op.tabla.map((f) => f.map((x) => E.includes(x)));
  op.tabla = op.tabla.map((f) => f.map((x) => (E.includes(x) ? x : null)));
  const zona = h('div', { class: 'op-zona' });
  const pintar = () => {
    const d = dibujarTabla(op, simbolo, (i, j) => { if (fija[i][j]) return; const k = op.tabla[i][j] === null ? 0 : E.indexOf(op.tabla[i][j]) + 1; op.tabla[i][j] = k >= E.length ? null : E[k]; pintar(); });
    fija.forEach((f, i) => f.forEach((x, j) => { if (x) { d.celdas[i][j].classList.add('op-fija'); d.celdas[i][j].disabled = true; } else if (op.tabla[i][j] === null) d.celdas[i][j].classList.add('op-vacia'); }));
    vaciar(zona, d.tabla);
  };
  pintar();
  return h('div', { class: 'w-op completar' }, zona, h('button', { type: 'button', class: 'boton chico', onclick: () => {
    if (op.tabla.flat().includes(null)) { resolver(false, 'Quedan casillas vacías: tocalas hasta que aparezca el elemento que querés.'); return; }
    const a = analizar(op);
    resolver(a.esGrupo && condicion(a, op), !a.esGrupo ? (!a.asociativa ? 'Así no es asociativa. Una ayuda: en la tabla de un grupo, ningún elemento se repite en una fila ni en una columna.' : a.neutro === null ? 'Así no hay neutro.' : `Sin inverso: ${a.sinInverso.join(', ')}.`) : 'Es un grupo, pero no cumple lo que pide el enunciado.');
  } }, 'Comprobar'));
}

// ——— Una operación definida por una fórmula en ℤ: a ∗ b = a + b + k ———
export function operacionFormula({ k = 2 } = {}) {
  let K = k;
  const zona = h('div', { class: 'of-zona' });
  const signo = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  function pintar() {
    const e = -K;
    vaciar(zona,
      m(`a \\ast b = a + b ${signo(K)}`, { bloque: true }),
      h('dl', { class: 'of-lista' },
        h('div', {}, h('dt', {}, 'Cerrada'), h('dd', {}, 'Sumar enteros da un entero: ', m(`a + b ${signo(K)} \\in \\Z`), '.')),
        h('div', {}, h('dt', {}, 'Asociativa'), h('dd', {}, m(`(a \\ast b) \\ast c = a + b + c ${signo(2 * K)} = a \\ast (b \\ast c)`), '.')),
        h('div', {}, h('dt', {}, 'Conmutativa'), h('dd', {}, m(`a + b ${signo(K)} = b + a ${signo(K)}`), ', porque la suma usual conmuta.')),
        h('div', {}, h('dt', {}, 'Neutro'), h('dd', {}, 'Se busca ', m('e'), ' con ', m(`a \\ast e = a`), ': ', m(`a + e ${signo(K)} = a \\;\\Rightarrow\\; e = ${e}`), '.')),
        h('div', {}, h('dt', {}, 'Inversos'), h('dd', {}, 'Se busca ', m("a'"), ' con ', m(`a \\ast a' = ${e}`), ': ', m(`a + a' ${signo(K)} = ${e} \\;\\Rightarrow\\; a' = ${2 * e} - a`), `. Por ejemplo, 5′ = ${2 * e - 5}.`))),
      h('p', { class: 'tv-veredicto' }, h('span', { class: 'sello sello-taut' }, 'grupo abeliano'), m(`(\\Z, \\ast)`), ' cumple las cinco propiedades.'));
  }
  pintar();
  return h('div', { class: 'w w-of' }, h('div', { class: 'w-controles' }, contador('k', K, { min: -5, max: 5, alCambiar: (v) => { K = v; pintar(); } })), zona);
}

// ——— Dos operaciones: ¿anillo? ¿cuerpo? ———
export function dosOperaciones({ elementos = ['0', '1', '2'], suma = '0 1 2 / 1 2 0 / 2 0 1', prod = '0 0 0 / 0 1 2 / 0 2 1', simbolos = ['+', '·'], lista = null } = {}) {
  const zona = h('div', { class: 'do-zona' });
  function pintar(E, ts, tp) {
    const S = desdeTexto([...E], ts); const Pr = desdeTexto([...E], tp);
    const r = anillo(S, Pr);
    const [mas, por] = simbolos;
    const fila = (ok, titulo, detalle) => h('li', { class: ok ? 'si' : 'no' }, h('span', { class: 'do-marca', 'aria-hidden': 'true' }, ok ? '✓' : '✗'), h('span', {}, h('strong', {}, titulo), ' ', detalle));
    const porque = (a) => (!a.cerrada ? 'no es cerrada' : !a.asociativa ? `no es asociativa (falla la terna ${a.noAsocia.terna.join(', ')})` : a.neutro === null ? 'no tiene neutro' : a.sinInverso.length ? `sin inverso: ${a.sinInverso.join(', ')}` : !a.conmutativa ? 'no es conmutativa' : '');
    const sumaOk = r.suma.esGrupo && r.suma.conmutativa;
    vaciar(zona, h('div', { class: 'do-tablas' }, dibujarTabla(S, mas).tabla, dibujarTabla(Pr, por).tabla),
      h('ol', { class: 'do-lista' },
        fila(sumaOk, `(A, ${mas}) es grupo abeliano.`, sumaOk ? `Neutro: ${r.cero}.` : `No: ${porque(r.suma)}.`),
        fila(r.prod.asociativa, `(A, ${por}) es semigrupo.`, r.prod.asociativa ? 'Es cerrada y asociativa.' : `No: ${porque(r.prod)}.`),
        fila(r.distributiva.ok, `${por} distribuye respecto de ${mas}.`, r.distributiva.ok ? '' : `Falla con (${r.distributiva.terna.join(', ')}).`)),
      h('p', { class: 'tv-veredicto' }, h('span', { class: `sello ${r.esAnillo ? 'sello-taut' : 'sello-cont'}` }, r.esAnillo ? 'anillo' : 'no es anillo'),
        r.esAnillo ? [r.conmutativo ? `Conmutativo (${por} conmuta). ` : `No conmutativo. `, r.conUnidad ? `Con unidad: ${r.uno}. ` : `Sin unidad (${por} no tiene neutro). `,
          r.divisoresDeCero.length ? `Tiene divisores de cero: ${r.divisoresDeCero[0][0]} ${por} ${r.divisoresDeCero[0][1]} = ${r.cero}. ` : 'Sin divisores de cero. '] : 'Falla al menos una de las tres condiciones.'),
      r.esAnillo ? h('p', { class: 'tv-veredicto' }, h('span', { class: `sello ${r.esCuerpo ? 'sello-taut' : 'sello-cont'}` }, r.esCuerpo ? 'cuerpo' : 'no es cuerpo'),
        r.esCuerpo ? `Todo elemento distinto de ${r.cero} tiene inverso para ${por}.` : !r.conUnidad ? 'Sin unidad no puede haber inversos multiplicativos.' : !r.conmutativo ? `${por} no es conmutativa.` : `Sin inverso para ${por}: ${r.sinInversoProd.join(', ')}.`) : null);
  }
  pintar(elementos, suma, prod);
  return h('div', { class: 'w w-do' }, lista ? ejemplos(lista.map((x) => [x[0], x]), ([, E, ts, tp]) => pintar(E, ts, tp)) : null, zona);
}

// ——— Los divisores de n, con mcm y mcd ———
export function divisoresVisor({ n = 30, max = 120 } = {}) {
  let N = n;
  let elegidos = [];
  const zona = h('div', { class: 'dv-zona' });
  const linea = estado('dv-estado');
  function pintar() {
    const D = divisores(N);
    const omega = (x) => factorizar(x).reduce((a, [, e]) => a + e, 0);
    const niveles = [...new Set(D.map(omega))].sort((a, b) => a - b);
    const W = 340; const paso = 62; const H = (niveles.length - 1) * paso + 60;
    const pos = {};
    niveles.forEach((nv, i) => { const fila = D.filter((x) => omega(x) === nv); fila.forEach((x, k) => { pos[x] = [W / 2 + (k - (fila.length - 1) / 2) * Math.min(86, (W - 60) / Math.max(1, fila.length - 1 || 1)), H - 30 - i * paso]; }); });
    const comp = elegidos.length === 1 ? complementoD(N, elegidos[0]) : null;
    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'dv-svg', role: 'img', 'aria-label': `Diagrama de los divisores de ${N}`, style: `max-width:${W}px` },
      hasseD(N).map(([a, b]) => s('line', { x1: pos[a][0], y1: pos[a][1], x2: pos[b][0], y2: pos[b][1], class: 'dv-linea' })),
      D.map((x) => s('g', { class: `dv-nodo${elegidos.includes(x) ? ' elegido' : ''}${x === comp ? ' complemento' : ''}`, tabindex: '0', role: 'button', 'aria-label': `Divisor ${x}`,
        onclick: () => tocar(x), onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(x); } } }, s('circle', { cx: pos[x][0], cy: pos[x][1], r: 17 }), texto(pos[x][0], pos[x][1] + 6, x))));
    const fact = factorizar(N).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join(' \\cdot ');
    const boole = esBooleD(N);
    vaciar(zona, svg, h('p', { class: 'tv-veredicto' }, h('span', { class: `sello ${boole ? 'sello-taut' : 'sello-cont'}` }, boole ? 'álgebra de Boole' : 'no es álgebra de Boole'),
      m(`${N} = ${fact || 1}`), boole ? ': producto de primos distintos.' : N === 1 ? '.' : ': hay un primo repetido, y por eso algún divisor se queda sin complemento.'));
    if (elegidos.length === 0) vaciar(linea, 'Tocá un divisor para ver su complemento. Tocá dos para calcular su mcm y su mcd.');
    else if (elegidos.length === 1) { const x = elegidos[0]; vaciar(linea, comp === null ? [h('strong', {}, String(x)), ` no tiene complemento en D${N}: no existe un divisor y con mcm(${x}, y) = ${N} y mcd(${x}, y) = 1.`]
      : ['El complemento de ', h('strong', {}, String(x)), ' es ', h('strong', {}, String(comp)), ': ', m(`${x} + ${comp} = \\text{mcm}(${x}, ${comp}) = ${N}`), ' y ', m(`${x} \\cdot ${comp} = \\text{mcd}(${x}, ${comp}) = 1`), '.']); }
    else { const [x, y] = elegidos; vaciar(linea, m(`${x} + ${y} = \\text{mcm}(${x}, ${y}) = ${mcm(x, y)}`), ' y ', m(`${x} \\cdot ${y} = \\text{mcd}(${x}, ${y}) = ${mcd(x, y)}`), '. En el diagrama, el mcm es el primer divisor que queda por encima de los dos, y el mcd, el primero que queda por debajo.'); }
  }
  function tocar(x) { elegidos = elegidos.includes(x) ? elegidos.filter((y) => y !== x) : [...elegidos, x].slice(-2); pintar(); }
  pintar();
  const entrada = campo('n', { valor: N, tipo: 'number', min: '1', max: String(max), clase: 'chica', alCambiar: (v) => { const k = Math.floor(Number(v)); if (k >= 1 && k <= max) { N = k; elegidos = []; pintar(); } } });
  return h('div', { class: 'w w-dv' }, h('div', { class: 'w-controles' }, entrada, ejemplos([6, 20, 30, 42, 60, 105], (v) => { N = v; elegidos = []; entrada.poner(v); pintar(); }, 'Probá')), zona, linea);
}
