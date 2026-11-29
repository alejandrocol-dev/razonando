// «Practicá»: ejercicios que se corrigen solos. Cada lección exporta una lista y este módulo arma las tarjetas.
// Tipos de ejercicio:
//   { tipo: 'opcion', p, o: [textos], c: índice, e }            una correcta; se corrige al tocar
//   { tipo: 'vf', p, c: true | false, e }                       verdadero o falso
//   { tipo: 'multi', p, o: [textos], c: [índices], e }          todas las que correspondan
//   { tipo: 'num', p, r: número, e, sufijo }                    acepta 1,5 · 3/2 · 15.600
//   { tipo: 'texto', p, r: [aceptadas] | (texto) => bool, e, ayuda, teclas }   respuesta corta
//   { tipo: 'tarea', p, montar: ({ resolver }) => nodo, e }     un gráfico que avisa cuando quedó bien
//   { tipo: 'gen', generar: (azar) => ejercicio }               con números al azar y botón «Otro»
// Todos admiten id (para guardar el avance) y pista. Los textos usan las marcas de redaccion.js.

import { h, icono, ICONOS } from '../nucleo/dom.js';
import { aNodos } from '../temario/redaccion.js';
import { crearAzar } from '../nucleo/azar.js';
import { teclado } from './comunes.js';
import * as avance from '../nucleo/progreso.js';

const LETRAS = 'abcdef';

export function numero(texto) {
  const t = String(texto).trim().replace(/\s+/g, '').replace('−', '-');
  if (!t) return NaN;
  const partes = t.split('/');
  if (partes.length === 2) return numero(partes[0]) / numero(partes[1]);
  if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) return Number(t.replaceAll('.', ''));
  if (!/^-?\d*[.,]?\d+$/.test(t)) return NaN;
  return Number(t.replace(',', '.'));
}
export const normal = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.;]+/g, '');

// Para respuestas que son un conjunto escrito por extensión: no importan el orden, los espacios ni las llaves.
export const conjunto = (...elementos) => (texto) => {
  const t = String(texto).replace(/[{}()]/g, '').trim();
  const mios = t === '' || t === '∅' || /^vac/i.test(t) ? [] : t.split(/[,;]/).map((x) => x.trim().toLowerCase()).filter(Boolean);
  const meta = elementos.flat().map((x) => String(x).toLowerCase());
  return new Set(mios).size === meta.length && meta.every((x) => mios.includes(x));
};
export const porExtension = (lista) => (lista.length ? `$\\{${lista.join(', ')}\\}$` : '$\\varnothing$');

function tarjeta(clave, base, indice, alResolver) {
  let ej = base;
  let semilla = 1 + indice * 7919 + Math.floor(Math.random() * 1e6);
  const id = base.id ?? `e${indice + 1}`;
  const cuerpo = h('div', { class: 'ej-cuerpo' });
  const marca = h('span', { class: 'ej-marca', 'aria-hidden': 'true' }, String(indice + 1));
  const el = h('li', { class: 'ej' }, marca, cuerpo);
  const hecho = () => { el.classList.add('hecho'); marca.replaceChildren(icono(ICONOS.tilde)); avance.marcarHecho(clave, id); alResolver(); };
  if (avance.hecho(clave, id)) { el.classList.add('hecho'); marca.replaceChildren(icono(ICONOS.tilde)); }

  function armar() {
    ej = base.tipo === 'gen' ? { ...base.generar(crearAzar(semilla)), gen: true } : base;
    const devolucion = h('div', { class: 'ej-devolucion', 'aria-live': 'polite' });
    let intentos = 0;
    let cerrado = false;
    const responder = (ok, { parcial = '' } = {}) => {
      if (cerrado) return;
      intentos += 1;
      devolucion.className = `ej-devolucion ${ok ? 'ok' : 'no'}`;
      if (ok) {
        cerrado = true;
        devolucion.replaceChildren(h('p', {}, h('strong', {}, 'Bien. '), aNodos(ej.e ?? '')), otro());
        hecho();
        return;
      }
      const revelar = h('button', { type: 'button', class: 'boton-texto', onclick: () => {
        cerrado = true;
        devolucion.className = 'ej-devolucion visto';
        devolucion.replaceChildren(h('p', {}, h('strong', {}, 'La respuesta: '), aNodos(ej.sol ?? ej.e ?? '')), otro());
        el.querySelectorAll('.ej-entrada input, .ej-entrada button').forEach((x) => { x.disabled = true; });
      } }, 'Ver la respuesta');
      devolucion.replaceChildren(h('p', {}, h('strong', {}, 'Todavía no. '), parcial ? aNodos(parcial) : (ej.pista && intentos === 1 ? aNodos(ej.pista) : 'Revisalo y probá de nuevo.'), ' ',
        intentos >= 2 || !ej.pista ? revelar : null));
    };
    const otro = () => (ej.gen ? h('button', { type: 'button', class: 'boton chico secundario', onclick: () => { semilla += 1; armar(); } }, icono(ICONOS.dado), 'Otro parecido') : null);
    cuerpo.replaceChildren(
      h('div', { class: 'ej-enunciado' }, aNodos(ej.p)),
      h('div', { class: 'ej-entrada' }, entrada(ej, responder, () => cerrado, (ok) => { cerrado = true; devolucion.className = `ej-devolucion ${ok ? 'ok' : 'no'}`; devolucion.replaceChildren(h('p', {}, h('strong', {}, ok ? 'Bien. ' : 'No. '), aNodos(ej.e ?? '')), otro()); if (ok) hecho(); })),
      devolucion);
  }
  armar();
  return el;
}

// La zona donde se responde, según el tipo. «cerrar» corrige de una (sin segundo intento) para las de elegir.
function entrada(ej, responder, cerrado, cerrar) {
  if (ej.tipo === 'opcion' || ej.tipo === 'vf') {
    const opciones = ej.tipo === 'vf' ? ['Verdadero', 'Falso'] : ej.o;
    const correcta = ej.tipo === 'vf' ? (ej.c ? 0 : 1) : ej.c;
    const botones = opciones.map((texto, j) => h('button', { type: 'button', class: 'opcion', onclick: (e) => {
      if (cerrado()) return;
      botones.forEach((b, k) => { b.disabled = true; if (k === correcta) b.classList.add('correcta'); });
      if (j !== correcta) e.currentTarget.classList.add('incorrecta');
      cerrar(j === correcta);
    } }, ej.tipo === 'vf' ? null : h('span', { class: 'opcion-letra', 'aria-hidden': 'true' }, LETRAS[j]), h('span', {}, aNodos(texto))));
    return h('div', { class: `opciones${ej.tipo === 'vf' ? ' vf' : ''}`, role: 'group' }, botones);
  }
  if (ej.tipo === 'multi') {
    const elegidas = new Set();
    const botones = ej.o.map((texto, j) => h('button', { type: 'button', class: 'opcion', 'aria-pressed': 'false', onclick: (e) => {
      if (cerrado()) return;
      if (elegidas.has(j)) elegidas.delete(j); else elegidas.add(j);
      e.currentTarget.setAttribute('aria-pressed', String(elegidas.has(j)));
    } }, h('span', { class: 'opcion-letra cuadrada', 'aria-hidden': 'true' }), h('span', {}, aNodos(texto))));
    const comprobar = h('button', { type: 'button', class: 'boton chico', onclick: () => {
      const ok = ej.c.length === elegidas.size && ej.c.every((j) => elegidas.has(j));
      if (ok) botones.forEach((b, k) => { b.disabled = true; if (ej.c.includes(k)) b.classList.add('correcta'); });
      const sobran = [...elegidas].filter((j) => !ej.c.includes(j)).length;
      responder(ok, { parcial: sobran ? `Hay ${sobran === 1 ? 'una' : sobran} que no ${sobran === 1 ? 'corresponde' : 'corresponden'}.` : 'Te falta marcar alguna.' });
    } }, 'Comprobar');
    return h('div', { class: 'ej-multi' }, h('div', { class: 'opciones', role: 'group' }, botones), comprobar);
  }
  if (ej.tipo === 'num' || ej.tipo === 'texto') {
    const campo = h('input', { class: 'entrada', type: 'text', inputmode: ej.tipo === 'num' ? 'decimal' : 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
      placeholder: ej.ayuda ?? (ej.tipo === 'num' ? 'Un número' : ''), 'aria-label': 'Tu respuesta' });
    const comprobar = () => {
      const t = campo.value.trim();
      if (!t) { campo.focus(); return; }
      let ok = false;
      if (ej.tipo === 'num') ok = Math.abs(numero(t) - ej.r) <= (ej.tol ?? 1e-9) * Math.max(1, Math.abs(ej.r));
      else if (typeof ej.r === 'function') { try { ok = Boolean(ej.r(t)); } catch { ok = false; } }
      else ok = ej.r.some((x) => normal(x) === normal(t));
      campo.setAttribute('aria-invalid', String(!ok));
      if (ok) campo.disabled = true;
      responder(ok);
    };
    campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') comprobar(); });
    return h('div', { class: 'ej-respuesta' },
      h('div', { class: 'ej-linea' }, ej.prefijo ? h('span', { class: 'ej-prefijo' }, aNodos(ej.prefijo)) : null, campo, ej.sufijo ? h('span', { class: 'ej-sufijo' }, aNodos(ej.sufijo)) : null,
        h('button', { type: 'button', class: 'boton chico', onclick: comprobar }, 'Comprobar')),
      ej.teclas ? teclado(ej.teclas, campo) : null);
  }
  if (ej.tipo === 'tarea') return ej.montar({ resolver: (ok, parcial) => responder(ok, { parcial }) });
  return h('p', {}, 'Ejercicio sin tipo.');
}

export function montarPractica(clave, ejercicios, { titulo = 'Practicá', id = 'practica' } = {}) {
  const cuenta = h('span', { class: 'practica-cuenta', 'aria-live': 'polite' });
  const puntos = h('span', { class: 'practica-puntos', 'aria-hidden': 'true' });
  const pintar = () => {
    const hechos = ejercicios.filter((e, i) => avance.hecho(clave, e.id ?? `e${i + 1}`)).length;
    cuenta.textContent = `${hechos} de ${ejercicios.length} resueltos`;
    puntos.replaceChildren(...ejercicios.map((e, i) => h('i', { class: avance.hecho(clave, e.id ?? `e${i + 1}`) ? 'si' : '' })));
  };
  const lista = h('ol', { class: 'practica-lista' }, ejercicios.map((e, i) => tarjeta(clave, e, i, pintar)));
  pintar();
  return h('section', { class: 'practica leccion-seccion', id: `s-${id}`, 'aria-labelledby': `t-${id}` },
    h('h2', { id: `t-${id}` }, titulo),
    h('p', { class: 'practica-cabeza' }, h('span', {}, 'Se corrige al instante. Si te trabás, pedí la pista; si no sale, mirá la respuesta y probá con otro.'), puntos, cuenta),
    lista);
}
