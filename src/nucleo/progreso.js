// Avance del estudiante: qué lecciones vio y qué ejercicios resolvió. Se guarda solo en este navegador.

const CLAVE = 'razonando-avance';
const vacio = () => ({ vistas: {}, hechos: {}, ultima: null });
let estado = leer();
const oyentes = new Set();

function leer() {
  try { return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') }; } catch { return vacio(); }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* sin almacenamiento */ }
  oyentes.forEach((f) => f());
}

export const vista = (clave) => Boolean(estado.vistas[clave]);
export const ultima = () => estado.ultima;
export const hechos = (clave) => Object.keys(estado.hechos[clave] ?? {});
export const hecho = (clave, id) => Boolean(estado.hechos[clave]?.[id]);
export const alCambiar = (f) => { oyentes.add(f); return () => oyentes.delete(f); };

export function marcarVista(clave) {
  if (estado.vistas[clave]) return;
  estado.vistas[clave] = Date.now();
  guardar();
}
export function registrarVisita(clave) {
  if (estado.ultima === clave) return;
  estado.ultima = clave;
  guardar();
}
export function marcarHecho(clave, id) {
  if (estado.hechos[clave]?.[id]) return;
  (estado.hechos[clave] ??= {})[id] = 1;
  guardar();
}
export function reiniciar() {
  estado = vacio();
  guardar();
}
