// Índice de la materia: un cajón con las seis unidades y sus lecciones.

import { h, icono, ICONOS } from '../nucleo/dom.js';
import { UNIDADES, HERRAMIENTAS } from '../temario/temario.js';
import * as avance from '../nucleo/progreso.js';

export function montarIndice(panel, boton, velo) {
  let actual = null;
  const abrir = (si) => {
    panel.classList.toggle('abierto', si);
    velo.hidden = !si;
    boton.setAttribute('aria-expanded', String(si));
    boton.setAttribute('aria-label', si ? 'Cerrar el índice de la materia' : 'Abrir el índice de la materia');
    if (si) panel.querySelector('[aria-current], a')?.focus({ preventScroll: true });
  };

  function pintar() {
    panel.replaceChildren(
      h('div', { class: 'indice-cabeza' }, h('p', { class: 'indice-titulo' }, 'La materia'),
        h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Cerrar el índice', onclick: () => { abrir(false); boton.focus(); } }, icono(ICONOS.cerrar))),
      h('nav', { class: 'indice-lista', 'aria-label': 'Unidades y lecciones' }, UNIDADES.map((u) => {
        const vistas = u.lecciones.filter((l) => avance.vista(l.clave)).length;
        return h('section', { class: 'indice-unidad', dataset: { u: u.n } },
          h('a', { class: 'indice-unidad-titulo', href: `#/u/${u.n}`, 'aria-current': actual === `u${u.n}` ? 'page' : null },
            h('span', { class: 'indice-n' }, `U${u.n}`), h('span', {}, u.corto), h('span', { class: 'indice-cuenta' }, `${vistas}/${u.lecciones.length}`)),
          h('ol', {}, u.lecciones.map((l) => h('li', {}, h('a', { href: l.href, 'aria-current': actual === l.clave ? 'page' : null },
            h('span', { class: `marca-vista${avance.vista(l.clave) ? ' si' : ''}`, 'aria-hidden': 'true' }), l.titulo))),
          h('li', {}, h('a', { class: 'indice-tp', href: `#/u/${u.n}/tp`, 'aria-current': actual === `u${u.n}/tp` ? 'page' : null }, h('span', { class: 'marca-tp', 'aria-hidden': 'true' }, 'TP'), `El TP ${u.n} paso a paso`))));
      })),
      h('div', { class: 'indice-pie' },
        h('a', { href: '#/lab' }, icono(ICONOS.lab), 'Laboratorio', h('small', {}, `${HERRAMIENTAS.length} herramientas`)),
        h('a', { href: '#/notas' }, icono(ICONOS.libro), 'Machete y notas')));
  }

  boton.addEventListener('click', () => abrir(!panel.classList.contains('abierto')));
  velo.addEventListener('click', () => abrir(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('abierto')) { abrir(false); boton.focus(); } });
  pintar();
  return { marcar: (clave) => { actual = clave; pintar(); }, cerrar: () => abrir(false), refrescar: pintar };
}
