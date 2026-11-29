// Página de una unidad: de qué trata, sus lecciones en orden, el TP y su herramienta del laboratorio.

import { h, dos, icono, ICONOS } from '../nucleo/dom.js';
import { UNIDADES, HERRAMIENTAS } from '../temario/temario.js';
import { emblema } from './emblemas.js';
import * as avance from '../nucleo/progreso.js';

export function vistaUnidad(u) {
  const vistas = u.lecciones.filter((l) => avance.vista(l.clave)).length;
  const hta = HERRAMIENTAS.find((x) => x.u === u.n);
  const anterior = UNIDADES[u.n - 2];
  const siguiente = UNIDADES[u.n];
  return [
    h('header', { class: 'unidad-cabeza' },
      h('div', { class: 'unidad-sello' }, emblema(u.n), h('span', { class: 'unidad-n' }, dos(u.n))),
      h('div', {},
        h('p', { class: 'antetitulo' }, `Unidad ${u.n} de ${UNIDADES.length}`),
        h('h1', {}, u.titulo),
        h('p', { class: 'bajada' }, u.lema),
        h('p', { class: 'unidad-meta' }, `${u.lecciones.length} lecciones · viste ${vistas}`))),
    h('ol', { class: 'unidad-lecciones' }, u.lecciones.map((l, i) => {
      const hechos = avance.hechos(l.clave).length;
      return h('li', {}, h('a', { class: `tarjeta-leccion${avance.vista(l.clave) ? ' vista' : ''}`, href: l.href },
        h('span', { class: 'tarjeta-n' }, dos(i + 1)),
        h('span', { class: 'tarjeta-cuerpo' }, h('strong', {}, l.titulo), h('span', {}, l.resumen)),
        h('span', { class: 'tarjeta-estado' }, avance.vista(l.clave) ? 'Vista' : 'Pendiente', hechos ? h('small', {}, `${hechos} ejercicio${hechos === 1 ? '' : 's'}`) : null),
        h('span', { class: 'tarjeta-flecha', 'aria-hidden': 'true' }, icono(ICONOS.flecha))));
    })),
    h('div', { class: 'unidad-extras' },
      h('a', { class: 'extra', href: `#/u/${u.n}/tp` }, h('span', { class: 'extra-rotulo' }, 'Práctica'), h('strong', {}, `El TP ${u.n} paso a paso`),
        h('span', {}, 'Ejercicios del trabajo práctico resueltos de a un paso: primero pensás, después mirás.')),
      hta ? h('a', { class: 'extra', href: `#/lab/${hta.id}` }, h('span', { class: 'extra-rotulo' }, 'Laboratorio'), h('strong', {}, hta.titulo), h('span', {}, hta.texto)) : null),
    h('nav', { class: 'navegacion-temas', 'aria-label': 'Otras unidades' },
      anterior ? h('a', { href: `#/u/${anterior.n}`, class: 'enlace-tema anterior', dataset: { u: anterior.n } }, h('span', {}, 'Unidad anterior'), `${anterior.n} · ${anterior.corto}`) : h('span'),
      siguiente ? h('a', { href: `#/u/${siguiente.n}`, class: 'enlace-tema siguiente', dataset: { u: siguiente.n } }, h('span', {}, 'Unidad siguiente'), `${siguiente.n} · ${siguiente.corto}`) : h('span')),
  ];
}
