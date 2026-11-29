// Matemática con KaTeX (en vendor/, cargado por index.html antes que los módulos).

// Atajos para la notación de la cátedra.
const MACROS = {
  '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\R': '\\mathbb{R}',
  '\\xor': '\\veebar', '\\vacio': '\\varnothing', '\\dsim': '\\oplus', '\\pbool': '\\odot',
  '\\sii': '\\Leftrightarrow', '\\imp': '\\Rightarrow', '\\ent': '\\therefore',
};

// m('p \\to q') devuelve un nodo con la fórmula. Con { bloque: true } va centrada en su propia línea.
export function m(tex, { bloque = false, clase = '' } = {}) {
  const el = document.createElement(bloque ? 'div' : 'span');
  // Una fórmula en línea muy larga no puede cortarse: si no entra en la columna, se desplaza sola en vez de salirse.
  el.className = `${bloque ? 'mate-bloque' : `mate${String(tex).length > 60 ? ' mate-larga' : ''}`} ${clase}`.trim();
  if (!globalThis.katex) { el.textContent = String(tex); return el; }
  try {
    globalThis.katex.render(String(tex), el, { displayMode: bloque, throwOnError: false, strict: false, trust: true, macros: { ...MACROS } });
  } catch { el.textContent = String(tex); }
  return el;
}

// Plantillas etiquetadas (cadenas crudas: la matemática se escribe con una sola barra): M`p \to q` y F`\sum_{i=1}^{n} i`.
export const M = (cadenas, ...valores) => m(String.raw(cadenas, ...valores));
export const F = (cadenas, ...valores) => m(String.raw(cadenas, ...valores), { bloque: true });

// Números grandes con separador de miles, como los escribe la cátedra (1.715.456).
export const fmt = (n) => (typeof n === 'bigint' ? n.toLocaleString('es-AR') : Number(n).toLocaleString('es-AR', { maximumFractionDigits: 6 }));
