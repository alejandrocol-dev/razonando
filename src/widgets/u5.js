// Gráficos de la unidad 5: progresiones, recurrencias que se despliegan y se resuelven, sumas con Σ, inducción y palabras.

import { h, vaciar } from '../nucleo/dom.js';
import { m, fmt } from '../nucleo/mate.js';
import { estado, ejemplos, contador, segmentado, campo, pasoAPaso } from './comunes.js';
import { fr, valor, aTex, base, resolverOrden2, resolverOrden1, terminos, palabras, descomponer, sumaAritmetica } from '../sucesiones/sucesiones.js';

const sg = (x) => (x < 0 ? `- ${fmt(-x)}` : `+ ${fmt(x)}`);
// Un término con su coeficiente entero y su signo adelante; el 1 no se escribe: «- 5 a_{n-1}», «+ x».
const con = (k, x) => (k === 0 ? '' : `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : `${fmt(Math.abs(k))}\\,`}${x}`);

// Barras para ver una sucesión: una por término, con su valor arriba. Las negativas van hacia abajo.
function barras(valores, desde = 1) {
  const max = Math.max(1, ...valores.map(Math.abs));
  const hayNeg = valores.some((v) => v < 0);
  return h('ol', { class: `suc-barras${hayNeg ? ' con-negativos' : ''}`, 'aria-label': 'Términos de la sucesión' }, valores.map((v, i) => h('li', { class: v < 0 ? 'neg' : '' },
    h('span', { class: 'suc-valor' }, fmt(Math.round(v * 1000) / 1000)), h('span', { class: 'suc-barra', style: { '--alto': `${(Math.abs(v) / max) * 100}%` } }), h('span', { class: 'suc-indice' }, m(`a_{${i + desde}}`)))));
}

// ——— Progresiones aritméticas y geométricas ———
export function progresion({ tipo = 'aritmetica', a1 = 3, paso = 4 } = {}) {
  const st = { tipo, a1, paso };
  const zona = h('div', { class: 'suc-zona' });
  let pasoC = null;
  function pintar() {
    const ar = st.tipo === 'aritmetica';
    const t = Array.from({ length: 8 }, (_, i) => (ar ? st.a1 + st.paso * i : st.a1 * st.paso ** i));
    vaciar(zona, barras(t),
      h('dl', { class: 'suc-formulas' },
        h('div', {}, h('dt', {}, 'Recursiva'), h('dd', {}, m(ar ? `a_1 = ${st.a1},\\quad a_n = a_{n-1} ${sg(st.paso)}` : `a_1 = ${st.a1},\\quad a_n = ${st.paso < 0 ? `(${st.paso})` : st.paso} \\cdot a_{n-1}`))),
        h('div', {}, h('dt', {}, 'Explícita'), h('dd', {}, m(ar ? `a_n = ${st.a1} ${sg(st.paso)}\\,(n - 1) = ${st.a1 - st.paso} ${sg(st.paso)}\\,n` : `a_n = ${st.a1} \\cdot ${st.paso < 0 ? `(${st.paso})` : st.paso}^{\\,n-1}`))),
        h('div', {}, h('dt', {}, ar ? 'Diferencia' : 'Razón'), h('dd', {}, m(ar ? `d = a_n - a_{n-1} = ${st.paso}` : `r = \\dfrac{a_n}{a_{n-1}} = ${st.paso}`), ar ? ': cada término es el anterior más ' : ': cada término es el anterior por ', String(st.paso), '.'))));
  }
  pintar();
  return h('div', { class: 'w w-suc' }, h('div', { class: 'w-controles' },
    h('div', { class: 'campo' }, h('span', {}, 'Tipo'), segmentado([['aritmetica', 'Aritmética'], ['geometrica', 'Geométrica']], st.tipo, (v) => { st.tipo = v; if (v === 'geometrica' && Math.abs(st.paso) > 3) st.paso = 2; pasoC.poner(st.paso); pintar(); })),
    contador('Primer término', st.a1, { min: -9, max: 9, alCambiar: (v) => { st.a1 = v; pintar(); } }), (pasoC = contador('d o r', st.paso, { min: -5, max: 5, alCambiar: (v) => { st.paso = v; pintar(); } }))), zona);
}

// ——— Una recurrencia se despliega: cada término sale de los anteriores ———
// regla(t, n) calcula a_n; cuenta(t, n) devuelve el TeX de la cuenta («a_1 + a_2 = 1 + 1»).
export function desplegar({ iniciales = [1, 1], desde = 1, regla = (t, n) => t[n - 1] + t[n - 2], cuenta = (t, n, i) => `a_{${i - 1}} + a_{${i - 2}} = ${t[n - 1]} + ${t[n - 2]}`, cantidad = 9, definicion = 'a_1 = 1,\\ a_2 = 1,\\quad a_n = a_{n-1} + a_{n-2}' } = {}) {
  const t = terminos(iniciales, regla, cantidad);
  const fichas = t.map((v, i) => h('li', { class: i < iniciales.length ? 'inicial' : '' }, h('small', {}, m(`a_{${i + desde}}`)), h('b', {}, fmt(v))));
  const linea = estado('suc-estado');
  const controles = pasoAPaso(cantidad - iniciales.length + 1, (p) => {
    const hasta = iniciales.length + p;
    fichas.forEach((li, i) => { li.classList.toggle('oculta', i >= hasta); li.classList.toggle('nueva', p > 0 && i === hasta - 1); li.classList.toggle('usada', p > 0 && i < hasta - 1 && i >= hasta - 1 - iniciales.length); });
    if (p === 0) vaciar(linea, `Las condiciones iniciales se dan: son ${iniciales.length === 1 ? 'el punto' : 'los puntos'} de partida. Sin ellas la regla no puede arrancar.`);
    else { const n = hasta - 1; vaciar(linea, m(`a_{${n + desde}} = ${cuenta(t, n, n + desde)} = ${fmt(t[n])}`)); }
  }, { ms: 1300, inicial: 0 });
  return h('div', { class: 'w w-desp' }, h('p', { class: 'desp-def' }, m(definicion)), h('ol', { class: 'desp-fichas' }, fichas), controles, linea);
}

// ——— Resolver una recurrencia lineal homogénea de segundo orden, con todos los pasos ———
export function resolver({ k1 = -5, k2 = 6, v0 = 3, v1 = 5, n0 = 0, editable = true, lista = null } = {}) {
  const st = { k1, k2, v0, v1, n0 };
  const zona = h('ol', { class: 'res-pasos' });
  function pintar() {
    const r = resolverOrden2(st.k1, st.k2, st.v0, st.v1, st.n0);
    const { n0: N } = st;
    const rec = `a_n ${con(st.k1, 'a_{n-1}')} ${con(st.k2, 'a_{n-2}')} = 0`;
    const paso = (titulo, ...cuerpo) => h('li', {}, h('strong', {}, titulo), h('div', {}, cuerpo));
    const pasos = [paso('La recurrencia', m(`${rec},\\qquad a_{${N}} = ${st.v0},\\ a_{${N + 1}} = ${st.v1}`, { bloque: true }), 'Es lineal, homogénea, de segundo orden y de coeficientes constantes: se puede usar el teorema.'),
      paso('Ecuación característica', m(`x^2 ${con(st.k1, 'x')} ${st.k2 === 0 ? '' : sg(st.k2)} = 0`, { bloque: true }), 'Se cambia cada término de la recurrencia por una potencia de x, con los mismos coeficientes.')];
    if (r.tipo === 'complejas' || r.tipo === 'irracionales') pasos.push(paso('Raíces', r.tipo === 'complejas' ? 'El discriminante es negativo: las raíces no son reales. Ese caso no se ve en este curso.'
      : `Las raíces son irracionales (aproximadamente ${r.r1.toFixed(3)} y ${r.r2.toFixed(3)}). El método es el mismo, pero las cuentas quedan con raíces cuadradas; los ejercicios de la cátedra tienen raíces racionales.`));
    else {
      const doble = r.tipo === 'doble';
      pasos.push(paso('Raíces', m(doble ? `r_1 = r_2 = ${aTex(r.r)}` : `r_1 = ${aTex(r.r1)},\\qquad r_2 = ${aTex(r.r2)}`, { bloque: true }), doble ? 'Dos raíces reales e iguales: se usa la segunda forma del teorema.' : 'Dos raíces reales y distintas: se usa la primera forma del teorema.'));
      pasos.push(paso('Forma de la solución', m(doble ? `a_n = u \\cdot ${base(r.r)}^{n} + v \\cdot n \\cdot ${base(r.r)}^{n}` : `a_n = u \\cdot ${base(r.r1)}^{n} + v \\cdot ${base(r.r2)}^{n}`, { bloque: true }), 'Faltan u y v: salen de las condiciones iniciales.'));
      const [e1, e2] = r.sistema;
      const cf = (x, letra, primero) => { const abs = fr(Math.abs(x.n), x.d); return x.n === 0 ? '' : `${x.n < 0 ? '-' : primero ? '' : '+'} ${abs.n === 1 && abs.d === 1 ? '' : `${aTex(abs)}\\,`}${letra}`; };
      const ec = ([a, b, c]) => `${cf(a, 'u', true)} ${cf(b, 'v', a.n === 0)} = ${aTex(c)}`;
      pasos.push(paso('Sistema con las condiciones iniciales', m(`\\begin{cases} ${ec(e1)} & (n = ${N}) \\\\ ${ec(e2)} & (n = ${N + 1}) \\end{cases}`, { bloque: true }), 'Resolviendo: ', m(`u = ${aTex(r.u)},\\quad v = ${aTex(r.v)}`), '.'));
      pasos.push(paso('Solución', m(r.tex, { bloque: true })));
      const filas = [0, 1, 2, 3, 4].map((i) => N + i);
      const porRec = terminos([st.v0, st.v1], (t, n) => -st.k1 * t[n - 1] - st.k2 * t[n - 2], 5);
      pasos.push(paso('Verificación', h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla compacta centrada res-tabla' },
        h('thead', {}, h('tr', {}, h('th', {}, m('n')), filas.map((n) => h('th', {}, String(n))))),
        h('tbody', {}, h('tr', {}, h('th', {}, 'con la recurrencia'), porRec.map((v) => h('td', {}, fmt(v)))), h('tr', {}, h('th', {}, 'con la fórmula'), filas.map((n) => h('td', { class: 'dato' }, fmt(valor(r.en(n))))))))), 'Las dos filas coinciden: la fórmula explícita genera la misma sucesión.'));
    }
    vaciar(zona, pasos);
  }
  pintar();
  const c = (rot, k, min = -9, max = 9) => contador(rot, st[k], { min, max, alCambiar: (v) => { st[k] = v; pintar(); } });
  const controles = editable ? [c('k1', 'k1'), c('k2', 'k2'), c('1.ª condición', 'v0'), c('2.ª condición', 'v1'), c('empieza en n =', 'n0', 0, 1)] : [];
  return h('div', { class: 'w w-res' }, editable ? h('div', { class: 'w-controles' }, controles) : null,
    lista ? ejemplos(lista.map((x) => [x[0], x]), ([, a, b, x, y, z = 0]) => { Object.assign(st, { k1: a, k2: b, v0: x, v1: y, n0: z }); controles.forEach((ct, i) => ct.poner([a, b, x, y, z][i])); pintar(); }) : null, zona);
}

// ——— El símbolo de suma, desarmado ———
const TERMINOS = [['3k - 2', (k) => 3 * k - 2], ['2k - 1', (k) => 2 * k - 1], ['2k', (k) => 2 * k], ['k^2', (k) => k * k], ['2^k', (k) => 2 ** k], ['(-2)^k', (k) => (-2) ** k], ['4k + 5', (k) => 4 * k + 5]];
export function sumatoria({ termino = 0, desde = 1, hasta = 5 } = {}) {
  const st = { termino, desde, hasta };
  const zona = h('div', { class: 'sum-zona' });
  function pintar() {
    const [tx, f] = TERMINOS[st.termino];
    if (st.hasta < st.desde) { vaciar(zona, h('p', { class: 'w-error' }, 'El límite superior tiene que ser mayor o igual que el inferior.')); return; }
    const ks = Array.from({ length: st.hasta - st.desde + 1 }, (_, i) => st.desde + i);
    const vals = ks.map(f);
    const total = vals.reduce((a, b) => a + b, 0);
    const d = vals.length > 2 && vals.every((v, i) => i === 0 || v - vals[i - 1] === vals[1] - vals[0]);
    vaciar(zona, m(`\\sum_{k=${st.desde}}^{${st.hasta}} (${tx}) = ${vals.length > 9 ? `${vals.slice(0, 4).map((v) => (v < 0 ? `(${v})` : v)).join(' + ')} + \\dots + ${vals[vals.length - 1]}` : vals.map((v) => (v < 0 ? `(${v})` : v)).join(' + ')} = ${fmt(total)}`, { bloque: true }),
      h('ol', { class: 'sum-terminos' }, ks.slice(0, 12).map((k, i) => h('li', {}, h('small', {}, `k = ${k}`), h('b', {}, fmt(vals[i]))))),
      h('p', { class: 'estado' }, `Tiene ${st.hasta} − ${st.desde} + 1 = `, h('strong', {}, `${ks.length} términos`), '. ',
        d ? ['Es una suma aritmética: ', m(`\\dfrac{n\\,(a_1 + a_n)}{2} = \\dfrac{${ks.length}\\,(${vals[0]} + ${vals[vals.length - 1]})}{2} = ${fmt(sumaAritmetica(vals[0], vals[vals.length - 1], ks.length))}`), '.'] : 'El índice k toma todos los enteros desde el límite inferior hasta el superior.'));
  }
  pintar();
  return h('div', { class: 'w w-sum' }, h('div', { class: 'w-controles' },
    h('label', { class: 'campo' }, h('span', {}, 'Término general'), h('select', { class: 'entrada', onchange: (e) => { st.termino = Number(e.target.value); pintar(); } }, TERMINOS.map(([tx], i) => h('option', { value: String(i), selected: i === st.termino }, tx.replace('^2', '²').replace('^k', 'ᵏ'))))),
    contador('desde k =', st.desde, { min: 0, max: 20, alCambiar: (v) => { st.desde = v; pintar(); } }), contador('hasta k =', st.hasta, { min: 0, max: 30, alCambiar: (v) => { st.hasta = v; pintar(); } })), zona);
}

// ——— Inducción: una fila de fichas de dominó ———
export function domino({ fichas = 10 } = {}) {
  const st = { base: true, falla: 0 };
  const fila = h('ol', { class: 'dom-fila', 'aria-label': 'Fichas de dominó' }, Array.from({ length: fichas }, (_, i) => h('li', {}, h('span', { class: 'dom-ficha' }), h('small', {}, String(i + 1)))));
  const linea = estado('dom-estado');
  let relojes = [];
  function soltar() {
    relojes.forEach(clearTimeout); relojes = [];
    [...fila.children].forEach((li) => li.classList.remove('caida', 'hueco'));
    if (st.falla) fila.children[st.falla - 1].classList.add('hueco');
    const hasta = !st.base ? 0 : st.falla ? st.falla : fichas;
    for (let i = 0; i < hasta; i += 1) relojes.push(setTimeout(() => fila.children[i]?.classList.add('caida'), 250 + i * 190));
    vaciar(linea, !st.base ? ['Sin el ', h('strong', {}, 'paso básico'), ' nadie empuja la primera ficha: aunque cada una pudiera tirar a la siguiente, no cae ninguna.']
      : st.falla ? ['El paso inductivo falla entre la ficha ', h('strong', {}, `${st.falla} y la ${st.falla + 1}`), ': la cadena se corta ahí. Por eso hay que probar P(k) ⇒ P(k + 1) para ', h('strong', {}, 'todo'), ' k.']
        : ['Cae la primera (', h('strong', {}, 'paso básico'), ') y cada una tira a la siguiente (', h('strong', {}, 'paso inductivo'), '): caen todas, por muchas que sean.']);
  }
  soltar();
  return h('div', { class: 'w w-dom' }, h('div', { class: 'w-controles' },
    h('div', { class: 'campo' }, h('span', {}, 'Paso básico'), segmentado([[true, 'Vale'], [false, 'No vale']], true, (v) => { st.base = v; soltar(); })),
    h('div', { class: 'campo' }, h('span', {}, 'Paso inductivo'), segmentado([[0, 'Vale siempre'], [4, 'Falla de 4 a 5']], 0, (v) => { st.falla = v; soltar(); })),
    h('button', { type: 'button', class: 'boton chico secundario', onclick: soltar }, 'De nuevo')), fila, linea);
}

// Comprobar una igualdad para los primeros n: convence, pero no demuestra.
const IGUALDADES = [['\\sum_{i=1}^{n} i = \\dfrac{n(n+1)}{2}', (i) => i, (n) => (n * (n + 1)) / 2], ['\\sum_{i=1}^{n} (2i - 1) = n^2', (i) => 2 * i - 1, (n) => n * n], ['\\sum_{i=1}^{n} 2i = n(n+1)', (i) => 2 * i, (n) => n * (n + 1)],
  ['\\sum_{i=1}^{n} i^2 = \\dfrac{n(n+1)(2n+1)}{6}', (i) => i * i, (n) => (n * (n + 1) * (2 * n + 1)) / 6], ['\\sum_{i=1}^{n} (4i - 3) = n(2n - 1)', (i) => 4 * i - 3, (n) => n * (2 * n - 1)]];
export function comprobarIgualdad({ cual = 0 } = {}) {
  const zona = h('div', {});
  function pintar(c) {
    const [tx, f, g] = IGUALDADES[c];
    const ns = [1, 2, 3, 4, 5, 6, 7, 8];
    let acum = 0;
    const izq = ns.map((n) => { acum += f(n); return acum; });
    vaciar(zona, m(tx, { bloque: true }), h('div', { class: 'tabla-envoltura' }, h('table', { class: 'tabla compacta centrada res-tabla' },
      h('thead', {}, h('tr', {}, h('th', {}, m('n')), ns.map((n) => h('th', {}, String(n))))),
      h('tbody', {}, h('tr', {}, h('th', {}, 'la suma'), izq.map((v) => h('td', {}, String(v)))), h('tr', {}, h('th', {}, 'la fórmula'), ns.map((n) => h('td', { class: 'dato' }, String(g(n)))))))),
    h('p', { class: 'estado' }, 'Coinciden para n = 1, …, 8. Eso convence, pero no demuestra: faltan infinitos casos. La inducción los cubre a todos de una vez.'));
  }
  pintar(cual);
  return h('div', { class: 'w w-ind' }, h('div', { class: 'w-controles' }, h('label', { class: 'campo' }, h('span', {}, 'Igualdad'),
    h('select', { class: 'entrada', onchange: (e) => pintar(Number(e.target.value)) }, ['1 + 2 + … + n', '1 + 3 + 5 + … (impares)', '2 + 4 + 6 + … (pares)', '1² + 2² + … + n²', '1 + 5 + 9 + … (4i − 3)'].map((t, i) => h('option', { value: String(i), selected: i === cual }, t))))), zona);
}

// ——— Palabras sobre un alfabeto ———
export function lenguaje({ alfabeto = ['a', 'b', 'c'], hasta = 3 } = {}) {
  return h('div', { class: 'w w-len' }, Array.from({ length: hasta + 1 }, (_, k) => { const ps = palabras(alfabeto, k);
    return h('div', { class: 'pot-fila' }, h('span', { class: 'pot-k' }, `longitud ${k}`), h('span', { class: 'pot-cuenta' }, String(ps.length)), h('div', { class: 'pot-subs' }, ps.slice(0, 27).map((p) => h('span', { class: 'pot-sub' }, p || 'λ')))); }),
  h('p', { class: 'estado' }, `Con ${alfabeto.length} símbolos hay ${alfabeto.length}ᵏ palabras de longitud k: cada posición se elige de ${alfabeto.length} maneras. Σ* las junta a todas, de todas las longitudes.`));
}
export function pertenece({ alfabeto = ['ab', 'bc', 'ba'], cadena = 'abbcbaba', lista = ['ababab', 'abc', 'abba', 'abbcbaba', 'bcabbab', 'abbbcba'] } = {}) {
  const salida = h('p', { class: 'tv-veredicto' });
  const corte = h('p', { class: 'len-corte' });
  const pintar = (t) => { const d = descomponer(t.trim(), alfabeto);
    vaciar(corte, d ? d.map((x) => h('span', { class: 'pot-sub' }, x)) : h('span', { class: 'apagado' }, t.trim() || 'λ'));
    vaciar(salida, h('span', { class: `sello ${d ? 'sello-taut' : 'sello-cont'}` }, d ? 'pertenece a Σ*' : 'no pertenece'), d ? `Se arma pegando ${d.length} símbolo${d.length === 1 ? '' : 's'} del alfabeto.` : 'No hay manera de cortarla en símbolos del alfabeto.'); };
  const entrada = campo('Cadena', { valor: cadena, alCambiar: pintar });
  pintar(cadena);
  return h('div', { class: 'w w-len' }, h('p', { class: 'cu-universo' }, m(`\\Sigma = \\{${alfabeto.join(', ')}\\}`)), h('div', { class: 'w-controles apilados' }, entrada), ejemplos(lista, (t) => { entrada.poner(t); pintar(t); }), corte, salida);
}
export { resolverOrden1 };
