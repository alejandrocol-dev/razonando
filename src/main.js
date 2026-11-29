// Raíz de composición: rutas por hash, barra, índice y avance.

import { h, vaciar } from './nucleo/dom.js';
import { UNIDADES, LECCIONES, unidad, leccion, HERRAMIENTAS } from './temario/temario.js';
import { vistaInicio } from './vistas/inicio.js';
import { vistaUnidad } from './vistas/unidad.js';
import { montarIndice } from './vistas/indice.js';
import * as avance from './nucleo/progreso.js';

const principal = document.getElementById('principal');
const indice = montarIndice(document.getElementById('indice'), document.getElementById('botonMenu'), document.getElementById('velo'));
let actual = null;
let primera = true;
let turno = 0;

// Cada página pesada (lección, TP, laboratorio, notas) baja su código recién cuando se entra.
function resolver(hash) {
  const [ruta, consulta = ''] = hash.replace(/^#/, '').split('?');
  const partes = ruta.split('/').filter(Boolean);
  const params = new URLSearchParams(consulta);
  if (partes[0] === 'u' && unidad(partes[1])) {
    const u = unidad(partes[1]);
    if (partes[2] === 'tp') {
      return { seccion: 'tp', titulo: `TP ${u.n} paso a paso`, u: u.n, actual: `u${u.n}/tp`,
        montar: async (raiz) => (await import('./vistas/tp.js')).montarTp(raiz, u) };
    }
    const l = partes[2] && leccion(u.n, partes[2]);
    if (l) {
      return { seccion: 'leccion', titulo: `${l.titulo} · Unidad ${u.n}`, u: u.n, actual: l.clave,
        montar: async (raiz) => (await import('./vistas/leccion.js')).montarLeccion(raiz, l) };
    }
    return { seccion: 'unidad', titulo: `Unidad ${u.n} · ${u.corto}`, u: u.n, actual: `u${u.n}`, montar: (raiz) => { vaciar(raiz, vistaUnidad(u)); } };
  }
  if (partes[0] === 'lab') {
    const hta = HERRAMIENTAS.find((x) => x.id === partes[1]);
    return { seccion: 'lab', titulo: hta ? `${hta.titulo} · Laboratorio` : 'Laboratorio', u: hta?.u,
      montar: async (raiz) => (await import('./vistas/lab.js')).montarLab(raiz, hta?.id, params) };
  }
  if (partes[0] === 'notas') {
    return { seccion: 'notas', titulo: 'Machete y notas', montar: async (raiz) => { vaciar(raiz, (await import('./vistas/notas.js')).vistaNotas()); } };
  }
  return { seccion: 'inicio', titulo: null, ancla: params.get('ir'), montar: (raiz) => vistaInicio(raiz) };
}

function navegar() {
  const destino = resolver(location.hash);
  actual?.destruir?.();
  actual = null;
  principal.replaceChildren();
  const raiz = h('div', { class: `vista vista-${destino.seccion}` });
  if (destino.u) raiz.dataset.u = destino.u;
  principal.append(raiz);
  const yo = ++turno;
  const fijar = (vista) => {
    // Si mientras se bajaba el código ya se fue a otra página, esta vista se descarta.
    if (yo !== turno) { vista?.destruir?.(); return; }
    actual = vista && typeof vista.destruir === 'function' ? vista : null;
  };
  const montado = destino.montar(raiz);
  if (montado instanceof Promise) {
    raiz.classList.add('cargando');
    montado.then((vista) => { raiz.classList.remove('cargando'); fijar(vista); if (yo === turno) enfocar(raiz, destino); })
      .catch((error) => {
        console.error(error);
        if (yo === turno) vaciar(raiz, h('p', { class: 'bajada' }, 'No se pudo cargar esta página. Revisá la conexión y recargá.'));
      });
  } else fijar(montado);
  document.title = destino.titulo ? `${destino.titulo} · Razonando` : 'Razonando · Lógica y Estructuras Discretas (UTN-FRT)';
  document.body.dataset.seccion = destino.seccion;
  if (destino.u) document.body.dataset.u = destino.u; else delete document.body.dataset.u;
  document.querySelectorAll('.navegacion a').forEach((a) => {
    const activa = a.dataset.seccion === destino.seccion || (a.dataset.seccion === 'inicio' && ['unidad', 'leccion', 'tp'].includes(destino.seccion));
    if (activa) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  indice.marcar(destino.actual ?? null);
  indice.cerrar();
  if (!(montado instanceof Promise)) enfocar(raiz, destino);
}

function enfocar(raiz, destino) {
  const ancla = destino.ancla && raiz.querySelector(`#${CSS.escape(destino.ancla)}`);
  if (ancla) ancla.scrollIntoView({ block: 'start' });
  else if (!primera) {
    window.scrollTo({ top: 0 });
    const foco = raiz.querySelector('h1') ?? principal;
    foco.setAttribute('tabindex', '-1');
    foco.focus({ preventScroll: true });
  }
  primera = false;
  pintarPista();
}

function pintarAvance() {
  const vistas = LECCIONES.filter((l) => avance.vista(l.clave)).length;
  const barra = document.getElementById('avanceBarra');
  barra.replaceChildren(
    h('span', { class: 'avance-anillo', style: { '--p': (100 * vistas) / LECCIONES.length }, 'aria-hidden': 'true' }),
    h('span', { class: 'avance-numero' }, `${vistas}/${LECCIONES.length}`), h('span', { class: 'avance-etq' }, ' lecciones'));
  barra.title = `Viste ${vistas} de ${LECCIONES.length} lecciones (se guarda en este navegador)`;
}

// La pista del borde de la barra sigue la lectura: cuánto falta para el final de la página.
function pintarPista() {
  const recorrido = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.barra').style.setProperty('--avance', `${recorrido > 0 ? Math.min(100, (100 * scrollY) / recorrido) : 0}%`);
}
let pendiente = false;
const alMover = () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => { pendiente = false; pintarPista(); });
};

avance.alCambiar(() => { pintarAvance(); indice.refrescar(); });
pintarAvance();
addEventListener('scroll', alMover, { passive: true });
addEventListener('resize', alMover);
addEventListener('hashchange', navegar);
navegar();

// Para depurar desde la consola.
globalThis.razonando = { UNIDADES, LECCIONES, avance };
