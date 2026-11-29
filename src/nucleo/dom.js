// Ayudantes mínimos para armar DOM y SVG sin plantillas de texto.

export function h(tag, props = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'style' && typeof v === 'object') Object.entries(v).forEach(([p, x]) => el.style.setProperty(p, x));
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected' || k === 'hidden') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...nodos(hijos));
  return el;
}

export function nodos(hijos) {
  return hijos.flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false && x !== '')
    .map((x) => (typeof x === 'string' || typeof x === 'number' ? document.createTextNode(String(x)) : x));
}

export const vaciar = (el, ...hijos) => { el.replaceChildren(...nodos(hijos)); return el; };
export const enfocable = (e) => ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName) || e.target?.isContentEditable;

// SVG: mismo uso que h(), pero en el espacio de nombres de SVG.
const NS = 'http://www.w3.org/2000/svg';
export function s(tag, attrs = {}, ...hijos) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...nodos(hijos));
  return el;
}
export const texto = (x, y, contenido, attrs = {}) => s('text', { x, y, ...attrs }, String(contenido));

export const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const dos = (n) => String(n).padStart(2, '0');
export const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

// Ícono de trazo (24×24), decorativo: el texto o el aria-label del botón lo nombran.
export const icono = (d, clase = '') => s('svg', { viewBox: '0 0 24 24', class: `icono ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' }, s('path', { d }));
export const ICONOS = {
  menu: 'M4 7h16M4 12h16M4 17h10',
  cerrar: 'M6 6l12 12M18 6L6 18',
  izquierda: 'M15 6l-6 6 6 6',
  derecha: 'M9 6l6 6-6 6',
  flecha: 'M5 12h14M13 6l6 6-6 6',
  pausa: 'M9 5v14M15 5v14',
  reproducir: 'M8 5.5v13l10.5-6.5z',
  reiniciar: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5',
  dado: 'M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01',
  tilde: 'M5 12.5l4.5 4.5L19 7.5',
  cruz: 'M7 7l10 10M17 7L7 17',
  pista: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2h5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z',
  ojo: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  mas: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  borrar: 'M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7',
  lab: 'M9 3h6M10 3v6l-5 9.5a1.6 1.6 0 0 0 1.4 2.5h11.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3M7.5 15h9',
  libro: 'M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',
};
