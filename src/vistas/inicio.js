// Portada: la materia entera. Arriba, la frase del sitio (un condicional que se puede probar) y la vitrina con los
// gráficos en vivo; abajo, el recorrido por las seis unidades.

import { h, s, dos, icono, ICONOS, reducido, vaciar } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { UNIDADES, LECCIONES, leccionPorClave } from '../temario/temario.js';
import { emblema } from './emblemas.js';
import { llave, moneda } from '../widgets/comunes.js';
import * as avance from '../nucleo/progreso.js';

const CASOS = {
  11: ['Lo tocás y lo entendés.', 'Promesa cumplida: verdadera.'],
  10: ['Lo tocás y no lo entendés.', 'Es el único caso que la hace falsa. (Si te pasa, avisanos.)'],
  '01': ['No lo tocaste y lo entendiste igual.', 'Verdadera: nadie dijo qué pasaba si no lo tocabas.'],
  '00': ['Ni lo tocaste ni lo entendiste.', 'Verdadera: la promesa sigue en pie.'],
};

// El título del sitio es p → q. Se lo puede evaluar en sus cuatro casos, desde las monedas de abajo o desde las dos
// letras del título, que son el mismo interruptor: cambiar una cambia la otra.
function prueba() {
  const v = { p: 1, q: 1 };
  const resultado = moneda(1);
  const explica = h('p', { class: 'hero-prueba-texto', 'aria-live': 'polite' });
  const letras = {};
  let tocada = false;
  const pintar = () => {
    const r = v.p && !v.q ? 0 : 1;
    resultado.poner(r);
    const [caso, por] = CASOS[`${v.p}${v.q}`];
    vaciar(explica, h('span', {}, h('b', {}, caso), ' ', por));
    Object.entries(letras).forEach(([n, b]) => {
      b.dataset.v = v[n];
      b.setAttribute('aria-pressed', String(v[n] === 1));
      b.setAttribute('aria-label', `${n}: ${v[n] ? 'verdadero (1)' : 'falso (0)'}`);
    });
  };
  const lp = llave('p', 1, (x) => cambiar('p', x));
  const lq = llave('q', 1, (x) => cambiar('q', x));
  const cambiar = (n, x) => { v[n] = x; tocada = true; (n === 'p' ? lp : lq).poner(x); pintar(); };
  // Las letras del título: el mismo valor que las monedas, para tocar sin bajar la vista.
  const letra = (n) => {
    const b = h('button', { type: 'button', class: 'hero-letra', onclick: () => cambiar(n, v[n] ^ 1) }, n);
    letras[n] = b;
    pintar();
    return b;
  };
  pintar();
  // Hasta que alguien la toca, recorre sola los cuatro casos.
  const orden = [[1, 0], [0, 0], [0, 1], [1, 1]];
  let k = 0;
  const reloj = reducido() ? 0 : setInterval(() => {
    if (tocada || !explica.isConnected) { clearInterval(reloj); return; }
    if (document.hidden) return;
    [v.p, v.q] = orden[k % 4]; k += 1;
    lp.poner(v.p); lq.poner(v.q); pintar();
  }, 4200);
  return {
    letra,
    el: h('div', { class: 'hero-prueba' }, h('div', { class: 'hero-prueba-formula' }, lp, m('\\to'), lq, m('='), resultado), explica),
  };
}

// Las unidades como un grafo en zigzag: las pares bajan un escalón (ver .cadena en sitio.css).
const trazo = () => s('svg', { viewBox: '0 0 600 54', preserveAspectRatio: 'none' },
  s('polyline', { points: [0, 1, 2, 3, 4, 5].map((i) => `${50 + i * 100},${i % 2 ? 35.5 : 17.5}`).join(' ') }));

function deduccion() {
  const p = prueba();
  return h('div', { class: 'deduccion' },
    h('h1', { class: 'hero-titulo' },
      h('span', { class: 'hero-linea', dataset: { n: 1 } }, 'Si lo tocás,', p.letra('p')),
      h('em', { class: 'hero-linea', dataset: { n: 2 } }, 'lo entendés.', p.letra('q'))),
    p.el);
}

function cadena(aqui) {
  return h('nav', { class: 'cadena', 'aria-label': 'Las seis unidades de la materia' },
    h('p', { class: 'cadena-rotulo' }, 'De las proposiciones a los grafos', h('b', {}, ` · estás en ${UNIDADES[aqui - 1].corto}`)),
    h('ol', {}, h('li', { class: 'cadena-trazo', 'aria-hidden': 'true' }, trazo()), h('li', { class: 'cadena-viaje', 'aria-hidden': 'true' }, h('i')), UNIDADES.map((u, i) => {
      const vistas = u.lecciones.filter((l) => avance.vista(l.clave)).length;
      const estado = u.n === aqui ? 'aqui' : vistas === u.lecciones.length ? 'completa' : vistas ? 'empezada' : 'pendiente';
      return h('li', { style: { '--i': i }, dataset: { estado, u: u.n } }, h('a', { href: `#/u/${u.n}`, 'aria-current': u.n === aqui ? 'step' : null },
        h('span', { class: 'cadena-nodo' }, emblema(u.n)), h('span', { class: 'cadena-nombre' }, u.corto.split(' ')[0])));
    })));
}

function hero() {
  const vistas = LECCIONES.filter((l) => avance.vista(l.clave)).length;
  const ultima = leccionPorClave(avance.ultima());
  const seguir = ultima && !avance.vista(ultima.clave) ? ultima : (LECCIONES.find((l) => !avance.vista(l.clave)) ?? LECCIONES[0]);
  const porc = Math.round((100 * vistas) / LECCIONES.length);
  const piezas = [
    // El título es una deducción: dos premisas numeradas, la raya de la deducción y la conclusión (∴), que se puede probar.
    deduccion(),
    h('p', { class: 'hero-bajada' }, 'Seis unidades en el orden de la cátedra, de las proposiciones a los grafos. Teoría corta, gráficos para tocar, ejercicios resueltos de a un paso y práctica que se corrige sola.'),
    h('div', { class: 'hero-acciones' },
      h('a', { class: 'seguir', href: seguir.href },
        h('span', { class: 'seguir-anillo', style: { '--p': porc } }, `${porc}%`),
        h('span', { class: 'seguir-texto' }, h('span', { class: 'seguir-rotulo' }, vistas ? 'Seguí donde dejaste' : 'Empezá por acá'), h('span', { class: 'seguir-titulo' }, seguir.titulo),
          h('span', { class: 'seguir-detalle' }, `Unidad ${seguir.unidad.n} · ${seguir.unidad.corto}`)),
        h('span', { class: 'seguir-flecha', 'aria-hidden': 'true' }, icono(ICONOS.flecha))),
      h('a', { class: 'boton secundario grande', href: '#/lab' }, icono(ICONOS.lab), 'Laboratorio')),
    cadena(seguir.unidad.n),
  ];
  piezas.forEach((p, i) => p.style.setProperty('--i', i));
  return h('div', { class: 'hero' }, piezas);
}

// La vitrina (con las demos y los motores que usan) se baja después de pintar el hero, sobre un marco del mismo tamaño.
function escenario() {
  const caja = h('div', { class: 'escenario' }, h('div', { class: 'vitrina vitrina-espera', 'aria-hidden': 'true' }));
  import('../vitrina/vitrina.js').then(({ vitrina }) => { if (caja.isConnected) caja.replaceChildren(vitrina()); }).catch(() => {});
  return caja;
}

function filaUnidad(u) {
  const vistas = u.lecciones.filter((l) => avance.vista(l.clave)).length;
  return h('li', { class: 'unidad-fila', dataset: { u: u.n }, id: `unidad-${u.n}` },
    h('div', { class: 'unidad-presenta' },
      h('span', { class: 'unidad-numero', 'aria-hidden': 'true' }, dos(u.n)),
      h('p', { class: 'rotulo' }, `Unidad ${u.n}`),
      h('h3', {}, h('a', { href: `#/u/${u.n}` }, u.titulo)),
      h('p', { class: 'unidad-lema' }, u.lema),
      h('div', { class: 'unidad-pie' },
        h('span', { class: 'unidad-puntos', 'aria-hidden': 'true' }, u.lecciones.map((l) => h('i', { class: avance.vista(l.clave) ? 'si' : '' }))),
        h('span', { class: 'unidad-cuenta' }, `${vistas}/${u.lecciones.length} lecciones`), emblema(u.n))),
    h('ol', { class: 'lecciones-lista' },
      u.lecciones.map((l, i) => h('li', {}, h('a', { href: l.href }, h('span', { class: 'n' }, dos(i + 1)), h('span', {}, l.titulo), h('span', { class: `marca-vista${avance.vista(l.clave) ? ' si' : ''}`, 'aria-hidden': 'true' })))),
      h('li', {}, h('a', { class: 'extra-tp', href: `#/u/${u.n}/tp` }, h('span', { class: 'n' }, 'TP'), h('span', {}, `El TP ${u.n} paso a paso`), h('span')))));
}

const PASOS = [
  ['Leé poco', 'Cada lección va al grano: la idea, la definición de la cátedra y un ejemplo. Sin vueltas.',
    () => h('span', { class: 'paso-fig-lineas' }, h('i', { class: 'larga' }), h('i'), h('i', { class: 'clave' }), h('i', { class: 'corta' }))],
  ['Tocá mucho', 'Tablas de verdad, diagramas de Venn, grafos: todo se puede cambiar para ver qué pasa.',
    () => { const a = moneda(1, () => {}); const b = moneda(0, () => {}); return h('span', { class: 'paso-fig-monedas' }, a, m('\\land'), b); }],
  ['Mirá cómo se resuelve', 'Los ejercicios resueltos se destapan de a un paso: primero lo pensás, después lo comparás.',
    () => h('span', { class: 'paso-fig-pasos' }, h('span', { class: 'hecho' }, 'Paso 1'), h('span', { class: 'hecho' }, 'Paso 2'), h('span', {}, 'Paso 3'))],
  ['Practicá siempre', 'Al final de cada lección hay ejercicios que se corrigen solos, con pista y con otro parecido para repetir.',
    () => h('span', { class: 'paso-fig-check' }, h('b', {}, 'C(5, 2) = ?'), h('span', { class: 'mal' }, '20'), h('span', { class: 'bien' }, '10'))],
];
const MATERIAL = [
  { titulo: 'Resúmenes', texto: 'Síntesis de cada unidad para repasar antes del parcial.', dibujo: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 15h5M10 18h3', items: [] },
  { titulo: 'Archivos', texto: 'Guías, parciales viejos y apuntes para descargar.', dibujo: 'M3 6h6l2 2h10v11H3zM12 11v5M9.5 13.5 12 16l2.5-2.5', items: [] },
  { titulo: 'Material adicional', texto: 'Lecturas, videos y enlaces que valga la pena sumar.', dibujo: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', items: [] },
];

export function vistaInicio(raiz) {
  raiz.append(
    h('section', { class: 'portada' }, hero(), escenario(),
      h('button', { type: 'button', class: 'portada-bajar', onclick: () => document.getElementById('recorrido')?.scrollIntoView({ behavior: reducido() ? 'auto' : 'smooth', block: 'start' }) },
        'El recorrido, unidad por unidad', h('span', { 'aria-hidden': 'true' }, '↓'))),
    h('section', { class: 'recorrido', id: 'recorrido', 'aria-labelledby': 'recorrido-titulo' },
      h('header', { class: 'seccion-cabeza' }, h('p', { class: 'seccion-ojo' }, '01 · El recorrido'),
        h('h2', { id: 'recorrido-titulo' }, 'Seis unidades, una idea detrás de otra'),
        h('p', {}, 'La lógica de la unidad 1 es la base de todo: con ella se definen los conjuntos, con los conjuntos las relaciones y las operaciones, y con las relaciones los grafos. Conviene ir en orden; si un tema ya lo sabés, saltealo.')),
      h('ol', { class: 'unidades' }, UNIDADES.map(filaUnidad))),
    h('section', { class: 'estudio', 'aria-labelledby': 'estudio-titulo' },
      h('header', { class: 'seccion-cabeza' }, h('p', { class: 'seccion-ojo' }, '02 · Cómo se estudia acá'),
        h('h2', { id: 'estudio-titulo' }, 'Leer poco, tocar mucho, practicar siempre'),
        h('p', {}, 'La guía no reemplaza los apuntes de la cátedra: los ordena y los vuelve tocables.')),
      h('ol', { class: 'pasos-estudio' }, PASOS.map(([titulo, texto, figura], i) => h('li', { class: 'paso-estudio', dataset: { u: [2, 1, 5, 6][i] } },
        h('div', { class: 'paso-fig' }, figura()), h('h3', {}, h('small', {}, dos(i + 1)), titulo), h('p', {}, texto))))),
    h('section', { class: 'estudio material', id: 'material', 'aria-labelledby': 'material-titulo' },
      h('header', { class: 'seccion-cabeza' }, h('p', { class: 'seccion-ojo' }, '03 · Material compartido'),
        h('h2', { id: 'material-titulo' }, 'Resúmenes, archivos y material adicional'),
        h('p', {}, 'Material que suman quienes colaboran con la guía. Cuando alguien aporte algo, se va a mostrar acá.')),
      h('ul', { class: 'pasos-estudio' }, MATERIAL.map((x, i) => h('li', { class: 'paso-estudio', dataset: { u: [2, 3, 5][i] } },
        h('h3', {}, icono(x.dibujo), x.titulo), h('p', {}, x.texto),
        x.items.length ? h('ul', { class: 'material-lista' }, x.items.map((it) => h('li', {}, h('a', { href: it.href, target: '_blank', rel: 'noopener' }, it.titulo))))
          : h('p', { class: 'material-vacio' }, h('b', {}, 'Todavía no hay nada cargado'), 'Cuando haya, aparece acá.'))))));
}
