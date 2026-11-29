// Conteo: factoriales, permutaciones y combinaciones, con números grandes exactos (BigInt) y los listados chicos.

export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('El factorial se define para enteros no negativos.');
  let r = 1n;
  for (let i = 2n; i <= BigInt(n); i += 1n) r *= i;
  return r;
}
const valido = (n, r) => Number.isInteger(n) && Number.isInteger(r) && n >= 0 && r >= 0;

// Permutaciones sin repetición: P(n, r) = n · (n − 1) · … · (n − r + 1) = n! / (n − r)!
export function P(n, r = n) {
  if (!valido(n, r) || r > n) throw new Error('P(n, r) pide 0 ≤ r ≤ n.');
  let x = 1n;
  for (let i = 0; i < r; i += 1) x *= BigInt(n - i);
  return x;
}
// Permutaciones con repetición: P′(n, r) = nʳ
export function Prep(n, r) {
  if (!valido(n, r)) throw new Error('P′(n, r) pide enteros no negativos.');
  return BigInt(n) ** BigInt(r);
}
// Combinaciones: C(n, r) = n! / (r! · (n − r)!)
export function C(n, r) {
  if (!valido(n, r) || r > n) throw new Error('C(n, r) pide 0 ≤ r ≤ n.');
  return P(n, r) / factorial(r);
}
// Los factores de P(n, r), para mostrar la cuenta: [8, 7, 6]
export const factores = (n, r) => Array.from({ length: r }, (_, i) => n - i);

// Listados (para n chico): arreglos ordenados de r elementos, con o sin repetición, y subconjuntos de r elementos.
export function permutaciones(lista, r = lista.length, repetir = false) {
  if (r === 0) return [[]];
  return lista.flatMap((x, i) => permutaciones(repetir ? lista : lista.filter((_, j) => j !== i), r - 1, repetir).map((resto) => [x, ...resto]));
}
export function combinaciones(lista, r) {
  if (r === 0) return [[]];
  if (lista.length < r) return [];
  const [x, ...resto] = lista;
  return [...combinaciones(resto, r - 1).map((c) => [x, ...c]), ...combinaciones(resto, r)];
}
// Fila n del triángulo de Pascal: C(n, 0), …, C(n, n).
export const pascal = (n) => Array.from({ length: n + 1 }, (_, r) => Number(C(n, r)));
