// Relaciones binarias en un conjunto finito, representadas por su matriz booleana M (M[i][j] = 1 si el elemento i se
// relaciona con el j). Operaciones con matrices booleanas, composición, propiedades con su contraejemplo, clases de
// equivalencia, y para los órdenes: diagrama de Hasse, niveles, extremos y elementos no comparables.

const cero = (n, m = n) => Array.from({ length: n }, () => Array(m).fill(0));

// ——— Matrices booleanas ———
export const O = (A, B) => A.map((f, i) => f.map((x, j) => x | B[i][j]));
export const Y = (A, B) => A.map((f, i) => f.map((x, j) => x & B[i][j]));
// Producto booleano A ⊙ B: c_ij = 1 si existe k con a_ik = 1 y b_kj = 1.
export const producto = (A, B) => A.map((f) => B[0].map((_, j) => (f.some((x, k) => x && B[k][j]) ? 1 : 0)));
// Por qué quedó 1 un casillero del producto: los k que sirven de puente.
export const puentes = (A, B, i, j) => A[i].map((x, k) => (x && B[k][j] ? k : -1)).filter((k) => k >= 0);
export const domina = (A, B) => A.every((f, i) => f.every((x, j) => x >= B[i][j]));
export const igual = (A, B) => A.every((f, i) => f.every((x, j) => x === B[i][j]));
export const leer = (texto) => texto.trim().split(/\s*[/\n]\s*/).map((f) => f.trim().split(/[\s,]*/).filter(Boolean).map((x) => (x === '1' ? 1 : 0)));

// ——— De pares a matriz y vuelta. Los pares van por índice: [[0, 1], [1, 1]] ———
export function matrizDe(n, pares, m = n) { const M = cero(n, m); pares.forEach(([i, j]) => { M[i][j] = 1; }); return M; }
export const paresDe = (M) => M.flatMap((f, i) => f.map((x, j) => (x ? [i, j] : null)).filter(Boolean));
export const dominio = (M) => M.map((f, i) => (f.some(Boolean) ? i : -1)).filter((i) => i >= 0);
export const imagen = (M) => M[0].map((_, j) => (M.some((f) => f[j]) ? j : -1)).filter((j) => j >= 0);
export const relativo = (M, i) => M[i].map((x, j) => (x ? j : -1)).filter((j) => j >= 0);
// Una relación de A en B es función si cada elemento de A tiene exactamente una imagen.
export function esFuncion(M) {
  const sin = M.findIndex((f) => !f.some(Boolean));
  if (sin >= 0) return { ok: false, motivo: 'existencia', elemento: sin };
  const doble = M.findIndex((f) => f.filter(Boolean).length > 1);
  if (doble >= 0) return { ok: false, motivo: 'unicidad', elemento: doble, imagenes: relativo(M, doble) };
  return { ok: true };
}

// ——— Composición: la matriz de R₂ ∘ R₁ (primero R₁, después R₂) es M₁ ⊙ M₂ ———
export const componer = (M1, M2) => producto(M1, M2);
export function potencia(M, k) { let R = M; for (let i = 1; i < k; i += 1) R = producto(R, M); return R; }

// ——— Propiedades. Cada una devuelve si se cumple y, si no, un contraejemplo ———
export function propiedades(M) {
  const n = M.length;
  const ind = [...Array(n).keys()];
  const sinLazo = ind.find((i) => !M[i][i]);
  const conLazo = ind.find((i) => M[i][i]);
  let noSim = null; let mutuo = null; let noTrans = null;
  for (const i of ind) for (const j of ind) {
    if (!noSim && M[i][j] && !M[j][i]) noSim = [i, j];
    if (!mutuo && i !== j && M[i][j] && M[j][i]) mutuo = [i, j];
    if (!noTrans && M[i][j]) { const k = ind.find((z) => M[j][z] && !M[i][z]); if (k !== undefined) noTrans = [i, j, k]; }
  }
  return {
    reflexiva: { ok: sinLazo === undefined, falta: sinLazo },
    arreflexiva: { ok: conLazo === undefined, sobra: conLazo },
    simetrica: { ok: noSim === null, contra: noSim },
    antisimetrica: { ok: mutuo === null, contra: mutuo },
    asimetrica: { ok: mutuo === null && conLazo === undefined, contra: mutuo ?? (conLazo === undefined ? null : [conLazo, conLazo]) },
    transitiva: { ok: noTrans === null, contra: noTrans },
  };
}
export const esEquivalencia = (M) => { const p = propiedades(M); return p.reflexiva.ok && p.simetrica.ok && p.transitiva.ok; };
export const esOrden = (M) => { const p = propiedades(M); return p.reflexiva.ok && p.antisimetrica.ok && p.transitiva.ok; };
export const esOrdenEstricto = (M) => { const p = propiedades(M); return p.arreflexiva.ok && p.asimetrica.ok && p.transitiva.ok; };

// Clases de equivalencia (sin repetir): el conjunto cociente.
export function clases(M) {
  const vistas = new Set();
  const out = [];
  M.forEach((f, i) => { if (vistas.has(i)) return; const c = relativo(M, i); c.forEach((x) => vistas.add(x)); out.push(c); });
  return out;
}
// La relación de equivalencia que genera una partición (bloques de índices).
export function deParticion(n, bloques) { const M = cero(n); bloques.forEach((b) => b.forEach((i) => b.forEach((j) => { M[i][j] = 1; }))); return M; }

// ——— Órdenes ———
// Diagrama de Hasse: se sacan los lazos y los pares que salen por transitividad. Quedan los «sucesores inmediatos».
export function hasse(M) {
  const n = M.length;
  const menor = (i, j) => i !== j && M[i][j];
  const out = [];
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    if (menor(i, j) && ![...Array(n).keys()].some((k) => menor(i, k) && menor(k, j))) out.push([i, j]);
  }
  return out;
}
// Las tres etapas de la simplificación, para animarla: todos los pares, sin lazos, sin los transitivos.
export function etapasHasse(M) {
  const todos = paresDe(M);
  const sinLazos = todos.filter(([i, j]) => i !== j);
  const cubre = hasse(M);
  return { todos, lazos: todos.filter(([i, j]) => i === j), transitivos: sinLazos.filter(([i, j]) => !cubre.some(([a, b]) => a === i && b === j)), cubre };
}
// Nivel de cada elemento en el diagrama: la longitud de la cadena más larga que termina en él.
export function niveles(M) {
  const n = M.length;
  const cubre = hasse(M);
  const nivel = Array(n).fill(0);
  for (let vuelta = 0; vuelta < n; vuelta += 1) cubre.forEach(([i, j]) => { if (nivel[j] < nivel[i] + 1) nivel[j] = nivel[i] + 1; });
  return nivel;
}
export function extremos(M) {
  const ind = [...M.keys()];
  const maximo = ind.find((a) => ind.every((x) => M[x][a]));
  const minimo = ind.find((b) => ind.every((x) => M[b][x]));
  const maximales = ind.filter((a) => !ind.some((x) => x !== a && M[a][x]));
  const minimales = ind.filter((a) => !ind.some((x) => x !== a && M[x][a]));
  return { maximo: maximo ?? null, minimo: minimo ?? null, maximales, minimales };
}
export function noComparables(M) {
  const out = [];
  for (let i = 0; i < M.length; i += 1) for (let j = i + 1; j < M.length; j += 1) if (!M[i][j] && !M[j][i]) out.push([i, j]);
  return out;
}
export const esTotal = (M) => noComparables(M).length === 0;
// Cierre reflexivo y transitivo de una lista de pares «sucesor inmediato» (para armar un orden desde su diagrama de Hasse).
export function ordenDesdeHasse(n, cubre) {
  let M = matrizDe(n, [...cubre, ...[...Array(n).keys()].map((i) => [i, i])]);
  for (let k = 0; k < n; k += 1) M = O(M, producto(M, M));
  return M;
}
