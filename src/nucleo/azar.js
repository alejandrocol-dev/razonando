// Azar con semilla, para que un ejercicio generado se pueda repetir igual (y probar).

export function crearAzar(semilla = Date.now()) {
  let a = semilla >>> 0;
  const siguiente = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const entero = (min, max) => min + Math.floor(siguiente() * (max - min + 1));
  const elegir = (lista) => lista[entero(0, lista.length - 1)];
  const mezclar = (lista) => {
    const r = [...lista];
    for (let i = r.length - 1; i > 0; i -= 1) { const j = entero(0, i); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };
  return { siguiente, entero, elegir, mezclar, moneda: () => siguiente() < 0.5, muestra: (lista, n) => mezclar(lista).slice(0, n) };
}
