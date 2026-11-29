// Sucesiones: fracciones exactas, progresiones, recurrencias lineales homogéneas de primer y segundo orden (con sus pasos),
// sumas con Σ y palabras sobre un alfabeto.

// ——— Fracciones exactas: { n, d } con d > 0 y sin factores comunes ———
const mcd = (a, b) => (b === 0 ? Math.abs(a) : mcd(b, a % b));
export function fr(n, d = 1) {
  if (d === 0) throw new Error('División por cero');
  const g = mcd(n, d) || 1; const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
}
const F = (x) => (typeof x === 'number' ? fr(x) : x);
export const mas = (a, b) => fr(F(a).n * F(b).d + F(b).n * F(a).d, F(a).d * F(b).d);
export const menos = (a, b) => fr(F(a).n * F(b).d - F(b).n * F(a).d, F(a).d * F(b).d);
export const por = (a, b) => fr(F(a).n * F(b).n, F(a).d * F(b).d);
export const sobre = (a, b) => fr(F(a).n * F(b).d, F(a).d * F(b).n);
export const elevar = (a, k) => { let r = fr(1); for (let i = 0; i < Math.abs(k); i += 1) r = por(r, a); return k < 0 ? sobre(1, r) : r; };
export const valor = (a) => F(a).n / F(a).d;
export const esEntero = (a) => F(a).d === 1;
// Escribir una fracción: en texto (3/2) y en TeX (\frac{3}{2}), con el signo adelante.
export const aTexto = (a) => (F(a).d === 1 ? `${F(a).n}` : `${F(a).n}/${F(a).d}`);
export const aTex = (a) => (F(a).d === 1 ? `${F(a).n}` : `${F(a).n < 0 ? '-' : ''}\\frac{${Math.abs(F(a).n)}}{${F(a).d}}`);
// Entre paréntesis si es negativa o fracción (para usarla como base de una potencia).
export const base = (a) => (F(a).n < 0 || F(a).d !== 1 ? `\\left(${aTex(a)}\\right)` : aTex(a));

// ——— Progresiones ———
export const aritmetica = (a1, d, n) => a1 + d * (n - 1);
export const geometrica = (a1, r, n) => a1 * r ** (n - 1);
// ¿Qué tipo de progresión es una lista de términos?
export function reconocer(t) {
  const d = t[1] - t[0];
  if (t.every((x, i) => i === 0 || x - t[i - 1] === d)) return { tipo: 'aritmética', d };
  if (t[0] !== 0) { const r = sobre(fr(t[1]), fr(t[0])); if (t.every((x, i) => i === 0 || (t[i - 1] !== 0 && valor(sobre(fr(x), fr(t[i - 1]))) === valor(r)))) return { tipo: 'geométrica', r }; }
  return { tipo: 'ninguna' };
}

// ——— Recurrencias ———
// Términos de una recurrencia de orden k: iniciales = [a_0, …, a_{k−1}], regla(anteriores, n) devuelve a_n.
export function terminos(iniciales, regla, cantidad) {
  const t = [...iniciales];
  while (t.length < cantidad) t.push(regla(t, t.length));
  return t.slice(0, cantidad);
}

// Primer orden: a_n = k · a_{n−1}, con a_{n0} = inicial. Solución: a_n = inicial · k^(n − n0).
export function resolverOrden1(k, inicial, n0 = 0) {
  const K = F(k); const A = F(inicial);
  const exp = n0 === 0 ? 'n' : `n-${n0}`;
  return { k: K, inicial: A, n0, tex: `a_n = ${aTex(A)} \\cdot ${base(K)}^{${exp}}`, en: (n) => por(A, elevar(K, n - n0)) };
}

// Segundo orden: a_n + k1·a_{n−1} + k2·a_{n−2} = 0, con a_{n0} = v0 y a_{n0+1} = v1.
// Ecuación característica x² + k1·x + k2 = 0. Con raíces racionales devuelve la solución exacta y todos los pasos.
export function resolverOrden2(k1, k2, v0, v1, n0 = 0) {
  const K1 = F(k1); const K2 = F(k2); const V0 = F(v0); const V1 = F(v1);
  const disc = menos(por(K1, K1), por(4, K2));
  const pasos = { k1: K1, k2: K2, discriminante: disc, n0 };
  const raiz = (x) => { const r = Math.round(Math.sqrt(x)); return r * r === x ? r : null; };
  if (disc.n < 0) return { ...pasos, tipo: 'complejas' };
  const rn = raiz(disc.n); const rd = raiz(disc.d);
  if (rn === null || rd === null) return { ...pasos, tipo: 'irracionales', r1: (-valor(K1) + Math.sqrt(valor(disc))) / 2, r2: (-valor(K1) - Math.sqrt(valor(disc))) / 2 };
  const s = fr(rn, rd);
  const r1 = sobre(mas(por(-1, K1), s), 2); const r2 = sobre(menos(por(-1, K1), s), 2);
  const [ra, rb] = valor(r1) <= valor(r2) ? [r1, r2] : [r2, r1];
  if (disc.n === 0) {
    // Raíz doble r: a_n = u·rⁿ + v·n·rⁿ. Con n0 y n0 + 1 queda un sistema de 2 × 2.
    const r = ra;
    const p0 = elevar(r, n0); const p1 = elevar(r, n0 + 1);
    // u·p0 + v·n0·p0 = V0 ; u·p1 + v·(n0+1)·p1 = V1
    const a = p0; const b = por(n0, p0); const c = p1; const d = por(n0 + 1, p1);
    const det = menos(por(a, d), por(b, c));
    const u = sobre(menos(por(V0, d), por(b, V1)), det); const v = sobre(menos(por(a, V1), por(V0, c)), det);
    return { ...pasos, tipo: 'doble', r, u, v, sistema: [[a, b, V0], [c, d, V1]], en: (n) => por(mas(u, por(v, n)), elevar(r, n)),
      tex: `a_n = ${base(r)}^{n}\\left(${aTex(u)} ${v.n < 0 ? '-' : '+'} ${aTex(fr(Math.abs(v.n), v.d))}\\,n\\right)` };
  }
  // Raíces distintas: a_n = u·r1ⁿ + v·r2ⁿ.
  const a = elevar(ra, n0); const b = elevar(rb, n0); const c = elevar(ra, n0 + 1); const d = elevar(rb, n0 + 1);
  const det = menos(por(a, d), por(b, c));
  const u = sobre(menos(por(V0, d), por(b, V1)), det); const v = sobre(menos(por(a, V1), por(V0, c)), det);
  // Un sumando de la solución: coeficiente por potencia. Si la raíz es 1, la potencia no se escribe (1ⁿ = 1).
  const termino = (coef, r, primero) => {
    const abs = fr(Math.abs(coef.n), coef.d); const signo = coef.n < 0 ? '-' : primero ? '' : '+';
    if (r.n === 1 && r.d === 1) return `${signo} ${aTex(abs)}`;
    return `${signo} ${abs.n === 1 && abs.d === 1 ? '' : `${aTex(abs)} \\cdot `}${base(r)}^{n}`;
  };
  return { ...pasos, tipo: 'distintas', r1: ra, r2: rb, u, v, sistema: [[a, b, V0], [c, d, V1]], en: (n) => mas(por(u, elevar(ra, n)), por(v, elevar(rb, n))),
    tex: u.n === 0 && v.n === 0 ? 'a_n = 0' : `a_n = ${u.n === 0 ? '' : termino(u, ra, true)} ${v.n === 0 ? '' : termino(v, rb, u.n === 0)}`.replace(/\s+/g, ' ').trim() };
}

// Clasificar una recurrencia descripta por sus datos.
export const clasificar = ({ orden, grado = 1, homogenea = true, constantes = true }) => `de orden ${orden}, ${grado === 1 ? 'lineal' : `de grado ${grado}`}, ${homogenea ? 'homogénea' : 'no homogénea'} y de coeficientes ${constantes ? 'constantes' : 'variables'}`;

// ——— Sumas ———
export const cantidadDeTerminos = (m, n) => n - m + 1;
export const sumaAritmetica = (primero, ultimo, cantidad) => (cantidad * (primero + ultimo)) / 2;
// a1 · (rⁿ − 1) / (r − 1), exacta con fracciones.
export const sumaGeometrica = (a1, r, cantidad) => (valor(F(r)) === 1 ? por(a1, cantidad) : sobre(por(a1, menos(elevar(F(r), cantidad), 1)), menos(r, 1)));
export const sumar = (f, m, n) => { let s = 0; for (let i = m; i <= n; i += 1) s += f(i); return s; };

// ——— Palabras ———
// Todas las palabras de una longitud dada sobre un alfabeto; con distintos = true, sin repetir símbolos.
export function palabras(alfabeto, longitud, distintos = false) {
  if (longitud === 0) return [''];
  return palabras(alfabeto, longitud - 1, distintos).flatMap((p) => alfabeto.filter((s) => !distintos || !p.includes(s)).map((s) => p + s));
}
// ¿Una cadena se puede armar pegando símbolos de un alfabeto (que pueden tener más de una letra)? Devuelve el corte, o null.
export function descomponer(cadena, alfabeto) {
  if (cadena === '') return [];
  for (const s of alfabeto) {
    if (cadena.startsWith(s)) { const resto = descomponer(cadena.slice(s.length), alfabeto); if (resto) return [s, ...resto]; }
  }
  return null;
}
