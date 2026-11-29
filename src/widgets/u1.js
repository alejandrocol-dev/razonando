// Gráficos de la unidad 1: conectivos, tablas de verdad, equivalencias, derivaciones con leyes, razonamientos, cuantificadores, circuitos y compuertas.

import { h, s, texto as textoSvg, vaciar } from '../nucleo/dom.js';
import { m } from '../nucleo/mate.js';
import { rico } from '../temario/redaccion.js';
import { moneda, llave, campo, teclado, SIMBOLOS_LOGICA, estado, ejemplos, pasoAPaso, segmentado } from './comunes.js';
import { analizar, intentar, tabla, clasificar, equivalentes, razonamiento, variables, evaluar, aTexto, aTex, tex, asignaciones, SIGNO, NOMBRE } from '../logica/formulas.js';

const REGLA = {
  no: 'vale lo contrario.', y: 'vale 1 solo cuando las dos partes valen 1.', o: 'vale 0 solo cuando las dos partes valen 0.',
  xo: 'vale 1 cuando las dos partes valen distinto.', si: 'vale 0 solo cuando el antecedente vale 1 y el consecuente vale 0.', sii: 'vale 1 cuando las dos partes valen lo mismo.',
};
const celda = (v, extra = '') => h('td', { class: `v${v} ${extra}`.trim() }, String(v));
const asigTexto = (asig) => Object.entries(asig).map(([k, v]) => `${k} = ${v}`).join(', ');

// ——— Los conectivos, con una frase de ejemplo ———
export function conectivos({ sujeto = 'Luis', vp = 'circula en moto', vq = 'usa casco' } = {}) {
  const FILAS = [
    ['¬p', `${sujeto} no ${vp}.`], ['p ∧ q', `${sujeto} ${vp} y ${vq}.`], ['p ∨ q', `${sujeto} ${vp} o ${vq} (o las dos cosas).`],
    ['p ⊻ q', `${sujeto} o ${vp} o ${vq}, pero no las dos cosas.`], ['p → q', `Si ${sujeto} ${vp}, entonces ${vq}.`], ['p ↔ q', `${sujeto} ${vp} si y solo si ${vq}.`],
  ].map(([f, frase]) => ({ arbol: analizar(f), frase, mon: moneda(0), fila: null }));
  const p = `${sujeto} ${vp}`; const q = `${sujeto} ${vq}`;
  const v = { p: 1, q: 1 };
  const cuerpo = h('tbody', {}, FILAS.map((f) => { f.fila = h('tr', {}, h('th', { scope: 'row' }, m(aTex(f.arbol))), h('td', { class: 'con-nombre' }, NOMBRE[f.arbol.t]), h('td', {}, f.frase), h('td', { class: 'con-valor' }, f.mon)); return f.fila; }));
  const pintar = () => FILAS.forEach((f) => { const r = evaluar(f.arbol, v); f.mon.poner(r); f.fila.classList.toggle('cierta', r === 1); });
  pintar();
  return h('div', { class: 'w w-conectivos' },
    h('div', { class: 'w-controles' },
      h('div', { class: 'con-prop' }, llave('p', v.p, (x) => { v.p = x; pintar(); }), h('span', {}, `«${p}»`)),
      h('div', { class: 'con-prop' }, llave('q', v.q, (x) => { v.q = x; pintar(); }), h('span', {}, `«${q}»`))),
    h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla con-tabla' },
      h('thead', {}, h('tr', {}, ['Fórmula', 'Se llama', 'Se lee', 'Vale'].map((c) => h('th', { scope: 'col' }, c)))), cuerpo)));
}

// ——— Tabla de verdad ———
// editable: deja escribir la fórmula · pasos: se arma columna por columna · minimo: muestra solo los paréntesis que exige la jerarquía.
export function tablaVerdad({ formula = 'p → q', editable = false, pasos = false, lista = null, minimo = false, alCambiar = null } = {}) {
  const zona = h('div', { class: 'tv-zona' });
  const linea = estado('tv-estado');
  const veredicto = h('p', { class: 'tv-veredicto' });
  let controles = null;

  function pintar(fuente) {
    const { arbol, error } = intentar(fuente);
    if (error) { vaciar(zona, h('p', { class: 'w-error' }, error)); veredicto.replaceChildren(); linea.textContent = ''; controles?.replaceWith(controles = h('div')); return; }
    alCambiar?.(arbol);
    const t = tabla(arbol);
    if (t.vars.length > 5) { vaciar(zona, h('p', { class: 'w-error' }, 'Hasta 5 variables: con más, la tabla pasa de 32 renglones.')); return; }
    const cols = t.columnas.length ? t.columnas : [arbol];
    const ths = cols.map((c, k) => h('th', { scope: 'col', class: k === cols.length - 1 ? 'tv-final' : 'tv-sub', tabindex: '0', onclick: () => enfocar(k), onkeydown: (e) => { if (e.key === 'Enter') enfocar(k); } }, m(aTex(c, { minimo }))));
    const filas = t.filas.map((f, i) => h('tr', {}, h('th', { class: 'tv-n', scope: 'row' }, String(i + 1)), t.vars.map((x) => celda(f.asig[x], 'tv-var')),
      cols.map((c, k) => celda(t.columnas.length ? f.valores[k] : evaluar(arbol, f.asig), k === cols.length - 1 ? 'tv-final' : 'tv-sub'))));
    const tablaEl = h('table', { class: 'tv' }, h('thead', {}, h('tr', {}, h('th', { class: 'tv-n' }, 'n.º'), t.vars.map((x) => h('th', { scope: 'col', class: 'tv-var' }, m(x))), ths)), h('tbody', {}, filas));
    vaciar(zona, h('div', { class: 'tabla-envoltura' }, tablaEl));
    const base = 1 + t.vars.length;
    const columna = (k) => [ths[k], ...filas.map((tr) => tr.children[base + k])];
    const indiceDe = (nodo) => (nodo.t === 'var' ? { variable: t.vars.indexOf(nodo.n) } : { sub: cols.findIndex((c) => aTexto(c) === aTexto(nodo)) });

    function enfocar(k) {
      tablaEl.querySelectorAll('.tv-foco, .tv-fuente').forEach((x) => x.classList.remove('tv-foco', 'tv-fuente'));
      const nodo = cols[k];
      columna(k).forEach((x) => x.classList.add('tv-foco'));
      [nodo.a, nodo.b].filter(Boolean).forEach((hijo) => {
        const { variable, sub } = indiceDe(hijo);
        if (variable >= 0) [tablaEl.querySelector(`thead th:nth-child(${2 + variable})`), ...filas.map((tr) => tr.children[1 + variable])].forEach((x) => x?.classList.add('tv-fuente'));
        else if (sub >= 0) columna(sub).forEach((x) => x.classList.add('tv-fuente'));
      });
      vaciar(linea, m(aTex(nodo, { minimo })), ' es una ', h('strong', {}, NOMBRE[nodo.t] ?? 'proposición'), nodo.t in REGLA ? `: ${REGLA[nodo.t]}` : '.', ' Se calcula con las columnas resaltadas.');
    }
    const clase = clasificar(arbol);
    const unos = t.filas.filter((f) => evaluar(arbol, f.asig) === 1).length;
    const resumen = () => vaciar(veredicto, h('span', { class: `sello ${{ tautología: 'sello-taut', contradicción: 'sello-cont', contingencia: 'sello-neutro' }[clase]}` }, clase),
      clase === 'tautología' ? 'La última columna es toda 1: es verdadera en todos los casos.' : clase === 'contradicción' ? 'La última columna es toda 0: es falsa en todos los casos.'
        : `Vale 1 en ${unos} de ${t.filas.length} renglones y 0 en el resto: depende de los valores.`);
    const nuevo = pasos ? pasoAPaso(cols.length + 1, (i) => {
      cols.forEach((_, k) => columna(k).forEach((x) => x.classList.toggle('tv-oculta', k >= i)));
      if (i === 0) { tablaEl.querySelectorAll('.tv-foco, .tv-fuente').forEach((x) => x.classList.remove('tv-foco', 'tv-fuente')); vaciar(linea, `Con ${t.vars.length} variable${t.vars.length === 1 ? '' : 's'} hay 2${['', '', '²', '³', '⁴', '⁵'][t.vars.length] ?? ''} = ${t.filas.length} renglones: todas las combinaciones de 0 y 1.`); veredicto.replaceChildren(); } else { enfocar(i - 1); if (i === cols.length) resumen(); else veredicto.replaceChildren(); }
    }, { ms: 1500, inicial: cols.length }) : h('div');
    if (controles) controles.replaceWith(nuevo);
    controles = nuevo;
    if (!pasos) { resumen(); vaciar(linea, 'Tocá el encabezado de una columna para ver de dónde sale.'); }
  }

  const entrada = editable ? campo('Fórmula', { valor: formula, alCambiar: pintar, 'aria-label': 'Fórmula lógica' }) : null;
  controles = h('div');
  const el = h('div', { class: 'w w-tv' },
    editable ? h('div', { class: 'w-controles apilados' }, entrada, teclado(SIMBOLOS_LOGICA, entrada.entrada, pintar)) : null,
    lista ? ejemplos(lista, (f) => { entrada?.poner(f); pintar(f); }) : null,
    zona, controles, veredicto, linea);
  pintar(formula);
  el.poner = (f) => { entrada?.poner(f); pintar(f); };
  return el;
}

// Una tabla donde la última columna la completa quien estudia (para «Practicá»).
export function tablaParaCompletar(formula, { resolver }) {
  const arbol = analizar(formula);
  const t = tabla(arbol);
  const mons = t.filas.map(() => moneda(0, () => {}));
  const filas = t.filas.map((f, i) => h('tr', {}, t.vars.map((x) => celda(f.asig[x], 'tv-var')), h('td', { class: 'tv-final' }, mons[i])));
  const comprobar = () => {
    const mal = t.filas.map((f, i) => (mons[i].valor() === evaluar(arbol, f.asig) ? null : i)).filter((x) => x !== null);
    filas.forEach((tr, i) => tr.classList.toggle('tv-mal', mal.includes(i)));
    resolver(mal.length === 0, mal.length === 1 ? 'Hay un renglón que no coincide (está marcado).' : `Hay ${mal.length} renglones que no coinciden (están marcados).`);
  };
  return h('div', { class: 'w-tv completar' }, h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tv' },
    h('thead', {}, h('tr', {}, t.vars.map((x) => h('th', { class: 'tv-var' }, m(x))), h('th', { class: 'tv-final' }, m(aTex(arbol))))), h('tbody', {}, filas))),
  h('button', { type: 'button', class: 'boton chico', onclick: comprobar }, 'Comprobar'));
}

// ——— ¿Dos fórmulas dicen lo mismo? ———
export function equivalencia({ a = 'p → q', b = '¬p ∨ q', editable = true, lista = null } = {}) {
  const zona = h('div', { class: 'eq-zona' });
  const veredicto = h('p', { class: 'tv-veredicto' });
  const ca = campo('Fórmula A', { valor: a, alCambiar: () => pintar() });
  const cb = campo('Fórmula B', { valor: b, alCambiar: () => pintar() });
  let foco = ca.entrada;
  [ca, cb].forEach((c) => c.entrada.addEventListener('focus', () => { foco = c.entrada; }));
  // Las teclas de símbolos escriben en el campo que tuvo el foco por última vez.
  const conFoco = { get value() { return foco.value; }, set value(x) { foco.value = x; }, get selectionStart() { return foco.selectionStart; }, get selectionEnd() { return foco.selectionEnd; }, focus: () => foco.focus(), setSelectionRange: (x, y) => foco.setSelectionRange(x, y) };
  function pintar() {
    const A = intentar(ca.valor()); const B = intentar(cb.valor());
    if (A.error || B.error) { vaciar(zona, h('p', { class: 'w-error' }, A.error ? `A: ${A.error}` : `B: ${B.error}`)); veredicto.replaceChildren(); return; }
    const vars = variables(A.arbol, B.arbol);
    if (vars.length > 5) { vaciar(zona, h('p', { class: 'w-error' }, 'Hasta 5 variables.')); return; }
    const r = equivalentes(A.arbol, B.arbol);
    const filas = asignaciones(vars).map((asig) => {
      const va = evaluar(A.arbol, asig); const vb = evaluar(B.arbol, asig);
      return h('tr', { class: va === vb ? '' : 'tv-mal' }, vars.map((x) => celda(asig[x], 'tv-var')), celda(va, 'tv-final'), celda(vb, 'tv-final'), h('td', { class: `eq-igual ${va === vb ? 'si' : 'no'}` }, va === vb ? '=' : '≠'));
    });
    vaciar(zona, h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tv' },
      h('thead', {}, h('tr', {}, vars.map((x) => h('th', { class: 'tv-var' }, m(x))), h('th', { class: 'tv-final' }, m(aTex(A.arbol))), h('th', { class: 'tv-final' }, m(aTex(B.arbol))), h('th', {}, ''))), h('tbody', {}, filas))));
    vaciar(veredicto, h('span', { class: `sello ${r.si ? 'sello-taut' : 'sello-cont'}` }, r.si ? 'equivalentes' : 'no equivalentes'),
      r.si ? rico(`Las dos columnas coinciden en los ${filas.length} renglones: $${aTex(A.arbol)} \\Leftrightarrow ${aTex(B.arbol)}$.`)
        : `Difieren, por ejemplo, cuando ${asigTexto(r.contra)}. Alcanza un solo renglón distinto para que no sean equivalentes.`);
  }
  const el = h('div', { class: 'w w-eq' },
    editable ? h('div', { class: 'w-controles apilados' }, h('div', { class: 'eq-campos' }, ca, cb), teclado(SIMBOLOS_LOGICA, conFoco, () => pintar())) : null,
    lista ? ejemplos(lista.map(([x, y]) => [`${x}  ·  ${y}`, [x, y]]), ([x, y]) => { ca.poner(x); cb.poner(y); pintar(); }) : null, zona, veredicto);
  pintar();
  return el;
}

// ——— Una demostración con leyes, renglón por renglón ———
// pasos: [[fórmula, 'ley que se usó para llegar'], …]. En desarrollo avisa por consola si algún renglón no equivale al primero.
export function derivacion(inicio, pasos, { signo = '\\Leftrightarrow', escribir = tex, verificar = (a, b) => equivalentes(analizar(a), analizar(b)).si } = {}) {
  try {
    pasos.forEach(([f]) => { if (!verificar(inicio, f)) console.warn('Derivación: este renglón no equivale al de partida:', inicio, '→', f); });
  } catch (e) { console.warn('Derivación con una fórmula que no se pudo leer:', inicio, e.message); }
  const filas = pasos.map(([f, ley], i) => h('li', { class: 'der-paso', hidden: true }, h('span', { class: 'der-signo' }, m(signo)), h('span', { class: 'der-formula' }, m(escribir(f))), h('span', { class: 'der-ley' }, ley), h('span', { class: 'sr-only' }, `Paso ${i + 1}`)));
  let vistos = 0;
  const cuenta = h('span', { class: 'resuelto-cuenta' });
  const sig = h('button', { type: 'button', class: 'boton chico', onclick: () => mostrar(vistos + 1) });
  const todo = h('button', { type: 'button', class: 'boton chico secundario', onclick: () => mostrar(vistos === pasos.length ? 0 : pasos.length) });
  function mostrar(n) {
    vistos = n;
    filas.forEach((li, i) => { const antes = li.hidden; li.hidden = i >= n; li.classList.toggle('nuevo', antes && !li.hidden); });
    sig.hidden = n === pasos.length; sig.textContent = n === 0 ? 'Primer paso' : 'Siguiente paso';
    todo.textContent = n === pasos.length ? 'Ocultar' : 'Ver todo';
    cuenta.textContent = `${n} de ${pasos.length}`;
  }
  mostrar(0);
  return h('div', { class: 'w w-der' }, h('ol', { class: 'der-lista' }, h('li', { class: 'der-paso der-inicio' }, h('span', { class: 'der-signo' }), h('span', { class: 'der-formula' }, m(escribir(inicio))), h('span', { class: 'der-ley' }, 'se parte de acá')), filas),
    h('p', { class: 'resuelto-controles' }, sig, todo, cuenta));
}

// ——— Un razonamiento: premisas, conclusión y si es válido ———
export function razonamientoVisor({ premisas = ['p → q', 'p'], conclusion = 'q', editable = false, lista = null } = {}) {
  const zona = h('div', { class: 'raz-zona' });
  const cp = campo('Premisas (una por línea o separadas por ;)', { valor: premisas.join(' ; '), alCambiar: () => pintar() });
  const cc = campo('Conclusión', { valor: conclusion, alCambiar: () => pintar() });
  function pintar() {
    const textos = cp.valor().split(/[;\n]/).map((x) => x.trim()).filter(Boolean);
    const P = textos.map(intentar); const C = intentar(cc.valor());
    const mal = [...P, C].find((x) => x.error);
    if (mal || !P.length) { vaciar(zona, h('p', { class: 'w-error' }, mal?.error ?? 'Escribí al menos una premisa.')); return; }
    const r = razonamiento(P.map((x) => x.arbol), C.arbol);
    if (r.vars.length > 5) { vaciar(zona, h('p', { class: 'w-error' }, 'Hasta 5 variables.')); return; }
    const esquema = h('div', { class: 'raz-esquema', role: 'img', 'aria-label': 'El razonamiento' }, P.map((x) => h('div', { class: 'raz-premisa' }, m(aTex(x.arbol)))), h('div', { class: 'raz-conclusion' }, m(`\\therefore\\ ${aTex(C.arbol)}`)));
    const filas = r.filas.map((f) => h('tr', { class: f.falla ? 'tv-mal' : f.critica ? 'raz-critica' : 'raz-fuera' }, r.vars.map((x) => celda(f.asig[x], 'tv-var')), f.premisas.map((v) => celda(v, 'tv-sub')), celda(f.conclusion, 'tv-final')));
    vaciar(zona, h('div', { class: 'raz-cuerpo' }, esquema, h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tv' },
      h('thead', {}, h('tr', {}, r.vars.map((x) => h('th', { class: 'tv-var' }, m(x))), P.map((x) => h('th', { class: 'tv-sub' }, m(aTex(x.arbol)))), h('th', { class: 'tv-final' }, m(aTex(C.arbol))))), h('tbody', {}, filas)))),
    h('p', { class: 'tv-veredicto' }, h('span', { class: `sello ${r.valido ? 'sello-taut' : 'sello-cont'}` }, r.valido ? 'válido' : 'no válido'),
      r.criticas === 0 ? 'Las premisas nunca son todas verdaderas a la vez: no hay ningún caso que lo contradiga, así que es válido (aunque no sirva de mucho).'
        : r.valido ? `En ${r.criticas === 1 ? 'el único renglón' : `los ${r.criticas} renglones`} donde todas las premisas valen 1 (resaltado${r.criticas === 1 ? '' : 's'}), la conclusión también vale 1.`
          : `Con ${asigTexto(r.contraejemplo)} todas las premisas valen 1 y la conclusión vale 0: ese renglón es un contraejemplo.`));
  }
  const el = h('div', { class: 'w w-raz' }, editable ? h('div', { class: 'w-controles apilados' }, cp, cc) : null,
    lista ? ejemplos(lista.map((x) => [x[0], x]), ([, ps, c]) => { cp.poner(ps.join(' ; ')); cc.poner(c); pintar(); }) : null, zona);
  pintar();
  return el;
}

// ——— El árbol de una fórmula: arriba queda el conectivo principal, y los valores suben desde las hojas ———
export function arbolFormula({ formula = '¬p ∧ q → r' } = {}) {
  const arbol = analizar(formula);
  const vars = variables(arbol);
  const asig = Object.fromEntries(vars.map((x) => [x, 1]));
  const nodos = [];
  let hoja = 0;
  const medir = (n, nivel) => {
    const hijos = [n.a, n.b].filter(Boolean).map((x) => medir(x, nivel + 1));
    const yo = { n, nivel, hijos, x: hijos.length ? hijos.reduce((a, c) => a + c.x, 0) / hijos.length : hoja++ };
    nodos.push(yo);
    return yo;
  };
  const raiz = medir(arbol, 0);
  const alto = Math.max(...nodos.map((x) => x.nivel));
  const W = Math.max(280, hoja * 74); const H = 60 + alto * 70;
  const px = (x) => (hoja === 1 ? W / 2 : 37 + x * ((W - 74) / (hoja - 1)));
  const py = (nivel) => 30 + nivel * 70;
  const lineas = nodos.flatMap((y) => y.hijos.map((c) => s('line', { x1: px(y.x), y1: py(y.nivel), x2: px(c.x), y2: py(c.nivel), class: 'arb-linea' })));
  const grupos = nodos.map((y) => {
    y.circulo = s('circle', { cx: px(y.x), cy: py(y.nivel), r: 19, class: 'arb-nodo' });
    y.g = s('g', { class: y === raiz ? 'arb-raiz' : '' }, y.circulo, textoSvg(px(y.x), py(y.nivel) + 6, y.n.t === 'var' ? y.n.n : y.n.t === 'cte' ? (y.n.v ? 'V' : 'F') : SIGNO[y.n.t], { class: 'arb-texto' }));
    return y.g;
  });
  const linea = estado();
  const pintar = () => {
    nodos.forEach((y) => y.g.classList.toggle('v1', evaluar(y.n, asig) === 1));
    vaciar(linea, 'Con ', asigTexto(asig), ', la fórmula vale ', h('strong', {}, String(evaluar(arbol, asig))), '. Arriba de todo está el conectivo principal: ', h('strong', {}, raiz.n.t in NOMBRE ? `${SIGNO[raiz.n.t]} (${NOMBRE[raiz.n.t]})` : 'no hay'), '.');
  };
  pintar();
  return h('div', { class: 'w w-arbol' }, h('div', { class: 'w-controles' }, h('span', { class: 'arb-formula' }, m(aTex(arbol, { minimo: true }))), vars.map((x) => llave(x, 1, (v) => { asig[x] = v; pintar(); }))),
    s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'arb-svg', role: 'img', 'aria-label': `Árbol de la fórmula ${aTexto(arbol)}`, style: `max-width:${W}px` }, lineas, grupos), linea);
}

// ——— Cuantificadores sobre un universo que se ve entero ———
const PREDICADOS = [
  ['x > 2', (x) => x > 2, 'x \\gt 2'], ['2x − 6 = 0', (x) => 2 * x - 6 === 0, '2x - 6 = 0'], ['x es par', (x) => x % 2 === 0, 'x \\text{ es par}'],
  ['x es primo', (x) => x > 1 && [2, 3, 5, 7].every((d) => d === x || x % d), 'x \\text{ es primo}'], ['x es múltiplo de 3', (x) => x % 3 === 0, 'x \\text{ es múltiplo de } 3'], ['x > 0', (x) => x > 0, 'x \\gt 0'],
];
const FORMAS = [['p', 'p(x)'], ['¬p', '\\neg p(x)'], ['p ∧ q', 'p(x) \\land q(x)'], ['p ∨ q', 'p(x) \\lor q(x)'], ['p → q', 'p(x) \\to q(x)'], ['q → p', 'q(x) \\to p(x)']];
export function cuantificadores({ universo = 10, p = 0, q = 1, forma = 0, cuant = '∀' } = {}) {
  const st = { p, q, forma, cuant };
  const U = Array.from({ length: universo }, (_, i) => i + 1);
  const fichas = U.map((x) => h('li', { class: 'cu-ficha' }, h('span', { class: 'cu-x' }, String(x)), h('span', { class: 'cu-p' }), h('span', { class: 'cu-q' })));
  const frase = h('div', { class: 'cu-frase' });
  const veredicto = h('p', { class: 'tv-veredicto' });
  const negacion = h('p', { class: 'cu-negacion' });
  const selector = (clave) => h('select', { class: 'entrada', 'aria-label': `Predicado ${clave}(x)`, onchange: (e) => { st[clave] = Number(e.target.value); pintar(); } }, PREDICADOS.map(([t], i) => h('option', { value: String(i), selected: i === st[clave] }, t)));
  function pintar() {
    const P = PREDICADOS[st.p]; const Q = PREDICADOS[st.q];
    const arbol = analizar(FORMAS[st.forma][0]);
    const usaQ = FORMAS[st.forma][0].includes('q');
    const vals = U.map((x) => evaluar(arbol, { p: P[1](x) ? 1 : 0, q: Q[1](x) ? 1 : 0 }));
    const todos = st.cuant === '∀';
    const verdad = todos ? vals.every(Boolean) : vals.some(Boolean);
    const testigo = todos ? vals.indexOf(0) : vals.indexOf(1);
    fichas.forEach((li, i) => {
      li.classList.toggle('cumple', vals[i] === 1); li.classList.toggle('testigo', i === testigo);
      li.querySelector('.cu-p').className = `cu-p ${P[1](U[i]) ? 'si' : ''}`; li.querySelector('.cu-q').className = `cu-q ${Q[1](U[i]) ? 'si' : ''}`;
      li.classList.toggle('sin-q', !usaQ);
      li.title = `x = ${U[i]}: p = ${P[1](U[i]) ? 1 : 0}${usaQ ? `, q = ${Q[1](U[i]) ? 1 : 0}` : ''} → ${vals[i]}`;
    });
    vaciar(frase, m(`${todos ? '\\forall' : '\\exists'} x \\in U,\\ ${FORMAS[st.forma][1]}`, { bloque: true }));
    vaciar(veredicto, h('span', { class: `sello ${verdad ? 'sello-taut' : 'sello-cont'}` }, verdad ? 'verdadera' : 'falsa'),
      todos ? (verdad ? 'Se cumple para cada uno de los elementos del universo.' : `Falla para x = ${U[testigo]}: con un solo contraejemplo alcanza para que un «para todo» sea falso.`)
        : (verdad ? `Se cumple, por ejemplo, para x = ${U[testigo]}: con un solo elemento alcanza para que un «existe» sea verdadero.` : 'No se cumple para ningún elemento del universo.'));
    const dentro = { p: '\\neg p(x)', '¬p': 'p(x)', 'p ∧ q': '\\neg p(x) \\lor \\neg q(x)', 'p ∨ q': '\\neg p(x) \\land \\neg q(x)', 'p → q': 'p(x) \\land \\neg q(x)', 'q → p': 'q(x) \\land \\neg p(x)' }[FORMAS[st.forma][0]];
    vaciar(negacion, h('span', { class: 'cu-rotulo' }, 'Su negación'), m(`${todos ? '\\exists' : '\\forall'} x \\in U,\\ ${dentro}`), h('span', {}, ` es ${verdad ? 'falsa' : 'verdadera'}: siempre vale lo contrario.`));
  }
  pintar();
  return h('div', { class: 'w w-cuant' },
    h('div', { class: 'w-controles' },
      segmentado([['∀', '∀ para todo'], ['∃', '∃ existe']], st.cuant, (v) => { st.cuant = v; pintar(); }, { etiqueta: 'Cuantificador' }),
      h('label', { class: 'campo' }, h('span', {}, 'Qué se afirma'), h('select', { class: 'entrada', onchange: (e) => { st.forma = Number(e.target.value); pintar(); } }, FORMAS.map(([t], i) => h('option', { value: String(i), selected: i === st.forma }, t.replace(/([pq])/g, '$1(x)'))))),
      h('label', { class: 'campo' }, h('span', {}, 'p(x)'), selector('p')), h('label', { class: 'campo' }, h('span', {}, 'q(x)'), selector('q'))),
    frase,
    h('p', { class: 'cu-universo' }, m(`U = \\{1, 2, \\dots, ${universo}\\}`), h('span', { class: 'cu-leyenda' }, h('i', { class: 'cu-p si' }), 'cumple p', h('i', { class: 'cu-q si' }), 'cumple q', h('i', { class: 'cu-lleno' }), 'cumple lo que se afirma')),
    h('ol', { class: 'cu-fichas' }, fichas), veredicto, negacion);
}

// ——— Circuitos de llaves ———
// Cada proposición es una llave: cerrada (1) deja pasar la corriente, abierta (0) la corta. La conjunción se arma en serie y la
// disyunción en paralelo; ¬p es una llave que trabaja al revés. Para dibujar → , ↔ y ⊻ la fórmula se reescribe con ∧, ∨ y ¬.
const NO = (a) => ({ t: 'no', a });
function aLlaves(n, neg = false) {
  switch (n.t) {
    case 'var': return { t: 'llave', n: n.n, neg };
    case 'cte': return { t: 'cte', v: neg ? 1 - n.v : n.v };
    case 'no': return aLlaves(n.a, !neg);
    case 'y': case 'o': return { t: (n.t === 'y') !== neg ? 'serie' : 'par', hijos: [aLlaves(n.a, neg), aLlaves(n.b, neg)] };
    case 'si': return aLlaves({ t: 'o', a: NO(n.a), b: n.b }, neg);
    case 'sii': return aLlaves({ t: 'o', a: { t: 'y', a: n.a, b: n.b }, b: { t: 'y', a: NO(n.a), b: NO(n.b) } }, neg);
    default: return aLlaves({ t: 'o', a: { t: 'y', a: n.a, b: NO(n.b) }, b: { t: 'y', a: NO(n.a), b: n.b } }, neg);
  }
}
// Una serie dentro de otra serie es la misma serie (lo mismo con el paralelo): se juntan.
const aplanar = (c) => (c.hijos ? { ...c, hijos: c.hijos.map(aplanar).flatMap((x) => (x.t === c.t ? x.hijos : [x])) } : c);
const conduce = (c, asig) => (c.t === 'llave' ? (asig[c.n] ? 1 : 0) ^ (c.neg ? 1 : 0) : c.t === 'cte' ? c.v
  : c.t === 'serie' ? (c.hijos.every((x) => conduce(x, asig)) ? 1 : 0) : (c.hijos.some((x) => conduce(x, asig)) ? 1 : 0));
const hojas = (c) => (c.hijos ? c.hijos.reduce((a, x) => a + hojas(x), 0) : 1);
// De vuelta a fórmula, para mostrar qué se dibujó.
const aFormula = (c) => (c.t === 'llave' ? (c.neg ? NO({ t: 'var', n: c.n }) : { t: 'var', n: c.n }) : c.t === 'cte' ? c
  : c.hijos.map(aFormula).reduce((a, b) => ({ t: c.t === 'serie' ? 'y' : 'o', a, b })));

const LL = 66; const AL = 58; const G = 20;
function medirC(c) {
  if (!c.hijos) { c.w = LL; c.h = AL; return c; }
  c.hijos.forEach(medirC);
  if (c.t === 'serie') { c.w = c.hijos.reduce((a, x) => a + x.w, 0); c.h = Math.max(...c.hijos.map((x) => x.h)); } else { c.w = Math.max(...c.hijos.map((x) => x.w)) + 2 * G; c.h = c.hijos.reduce((a, x) => a + x.h, 0); }
  return c;
}

export function circuito({ formula = 'p ∧ q', editable = false, lista = null } = {}) {
  const zona = h('div', { class: 'cir-zona' });
  const llaves = h('div', { class: 'cir-llaves' });
  const linea = estado('cir-estado');
  const nota = h('p', { class: 'cir-nota' });
  const asig = {};
  let actual = null;
  const c = campo('Fórmula', { valor: formula, alCambiar: (t) => armar(t) });

  function armar(texto) {
    const r = intentar(texto);
    if (r.error) { vaciar(zona, h('p', { class: 'w-error' }, r.error)); return; }
    const vars = variables(r.arbol);
    if (vars.length > 4) { vaciar(zona, h('p', { class: 'w-error' }, 'Hasta 4 variables.')); return; }
    const cir = medirC(aplanar(aLlaves(r.arbol)));
    if (hojas(cir) > 10) { vaciar(zona, h('p', { class: 'w-error' }, 'El circuito quedaría con más de 10 llaves: probá con una fórmula más corta.')); return; }
    vars.forEach((x) => { if (!(x in asig)) asig[x] = 1; });
    actual = { arbol: r.arbol, cir, vars, sinFlechas: ['si', 'sii', 'xo'].some((t) => JSON.stringify(r.arbol).includes(`"t":"${t}"`)) };
    vaciar(llaves, vars.map((x) => { const l = llave(x, asig[x], (v) => { asig[x] = v; pintar(); }); l.dataset.var = x; return l; }));
    vaciar(nota, actual.sinFlechas ? rico(`Para dibujarla se escribe solo con $\\land$, $\\lor$ y $\\neg$: $${aTex(aFormula(cir))}$.`) : '');
    pintar();
  }

  function pintar() {
    const { cir, arbol } = actual;
    const M = 46; const W = cir.w + 2 * M; const H = cir.h + 34;
    const capas = { cables: [], llaves: [] };
    const cable = (x1, y1, x2, y2, on) => capas.cables.push(s('line', { x1, y1, x2, y2, class: `cir-cable${on ? ' on' : ''}` }));
    function dibujar(n, x, y, activo) {
      const mid = y + n.h / 2;
      if (n.t === 'serie') { let cx = x; n.hijos.forEach((k) => { dibujar(k, cx, y + (n.h - k.h) / 2, activo); cx += k.w; }); return; }
      if (n.t === 'par') {
        let cy = y;
        const mids = n.hijos.map((k) => { const kmid = cy + k.h / 2; const on = activo && conduce(k, asig) === 1;
          cable(x, kmid, x + G, kmid, on); dibujar(k, x + G, cy, on); cable(x + G + k.w, kmid, x + n.w, kmid, on); cy += k.h; return kmid; });
        cable(x, mids[0], x, mids.at(-1), activo); cable(x + n.w, mids[0], x + n.w, mids.at(-1), activo);
        return;
      }
      const cerrada = conduce(n, asig) === 1;
      const a = x + 17; const b = x + LL - 17;
      cable(x, mid, a, mid, activo); cable(b, mid, x + LL, mid, activo);
      const hoja = cerrada ? s('line', { x1: a, y1: mid, x2: b, y2: mid }) : s('line', { x1: a, y1: mid, x2: b - 4, y2: mid - 13 });
      hoja.setAttribute('class', `cir-hoja${activo ? ' on' : ''}`);
      const rotulo = n.t === 'cte' ? String(n.v) : `${n.neg ? '¬' : ''}${n.n}`;
      const attrs = n.t === 'llave' ? { role: 'button', tabindex: '0', 'aria-label': `Llave ${rotulo}: ${cerrada ? 'cerrada' : 'abierta'}. Cambia ${n.n}.`,
        onclick: () => alternar(n.n), onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(n.n); } } } : {};
      capas.llaves.push(s('g', { class: `cir-llave${cerrada ? ' cerrada' : ''}${n.neg ? ' negada' : ''}${n.t === 'cte' ? ' fija' : ''}`, ...attrs },
        s('rect', { x: x + 4, y: mid - 34, width: LL - 8, height: 46, class: 'cir-toque' }),
        hoja, s('circle', { cx: a, cy: mid, r: 3.4, class: 'cir-borne' }), s('circle', { cx: b, cy: mid, r: 3.4, class: 'cir-borne' }),
        textoSvg(x + LL / 2, mid - 20, rotulo, { class: 'cir-rotulo' })));
    }
    const pasa = conduce(cir, asig) === 1;
    const y0 = 18; const mid = y0 + cir.h / 2;
    cable(14, mid, M, mid, pasa); cable(M + cir.w, mid, W - 14, mid, pasa);
    dibujar(cir, M, y0, pasa);
    const borne = (x, t) => s('g', { class: `cir-terminal${pasa ? ' on' : ''}` }, s('circle', { cx: x, cy: mid, r: 6 }), textoSvg(x, mid + 24, t, { class: 'cir-t' }));
    vaciar(zona, s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'cir-svg', role: 'group', 'aria-label': `Circuito de ${aTexto(arbol)}`, style: `max-width:${Math.round(W * 1.25)}px` },
      capas.cables, capas.llaves, borne(14, 'T₁'), borne(W - 14, 'T₂')));
    llaves.querySelectorAll('.llave').forEach((l) => l.poner(asig[l.dataset.var]));
    const v = evaluar(arbol, asig);
    vaciar(linea, h('span', { class: `sello ${pasa ? 'sello-taut' : 'sello-neutro'}` }, pasa ? 'pasa corriente' : 'no pasa'),
      `Con ${asigTexto(Object.fromEntries(actual.vars.map((x) => [x, asig[x]])))}, `, rico(`$${aTex(arbol)}$ vale `), h('strong', {}, String(v)),
      pasa ? ': hay un camino de llaves cerradas de T₁ a T₂.' : ': todos los caminos de T₁ a T₂ tienen alguna llave abierta.');
  }
  const alternar = (x) => { asig[x] = asig[x] ? 0 : 1; pintar(); };

  armar(formula);
  return h('div', { class: 'w w-cir' },
    editable ? h('div', { class: 'w-controles apilados' }, c, teclado(SIMBOLOS_LOGICA, c.entrada, () => armar(c.valor()))) : null,
    lista ? ejemplos(lista, (f) => { c.poner(f); armar(f); }) : null,
    llaves, zona, nota, linea);
}

// ——— Compuertas lógicas ———
const COMPUERTAS = [
  ['NOT', 'Inversora', (p) => 1 - p, '\\neg p', 1],
  ['AND', 'Multiplicadora', (p, q) => p & q, 'p \\cdot q', 2],
  ['OR', 'Suma inclusiva', (p, q) => p | q, 'p + q', 2],
  ['XOR', 'Suma exclusiva', (p, q) => p ^ q, 'p \\oplus q', 2],
];
const CUERPO = {
  NOT: 'M66 24 L124 50 L66 76 Z',
  AND: 'M62 20 H96 A30 30 0 0 1 96 80 H62 Z',
  OR: 'M58 20 Q84 50 58 80 Q112 80 134 50 Q112 20 58 20 Z',
  XOR: 'M66 20 Q92 50 66 80 Q120 80 140 50 Q120 20 66 20 Z',
};
export function compuertas({ inicial = 'AND' } = {}) {
  const v = { p: 1, q: 0 };
  let tipo = inicial;
  const zona = h('div', { class: 'cmp-zona' });
  const linea = estado('cmp-estado');
  const lp = llave('p', v.p, (x) => { v.p = x; pintar(); });
  const lq = llave('q', v.q, (x) => { v.q = x; pintar(); });
  function pintar() {
    const [nombre, accion, f, expr, n] = COMPUERTAS.find((x) => x[0] === tipo);
    lq.hidden = n === 1;
    const sal = n === 1 ? f(v.p) : f(v.p, v.q);
    const ys = n === 1 ? [50] : [35, 65];
    const finCuerpo = { NOT: 136, AND: 126, OR: 134, XOR: 140 }[tipo];
    const entradaX = { NOT: 66, AND: 62, OR: 66, XOR: 72 }[tipo];
    const svg = s('svg', { viewBox: '0 0 220 100', class: 'cmp-svg', role: 'img', 'aria-label': `Compuerta ${nombre}: sale ${sal}` },
      ys.map((y, i) => { const val = i ? v.q : v.p; return s('g', {}, s('line', { x1: 18, y1: y, x2: entradaX, y2: y, class: `cir-cable${val ? ' on' : ''}` }), textoSvg(8, y + 5, i ? 'q' : 'p', { class: 'cmp-var' })); }),
      tipo === 'XOR' ? s('path', { d: 'M56 20 Q82 50 56 80', class: 'cmp-arco' }) : null,
      s('path', { d: CUERPO[tipo], class: 'cmp-cuerpo' }),
      tipo === 'NOT' ? s('circle', { cx: 130, cy: 50, r: 6, class: 'cmp-cuerpo' }) : null,
      s('line', { x1: finCuerpo, y1: 50, x2: 196, y2: 50, class: `cir-cable${sal ? ' on' : ''}` }),
      s('circle', { cx: 200, cy: 50, r: 6, class: `cmp-salida${sal ? ' on' : ''}` }));
    const filas = (n === 1 ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map((e) => {
      const r = n === 1 ? f(e[0]) : f(e[0], e[1]);
      const aqui = e[0] === v.p && (n === 1 || e[1] === v.q);
      return h('tr', { class: aqui ? 'tv-foco-fila' : '' }, e.map((x) => celda(x, 'tv-var')), celda(r, 'tv-final'));
    });
    vaciar(zona, svg, h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tv cmp-tabla' },
      h('thead', {}, h('tr', {}, (n === 1 ? ['p'] : ['p', 'q']).map((x) => h('th', { class: 'tv-var' }, m(x))), h('th', { class: 'tv-final' }, m(expr)))), h('tbody', {}, filas))));
    vaciar(linea, h('strong', {}, `${nombre} · ${accion}. `), rico(`Sale $${expr} = ${sal}$.`));
  }
  const selector = segmentado(COMPUERTAS.map((x) => x[0]), tipo, (t) => { tipo = t; pintar(); }, { etiqueta: 'Compuerta' });
  pintar();
  return h('div', { class: 'w w-cmp' }, h('div', { class: 'w-controles' }, selector, lp, lq), zona, linea);
}
