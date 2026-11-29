// Lógica proposicional: leer una fórmula, evaluarla, armar su tabla de verdad, clasificarla y comparar fórmulas.
// Jerarquía de la cátedra (de mayor a menor): ¬ · ∧ · ∨ y ⊻ · → · ↔. Así, en p ∨ q ∧ ¬r el conectivo principal es ∨.
// Árbol: { t: 'var', n } | { t: 'cte', v } | { t: 'no', a } | { t: 'y' | 'o' | 'xo' | 'si' | 'sii', a, b }

const ALIAS = [
  ['<->', '↔'], ['<=>', '↔'], ['⟷', '↔'], ['⇔', '↔'], ['->', '→'], ['=>', '→'], ['⟶', '→'], ['⇒', '→'],
  ['~', '¬'], ['!', '¬'], ['−', '¬'], ['&&', '∧'], ['&', '∧'], ['^', '∧'], ['·', '∧'], ['||', '∨'], ['|', '∨'], ['+', '∨'], ['⊕', '⊻'], ['[', '('], [']', ')'], ['{', '('], ['}', ')'],
];
const BINARIOS = { '∧': 'y', '∨': 'o', '⊻': 'xo', '→': 'si', '↔': 'sii' };
export const SIGNO = { no: '¬', y: '∧', o: '∨', xo: '⊻', si: '→', sii: '↔' };
const TEX = { no: '\\neg ', y: '\\land', o: '\\lor', xo: '\\veebar', si: '\\to', sii: '\\leftrightarrow' };
export const NOMBRE = { no: 'negación', y: 'conjunción', o: 'disyunción', xo: 'disyunción excluyente', si: 'condicional', sii: 'bicondicional' };
// Cuánto «ata» cada conectivo: un número mayor ata más fuerte.
const FUERZA = { sii: 1, si: 2, o: 3, xo: 3, y: 4, no: 5, var: 6, cte: 6 };

function fichas(texto) {
  let t = String(texto);
  for (const [a, b] of ALIAS) t = t.split(a).join(b);
  const out = [];
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (/\s/.test(c)) continue;
    if ('()¬∧∨⊻→↔'.includes(c)) { out.push(c); continue; }
    // Una «v» después de un operando se lee como «o»: p v q.
    if ((c === 'v' || c === 'V') && out.length && !'(¬∧∨⊻→↔'.includes(out[out.length - 1])) { out.push('∨'); continue; }
    if (/[a-zA-Z01]/.test(c)) { out.push(c); continue; }
    throw new Error(`No entiendo el símbolo «${c}».`);
  }
  return out;
}

export function analizar(texto) {
  const f = fichas(texto);
  if (!f.length) throw new Error('Escribí una fórmula, por ejemplo p → q.');
  let i = 0;
  const ver = () => f[i];
  const binario = (niveles, n) => {
    if (n === niveles.length) return unario();
    let izq = binario(niveles, n + 1);
    while (niveles[n].includes(ver())) {
      const t = BINARIOS[f[i]]; i += 1;
      // El condicional asocia a derecha: p → q → r se lee p → (q → r).
      const der = t === 'si' ? binario(niveles, n) : binario(niveles, n + 1);
      izq = { t, a: izq, b: der };
    }
    return izq;
  };
  function unario() {
    const c = ver();
    if (c === undefined) throw new Error('La fórmula quedó incompleta.');
    if (c === '¬') { i += 1; return { t: 'no', a: unario() }; }
    if (c === '(') {
      i += 1;
      const dentro = binario(NIVELES, 0);
      if (ver() !== ')') throw new Error('Falta cerrar un paréntesis.');
      i += 1;
      return dentro;
    }
    if (c === ')') throw new Error('Hay un paréntesis de cierre de más.');
    if (BINARIOS[c]) throw new Error(`Falta algo antes de ${c}.`);
    i += 1;
    if (c === '1' || c === 'V') return { t: 'cte', v: 1 };
    if (c === '0' || c === 'F') return { t: 'cte', v: 0 };
    return { t: 'var', n: c.toLowerCase() };
  }
  const NIVELES = [['↔'], ['→'], ['∨', '⊻'], ['∧']];
  const arbol = binario(NIVELES, 0);
  if (i < f.length) throw new Error(ver() === ')' ? 'Hay un paréntesis de cierre de más.' : `Falta un conectivo antes de «${ver()}».`);
  return arbol;
}

export const intentar = (texto) => { try { return { arbol: analizar(texto) }; } catch (e) { return { error: e.message }; } };

export function variables(...arboles) {
  const set = new Set();
  const ver = (n) => { if (n.t === 'var') set.add(n.n); else if (n.t !== 'cte') { ver(n.a); if (n.b) ver(n.b); } };
  arboles.forEach(ver);
  return [...set].sort();
}

export function evaluar(n, asig) {
  switch (n.t) {
    case 'var': return asig[n.n] ? 1 : 0;
    case 'cte': return n.v;
    case 'no': return evaluar(n.a, asig) ? 0 : 1;
    case 'y': return evaluar(n.a, asig) & evaluar(n.b, asig);
    case 'o': return evaluar(n.a, asig) | evaluar(n.b, asig);
    case 'xo': return evaluar(n.a, asig) ^ evaluar(n.b, asig);
    case 'si': return evaluar(n.a, asig) && !evaluar(n.b, asig) ? 0 : 1;
    default: return evaluar(n.a, asig) === evaluar(n.b, asig) ? 1 : 0;
  }
}

// Escribir una fórmula. Por defecto va «clara», como la escribe la cátedra: paréntesis en todo conectivo anidado dentro de
// otro distinto, salvo las negaciones y las cadenas del mismo conectivo (p ∧ q ∧ r). Con minimo = true se usan solo los que
// exige la jerarquía (p ∨ q ∧ ¬r).
function envolver(n, padre, lado, minimo) {
  if (!padre || !n.b) return false;
  if (padre === 'no') return true;
  if (n.t === padre) return n.t === 'si' ? (!minimo || lado === 'a') : lado === 'b';
  if (!minimo) return true;
  return FUERZA[n.t] <= FUERZA[padre];
}
function escribir(n, S, minimo, padre = null, lado = '') {
  if (n.t === 'var') return n.n;
  if (n.t === 'cte') return n.v ? 'V' : 'F';
  if (n.t === 'no') return S.no + escribir(n.a, S, minimo, 'no');
  const texto = `${escribir(n.a, S, minimo, n.t, 'a')} ${S[n.t]} ${escribir(n.b, S, minimo, n.t, 'b')}`;
  return envolver(n, padre, lado, minimo) ? `(${texto})` : texto;
}
export const aTexto = (n, { minimo = false } = {}) => escribir(n, SIGNO, minimo);
export const aTex = (n, { minimo = false } = {}) => escribir(n, TEX, minimo);
export const tex = (x, opciones) => aTex(typeof x === 'string' ? analizar(x) : x, opciones);
export const prolijo = (texto, opciones) => aTexto(analizar(texto), opciones);

// Subfórmulas en el orden en que se calculan (de adentro hacia afuera), sin repetir y sin las variables sueltas.
export function subformulas(arbol) {
  const vistas = new Map();
  const ver = (n) => {
    if (n.t === 'var' || n.t === 'cte') return;
    ver(n.a); if (n.b) ver(n.b);
    const clave = aTexto(n);
    if (!vistas.has(clave)) vistas.set(clave, n);
  };
  ver(arbol);
  return [...vistas.values()];
}

// Las 2ⁿ asignaciones en el orden de la cátedra: 00…0 primero, 11…1 al final.
export function asignaciones(vars) {
  return Array.from({ length: 2 ** vars.length }, (_, i) => Object.fromEntries(vars.map((v, k) => [v, (i >> (vars.length - 1 - k)) & 1])));
}

export function tabla(arbol, vars = variables(arbol)) {
  const columnas = subformulas(arbol);
  const filas = asignaciones(vars).map((asig) => ({ asig, valores: columnas.map((c) => evaluar(c, asig)) }));
  return { vars, columnas, filas, final: filas.map((f) => f.valores[f.valores.length - 1] ?? evaluar(arbol, f.asig)) };
}

export function clasificar(arbol) {
  const vals = asignaciones(variables(arbol)).map((a) => evaluar(arbol, a));
  if (vals.every((v) => v === 1)) return 'tautología';
  if (vals.every((v) => v === 0)) return 'contradicción';
  return 'contingencia';
}

// ¿A ⇔ B? Si no, devuelve una asignación donde difieren.
export function equivalentes(a, b) {
  const contra = asignaciones(variables(a, b)).find((asig) => evaluar(a, asig) !== evaluar(b, asig));
  return { si: !contra, contra };
}
// ¿A ⇒ B? Si no, devuelve una asignación con A verdadera y B falsa.
export function implica(a, b) {
  const contra = asignaciones(variables(a, b)).find((asig) => evaluar(a, asig) === 1 && evaluar(b, asig) === 0);
  return { si: !contra, contra };
}
export const equivale = (t1, t2) => { try { return equivalentes(analizar(t1), analizar(t2)).si; } catch { return false; } };

export const principal = (arbol) => (arbol.t === 'var' || arbol.t === 'cte' ? null : arbol.t);

// Un razonamiento es válido si en todas las filas donde las premisas son verdaderas, la conclusión también lo es.
export function razonamiento(premisas, conclusion) {
  const vars = variables(...premisas, conclusion);
  const filas = asignaciones(vars).map((asig) => {
    const ps = premisas.map((p) => evaluar(p, asig));
    const c = evaluar(conclusion, asig);
    const critica = ps.every((v) => v === 1);
    return { asig, premisas: ps, conclusion: c, critica, falla: critica && c === 0 };
  });
  const contra = filas.find((f) => f.falla);
  return { vars, filas, valido: !contra, contraejemplo: contra?.asig ?? null, criticas: filas.filter((f) => f.critica).length };
}

// Las asignaciones que hacen que la fórmula tome un valor dado (para «deducir sin hacer la tabla»).
export const casos = (arbol, valor) => asignaciones(variables(arbol)).filter((a) => evaluar(arbol, a) === valor);
