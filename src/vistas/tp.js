// El TP paso a paso: ejercicios del trabajo práctico de cada unidad, resueltos con los mismos gráficos de las lecciones.
// Cada src/temario/tpN.js exporta intro y ejercicios(): [{ n, titulo, enunciado, pasos, probar, pie, leccion }].

import { h, reducido } from '../nucleo/dom.js';
import { UNIDADES, HERRAMIENTAS, leccion } from '../temario/temario.js';
import { aNodos, resuelto, fig } from '../temario/redaccion.js';

export async function montarTp(raiz, u) {
  const mod = await import(`../temario/tp${u.n}.js`);
  const ejercicios = mod.ejercicios();
  const hta = HERRAMIENTAS.find((x) => x.u === u.n);
  const ir = (n) => {
    const el = document.getElementById(`tp-ej-${n}`);
    el?.scrollIntoView({ behavior: reducido() ? 'auto' : 'smooth', block: 'start' });
    el?.querySelector('h2')?.focus({ preventScroll: true });
  };
  const anterior = UNIDADES[u.n - 2];
  const siguiente = UNIDADES[u.n];
  raiz.append(
    h('header', { class: 'leccion-cabeza tp-cabeza' },
      h('p', { class: 'migas' }, h('a', { class: 'migas-u', href: `#/u/${u.n}` }, `Unidad ${u.n}`), h('a', { href: `#/u/${u.n}` }, u.corto), h('span', { class: 'migas-pos' }, 'Práctica')),
      h('h1', {}, `El TP ${u.n} paso a paso`),
      h('p', { class: 'bajada' }, aNodos(mod.intro)),
      h('p', { class: 'tp-consejo' }, 'Antes de destapar cada paso, intentalo en papel. Si te trabás, mirá un paso y volvé a intentar el resto.')),
    h('nav', { class: 'tp-indice', 'aria-label': 'Ejercicios de este TP' }, h('p', {}, `${ejercicios.length} ejercicios`),
      h('ol', {}, ejercicios.map((e) => h('li', {}, h('button', { type: 'button', onclick: () => ir(e.n) }, h('b', {}, e.n), aNodos(e.titulo)))))),
    h('div', { class: 'tp-lista' }, ejercicios.map((e) => {
      const l = e.leccion ? leccion(u.n, e.leccion) : null;
      return h('section', { class: 'tp-ej', id: `tp-ej-${e.n}`, 'aria-labelledby': `tp-t-${e.n}` },
        h('h2', { id: `tp-t-${e.n}`, tabindex: '-1' }, h('span', { class: 'tp-n' }, `Ejercicio ${e.n}`), aNodos(e.titulo)),
        resuelto(null, e.enunciado, ...e.pasos),
        e.probar ? fig(e.probarTitulo ?? 'Probalo', e.probar, e.pie) : null,
        l ? h('p', { class: 'tp-teoria' }, 'La teoría: ', h('a', { href: l.href }, l.titulo), '.') : null);
    })),
    h('aside', { class: 'tp-cierre' },
      hta ? h('p', {}, 'Para verificar los ejercicios que no están acá: ', h('a', { href: `#/lab/${hta.id}` }, `${hta.titulo}, en el laboratorio`), '.') : null),
    h('nav', { class: 'navegacion-temas', 'aria-label': 'Otros TP' },
      anterior ? h('a', { href: `#/u/${anterior.n}/tp`, class: 'enlace-tema anterior', dataset: { u: anterior.n } }, h('span', {}, 'TP anterior'), `TP ${anterior.n} · ${anterior.corto}`) : h('span'),
      siguiente ? h('a', { href: `#/u/${siguiente.n}/tp`, class: 'enlace-tema siguiente', dataset: { u: siguiente.n } }, h('span', {}, 'TP siguiente'), `TP ${siguiente.n} · ${siguiente.corto}`) : h('span')));
  return null;
}
