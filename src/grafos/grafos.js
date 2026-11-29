// Grafos y digrafos finitos, con las definiciones de la cátedra: G = (V, A, φ), donde φ asigna a cada arista uno o dos
// vértices (o un par ordenado, si es dirigido). Un grafo es { V: ['1', '2'], A: [{ id: 'a1', u: '1', v: '2' }], dirigido }.
// Grados, matrices, caminos y su clasificación, conexidad, istmos y puentes, grafos especiales, Euler, Hamilton,
// isomorfismo y árboles.

// ——— Armar un grafo ———
// grafo(['1', '2', '3'], [['1', '2'], ['2', '3', 'b']]): cada arista es [u, v] o [u, v, nombre]. Sin nombre se llaman a1, a2…
export function grafo(vertices, aristas = [], dirigido = false) {
  const V = vertices.map(String);
  const A = aristas.map((a, i) => ({ id: String(a[2] ?? `a${i + 1}`), u: String(a[0]), v: String(a[1]) }));
  const mal = A.find((a) => !V.includes(a.u) || !V.includes(a.v));
  if (mal) throw new Error(`La arista ${mal.id} usa un vértice que no está en V.`);
  return { V, A, dirigido };
}
// leer('1 2 3', '1-2 2-3 3-3'): vértices separados por espacios, aristas como u-v (o u>v). Un lazo es v-v.
export const leer = (vertices, aristas = '', dirigido = false) => grafo(vertices.trim().split(/[\s,]+/).filter(Boolean),
  aristas.trim().split(/[\s,;]+/).filter(Boolean).map((t) => { const [u, v] = t.split(/[-–>]+/); return [u, v ?? u]; }), dirigido);

// ——— Vértices, aristas y grados ———
export const esLazo = (a) => a.u === a.v;
export const incide = (a, v) => a.u === v || a.v === v;
const mismoPar = (a, b, dirigido) => (a.u === b.u && a.v === b.v) || (!dirigido && a.u === b.v && a.v === b.u);
// Las aristas que van de u a v (en un grafo no dirigido, en cualquiera de los dos sentidos).
export const entre = (g, u, v) => g.A.filter((a) => (a.u === u && a.v === v) || (!g.dirigido && a.u === v && a.v === u));
// Los lazos cuentan por dos. En un digrafo es el grado total: salida más entrada.
export const grado = (g, v) => g.A.reduce((n, a) => n + (a.u === v ? 1 : 0) + (a.v === v ? 1 : 0), 0);
export const gradoSalida = (g, v) => g.A.filter((a) => a.u === v).length;
export const gradoEntrada = (g, v) => g.A.filter((a) => a.v === v).length;
export const grados = (g) => Object.fromEntries(g.V.map((v) => [v, grado(g, v)]));
export const lazos = (g) => g.A.filter(esLazo);
// Grupos de aristas paralelas (mismos extremos; en un digrafo, además con el mismo sentido).
export function paralelas(g) {
  const grupos = [];
  g.A.forEach((a) => { const gr = grupos.find((x) => mismoPar(x[0], a, g.dirigido)); if (gr) gr.push(a); else grupos.push([a]); });
  return grupos.filter((x) => x.length > 1);
}
// Pares de aristas antiparalelas de un digrafo: (u, v) y (v, u) con u ≠ v.
export const antiparalelas = (g) => (g.dirigido ? g.A.flatMap((a, i) => g.A.slice(i + 1).filter((b) => a.u !== a.v && a.u === b.v && a.v === b.u).map((b) => [a, b])) : []);
export const esSimple = (g) => lazos(g).length === 0 && paralelas(g).length === 0 && antiparalelas(g).length === 0;
// Vecinos de v. En un digrafo, los vértices a los que v apunta.
export const adyacentes = (g, v) => g.V.filter((w) => entre(g, v, w).length > 0);
const vecinosSinSentido = (g, v) => g.V.filter((w) => g.A.some((a) => (a.u === v && a.v === w) || (a.u === w && a.v === v)));
export const aristasAdyacentes = (g, id) => { const a = g.A.find((x) => x.id === id); return g.A.filter((b) => b !== a && !mismoPar(a, b, false) && (incide(b, a.u) || incide(b, a.v))); };
// Aislado: no es adyacente a ningún otro vértice (puede tener un lazo). Pendiente: grado 1.
export const aislados = (g) => g.V.filter((v) => !g.A.some((a) => incide(a, v) && !esLazo(a)));
export const pendientes = (g) => g.V.filter((v) => grado(g, v) === 1);

// ——— Subgrafos: el grafo que queda al suprimir vértices (con sus aristas) o aristas ———
export function sin(g, { vertices = [], aristas = [] } = {}) {
  const V = g.V.filter((v) => !vertices.includes(v));
  return { V, A: g.A.filter((a) => !aristas.includes(a.id) && V.includes(a.u) && V.includes(a.v)), dirigido: g.dirigido };
}
export const esSubgrafo = (h, g) => h.V.every((v) => g.V.includes(v)) && h.A.every((a) => g.A.some((b) => b.id === a.id && mismoPar(a, b, g.dirigido)));

// ——— Matrices ———
export const matrizAdyacencia = (g) => g.V.map((u) => g.V.map((v) => (entre(g, u, v).length ? 1 : 0)));
// Incidencia: filas = vértices, columnas = aristas. En un digrafo, 1 si la arista sale del vértice y −1 si llega.
export const matrizIncidencia = (g) => g.V.map((v) => g.A.map((a) => (g.dirigido ? (esLazo(a) ? 0 : a.u === v ? 1 : a.v === v ? -1 : 0) : incide(a, v) ? 1 : 0)));
export const multiplicar = (A, B) => A.map((f) => B[0].map((_, j) => f.reduce((s, x, k) => s + x * B[k][j], 0)));
export function potencia(M, k) { let R = M; for (let i = 1; i < k; i += 1) R = multiplicar(R, M); return R; }
// Todos los caminos de longitud k de un vértice a otro, como sucesiones de vértices (para grafos sin aristas paralelas).
export function caminos(g, desde, hasta, k) {
  const out = [];
  const seguir = (camino) => {
    if (camino.length === k + 1) { if (camino[k] === hasta) out.push(camino); return; }
    adyacentes(g, camino[camino.length - 1]).forEach((w) => seguir([...camino, w]));
  };
  seguir([desde]);
  return out;
}

// ——— Clasificar un camino dado como sucesión de vértices ———
// simple: no repite aristas · elemental: simple y sin vértices repetidos · circuito: simple y cerrado · ciclo: elemental y cerrado.
export function clasificar(g, secuencia) {
  const s = secuencia.map(String);
  const fuera = s.find((v) => !g.V.includes(v));
  if (fuera !== undefined) return { valido: false, motivo: `${fuera} no es un vértice del grafo` };
  const usadas = new Set();
  let simple = true;
  for (let i = 1; i < s.length; i += 1) {
    const opciones = entre(g, s[i - 1], s[i]);
    if (!opciones.length) return { valido: false, motivo: `no hay arista de ${s[i - 1]} a ${s[i]}`, falla: [s[i - 1], s[i]] };
    const libre = opciones.find((a) => !usadas.has(a.id));
    if (libre) usadas.add(libre.id); else simple = false;
  }
  const longitud = s.length - 1;
  const cerrado = longitud > 0 && s[0] === s[longitud];
  const interior = cerrado ? s.slice(0, -1) : s;
  const elemental = simple && new Set(interior).size === interior.length;
  const tipo = cerrado ? (elemental ? 'ciclo' : simple ? 'circuito' : 'camino cerrado') : (elemental ? 'camino elemental' : simple ? 'camino simple' : 'camino');
  return { valido: true, longitud, cerrado, simple, elemental, tipo, cubreAristas: simple && usadas.size === g.A.length, cubreVertices: g.V.every((v) => s.includes(v)) };
}
// De una sucesión de aristas (a1, a3, a8) a la de vértices, si las aristas se pueden encadenar.
export function verticesDe(g, ids) {
  const A = ids.map((id) => g.A.find((a) => a.id === id));
  if (A.some((a) => !a)) return null;
  if (A.length === 1) return [A[0].u, A[0].v];
  const armar = (inicio) => { const s = [inicio]; for (const a of A) { const v = s[s.length - 1]; if (a.u === v) s.push(a.v); else if (a.v === v && !g.dirigido) s.push(a.u); else return null; } return s; };
  return armar(A[0].u) ?? (g.dirigido ? null : armar(A[0].v));
}

// ——— Conexidad ———
// Componentes conexas (en un digrafo se ignora el sentido: es la conexidad de su grafo asociado).
export function componentes(g) {
  const vistos = new Set(); const out = [];
  g.V.forEach((v) => {
    if (vistos.has(v)) return;
    const comp = []; const cola = [v]; vistos.add(v);
    while (cola.length) { const x = cola.shift(); comp.push(x); vecinosSinSentido(g, x).forEach((w) => { if (!vistos.has(w)) { vistos.add(w); cola.push(w); } }); }
    out.push(comp);
  });
  return out;
}
export const conexo = (g) => componentes(g).length <= 1;
// Istmo: vértice cuya supresión desconecta al grafo. Puente: arista cuya supresión lo desconecta.
export const istmos = (g) => (conexo(g) ? g.V.filter((v) => g.V.length > 2 && !conexo(sin(g, { vertices: [v] }))) : []);
export const puentes = (g) => (conexo(g) ? g.A.filter((a) => !conexo(sin(g, { aristas: [a.id] }))) : []);

// ——— Grafos especiales ———
export const esCompleto = (g) => esSimple(g) && g.V.every((u, i) => g.V.slice(i + 1).every((v) => entre(g, u, v).length === 1));
export const regular = (g) => { const k = grado(g, g.V[0]); return g.V.every((v) => grado(g, v) === k) ? k : null; };
// Bipartito: devuelve [V1, V2] si los vértices se pueden pintar con dos colores sin que una arista una dos del mismo color.
export function biparticion(g) {
  if (lazos(g).length) return null;
  const color = {};
  for (const inicio of g.V) {
    if (inicio in color) continue;
    color[inicio] = 0;
    const cola = [inicio];
    while (cola.length) {
      const x = cola.shift();
      for (const w of vecinosSinSentido(g, x)) { if (!(w in color)) { color[w] = 1 - color[x]; cola.push(w); } else if (color[w] === color[x]) return null; }
    }
  }
  return [g.V.filter((v) => color[v] === 0), g.V.filter((v) => color[v] === 1)];
}
export function bipartitoCompleto(g) {
  const p = biparticion(g);
  if (!p || !esSimple(g) || !p[0].length || !p[1].length) return null;
  return p[0].every((u) => p[1].every((v) => entre(g, u, v).length === 1)) ? [p[0].length, p[1].length] : null;
}
export const aristasDeK = (n) => (n * (n - 1)) / 2;
// Fábricas: Kₙ, Kₙ,ₘ y el ciclo Cₙ.
export const K = (n) => { const V = Array.from({ length: n }, (_, i) => String(i + 1)); return grafo(V, V.flatMap((u, i) => V.slice(i + 1).map((v) => [u, v]))); };
export const Knm = (n, m) => { const A = Array.from({ length: n }, (_, i) => `a${i + 1}`); const B = Array.from({ length: m }, (_, i) => `b${i + 1}`); return grafo([...A, ...B], A.flatMap((u) => B.map((v) => [u, v]))); };
export const C = (n) => { const V = Array.from({ length: n }, (_, i) => String(i + 1)); return grafo(V, V.map((u, i) => [u, V[(i + 1) % n]])); };

// ——— Euler ———
// Grafo: camino si es conexo y tiene exactamente dos vértices de grado impar (son sus extremos); circuito si es conexo y todos son pares.
// Digrafo: circuito si es conexo y en todo vértice g⁺ = g⁻; camino si eso falla solo en dos: u con g⁺ = g⁻ + 1 (inicio) y w con g⁺ = g⁻ − 1 (fin).
export function euler(g) {
  const con = conexo(g) && g.A.length > 0;
  if (!g.dirigido) {
    const impares = g.V.filter((v) => grado(g, v) % 2 === 1);
    return { conexo: con, impares, circuito: con && impares.length === 0, camino: con && impares.length === 2, inicio: impares[0] ?? g.V[0], fin: impares[1] ?? g.V[0] };
  }
  const neto = (v) => gradoSalida(g, v) - gradoEntrada(g, v);
  const desparejos = g.V.filter((v) => neto(v) !== 0);
  const u = desparejos.find((v) => neto(v) === 1); const w = desparejos.find((v) => neto(v) === -1);
  const camino = con && desparejos.length === 2 && u !== undefined && w !== undefined;
  return { conexo: con, desparejos, circuito: con && desparejos.length === 0, camino, inicio: camino ? u : g.V[0], fin: camino ? w : g.V[0] };
}
// Un recorrido de Euler (algoritmo de Hierholzer). Devuelve la sucesión de vértices y la de aristas, o null si no existe.
export function recorridoEuler(g, desde = null) {
  const e = euler(g);
  if (!e.circuito && !e.camino) return null;
  const inicio = e.circuito && desde !== null && g.A.some((a) => incide(a, String(desde))) ? String(desde) : e.circuito ? (g.A[0].u) : e.inicio;
  const usadas = new Set(); const pila = [{ v: inicio, a: null }]; const out = [];
  while (pila.length) {
    const { v } = pila[pila.length - 1];
    const sig = g.A.find((a) => !usadas.has(a.id) && (a.u === v || (!g.dirigido && a.v === v)));
    if (sig) { usadas.add(sig.id); pila.push({ v: sig.u === v ? sig.v : sig.u, a: sig.id }); } else out.push(pila.pop());
  }
  out.reverse();
  return { vertices: out.map((x) => x.v), aristas: out.slice(1).map((x) => x.a), cerrado: e.circuito };
}
// Todos los circuitos de Euler de un digrafo (o grafo) que empiezan con una sucesión de vértices dada.
export function circuitosEuler(g, prefijo, limite = 500) {
  const out = [];
  const seguir = (camino, usadas) => {
    if (out.length >= limite) return;
    const v = camino[camino.length - 1];
    if (usadas.size === g.A.length) { if (v === camino[0]) out.push(camino); return; }
    const destinos = new Set();
    g.A.forEach((a) => {
      if (usadas.has(a.id)) return;
      const w = a.u === v ? a.v : (!g.dirigido && a.v === v ? a.u : null);
      if (w === null || destinos.has(w)) return;
      destinos.add(w);
      seguir([...camino, w], new Set([...usadas, a.id]));
    });
  };
  const inicio = prefijo.map(String);
  const usadas = new Set();
  for (let i = 1; i < inicio.length; i += 1) { const a = entre(g, inicio[i - 1], inicio[i]).find((x) => !usadas.has(x.id)); if (!a) return []; usadas.add(a.id); }
  seguir(inicio, usadas);
  return out;
}

// ——— Hamilton ———
// Busca por tanteo un ciclo de Hamilton y, si no hay, un camino. Para grafos chicos (corta después de `limite` pasos).
export function hamilton(g, limite = 400000) {
  const n = g.V.length;
  const vecinos = Object.fromEntries(g.V.map((v) => [v, adyacentes(g, v).filter((w) => w !== v)]));
  let agotado = false;
  const buscar = (cerrado) => {
    let pasos = 0;
    // Un ciclo pasa por todos los vértices: alcanza con probar desde uno. Un camino puede empezar en cualquiera.
    for (const inicio of (cerrado ? [g.V[0]] : g.V)) {
      const camino = [inicio]; const visto = new Set(camino);
      const seguir = () => {
        if ((pasos += 1) > limite) { agotado = true; return false; }
        const v = camino[camino.length - 1];
        if (camino.length === n) return !cerrado || (vecinos[v].includes(inicio) && (g.dirigido || n > 2));
        for (const w of vecinos[v]) {
          if (visto.has(w)) continue;
          camino.push(w); visto.add(w);
          if (seguir()) return true;
          camino.pop(); visto.delete(w);
        }
        return false;
      };
      if (seguir()) return cerrado ? [...camino, inicio] : camino;
      if (pasos > limite) return null;
    }
    return null;
  };
  const ciclo = n >= 2 ? buscar(true) : null;
  const camino = ciclo ? ciclo.slice(0, -1) : buscar(false);
  return { ciclo, camino, agotado };
}
// Las dos condiciones suficientes (no necesarias) de la cátedra para que un grafo simple con n ≥ 3 tenga ciclo de Hamilton.
export function suficientesHamilton(g) {
  const n = g.V.length;
  const aplica = !g.dirigido && esSimple(g) && n >= 3;
  const minimo = Math.min(...g.V.map((v) => grado(g, v)));
  const cota = (n * n - 3 * n + 6) / 2;
  return { aplica, n, minimo, porGrados: aplica && minimo >= n / 2, cota, porAristas: aplica && g.A.length >= cota };
}

// ——— Isomorfismo ———
export function invariantes(g) {
  const ady = Object.fromEntries(g.V.map((v) => [v, new Set(vecinosSinSentido(g, v).filter((w) => w !== v))]));
  let triangulos = 0; let cuadrados = 0;
  g.V.forEach((u, i) => g.V.slice(i + 1).forEach((v, j) => {
    const comunes = [...ady[u]].filter((w) => ady[v].has(w)).length;
    cuadrados += (comunes * (comunes - 1)) / 2;
    if (ady[u].has(v)) g.V.slice(i + j + 2).forEach((w) => { if (ady[u].has(w) && ady[v].has(w)) triangulos += 1; });
  }));
  return { vertices: g.V.length, aristas: g.A.length, grados: g.V.map((v) => grado(g, v)).sort((a, b) => b - a), lazos: lazos(g).length, paralelas: paralelas(g).length, triangulos, cuadrados: cuadrados / 2, conexo: conexo(g) };
}
// Devuelve una función f (como objeto { vértice de g1: vértice de g2 }) que conserva las adyacencias, o null si no existe.
export function isomorfismo(g1, g2) {
  const a = invariantes(g1); const b = invariantes(g2);
  if (JSON.stringify(a) !== JSON.stringify(b)) return null;
  const cuenta = (g, u, v) => entre(g, u, v).length;
  const f = {}; const usados = new Set();
  const orden = [...g1.V].sort((x, y) => grado(g1, y) - grado(g1, x));
  const asignar = (i) => {
    if (i === orden.length) return true;
    const u = orden[i];
    for (const w of g2.V) {
      if (usados.has(w) || grado(g2, w) !== grado(g1, u) || cuenta(g1, u, u) !== cuenta(g2, w, w)) continue;
      if (!orden.slice(0, i).every((x) => cuenta(g1, u, x) === cuenta(g2, w, f[x]) && cuenta(g1, x, u) === cuenta(g2, f[x], w))) continue;
      f[u] = w; usados.add(w);
      if (asignar(i + 1)) return true;
      delete f[u]; usados.delete(w);
    }
    return false;
  };
  return asignar(0) ? f : null;
}
// ¿Una correspondencia dada conserva la adyacencia? Devuelve la primera arista que falla, si falla.
export function conserva(g1, g2, f) {
  const imagenes = Object.values(f);
  if (new Set(imagenes).size !== g1.V.length || !g1.V.every((v) => g2.V.includes(f[v]))) return { ok: false, motivo: 'no es biyectiva' };
  const falla = g1.A.find((a) => entre(g1, a.u, a.v).length !== entre(g2, f[a.u], f[a.v]).length);
  return falla ? { ok: false, arista: [falla.u, falla.v], imagen: [f[falla.u], f[falla.v]] } : { ok: g1.A.length === g2.A.length };
}

// ——— Árboles no dirigidos ———
// Árbol: conexo y sin ciclos. Tener ciclo equivale a que sobren aristas: |A| > |V| − (cantidad de componentes).
export const tieneCiclo = (g) => g.A.length > g.V.length - componentes(g).length;
export const esArbol = (g) => conexo(g) && !tieneCiclo(g);

// ——— Digrafos ———
export const gradosDirigidos = (g) => g.V.map((v) => { const mas = gradoSalida(g, v); const menos = gradoEntrada(g, v); return { v, mas, menos, total: mas + menos, neto: mas - menos }; });
// Pozo: no aislado y sin aristas que salgan. Fuente: no aislado y sin aristas que lleguen.
export const pozos = (g) => g.V.filter((v) => !aislados(g).includes(v) && gradoSalida(g, v) === 0);
export const fuentes = (g) => g.V.filter((v) => !aislados(g).includes(v) && gradoEntrada(g, v) === 0);
// Grafo asociado (subyacente): se ignora el sentido, y las paralelas o antiparalelas quedan como una sola arista.
export function asociado(g) {
  const A = [];
  g.A.forEach((a) => { if (!A.some((b) => mismoPar(a, b, false))) A.push({ ...a }); });
  return { V: [...g.V], A, dirigido: false };
}
// Todos los caminos elementales que salen de un vértice (sin contar los que cierran un ciclo).
export function caminosElementales(g, desde) {
  const out = [];
  const seguir = (camino) => adyacentes(g, camino[camino.length - 1]).forEach((w) => { if (!camino.includes(w)) { out.push([...camino, w]); seguir([...camino, w]); } });
  seguir([String(desde)]);
  return out;
}
// Árbol dirigido: digrafo simple cuyo grafo asociado es un árbol. Con raíz: hay un r con g⁻(r) = 0 y todos los demás tienen g⁻ = 1.
export const esArbolDirigido = (g) => g.dirigido && esSimple(g) && esArbol(asociado(g));
export function raiz(g) {
  if (!g.dirigido) return { ok: false, motivo: 'no es un digrafo' };
  if (!esSimple(g)) return { ok: false, motivo: 'no es un digrafo simple (tiene lazos, aristas paralelas o antiparalelas)' };
  const as = asociado(g);
  if (!conexo(as)) return { ok: false, motivo: 'su grafo asociado no es conexo' };
  if (tieneCiclo(as)) return { ok: false, motivo: 'su grafo asociado tiene un ciclo', arbolDirigido: false };
  const sinEntrada = g.V.filter((v) => gradoEntrada(g, v) === 0);
  const deMas = g.V.find((v) => gradoEntrada(g, v) > 1);
  if (deMas !== undefined) return { ok: false, arbolDirigido: true, motivo: `a ${deMas} le llegan ${gradoEntrada(g, deMas)} aristas`, vertice: deMas };
  if (sinEntrada.length !== 1) return { ok: false, arbolDirigido: true, motivo: `hay ${sinEntrada.length} vértices sin aristas que lleguen` };
  return { ok: true, arbolDirigido: true, raiz: sinEntrada[0] };
}
