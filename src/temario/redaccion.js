// Redacción de las lecciones: texto con marcas y las cajas de siempre (definición, ejemplo, cuidado, la idea…).
// Marcas dentro de un texto: **negrita**, *cursiva*, $fórmula$, {{código}} y [enlace](#/ruta).
// Las plantillas T`…`, P`…`, X`…` y TABLA`…` usan cadenas crudas: la matemática va con una sola barra ($p \to q$).

import { h } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';

const MARCA = /\$([^$]+)\$|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\{\{(.+?)\}\}|\[([^\]]+)\]\(([^)\s]+)\)/g;
const PESO = '\u0002';

export function rico(fuente) {
  const texto = String(fuente).replaceAll('\\$', PESO);
  const plano = (t) => t.replaceAll(PESO, '$');
  const out = [];
  let i = 0;
  for (const x of texto.matchAll(MARCA)) {
    if (x.index > i) out.push(plano(texto.slice(i, x.index)));
    if (x[1] !== undefined) out.push(m(x[1]));
    else if (x[2] !== undefined) out.push(h('strong', {}, rico(x[2])));
    else if (x[3] !== undefined) out.push(h('em', {}, rico(x[3])));
    else if (x[4] !== undefined) out.push(h('code', {}, plano(x[4])));
    else out.push(h('a', { href: x[6] }, rico(x[5])));
    i = x.index + x[0].length;
  }
  if (i < texto.length) out.push(plano(texto.slice(i)));
  return out;
}
export const aNodos = (x) => (typeof x === 'string' ? rico(x) : x);

const HUECO = /\u0001(\d+)\u0001/;
const cruda = (cadenas, valores) => cadenas.raw.map((c, i) => c + (i < valores.length ? `\u0001${i}\u0001` : '')).join('');
const conValores = (texto, valores) => texto.split(HUECO).flatMap((parte, i) => (i % 2 ? [valores[Number(parte)]] : rico(parte)));

// T`…`: texto en línea (devuelve sus nodos). P`…`: un párrafo.
export const T = (cadenas, ...valores) => conValores(cruda(cadenas, valores).replace(/\s*\n\s*/g, ' ').trim(), valores);
export const P = (cadenas, ...valores) => h('p', {}, T(cadenas, ...valores));

// X`…`: varios bloques separados por una línea en blanco. Cada bloque es un párrafo, una lista (- o 1.),
// una fórmula en su renglón ($$…$$), un subtítulo (### ) o un nodo suelto (una caja, un gráfico).
export function X(cadenas, ...valores) {
  return cruda(cadenas, valores).split(/\n[ \t]*\n/).map((b) => b.trim()).filter(Boolean).map((b) => bloque(b, valores));
}
function bloque(b, valores) {
  const solo = b.match(/^\u0001(\d+)\u0001$/);
  if (solo) return valores[Number(solo[1])];
  if (b.length > 4 && b.startsWith('$$') && b.endsWith('$$')) return m(b.slice(2, -2), { bloque: true });
  const lineas = b.split('\n').map((l) => l.trim()).filter(Boolean);
  // Listas: cada ítem empieza con «- » o con «1. »; los renglones que siguen sin marca continúan el ítem anterior.
  const ordenada = /^\d+\. /.test(lineas[0]);
  if (ordenada || lineas[0].startsWith('- ')) {
    const marca = ordenada ? /^\d+\. / : /^- /;
    const items = [];
    lineas.forEach((l) => { if (marca.test(l)) items.push(l.replace(marca, '')); else items[items.length - 1] += ` ${l}`; });
    return h(ordenada ? 'ol' : 'ul', {}, items.map((t) => h('li', {}, conValores(t, valores))));
  }
  if (b.startsWith('### ')) return h('h3', {}, conValores(b.slice(4), valores));
  return h('p', {}, conValores(lineas.join(' '), valores));
}

// TABLA`…`: un renglón por fila y | entre celdas (las | de adentro de una fórmula no cuentan). La primera fila es la cabecera.
// Un primer renglón «@clase» le pone esa clase a la tabla (por ejemplo @leyes o @compacta).
export function TABLA(cadenas, ...valores) {
  const lineas = cruda(cadenas, valores).split('\n').map((l) => l.trim()).filter(Boolean);
  const clase = lineas[0]?.startsWith('@') ? lineas.shift().slice(1) : '';
  const celdas = (linea) => {
    const out = [''];
    let enFormula = false;
    for (const c of linea) {
      if (c === '$') enFormula = !enFormula;
      if (c === '|' && !enFormula) out.push(''); else out[out.length - 1] += c;
    }
    return out.map((t) => conValores(t.trim(), valores));
  };
  const [cabeza, ...filas] = lineas.map(celdas);
  return tabla(cabeza, filas, { clase });
}

export function tabla(cabeceras, filas, { clase = '', titulo, cabezaFila = false } = {}) {
  return h('div', { class: 'tabla-envoltura' }, h('table', { class: `tabla ${clase}`.trim() },
    titulo ? h('caption', {}, aNodos(titulo)) : null,
    cabeceras ? h('thead', {}, h('tr', {}, cabeceras.map((c) => h('th', { scope: 'col' }, aNodos(c))))) : null,
    h('tbody', {}, filas.map((f) => h('tr', {}, f.map((c, i) => (cabezaFila && i === 0 ? h('th', { scope: 'row' }, aNodos(c)) : h('td', {}, aNodos(c)))))))));
}

export const seccion = (id, titulo, ...hijos) => h('section', { class: 'leccion-seccion', id: `s-${id}`, 'aria-labelledby': `t-${id}` },
  h('h2', { id: `t-${id}` }, aNodos(titulo)), ...hijos);

const caja = (clase, rotulo) => (titulo, ...hijos) => h('aside', { class: `caja caja-${clase}` },
  h('p', { class: 'caja-cabeza' }, h('span', { class: 'caja-rotulo' }, rotulo), titulo ? h('span', { class: 'caja-titulo' }, aNodos(titulo)) : null), ...hijos);
export const def = caja('def', 'Definición');
export const teo = caja('teo', 'Teorema');
export const prop = caja('teo', 'Propiedad');
export const ej = caja('ej', 'Ejemplo');
export const ojo = caja('ojo', 'Cuidado');
export const metodo = caja('metodo', 'Cómo se hace');
export const clave = (...hijos) => h('aside', { class: 'clave' }, h('p', { class: 'clave-rotulo' }, 'La idea'), ...hijos);
export const nota = (...hijos) => h('p', { class: 'nota' }, ...hijos);
export const cols = (...hijos) => h('div', { class: 'cols' }, hijos.map((x) => h('div', {}, x)));

// Una lámina: el marco de cada gráfico interactivo, con su título y, si hace falta, una línea de ayuda.
export const fig = (titulo, cuerpo, pie) => h('figure', { class: 'lamina' },
  h('figcaption', { class: 'lamina-titulo' }, h('span', { class: 'lamina-marca', 'aria-hidden': 'true' }), h('span', {}, aNodos(titulo))),
  cuerpo, pie ? h('p', { class: 'lamina-pie' }, aNodos(pie)) : null);

// Un ejercicio resuelto que se destapa de a un paso: primero se piensa, después se mira.
export function resuelto(titulo, enunciado, ...pasos) {
  let vistos = 0;
  const items = pasos.map((p, i) => h('li', { class: `resuelto-paso${i === pasos.length - 1 ? ' final' : ''}`, hidden: true },
    h('span', { class: 'resuelto-n', 'aria-hidden': 'true' }, i === pasos.length - 1 ? '∴' : String(i + 1)), h('div', { class: 'resuelto-cuerpo' }, aNodos(p))));
  const cuenta = h('span', { class: 'resuelto-cuenta', 'aria-live': 'polite' });
  const siguiente = h('button', { type: 'button', class: 'boton chico', onclick: () => mostrar(vistos + 1) });
  const todo = h('button', { type: 'button', class: 'boton chico secundario', onclick: () => mostrar(vistos === pasos.length ? 0 : pasos.length) });
  function mostrar(n) {
    vistos = n;
    items.forEach((li, i) => { const antes = li.hidden; li.hidden = i >= n; li.classList.toggle('nuevo', antes && !li.hidden); });
    siguiente.hidden = n === pasos.length;
    siguiente.textContent = n === 0 ? 'Ver el primer paso' : 'Siguiente paso';
    todo.textContent = n === pasos.length ? 'Ocultar la resolución' : 'Ver todo';
    cuenta.textContent = n === 0 ? `${pasos.length} pasos` : `${n} de ${pasos.length}`;
  }
  mostrar(0);
  return h('aside', { class: 'resuelto' },
    h('p', { class: 'caja-cabeza' }, h('span', { class: 'caja-rotulo' }, 'Resuelto'), titulo ? h('span', { class: 'caja-titulo' }, aNodos(titulo)) : null),
    h('div', { class: 'resuelto-enunciado' }, aNodos(enunciado)),
    h('ol', { class: 'resuelto-pasos' }, items),
    h('p', { class: 'resuelto-controles' }, siguiente, todo, cuenta));
}
