// Estructuras algebraicas finitas: analizar la tabla de una operación (cerrada, conmutativa, asociativa, neutro, inversos),
// decir qué estructura forma, revisar distributividad, anillos y cuerpos, y el álgebra de los divisores de n.
// Una operación es { elementos: ['a', 'b'], tabla: [['a', 'b'], ['b', 'a']] }: tabla[i][j] es elementos[i] ∗ elementos[j].
// Definiciones de la cátedra (Gentile): monoide = operación cerrada; semigrupo = además asociativa; grupo = además neutro e inversos.

export const operar = (op, a, b) => op.tabla[op.elementos.indexOf(a)][op.elementos.indexOf(b)];

export function analizar(op) {
  const E = op.elementos;
  const en = (x) => E.includes(x);
  const val = (a, b) => operar(op, a, b);
  const fuera = [];
  E.forEach((a) => E.forEach((b) => { const r = val(a, b); if (!en(r)) fuera.push([a, b, r]); }));
  const cerrada = fuera.length === 0;

  let noConmuta = null;
  for (const a of E) { for (const b of E) { if (!noConmuta && val(a, b) !== val(b, a)) noConmuta = [a, b]; } }

  // Asociativa: se revisan las n³ ternas. Si falla, se guarda la primera que falla.
  let noAsocia = null;
  if (cerrada) {
    for (const a of E) for (const b of E) for (const c of E) {
      if (!noAsocia && val(val(a, b), c) !== val(a, val(b, c))) noAsocia = { terna: [a, b, c], izq: val(val(a, b), c), der: val(a, val(b, c)) };
    }
  }
  const neutro = E.find((e) => E.every((a) => val(e, a) === a && val(a, e) === a)) ?? null;
  const neutroIzq = E.filter((e) => E.every((a) => val(e, a) === a));
  const neutroDer = E.filter((e) => E.every((a) => val(a, e) === a));
  const inversos = {};
  if (neutro !== null) E.forEach((a) => { inversos[a] = E.find((b) => val(a, b) === neutro && val(b, a) === neutro) ?? null; });
  const sinInverso = neutro === null ? [...E] : E.filter((a) => inversos[a] === null);

  const conmutativa = noConmuta === null;
  const asociativa = cerrada && noAsocia === null;
  let estructura = 'no es una estructura';
  if (cerrada) estructura = 'monoide';
  if (asociativa) estructura = neutro !== null ? 'semigrupo con unidad' : 'semigrupo';
  if (asociativa && neutro !== null && sinInverso.length === 0) estructura = 'grupo';
  const abeliano = conmutativa && cerrada;
  return { cerrada, fuera, conmutativa, noConmuta, asociativa, noAsocia, neutro, neutroIzq, neutroDer, inversos, sinInverso, estructura, abeliano,
    esGrupo: estructura === 'grupo', nombre: `${estructura}${abeliano && estructura !== 'no es una estructura' ? (estructura === 'grupo' ? ' abeliano' : ' conmutativo') : ''}` };
}

// ¿«por» se distribuye respecto de «sobre»?  a · (b + c) = (a · b) + (a · c)  y  (b + c) · a = (b · a) + (c · a)
export function distributiva(por, sobre) {
  const E = por.elementos;
  for (const a of E) for (const b of E) for (const c of E) {
    const izq = operar(por, a, operar(sobre, b, c)); const izq2 = operar(sobre, operar(por, a, b), operar(por, a, c));
    if (izq !== izq2) return { ok: false, lado: 'izquierda', terna: [a, b, c], uno: izq, otro: izq2 };
    const der = operar(por, operar(sobre, b, c), a); const der2 = operar(sobre, operar(por, b, a), operar(por, c, a));
    if (der !== der2) return { ok: false, lado: 'derecha', terna: [a, b, c], uno: der, otro: der2 };
  }
  return { ok: true };
}

// (A, +, ·): anillo si (A, +) es grupo abeliano, (A, ·) es semigrupo y · distribuye respecto de +.
export function anillo(suma, prod) {
  const s = analizar(suma); const p = analizar(prod);
  const dist = distributiva(prod, suma);
  const esAnillo = s.esGrupo && s.conmutativa && p.asociativa && dist.ok;
  const cero = s.neutro;
  const noNulos = suma.elementos.filter((x) => x !== cero);
  const sinInversoProd = p.neutro === null ? noNulos : noNulos.filter((a) => !noNulos.some((b) => operar(prod, a, b) === p.neutro && operar(prod, b, a) === p.neutro));
  const divisores = noNulos.flatMap((a) => noNulos.filter((b) => operar(prod, a, b) === cero).map((b) => [a, b]));
  const esCuerpo = esAnillo && p.conmutativa && p.neutro !== null && p.neutro !== cero && sinInversoProd.length === 0;
  return { suma: s, prod: p, distributiva: dist, esAnillo, conmutativo: esAnillo && p.conmutativa, conUnidad: esAnillo && p.neutro !== null, cero, uno: p.neutro, sinInversoProd, divisoresDeCero: divisores, esCuerpo };
}

// ¿Un subconjunto es subgrupo? Tiene que ser cerrado para la operación y para los inversos.
export function subgrupo(op, B) {
  const a = analizar(op);
  for (const x of B) for (const y of B) { const r = operar(op, x, y); if (!B.includes(r)) return { ok: false, motivo: 'cerrada', par: [x, y], da: r }; }
  for (const x of B) { if (!B.includes(a.inversos[x])) return { ok: false, motivo: 'inverso', elemento: x, inverso: a.inversos[x] }; }
  return { ok: B.length > 0 };
}

// Tabla de una operación a partir de una regla: desdeRegla([0, 1, 2], (a, b) => (a + b) % 3)
export const desdeRegla = (elementos, f) => ({ elementos: elementos.map(String), tabla: elementos.map((a) => elementos.map((b) => String(f(a, b)))) });
// Leer una tabla escrita como texto: «a b c / b c a / c a b» con los elementos en el orden dado.
export const desdeTexto = (elementos, texto) => ({ elementos, tabla: texto.trim().split(/\s*[/\n]\s*/).map((f) => f.trim().split(/[\s,]+/)) });

// ——— Divisores de n: Dₙ con x + y = mcm(x, y) y x · y = mcd(x, y) ———
export const mcd = (a, b) => (b === 0 ? a : mcd(b, a % b));
export const mcm = (a, b) => (a * b) / mcd(a, b);
export const divisores = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
export function factorizar(n) {
  const out = [];
  let r = n;
  for (let p = 2; p * p <= r; p += 1) { let e = 0; while (r % p === 0) { r /= p; e += 1; } if (e) out.push([p, e]); }
  if (r > 1) out.push([r, 1]);
  return out;
}
// Dₙ es un álgebra de Boole si y solo si n es producto de primos distintos (ningún exponente mayor que 1).
export const esBooleD = (n) => n > 1 && factorizar(n).every(([, e]) => e === 1);
// El complemento de x en Dₙ, si existe: un y con mcm(x, y) = n y mcd(x, y) = 1.
export const complementoD = (n, x) => divisores(n).find((y) => mcm(x, y) === n && mcd(x, y) === 1) ?? null;
// Aristas del diagrama de Hasse de Dₙ (x debajo de y si y = x · primo).
export function hasseD(n) {
  const D = divisores(n);
  return D.flatMap((x) => D.filter((y) => y > x && y % x === 0 && factorizar(y / x).length === 1 && factorizar(y / x)[0][1] === 1).map((y) => [x, y]));
}
