// Laboratorio: seis herramientas libres, una por unidad, para verificar el TP o probar ideas propias.
// Cada herramienta baja los gráficos de su unidad recién cuando se abre.

import { h } from '../nucleo/dom.js';
import { HERRAMIENTAS, unidad } from '../temario/temario.js';
import { fig } from '../temario/redaccion.js';
import { emblema } from './emblemas.js';

// Para cada herramienta: [título, gráfico, pie] armados con los widgets de su unidad.
const MESAS = {
  verdad: (w) => [
    ['Tabla de verdad', w.tablaVerdad({ formula: '((p → q) ∧ (q → r)) → (p → r)', editable: true,
      lista: ['p ∨ ¬p', 'p → q', '((p → q) ∧ p) → q', '(p ∧ q) → r', '¬(p ∨ q) ↔ (¬p ∧ ¬q)', '(p ⊻ q) ↔ ((p ∨ q) ∧ ¬(p ∧ q))'] }),
    'Escribí cualquier fórmula con p, q, r y s. También vale ~ para ¬, ^ para ∧, v para ∨, -> y <->.'],
    ['¿Son equivalentes?', w.equivalencia({ a: 'p → q', b: '¬q → ¬p', editable: true,
      lista: [['p → q', '¬p ∨ q'], ['p → q', 'q → p'], ['¬(p ∧ q)', '¬p ∨ ¬q'], ['p ↔ q', '(p → q) ∧ (q → p)'], ['p → (q → r)', '(p ∧ q) → r']] }),
    'Dos fórmulas son equivalentes si tienen la misma columna final: su bicondicional es una tautología.'],
    ['¿Es válido el razonamiento?', w.razonamientoVisor({ premisas: ['p → q', '¬q'], conclusion: '¬p', editable: true,
      lista: [['Modus ponens', ['p → q', 'p'], 'q'], ['Modus tollens', ['p → q', '¬q'], '¬p'], ['Afirmar el consecuente', ['p → q', 'q'], 'p'], ['Silogismo hipotético', ['p → q', 'q → r'], 'p → r'],
        ['TP 1 · 10 e', ['(p ∧ q) → r', '¬q → s', '¬r ∧ ¬s'], '¬p']] }),
    'Premisas separadas por punto y coma. Es válido si en todos los renglones con las premisas en 1, la conclusión también es 1.'],
  ],
  venn: (w) => [
    ['Una expresión, su región', w.vennExpresion({ expresion: '(A ∪ B) ∩ C′', conjuntos: ['A', 'B', 'C'], editable: true,
      lista: ['A ∩ B′ ∩ C′', '(A ∪ B) ∩ C', '(C ∪ B) − A', 'A ⊕ B ⊕ C', '(A ∪ B ∪ C)′', 'A′ ∩ (B ∪ C)'] }),
    'Escribí con las teclas o con el teclado: u para ∪, n para ∩, - para la diferencia y \' para el complemento.'],
    ['Encuestas con tres conjuntos', w.encuesta({ nombres: ['A', 'B', 'C'], datos: { A: 72, B: 60, C: 52, AB: 30, AC: 28, BC: 36, ABC: 16, U: 110 }, editable: true }),
      'Cargá los datos de la encuesta: el diagrama se completa de adentro hacia afuera.'],
    ['Contar selecciones', w.seleccion({ n: 5, r: 3, orden: true, repetir: false }), '¿Importa el orden? ¿Se puede repetir? Las cuatro fórmulas, con sus cuentas.'],
  ],
  estructuras: (w) => [
    ['La tabla de una operación', w.tablaOperacion({ elementos: ['a', 'b', 'c', 'd'], tabla: 'a b c d / b a d c / c d a b / d c b a', editable: true,
      lista: [['Tabla 3.4', ['a', '0', 'b'], 'b 0 a / 0 0 0 / a 0 b'], ['Tabla 3.10', ['a', 'b', 'c'], 'c a b / a b c / b c a'], ['TP 3 · ej. 4', ['s', 't', 'x', 'y'], 'y x s t / x y t s / s t x y / t s y x'],
        ['ℤ₄ con +', ['0', '1', '2', '3'], '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2'], ['Mínimo', ['1', '2', '3'], '1 1 1 / 1 2 2 / 1 2 3']] }),
    'Tocá un casillero para cambiar su resultado. Tocá una propiedad para ver por qué se cumple o no.'],
    ['Dos operaciones: ¿anillo? ¿cuerpo?', w.dosOperaciones({ elementos: ['0', '1', '2'], suma: '0 1 2 / 1 2 0 / 2 0 1', prod: '0 0 0 / 0 1 2 / 0 2 1',
      lista: [['ℤ₂', ['0', '1'], '0 1 / 1 0', '0 0 / 0 1'], ['ℤ₃', ['0', '1', '2'], '0 1 2 / 1 2 0 / 2 0 1', '0 0 0 / 0 1 2 / 0 2 1'],
        ['ℤ₄', ['0', '1', '2', '3'], '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2', '0 0 0 0 / 0 1 2 3 / 0 2 0 2 / 0 3 2 1']] }), null],
    ['Los divisores de n: ¿álgebra de Boole?', w.divisoresVisor({ n: 30 }), 'Dₙ con mcm, mcd y n/x es un álgebra de Boole cuando ningún primo aparece al cuadrado en n.'],
  ],
  relaciones: (w) => [
    ['Una relación en un conjunto', w.relacionEditor({ elementos: ['1', '2', '3', '4'], matriz: '1100/1100/0011/0011', editable: true,
      lista: [['Equivalencia', ['1', '2', '3', '4'], '1100/1100/0011/0011'], ['Orden total', ['1', '2', '3', '4'], '1111/0111/0011/0001'], ['Fig. 4.10', ['1', '2', '3', '4'], '1010/0110/1110/0001'],
        ['Pág. 25', ['a', 'b', 'c', 'd', 'e'], '11111/01100/00000/00011/00001'], ['Vacía', ['1', '2', '3'], '000/000/000']] }),
    'Tocá un casillero de la matriz para agregar o sacar un par. Tocá una propiedad para ver el contraejemplo.'],
    ['Del digrafo al diagrama de Hasse', w.hasseAnimado({ elementos: ['a', 'b', 'c', 'd'], matriz: '1111/0101/0111/0001',
      lista: [['≤₁ (pág. 37)', ['a', 'b', 'c', 'd'], '1111/0101/0111/0001'], ['Divisores de 12', ['1', '2', '3', '4', '6', '12'], '111111/010111/001011/000101/000011/000001'],
        ['Orden total', ['1', '2', '3', '4'], '1111/0111/0011/0001']] }), null],
    ['Operar con matrices booleanas', w.matricesBool({ A: '110/010/011', B: '101/100/011', op: 'producto' }), null],
  ],
  sucesiones: (w) => [
    ['Resolver una recurrencia de segundo orden', w.resolver({ k1: -5, k2: 6, v0: 3, v1: 5, n0: 0,
      lista: [['Raíces distintas', -5, 6, 3, 5, 0], ['Raíz doble', -4, 4, -3, 2, 1], ['TP 5 · 7 d', 1, -6, 1, -2, 0], ['TP 5 · 7 e', -4, 4, 1, 3, 0], ['Fibonacci', -1, -1, 1, 1, 1]] }),
    'aₙ + k₁·aₙ₋₁ + k₂·aₙ₋₂ = 0 con dos condiciones iniciales. La última fila compara la fórmula con la recurrencia.'],
    ['Una suma con Σ', w.sumatoria({ termino: 0, desde: 1, hasta: 5 }), null],
    ['Progresiones', w.progresion({ tipo: 'aritmetica', a1: 3, paso: 4 }), null],
  ],
  grafos: (w, F) => [
    ['Un grafo libre', w.grafoLibre({ V: '1 2 3 4 5', A: '1-2 2-3 3-4 4-5 5-1 1-3',
      lista: [['Königsberg', ['N I E S', 'N-I N-I I-S I-S N-E I-E S-E']], ['La casita', ['1 2 3 4 5', '2-3 3-4 4-5 5-2 2-4 3-5 1-2 1-5']], ['K5', ['1 2 3 4 5', '1-2 1-3 1-4 1-5 2-3 2-4 2-5 3-4 3-5 4-5']],
        ['K3,3', ['a b c x y z', 'a-x a-y a-z b-x b-y b-z c-x c-y c-z']], ['TP 6 · ej. 6', ['a b c d e f', 'c>d a>b d>b c>b b>e a>e b>a', true]], ['TP 6 · ej. 18', ['1 2 3 4 5 6', '1>2 2>1 1>3 4>1 3>5 5>4 4>5 5>6 6>4', true]],
        ['Un árbol con raíz', ['f a b c d e', 'f>a f>c f>d a>b c>e', true]]] }),
    'Vértices separados por espacios; aristas como u-v (en un digrafo, u>v). Abajo elegís qué mirar.'],
    ['Expresiones y notaciones', w.expresionVisor({ lista: F.EXPRESIONES }), 'Escribila en notación usual, prefija o posfija (con espacios): se reconoce sola.'],
    ['Recorridos de árboles binarios', w.recorridos({ arbol: F.TP22_T1, lista: F.LISTA_RECORRIDOS }), null],
  ],
};

function rejilla() {
  return h('div', { class: 'lab-rejilla' }, HERRAMIENTAS.map((x) => h('a', { class: 'lab-tarjeta', href: `#/lab/${x.id}`, dataset: { u: x.u } },
    emblema(x.u), h('small', {}, `Unidad ${x.u} · ${unidad(x.u).corto}`), h('strong', {}, x.titulo), h('span', {}, x.texto))));
}

export async function montarLab(raiz, id) {
  const hta = HERRAMIENTAS.find((x) => x.id === id);
  const cabeza = h('header', { class: 'lab-cabeza' },
    h('p', { class: 'antetitulo' }, hta ? `Laboratorio · Unidad ${hta.u}` : 'Laboratorio'),
    h('h1', {}, hta ? hta.titulo : 'Seis herramientas para probar'),
    h('p', { class: 'bajada' }, hta ? hta.texto : 'Sin enunciados ni correcciones: escribí lo que quieras y mirá qué pasa. Sirven para verificar un ejercicio del TP o para probar una idea.'));
  const pestanas = h('nav', { class: 'lab-pestanas', 'aria-label': 'Herramientas del laboratorio' },
    h('a', { class: 'lab-pestana', href: '#/lab', 'aria-current': hta ? null : 'page' }, 'Todas'),
    HERRAMIENTAS.map((x) => h('a', { class: 'lab-pestana', href: `#/lab/${x.id}`, dataset: { u: x.u }, 'aria-current': x.id === id ? 'page' : null }, emblema(x.u), x.titulo)));
  if (!hta) { raiz.append(cabeza, pestanas, rejilla()); return null; }
  const [w, F] = await Promise.all([import(`../widgets/u${hta.u}.js`), hta.u === 6 ? import('../temario/u6/figuras.js') : null]);
  const piezas = MESAS[hta.id](w, F);
  const u = unidad(hta.u);
  raiz.append(cabeza, pestanas,
    h('div', { class: 'lab-mesa' }, piezas.map(([titulo, grafico, pie]) => fig(titulo, grafico, pie))),
    h('p', { class: 'lab-volver' }, 'La teoría de todo esto está en ', h('a', { href: `#/u/${u.n}` }, `la unidad ${u.n}, ${u.titulo.toLowerCase()}`), '.'));
  return null;
}
