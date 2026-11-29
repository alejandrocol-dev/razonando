// Árboles con raíz, árboles binarios posicionales y sus recorridos, y expresiones algebraicas como árboles:
// de la notación usual al árbol, y del árbol a las notaciones prefija, infija y posfija.

import { raiz as buscarRaiz, adyacentes } from './grafos.js';

// ——— Árboles con raíz: { raiz, hijos: { vértice: [sus hijos, en orden] } } ———
export function arbol(raiz, pares) {
  const hijos = {};
  pares.forEach(([p, h]) => { (hijos[String(p)] ??= []).push(String(h)); hijos[String(h)] ??= []; });
  hijos[String(raiz)] ??= [];
  return { raiz: String(raiz), hijos };
}
// Desde un digrafo: devuelve el árbol si tiene raíz, o { error } con el motivo.
export function desdeDigrafo(g) {
  const r = buscarRaiz(g);
  if (!r.ok) return { error: r.motivo, arbolDirigido: Boolean(r.arbolDirigido) };
  return { raiz: r.raiz, hijos: Object.fromEntries(g.V.map((v) => [v, adyacentes(g, v)])) };
}
export const vertices = (t) => Object.keys(t.hijos);
export const hijosDe = (t, v) => t.hijos[v] ?? [];
export const padreDe = (t, v) => vertices(t).find((p) => t.hijos[p].includes(v)) ?? null;
export const hermanosDe = (t, v) => { const p = padreDe(t, v); return p === null ? [] : t.hijos[p].filter((x) => x !== v); };
// Nivel de cada vértice: la raíz está en el nivel 0, sus hijos en el 1, y así.
export function niveles(t) {
  const nivel = { [t.raiz]: 0 };
  const cola = [t.raiz];
  while (cola.length) { const v = cola.shift(); hijosDe(t, v).forEach((h) => { nivel[h] = nivel[v] + 1; cola.push(h); }); }
  return nivel;
}
export const altura = (t) => Math.max(...Object.values(niveles(t)));
export const hojas = (t) => vertices(t).filter((v) => hijosDe(t, v).length === 0);
export const internos = (t) => vertices(t).filter((v) => hijosDe(t, v).length > 0);
export const descendientes = (t, v) => hijosDe(t, v).flatMap((h) => [h, ...descendientes(t, h)]);
// n-ario: cada vértice tiene a lo sumo n hijos. Completo: cada vértice interno tiene exactamente n. Total: además, todas las hojas en el mismo nivel.
export const aridad = (t) => Math.max(0, ...vertices(t).map((v) => hijosDe(t, v).length));
export const esCompleto = (t, n = aridad(t)) => internos(t).every((v) => hijosDe(t, v).length === n);
export const esTotal = (t, n = aridad(t)) => { const nv = niveles(t); return esCompleto(t, n) && new Set(hojas(t).map((v) => nv[v])).size <= 1; };
// Subárbol de raíz v: v con todos sus descendientes.
export const subarbol = (t, v) => ({ raiz: v, hijos: Object.fromEntries([v, ...descendientes(t, v)].map((x) => [x, [...hijosDe(t, x)]])) });

// ——— Árboles binarios posicionales: cada vértice es { v, i, d } (hijo izquierdo y derecho, o null) ———
const nodo = (x) => (x === null || x === undefined ? null : typeof x === 'object' ? x : { v: String(x), i: null, d: null });
export const ab = (v, i = null, d = null) => ({ v: String(v), i: nodo(i), d: nodo(d) });
// Los tres recorridos devuelven los vértices (los objetos) en el orden en que se visitan.
export const preorden = (t) => (t ? [t, ...preorden(t.i), ...preorden(t.d)] : []);
export const entreorden = (t) => (t ? [...entreorden(t.i), t, ...entreorden(t.d)] : []);
export const posorden = (t) => (t ? [...posorden(t.i), ...posorden(t.d), t] : []);
export const etiquetas = (lista) => lista.map((n) => n.v);
export const alturaAB = (t) => (t ? Math.max(t.i ? 1 + alturaAB(t.i) : 0, t.d ? 1 + alturaAB(t.d) : 0) : 0);
export const esHoja = (t) => !t.i && !t.d;

// ——— Expresiones algebraicas ———
// Operadores binarios, como los escribe la cátedra: + − × ÷ ↑ (también valen - * / ^ y :).
const ALIAS = { '-': '−', '–': '−', '*': '×', '·': '×', '/': '÷', ':': '÷', '^': '↑' };
export const OPERADORES = ['+', '−', '×', '÷', '↑'];
const esOp = (t) => OPERADORES.includes(t);
const canon = (c) => ALIAS[c] ?? c;
const PREC = { '+': 1, '−': 1, '×': 2, '÷': 2, '↑': 3 };

function fichas(texto) {
  const out = [];
  const t = String(texto);
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (/\s/.test(c)) { i += 1; continue; }
    if (/[0-9]/.test(c)) { let j = i; while (j < t.length && /[0-9.,]/.test(t[j])) j += 1; out.push(t.slice(i, j).replace(',', '.')); i = j; continue; }
    if (/[a-zA-ZñÑ]/.test(c)) { out.push(c); i += 1; continue; }
    const k = canon(c);
    if (esOp(k) || k === '(' || k === ')') { out.push(k); i += 1; continue; }
    throw new Error(`No entiendo el símbolo «${c}».`);
  }
  return out;
}

// De la notación usual (infija) al árbol. La multiplicación se puede dejar implícita: 5(1 + x), 3x.
export function analizar(texto) {
  const f = fichas(texto);
  if (!f.length) throw new Error('Escribí una expresión, por ejemplo (4 + 5 × (1 + x)) − (z − 2) ÷ 3.');
  let i = 0;
  const empiezaAtomo = (t) => t !== undefined && (t === '(' || !esOp(t)) && t !== ')';
  function atomo() {
    const t = f[i];
    if (t === undefined) throw new Error('La expresión quedó incompleta.');
    if (t === '(') { i += 1; const dentro = suma(); if (f[i] !== ')') throw new Error('Falta cerrar un paréntesis.'); i += 1; return dentro; }
    if (t === ')') throw new Error('Hay un paréntesis de cierre de más.');
    if (t === '−') {
      // Un menos adelante de un número lo hace negativo. Delante de otra cosa no es una operación binaria.
      if (/^[0-9]/.test(f[i + 1] ?? '')) { i += 2; return ab(`-${f[i - 1]}`); }
      throw new Error('El menos de adelante no es una operación entre dos términos: escribí (0 − x).');
    }
    if (esOp(t)) throw new Error(`Falta un término antes de ${t}.`);
    i += 1;
    return ab(t);
  }
  function potencia() { const b = atomo(); if (f[i] === '↑') { i += 1; return ab('↑', b, potencia()); } return b; }
  function producto() {
    let izq = potencia();
    for (;;) {
      if (f[i] === '×' || f[i] === '÷') { const op = f[i]; i += 1; izq = ab(op, izq, potencia()); } else if (empiezaAtomo(f[i])) izq = ab('×', izq, potencia()); else return izq;
    }
  }
  function suma() { let izq = producto(); while (f[i] === '+' || f[i] === '−') { const op = f[i]; i += 1; izq = ab(op, izq, producto()); } return izq; }
  const t = suma();
  if (i < f.length) throw new Error(f[i] === ')' ? 'Hay un paréntesis de cierre de más.' : `No esperaba «${f[i]}» ahí.`);
  return t;
}
export const intentar = (texto, lector = analizar) => { try { return { arbol: lector(texto) }; } catch (e) { return { error: e.message }; } };

// En las notaciones prefija y posfija los símbolos van separados por espacios: «÷ a 2», «x m n + ↑».
// Un símbolo suelto se normaliza (- pasa a −); «-2» o «−2» pegados son un número negativo.
const partir = (texto) => String(texto).trim().split(/\s+/).filter(Boolean).map((t) => (t.length === 1 ? canon(t) : t.replace(/^[−–]/, '-').replace(',', '.')));
export function desdePrefija(texto) {
  const f = partir(texto);
  let i = 0;
  const leer = () => { const t = f[i]; if (t === undefined) throw new Error('Faltan términos: a algún operador le falta un argumento.'); i += 1; return esOp(t) ? ab(t, leer(), leer()) : ab(t); };
  if (!f.length) throw new Error('Escribí una expresión en notación prefija, por ejemplo ↑ x + m n.');
  const t = leer();
  if (i < f.length) throw new Error('Sobran términos: no es una expresión prefija bien formada.');
  return t;
}
export function desdePosfija(texto) {
  const f = partir(texto);
  if (!f.length) throw new Error('Escribí una expresión en notación posfija, por ejemplo x m n + ↑.');
  const pila = [];
  f.forEach((t) => {
    if (!esOp(t)) { pila.push(ab(t)); return; }
    if (pila.length < 2) throw new Error(`Al operador ${t} le faltan argumentos.`);
    const d = pila.pop(); const iz = pila.pop();
    pila.push(ab(t, iz, d));
  });
  if (pila.length !== 1) throw new Error('Sobran términos: no es una expresión posfija bien formada.');
  return pila[0];
}
// ¿En qué notación está escrita una lista de símbolos separados por espacios?
export function reconocer(texto) {
  const f = partir(texto);
  if (f.length < 3) return null;
  if (esOp(f[0]) && !esOp(f[f.length - 1])) return 'prefija';
  if (esOp(f[f.length - 1]) && !esOp(f[0])) return 'posfija';
  return 'infija';
}

export const aPrefija = (t) => etiquetas(preorden(t)).join(' ');
export const aPosfija = (t) => etiquetas(posorden(t)).join(' ');
// Infija: el entreorden, con paréntesis en cada operación que no sea la principal.
export const aInfija = (t, principal = true) => (esHoja(t) ? t.v : `${principal ? '' : '('}${aInfija(t.i, false)} ${t.v} ${aInfija(t.d, false)}${principal ? '' : ')'}`);
// Notación usual, en TeX: fracciones, exponentes y raíces. a ↑ (1 ÷ n) se escribe como raíz n-ésima.
export function aTex(t, opPadre = null, derecha = false) {
  if (esHoja(t)) return t.v.startsWith('-') && opPadre ? `(${t.v})` : t.v;
  const par = (x) => `\\left(${x}\\right)`;
  if (t.v === '÷') return `\\dfrac{${aTex(t.i)}}{${aTex(t.d)}}`;
  if (t.v === '↑') {
    if (t.d.v === '÷' && t.d.i.v === '1') return t.d.d.v === '2' ? `\\sqrt{${aTex(t.i)}}` : `\\sqrt[${aTex(t.d.d)}]{${aTex(t.i)}}`;
    const b = esHoja(t.i) && !t.i.v.startsWith('-') ? t.i.v : par(aTex(t.i));
    return `{${b}}^{${aTex(t.d)}}`;
  }
  // Un número por una variable se escribe pegado, como en el apunte: 3x, 2y.
  if (t.v === '×' && esHoja(t.i) && /^[0-9]/.test(t.i.v) && esHoja(t.d) && /^[a-zA-ZñÑ]$/.test(t.d.v)) return `${t.i.v}${t.d.v}`;
  const s = `${aTex(t.i, t.v)} ${{ '+': '+', '−': '-', '×': '\\cdot' }[t.v]} ${aTex(t.d, t.v, true)}`;
  // Paréntesis: una suma o resta dentro de un producto, y lo que se resta si es a su vez una suma o una resta.
  const menor = opPadre === '×' && PREC[t.v] === 1;
  const restado = opPadre === '−' && derecha && PREC[t.v] === 1;
  return menor || restado ? par(s) : s;
}

export const variablesDe = (t) => [...new Set(preorden(t).filter((n) => esHoja(n) && /^[a-zA-ZñÑ]$/.test(n.v)).map((n) => n.v))].sort();
const operar = (op, a, b) => {
  if (op === '+') return a + b;
  if (op === '−') return a - b;
  if (op === '×') return a * b;
  if (op === '÷') { if (b === 0) throw new Error('Hay una división por cero.'); return a / b; }
  return a ** b;
};
export function evaluar(t, valores = {}) {
  if (esHoja(t)) {
    if (/^-?[0-9]/.test(t.v)) return Number(t.v);
    if (!(t.v in valores)) throw new Error(`Falta el valor de ${t.v}.`);
    return Number(valores[t.v]);
  }
  return operar(t.v, evaluar(t.i, valores), evaluar(t.d, valores));
}
// Un número para mostrar: entero, fracción de denominador chico (−2/7) o con cuatro decimales.
export function formato(x) {
  if (Number.isInteger(x)) return String(x);
  for (let d = 2; d <= 360; d += 1) { const n = x * d; if (Math.abs(n - Math.round(n)) < 1e-9) return `${Math.round(n)}/${d}`; }
  return String(Math.round(x * 10000) / 10000);
}

// Evaluar una expresión prefija o posfija por etapas, como se hace a mano: en cada etapa se resuelven todas las
// operaciones que ya tienen sus dos argumentos numéricos. Devuelve la lista de etapas; cada una con sus símbolos
// y los grupos (posiciones) que se resuelven en la siguiente.
export function reducir(texto, valores = {}, notacion = reconocer(texto)) {
  const esNum = (t) => typeof t === 'number';
  const valorDe = (t) => {
    if (esOp(t)) return t;
    if (/^-?[0-9]/.test(t)) return Number(t);
    if (!(t in valores)) throw new Error(`Falta el valor de ${t}.`);
    return Number(valores[t]);
  };
  let f = partir(texto).map(valorDe);
  const etapas = [];
  for (let vuelta = 0; vuelta < 200; vuelta += 1) {
    const grupos = [];
    for (let i = 0; i + 2 < f.length; i += 1) {
      const [a, b, c] = [f[i], f[i + 1], f[i + 2]];
      const ok = notacion === 'prefija' ? esOp(a) && esNum(b) && esNum(c) : esNum(a) && esNum(b) && esOp(c);
      if (ok) { grupos.push(i); i += 2; }
    }
    etapas.push({ simbolos: f.map((t) => (esNum(t) ? formato(t) : t)), grupos });
    if (!grupos.length) break;
    const sig = [];
    for (let i = 0; i < f.length; i += 1) {
      if (grupos.includes(i)) { sig.push(notacion === 'prefija' ? operar(f[i], f[i + 1], f[i + 2]) : operar(f[i + 2], f[i], f[i + 1])); i += 2; } else sig.push(f[i]);
    }
    f = sig;
  }
  if (f.length !== 1 || !esNum(f[0])) throw new Error(`No es una expresión ${notacion} bien formada.`);
  return { etapas, valor: f[0] };
}
