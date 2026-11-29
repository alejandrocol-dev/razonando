// Lienzo de grafos en SVG: vértices (puntos) y aristas (líneas), con lazos, aristas paralelas, flechas y vértices que se
// arrastran. Lo usan los digrafos de la unidad 4 y los grafos de la unidad 6.
//   const lienzo = crearLienzo({ ancho, alto, dirigido });
//   lienzo.poner([{ id, x, y, etiqueta }], [{ id, u, v, etiqueta }]);
//   lienzo.marcarV(['a'], 'activo'); lienzo.marcarA(['a1'], 'camino'); lienzo.limpiar();

import { s, texto, reducido } from '../nucleo/dom.js';

let serie = 0;
const R = 15;

export function crearLienzo({ ancho = 420, alto = 300, dirigido = false, arrastrable = true, alTocarVertice = null, alTocarArista = null, rotulo = 'Grafo' } = {}) {
  const id = `lz${serie += 1}`;
  const capaA = s('g', { class: 'lz-aristas' });
  const capaV = s('g', { class: 'lz-vertices' });
  const svg = s('svg', { viewBox: `0 0 ${ancho} ${alto}`, class: `lienzo${dirigido ? ' dirigido' : ''}`, role: 'img', 'aria-label': rotulo },
    s('defs', {}, ['', '-camino', '-tenue', '-mal'].map((x) => s('marker', { id: `${id}f${x}`, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse', class: `lz-punta lz-punta${x}` }, s('path', { d: 'M0 1 10 5 0 9z' })))),
    capaA, capaV);
  let V = []; let A = [];
  const nodos = new Map(); const lineas = new Map();
  const pos = (v) => V.find((x) => x.id === v);

  // El trazo de una arista: recta, curva si hay otra entre los mismos vértices, o un lazo.
  function trazo(a) {
    const p = pos(a.u); const q = pos(a.v);
    if (a.u === a.v) {
      // El lazo sale hacia afuera del centro del lienzo.
      let dx = p.x - ancho / 2; let dy = p.y - alto / 2; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      if (d < 2) { dx = 0; dy = -1; }
      const nx = -dy; const ny = dx; const L = 34; const W = 15;
      const ax = p.x + dx * R * 0.7 + nx * 7; const ay = p.y + dy * R * 0.7 + ny * 7; const bx = p.x + dx * R * 0.7 - nx * 7; const by = p.y + dy * R * 0.7 - ny * 7;
      return { d: `M${ax} ${ay} C${p.x + dx * L + nx * W} ${p.y + dy * L + ny * W} ${p.x + dx * L - nx * W} ${p.y + dy * L - ny * W} ${bx} ${by}`, mx: p.x + dx * (L + 9), my: p.y + dy * (L + 9) };
    }
    const hermanas = A.filter((b) => (b.u === a.u && b.v === a.v) || (b.u === a.v && b.v === a.u));
    const k = hermanas.indexOf(a);
    // Curvatura: 0 si está sola; si hay varias, se abren en abanico. El signo se toma respecto de un sentido fijo del par.
    let curva = hermanas.length === 1 ? 0 : (k - (hermanas.length - 1) / 2) * 30;
    if (a.u > a.v) curva = -curva;
    if (dirigido && hermanas.length === 2 && hermanas[0].u !== hermanas[1].u) curva = 15;
    const dx = q.x - p.x; const dy = q.y - p.y; const d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d; const ny = dx / d;
    const cx = (p.x + q.x) / 2 + nx * curva; const cy = (p.y + q.y) / 2 + ny * curva;
    const corta = (ox, oy, r) => { const ex = cx - ox; const ey = cy - oy; const e = Math.hypot(ex, ey) || 1; return [ox + (ex / e) * r, oy + (ey / e) * r]; };
    const [x1, y1] = corta(p.x, p.y, R); const [x2, y2] = corta(q.x, q.y, R + (dirigido ? 2 : 0));
    return { d: curva ? `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}` : `M${x1} ${y1} L${x2} ${y2}`, mx: (p.x + q.x) / 2 + nx * (curva / 2 + (curva < 0 ? -10 : 10)), my: (p.y + q.y) / 2 + ny * (curva / 2 + (curva < 0 ? -10 : 10)) };
  }
  function redibujar() {
    V.forEach((v) => nodos.get(v.id)?.setAttribute('transform', `translate(${v.x} ${v.y})`));
    A.forEach((a) => { const g = lineas.get(a.id); if (!g) return; const t = trazo(a); g.firstChild.setAttribute('d', t.d); g.children[1].setAttribute('d', t.d); const e = g.children[2]; if (e) { e.setAttribute('x', t.mx); e.setAttribute('y', t.my + 4); } });
  }
  function poner(vertices, aristas) {
    V = vertices.map((v) => ({ ...v })); A = aristas.map((a, i) => ({ id: a.id ?? `a${i + 1}`, ...a }));
    nodos.clear(); lineas.clear();
    capaA.replaceChildren(...A.map((a) => {
      const g = s('g', { class: 'lz-arista', dataset: { id: a.id } }, s('path', { class: 'lz-toque' }), s('path', { class: 'lz-trazo', 'marker-end': dirigido && !a.sinPunta ? `url(#${id}f)` : null }), a.etiqueta ? texto(0, 0, a.etiqueta, { class: 'lz-rotulo' }) : null);
      if (alTocarArista) { g.classList.add('tocable'); g.addEventListener('click', () => alTocarArista(a.id)); }
      lineas.set(a.id, g);
      return g;
    }));
    capaV.replaceChildren(...V.map((v) => {
      const g = s('g', { class: 'lz-vertice', dataset: { id: v.id }, tabindex: alTocarVertice ? '0' : null, role: alTocarVertice ? 'button' : null, 'aria-label': alTocarVertice ? `Vértice ${v.etiqueta ?? v.id}` : null },
        s('circle', { r: R }), texto(0, 5, v.etiqueta ?? v.id));
      if (alTocarVertice) g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alTocarVertice(v.id); } });
      enganchar(g, v.id);
      nodos.set(v.id, g);
      return g;
    }));
    redibujar();
  }
  // Arrastrar un vértice; si casi no se movió, cuenta como toque.
  function enganchar(g, vid) {
    if (!arrastrable && !alTocarVertice) return;
    g.classList.add('tocable');
    g.addEventListener('pointerdown', (e) => {
      const v = pos(vid); const m0 = svg.getScreenCTM().inverse();
      const a = new DOMPoint(e.clientX, e.clientY).matrixTransform(m0);
      const ox = v.x - a.x; const oy = v.y - a.y; let movido = false;
      g.setPointerCapture(e.pointerId);
      const mover = (ev) => {
        if (!arrastrable) return;
        const b = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m0);
        if (Math.hypot(b.x - a.x, b.y - a.y) > 4) movido = true;
        if (!movido) return;
        v.x = Math.min(ancho - R - 2, Math.max(R + 2, b.x + ox)); v.y = Math.min(alto - R - 2, Math.max(R + 2, b.y + oy));
        redibujar();
      };
      const soltar = () => { g.removeEventListener('pointermove', mover); g.removeEventListener('pointerup', soltar); g.removeEventListener('pointercancel', soltar); if (!movido) alTocarVertice?.(vid); };
      g.addEventListener('pointermove', mover); g.addEventListener('pointerup', soltar); g.addEventListener('pointercancel', soltar);
    });
  }
  const punta = (g, clase) => { if (dirigido && g.children[1].hasAttribute('marker-end')) g.children[1].setAttribute('marker-end', `url(#${id}f${['camino', 'tenue', 'mal'].includes(clase) ? `-${clase}` : ''})`); };
  // Mueve los vértices a posiciones nuevas con una animación (para pasar del digrafo al diagrama de Hasse).
  function animarA(destinos, ms = 700, alTerminar) {
    const desde = V.map((v) => ({ x: v.x, y: v.y }));
    if (reducido()) { V.forEach((v) => { if (destinos[v.id]) [v.x, v.y] = destinos[v.id]; }); redibujar(); alTerminar?.(); return; }
    const t0 = performance.now();
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / ms); const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      V.forEach((v, i) => { const d = destinos[v.id]; if (d) { v.x = desde[i].x + (d[0] - desde[i].x) * e; v.y = desde[i].y + (d[1] - desde[i].y) * e; } });
      redibujar();
      if (k < 1 && svg.isConnected) requestAnimationFrame(paso); else alTerminar?.();
    };
    requestAnimationFrame(paso);
  }
  return {
    svg, poner, redibujar, animarA,
    marcarV: (ids, clase) => ids.forEach((v) => nodos.get(String(v))?.classList.add(clase)),
    marcarA: (ids, clase) => ids.forEach((a) => { const g = lineas.get(String(a)); if (g) { g.classList.add(clase); punta(g, clase); } }),
    limpiar: (...clases) => { [...nodos.values(), ...lineas.values()].forEach((g) => { if (clases.length) g.classList.remove(...clases); else g.setAttribute('class', g.classList.contains('lz-vertice') ? `lz-vertice${g.classList.contains('tocable') ? ' tocable' : ''}` : `lz-arista${g.classList.contains('tocable') ? ' tocable' : ''}`); if (g.classList.contains('lz-arista')) punta(g, ''); }); },
    posiciones: () => Object.fromEntries(V.map((v) => [v.id, [v.x, v.y]])),
    describir: (frase) => svg.setAttribute('aria-label', frase),
    vertice: (v) => nodos.get(String(v)), arista: (a) => lineas.get(String(a)),
  };
}

// Posiciones en círculo, empezando arriba.
export function enCirculo(ids, { cx = 210, cy = 150, r = 105, desde = -90 } = {}) {
  return ids.map((id, i) => { const a = ((desde + (360 * i) / ids.length) * Math.PI) / 180; return { id: String(id), x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; });
}
// Posiciones por niveles (para árboles y diagramas de Hasse): niveles[i] es la lista de ids de ese nivel. arriba = true pone el nivel 0 arriba.
export function porNiveles(niveles, { ancho = 420, alto = 300, margen = 36, arriba = true } = {}) {
  const paso = niveles.length > 1 ? (alto - 2 * margen) / (niveles.length - 1) : 0;
  return niveles.flatMap((fila, i) => fila.map((id, k) => ({ id: String(id), x: (ancho * (k + 1)) / (fila.length + 1), y: niveles.length === 1 ? alto / 2 : arriba ? margen + i * paso : alto - margen - i * paso })));
}
