// Controles que comparten los gráficos: monedas de verdad, segmentados, campos, teclado de símbolos y secuencias animadas.

import { h, icono, ICONOS, reducido } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';

// Una moneda: llena vale 1 (verdadero), hueca vale 0 (falso). Con alCambiar es un botón que se da vuelta.
export function moneda(valor = 0, alCambiar = null, { etiqueta = '', clase = '' } = {}) {
  let v = valor ? 1 : 0;
  const el = h(alCambiar ? 'button' : 'span', { class: `moneda ${clase}`.trim(), type: alCambiar ? 'button' : null }, String(v));
  const pintar = (girar) => {
    el.textContent = String(v);
    el.classList.toggle('v1', v === 1);
    if (alCambiar) { el.setAttribute('aria-pressed', String(v === 1)); if (etiqueta) el.setAttribute('aria-label', `${etiqueta}: ${v === 1 ? 'verdadero (1)' : 'falso (0)'}`); }
    if (girar && !reducido()) { el.classList.remove('gira'); void el.offsetWidth; el.classList.add('gira'); }
  };
  if (alCambiar) el.addEventListener('click', () => { v ^= 1; pintar(true); alCambiar(v); });
  el.poner = (nuevo) => { const n = nuevo ? 1 : 0; if (n !== v) { v = n; pintar(true); } };
  el.valor = () => v;
  pintar(false);
  return el;
}

// Una moneda con el nombre de su variable al lado: p ●
export function llave(nombre, valor, alCambiar) {
  const mon = moneda(valor, alCambiar, { etiqueta: nombre });
  const el = h('label', { class: 'llave' }, h('span', { class: 'llave-nombre' }, m(nombre)), mon);
  el.poner = mon.poner; el.valor = mon.valor;
  return el;
}

// Elegir una entre pocas opciones. opciones: [[valor, texto]] o [valor].
export function segmentado(opciones, inicial, alCambiar, { etiqueta = '', clase = '' } = {}) {
  let actual = inicial;
  const botones = opciones.map((o) => {
    const [valor, texto] = Array.isArray(o) ? o : [o, String(o)];
    const b = h('button', { type: 'button', 'aria-pressed': String(valor === actual), onclick: () => { if (valor !== actual) { elegir(valor); alCambiar?.(valor); } } }, texto);
    b.valor = valor;
    return b;
  });
  function elegir(v) { actual = v; botones.forEach((b) => b.setAttribute('aria-pressed', String(b.valor === v))); }
  const el = h('div', { class: `segmentado ${clase}`.trim(), role: 'group', 'aria-label': etiqueta || null }, botones);
  el.elegir = elegir; el.valor = () => actual;
  return el;
}

export function campo(rotulo, { valor = '', alCambiar, tipo = 'text', clase = '', ancho, ...resto } = {}) {
  const entrada = h('input', { class: `entrada ${clase}`.trim(), type: tipo, value: String(valor), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', ...resto,
    oninput: () => alCambiar?.(entrada.value) });
  if (ancho) entrada.style.width = ancho;
  const el = h('label', { class: 'campo' }, rotulo ? h('span', {}, rotulo) : null, entrada);
  el.entrada = entrada; el.valor = () => entrada.value; el.poner = (v) => { entrada.value = String(v); };
  return el;
}

// Un número con − y +, entre un mínimo y un máximo.
export function contador(rotulo, valor, { min = 0, max = 99, alCambiar, paso = 1 } = {}) {
  let v = valor;
  const cifra = h('output', { class: 'contador-valor' }, String(v));
  const menos = h('button', { type: 'button', class: 'contador-boton', 'aria-label': `Menos ${rotulo}`, onclick: () => mover(-paso) }, icono(ICONOS.menos));
  const mas = h('button', { type: 'button', class: 'contador-boton', 'aria-label': `Más ${rotulo}`, onclick: () => mover(paso) }, icono(ICONOS.mas));
  const pintar = () => { cifra.textContent = String(v); menos.disabled = v <= min; mas.disabled = v >= max; };
  function mover(d) { const n = Math.min(max, Math.max(min, v + d)); if (n !== v) { v = n; pintar(); alCambiar?.(v); } }
  pintar();
  const el = h('div', { class: 'contador' }, h('span', { class: 'contador-rotulo' }, rotulo), h('div', { class: 'contador-caja' }, menos, cifra, mas));
  el.valor = () => v; el.poner = (n) => { v = Math.min(max, Math.max(min, n)); pintar(); };
  return el;
}

// Teclas que escriben símbolos en un campo, en donde esté el cursor.
export function teclado(simbolos, entrada, alEscribir) {
  return h('div', { class: 'teclado', role: 'group', 'aria-label': 'Símbolos' }, simbolos.map((sim) => {
    const [texto, inserta = texto, nombre = texto] = Array.isArray(sim) ? sim : [sim];
    return h('button', { type: 'button', class: 'tecla', 'aria-label': nombre, title: nombre, onclick: () => {
      const a = entrada.selectionStart ?? entrada.value.length;
      const b = entrada.selectionEnd ?? a;
      entrada.value = entrada.value.slice(0, a) + inserta + entrada.value.slice(b);
      entrada.focus();
      entrada.setSelectionRange(a + inserta.length, a + inserta.length);
      alEscribir?.(entrada.value);
    } }, texto);
  }));
}

export const SIMBOLOS_LOGICA = [['¬', '¬', 'negación (también ~)'], ['∧', ' ∧ ', 'y (también ^)'], ['∨', ' ∨ ', 'o (también v)'], ['⊻', ' ⊻ ', 'o excluyente'], ['→', ' → ', 'entonces (también ->)'], ['↔', ' ↔ ', 'si y solo si (también <->)'], '(', ')', 'p', 'q', 'r', 's'];
export const SIMBOLOS_CONJUNTOS = [['∪', ' ∪ ', 'unión (también u)'], ['∩', ' ∩ ', 'intersección (también n)'], ['−', ' − ', 'diferencia'], ['⊕', ' ⊕ ', 'diferencia simétrica'], ['′', '′', "complemento (también ')"], '(', ')', 'A', 'B', 'C'];

// Una línea de estado con lugar fijo: los mensajes cambian sin empujar nada.
export const estado = (clase = '') => h('p', { class: `estado ${clase}`.trim(), 'aria-live': 'polite' });

// Una fila de ejemplos para cargar con un toque.
export const ejemplos = (lista, alElegir, rotulo = 'Probá con') => h('div', { class: 'ejemplos' }, h('span', { class: 'ejemplos-rotulo' }, rotulo),
  lista.map((x) => { const [texto, valor = texto] = Array.isArray(x) ? x : [x]; return h('button', { type: 'button', class: 'ejemplo', onclick: () => alElegir(valor) }, texto); }));

// Corre pasos con una pausa entre cada uno; se puede detener. Con movimiento reducido, hace todos de una.
export function secuencia(pasos, ms = 420, alTerminar) {
  let i = 0;
  let reloj = 0;
  let vivo = true;
  const avanzar = () => {
    if (!vivo) return;
    if (i >= pasos.length) { alTerminar?.(); return; }
    pasos[i](); i += 1;
    reloj = setTimeout(avanzar, ms);
  };
  if (reducido()) { pasos.forEach((p) => p()); alTerminar?.(); } else avanzar();
  return { detener: () => { vivo = false; clearTimeout(reloj); } };
}

// Controles para una animación por pasos: anterior, reproducir o pausar, siguiente, y «paso 3 de 8».
export function pasoAPaso(total, alMostrar, { ms = 900, inicial = 0 } = {}) {
  let i = inicial;
  let reloj = 0;
  const cuenta = h('span', { class: 'pasos-cuenta', 'aria-live': 'polite' });
  const atras = h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Paso anterior', onclick: () => ir(i - 1, true) }, icono(ICONOS.izquierda));
  const adelante = h('button', { type: 'button', class: 'boton-icono', 'aria-label': 'Paso siguiente', onclick: () => ir(i + 1, true) }, icono(ICONOS.derecha));
  const jugar = h('button', { type: 'button', class: 'boton chico secundario', onclick: () => (reloj ? pausar() : reproducir()) });
  const pintarJugar = () => vaciarBoton(jugar, reloj ? ICONOS.pausa : (i >= total - 1 ? ICONOS.reiniciar : ICONOS.reproducir), reloj ? 'Pausar' : (i >= total - 1 ? 'De nuevo' : 'Reproducir'));
  function ir(n, manual) {
    if (manual) pausar();
    i = Math.min(total - 1, Math.max(0, n));
    cuenta.textContent = `Paso ${i + 1} de ${total}`;
    atras.disabled = i === 0; adelante.disabled = i === total - 1;
    alMostrar(i);
    pintarJugar();
  }
  function pausar() { clearInterval(reloj); reloj = 0; pintarJugar(); }
  function reproducir() {
    if (i >= total - 1) ir(0);
    reloj = setInterval(() => { if (i >= total - 1) pausar(); else ir(i + 1); }, ms);
    pintarJugar();
  }
  const el = h('div', { class: 'pasos-controles' }, atras, jugar, adelante, cuenta);
  el.ir = ir; el.pausar = pausar; el.reproducir = reproducir; el.actual = () => i;
  el.cambiarTotal = (n) => { total = n; ir(Math.min(i, n - 1)); };
  ir(i);
  return el;
}
function vaciarBoton(b, d, texto) { b.replaceChildren(icono(d), texto); }
