// Conjuntos: leer una expresión (A ∪ B′ ∩ C), saber qué regiones de un diagrama de Venn ocupa, evaluarla con conjuntos
// concretos, conjunto potencia, particiones, y los cardinales de las ocho regiones de un problema de encuesta.
// Árbol: { t: 'cj', n } | { t: 'U' } | { t: 'vacio' } | { t: 'comp', a } | { t: 'union' | 'inter' | 'dif' | 'sim', a, b }
// La intersección ata más fuerte que ∪, − y ⊕, que van de izquierda a derecha: A − B − C es (A − B) − C.

const ALIAS = [['∆', '⊕'], ['Δ', '⊕'], ['△', '⊕'], ['+', '⊕'], ['\\', '−'], ['-', '−'], ['–', '−'], ["'", '′'], ['´', '′'], ['’', '′'], ['^c', '′'], ['Ø', '∅'], ['{}', '∅'], ['[', '('], [']', ')']];
const BIN = { '∪': 'union', '∩': 'inter', '−': 'dif', '⊕': 'sim' };
export const SIGNO = { union: '∪', inter: '∩', dif: '−', sim: '⊕' };
const TEX = { union: '\\cup', inter: '\\cap', dif: '-', sim: '\\oplus' };

function fichas(texto) {
  let t = String(texto);
  for (const [a, b] of ALIAS) t = t.split(a).join(b);
  const out = [];
  for (const c of t) {
    if (/\s/.test(c)) continue;
    const previo = out[out.length - 1];
    const trasOperando = previo !== undefined && !'(∪∩−⊕'.includes(previo);
    // Una u o una n minúscula después de un operando se leen como unión e intersección: A u B, A n B.
    if (c === 'u' && trasOperando) { out.push('∪'); continue; }
    if (c === 'n' && trasOperando) { out.push('∩'); continue; }
    if ('()∪∩−⊕′∅'.includes(c) || /[A-Z]/.test(c)) { out.push(c); continue; }
    throw new Error(`No entiendo el símbolo «${c}». Los conjuntos van con mayúscula.`);
  }
  return out;
}

export function analizar(texto) {
  const f = fichas(texto);
  if (!f.length) throw new Error('Escribí una expresión, por ejemplo A ∩ B′.');
  let i = 0;
  const posfijo = (n) => { let r = n; while (f[i] === '′') { i += 1; r = { t: 'comp', a: r }; } return r; };
  function atomo() {
    const c = f[i];
    if (c === undefined) throw new Error('La expresión quedó incompleta.');
    if (c === '(') {
      i += 1;
      const dentro = suma();
      if (f[i] !== ')') throw new Error('Falta cerrar un paréntesis.');
      i += 1;
      return posfijo(dentro);
    }
    if (c === ')') throw new Error('Hay un paréntesis de cierre de más.');
    if (BIN[c] || c === '′') throw new Error(`Falta un conjunto antes de ${c}.`);
    i += 1;
    return posfijo(c === 'U' ? { t: 'U' } : c === '∅' ? { t: 'vacio' } : { t: 'cj', n: c });
  }
  function producto() { let izq = atomo(); while (f[i] === '∩') { i += 1; izq = { t: 'inter', a: izq, b: atomo() }; } return izq; }
  function suma() { let izq = producto(); while (f[i] === '∪' || f[i] === '−' || f[i] === '⊕') { const t = BIN[f[i]]; i += 1; izq = { t, a: izq, b: producto() }; } return izq; }
  const arbol = suma();
  if (i < f.length) throw new Error(f[i] === ')' ? 'Hay un paréntesis de cierre de más.' : `Falta una operación antes de «${f[i]}».`);
  return arbol;
}
export const intentar = (texto) => { try { return { arbol: analizar(texto) }; } catch (e) { return { error: e.message }; } };

export function nombres(...arboles) {
  const set = new Set();
  const ver = (n) => { if (n.t === 'cj') set.add(n.n); if (n.a) ver(n.a); if (n.b) ver(n.b); };
  arboles.forEach(ver);
  return [...set].sort();
}

// ¿Un elemento con esta pertenencia ({ A: true, B: false }) está en el conjunto de la expresión?
export function pertenece(n, en) {
  switch (n.t) {
    case 'cj': return Boolean(en[n.n]);
    case 'U': return true;
    case 'vacio': return false;
    case 'comp': return !pertenece(n.a, en);
    case 'union': return pertenece(n.a, en) || pertenece(n.b, en);
    case 'inter': return pertenece(n.a, en) && pertenece(n.b, en);
    case 'dif': return pertenece(n.a, en) && !pertenece(n.b, en);
    default: return pertenece(n.a, en) !== pertenece(n.b, en);
  }
}

// Regiones de un diagrama de Venn con los conjuntos dados: la región k tiene el bit i en 1 si está dentro del conjunto i.
// La región 0 es «afuera de todos». Devuelve las regiones que ocupa la expresión.
export function regiones(arbol, conjuntos) {
  const out = [];
  for (let k = 0; k < 2 ** conjuntos.length; k += 1) {
    if (pertenece(arbol, Object.fromEntries(conjuntos.map((c, i) => [c, Boolean((k >> i) & 1)])))) out.push(k);
  }
  return out;
}
export const mismasRegiones = (a, b, conjuntos = nombres(a, b)) => regiones(a, conjuntos).join() === regiones(b, conjuntos).join();
export const iguales = (t1, t2, conjuntos) => { try { const a = analizar(t1); const b = analizar(t2); return mismasRegiones(a, b, conjuntos ?? nombres(a, b)); } catch { return false; } };

// La fórmula de una zona sombreada: unión de las regiones, cada una escrita como intersección (A ∩ B′ ∩ C).
export function formulaDe(regs, conjuntos) {
  if (!regs.length) return '∅';
  if (regs.length === 2 ** conjuntos.length) return 'U';
  const una = (k) => conjuntos.map((c, i) => ((k >> i) & 1 ? c : `${c}′`)).join(' ∩ ');
  return regs.length === 1 ? una(regs[0]) : regs.map((k) => `(${una(k)})`).join(' ∪ ');
}

// Con conjuntos concretos: evaluar(arbol, { A: [1, 2], B: [2, 3], U: [1, 2, 3, 4] }) devuelve los elementos, en el orden de U.
export function evaluar(arbol, valores) {
  const U = valores.U ?? [...new Set(Object.values(valores).flat())];
  return U.filter((x) => pertenece(arbol, Object.fromEntries(Object.entries(valores).map(([k, v]) => [k, v.includes(x)]))));
}

function escribir(n, S, comp, padre = null, lado = '') {
  if (n.t === 'cj') return n.n;
  if (n.t === 'U') return 'U';
  if (n.t === 'vacio') return S === TEX ? '\\varnothing' : '∅';
  if (n.t === 'comp') { const d = escribir(n.a, S, comp, 'comp'); return `${n.a.a && n.a.t !== 'comp' ? `(${d})` : d}${comp}`; }
  const t = `${escribir(n.a, S, comp, n.t, 'a')} ${S[n.t]} ${escribir(n.b, S, comp, n.t, 'b')}`;
  // Las cadenas hacia la izquierda no llevan paréntesis: (A − B) − C se escribe A − B − C.
  const envolver = padre && padre !== 'comp' && !(n.t === padre && lado === 'a');
  return envolver ? `(${t})` : t;
}
export const aTexto = (n) => escribir(n, SIGNO, '′');
export const aTex = (n) => escribir(n, TEX, "'");
export const tex = (x) => aTex(typeof x === 'string' ? analizar(x) : x);

// Conjunto potencia, ordenado por cardinal y después por posición.
export function potencia(lista) {
  const todos = Array.from({ length: 2 ** lista.length }, (_, k) => lista.filter((_x, i) => (k >> i) & 1));
  return todos.sort((a, b) => a.length - b.length || lista.indexOf(a.find((x) => !b.includes(x)) ?? a[0]) - lista.indexOf(b.find((x) => !a.includes(x)) ?? b[0]));
}

// ¿Los bloques forman una partición de A? Devuelve el motivo por el que falla, si falla.
export function esParticion(A, bloques) {
  const vacio = bloques.findIndex((b) => b.length === 0);
  if (vacio >= 0) return { ok: false, motivo: 'vacio', bloque: vacio };
  const fuera = bloques.flat().find((x) => !A.includes(x));
  if (fuera !== undefined) return { ok: false, motivo: 'fuera', elemento: fuera };
  for (let i = 0; i < bloques.length; i += 1) for (let j = i + 1; j < bloques.length; j += 1) {
    const comun = bloques[i].find((x) => bloques[j].includes(x));
    if (comun !== undefined) return { ok: false, motivo: 'repetido', elemento: comun, bloques: [i, j] };
  }
  const falta = A.find((x) => !bloques.flat().includes(x));
  if (falta !== undefined) return { ok: false, motivo: 'falta', elemento: falta };
  return { ok: true };
}

export const producto = (A, B) => A.flatMap((a) => B.map((b) => [a, b]));

// Problema de encuesta con tres conjuntos: de los cardinales dados a los de las ocho regiones.
// d: { A, B, C, AB, AC, BC, ABC, U }. Devuelve cuántos hay en cada región y en la unión.
export function regionesDeEncuesta(d) {
  const soloAB = d.AB - d.ABC; const soloAC = d.AC - d.ABC; const soloBC = d.BC - d.ABC;
  const soloA = d.A - soloAB - soloAC - d.ABC; const soloB = d.B - soloAB - soloBC - d.ABC; const soloC = d.C - soloAC - soloBC - d.ABC;
  const union = d.A + d.B + d.C - d.AB - d.AC - d.BC + d.ABC;
  return { soloA, soloB, soloC, soloAB, soloAC, soloBC, ABC: d.ABC, union, ninguno: d.U === undefined ? null : d.U - union };
}
