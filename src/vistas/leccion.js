// Una lección: qué vas a poder hacer, la teoría con sus gráficos, los resueltos y la práctica.

import { h, reducido } from '../nucleo/dom.js';
import { LECCIONES } from '../temario/temario.js';
import { montarPractica } from '../widgets/practica.js';
import * as avance from '../nucleo/progreso.js';

function riel(cuerpo) {
  const secciones = [...cuerpo.querySelectorAll(':scope > section')];
  const enlaces = secciones.map((sec) => {
    const titulo = sec.querySelector('h2');
    return h('li', {}, h('a', {
      href: `#${sec.id}`, dataset: { para: sec.id },
      onclick: (e) => { e.preventDefault(); sec.scrollIntoView({ behavior: reducido() ? 'auto' : 'smooth', block: 'start' }); titulo.setAttribute('tabindex', '-1'); titulo.focus({ preventScroll: true }); },
    }, titulo.textContent));
  });
  const nav = h('nav', { class: 'riel', 'aria-label': 'En esta lección' }, h('p', {}, 'En esta lección'), h('ol', {}, enlaces));
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      nav.querySelectorAll('a').forEach((a) => a.classList.toggle('activa', a.dataset.para === en.target.id));
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  secciones.forEach((sec) => observador.observe(sec));
  return { nav, destruir: () => observador.disconnect() };
}

const enlaceLeccion = (l, rotulo, clase) => (l
  ? h('a', { href: l.href, class: `enlace-tema ${clase}`, dataset: { u: l.unidad.n } }, h('span', {}, rotulo), `U${l.unidad.n} · ${l.titulo}`)
  : h('span'));

export async function montarLeccion(raiz, l) {
  const u = l.unidad;
  const modulo = await import(`../temario/u${u.n}/${l.id}.js`);
  const anterior = LECCIONES[l.global - 2];
  const siguiente = LECCIONES[l.global];
  avance.registrarVisita(l.clave);

  const cuerpo = h('div', { class: 'leccion-cuerpo' }, modulo.contenido(), modulo.practica?.length ? montarPractica(l.clave, modulo.practica) : null);
  cuerpo.querySelectorAll(':scope > section > h2').forEach((t, i) => { t.dataset.n = String(i + 1).padStart(2, '0'); });
  const { nav, destruir: destruirRiel } = riel(cuerpo);
  const fin = h('nav', { class: 'navegacion-temas', 'aria-label': 'Otras lecciones' },
    enlaceLeccion(anterior, 'Anterior', 'anterior'), enlaceLeccion(siguiente, 'Siguiente', 'siguiente'));

  raiz.append(
    h('header', { class: 'leccion-cabeza' },
      h('p', { class: 'migas' },
        h('a', { class: 'migas-u', href: `#/u/${u.n}` }, `Unidad ${u.n}`),
        h('a', { href: `#/u/${u.n}` }, u.corto),
        h('span', { class: 'migas-pos' }, `Lección ${l.enUnidad} de ${u.lecciones.length}`)),
      h('h1', {}, l.titulo),
      h('p', { class: 'bajada' }, l.resumen),
      h('div', { class: 'leccion-objetivos' }, h('p', {}, 'Al terminar vas a poder'), h('ul', {}, l.objetivos.map((o) => h('li', {}, o))))),
    h('div', { class: 'leccion' }, cuerpo, nav),
    fin);

  // Llegar al final de la lección la marca como vista.
  const alFinal = new IntersectionObserver((entradas) => {
    if (entradas.some((e) => e.isIntersecting)) { avance.marcarVista(l.clave); alFinal.disconnect(); }
  });
  alFinal.observe(fin);
  return { destruir: () => { destruirRiel(); alFinal.disconnect(); modulo.destruir?.(); } };
}
