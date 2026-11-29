// Unidad 2 · Lección 1: conjuntos y elementos.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig } from '../redaccion.js';
import { h, vaciar } from '../../nucleo/dom.js';
import { m } from '../../nucleo/mate.js';
import { conjunto, porExtension } from '../../widgets/practica.js';

// De la propiedad a la lista: se elige un predicado y se ve qué elementos del universo lo cumplen.
function comprension() {
  const U = Array.from({ length: 20 }, (_, i) => i + 1);
  const PROPS = [['x \\text{ es par}', (x) => x % 2 === 0], ['x < 9', (x) => x < 9], ['x \\text{ es múltiplo de } 3', (x) => x % 3 === 0], ['x^2 < 50', (x) => x * x < 50],
    ['x \\text{ es primo}', (x) => [2, 3, 5, 7, 11, 13, 17, 19].includes(x)], ['x > 25', (x) => x > 25], ['x - 8 = 0', (x) => x === 8]];
  const fichas = U.map((x) => h('li', { class: 'cc-ficha' }, String(x)));
  const salida = h('p', { class: 'cc-resultado' });
  const nota = h('p', { class: 'estado' });
  const pintar = (i) => {
    const [tx, f] = PROPS[i];
    const A = U.filter(f);
    fichas.forEach((li, k) => li.classList.toggle('en', f(U[k])));
    vaciar(salida, m(`A = \\{\\,x \\in U \\;/\\; ${tx}\\,\\} = ${A.length ? `\\{${A.join(', ')}\\}` : '\\varnothing'}`));
    vaciar(nota, m(`|A| = ${A.length}`), A.length === 0 ? '. Ningún elemento cumple la propiedad: es el conjunto vacío.' : A.length === 1 ? '. Un solo elemento: es un conjunto unitario.' : '.');
  };
  pintar(0);
  return h('div', { class: 'w' }, h('div', { class: 'w-controles' }, h('label', { class: 'campo' }, h('span', {}, 'Propiedad'),
    h('select', { class: 'entrada', onchange: (e) => pintar(Number(e.target.value)) }, PROPS.map(([tx], i) => h('option', { value: String(i) }, tx.replace(/\\text\{([^}]*)\}/g, '$1').replace('^2', '²').replace(/\s+/g, ' ')))))),
  h('p', { class: 'cu-universo' }, m('U = \\{1, 2, \\dots, 20\\}')), h('ol', { class: 'cc-fichas' }, fichas), salida, nota);
}

export function contenido() {
  return [
    seccion('que', 'Conjuntos y elementos', X`
      Un **conjunto** es una colección de objetos que se puede tratar como una sola cosa. Cada objeto es un
      **elemento**. Lo único que se le exige es que no haya dudas: de cualquier objeto se tiene que poder decir si
      pertenece o no.

      ${def('Notación', X`
        - Los conjuntos se nombran con mayúsculas y sus elementos con minúsculas, entre llaves: $A = \{a, e, i, o, u\}$.
        - $a \in A$ se lee «$a$ **pertenece** a $A$»; $b \notin A$, «$b$ no pertenece a $A$».
        - El **cardinal** $|A|$ es la cantidad de elementos distintos de un conjunto finito: $|A| = 5$.
      `)}

      Un conjunto es **finito** si se pueden contar sus elementos ($n$ elementos, con $n \in \N_0$) e **infinito**
      si no. Algunos infinitos aparecen todo el tiempo y tienen símbolo propio:

      ${TABLA`
        @compacta
        Símbolo | Conjunto | Algunos elementos
        $\N$ (o $\Z^+$) | naturales o enteros positivos | $1, 2, 3, \dots$
        $\N_0$ | enteros no negativos | $0, 1, 2, 3, \dots$
        $\Z$ | enteros | $\dots, -2, -1, 0, 1, 2, \dots$
        $\Q$ | racionales | $\tfrac12,\ -\tfrac34,\ 5$
        $\R$ | reales | $\sqrt2,\ \pi,\ -1{,}5$
      `}
    `),

    seccion('escribir', 'Dos maneras de escribirlo', X`
      ${def('Por extensión y por comprensión', X`
        - **Por extensión:** se listan todos los elementos entre llaves, separados por comas. No importa el orden y no se repiten: $A = \{a, e, i, o, u\}$.
        - **Por comprensión:** se da la propiedad que cumplen sus elementos y solo ellos: $A = \{\,x \in U \;/\; p(x)\,\}$, que se lee
          «los $x$ de $U$ tales que $p(x)$». $p(x)$ es un predicado, como los de la unidad 1.
      `)}

      ${fig('De la propiedad a la lista', comprension(), 'El conjunto son los elementos del universo que hacen verdadero el predicado.')}

      Los conjuntos infinitos no se pueden listar enteros, pero si hay un patrón claro se usan puntos suspensivos:
      $\{\,x \in \Z \;/\; x > 10\,\} = \{11, 12, 13, \dots\}$ y $\{\,x \in \Z \;/\; x = 2k,\ k \in \Z\,\} = \{\dots, -4, -2, 0, 2, 4, \dots\}$.

      ${ojo('El universo es parte de la definición', P`$\{\,x \in \R \;/\; x^2 = 5\,\} = \{\sqrt5, -\sqrt5\}$ tiene dos elementos, pero
        $\{\,x \in \Z \;/\; x^2 = 5\,\}$ no tiene ninguno, porque ningún entero al cuadrado da 5. La misma propiedad, en otro universo, da otro conjunto.`)}
    `),

    seccion('especiales', 'Vacío, unitario y universal', X`
      ${TABLA`
        Conjunto | Qué es | Cardinal | Ejemplo
        **Vacío**, $\varnothing$ o $\{\ \}$ | El que no tiene elementos | $0$ | $\{\,x \in \N \;/\; x < 0\,\}$
        **Unitario** | El que tiene un solo elemento | $1$ | $\{\,x \in \N \;/\; x - 8 = 0\,\} = \{8\}$
        **Universal**, $U$ | El que contiene a todos los elementos del tema | | los alumnos de la FRT, si se habla de alumnos
      `}

      ${ojo('$\\varnothing$ no es $\\{\\varnothing\\}$', P`$\varnothing$ no tiene elementos. $\{\varnothing\}$ tiene uno: el conjunto vacío.
        Una caja vacía no es lo mismo que una caja con una caja vacía adentro.`)}
    `),

    seccion('iguales', 'Iguales, distintos y disjuntos', X`
      ${def('Igualdad', P`$A = B$ si tienen exactamente los mismos elementos: $\forall x\ (x \in A \Leftrightarrow x \in B)$.
        Son **distintos** si algún elemento está en uno y no en el otro.`)}

      Como solo importa qué elementos hay, $\{1, 2, 3\} = \{3, 1, 2\} = \{1, 1, 2, 3\}$. Y un conjunto por extensión
      puede ser igual a otro por comprensión: $\{-2, 2\} = \{\,x \in \Z \;/\; x^2 = 4\,\}$.

      ${def('Conjuntos disjuntos', P`$A$ y $B$ son **disjuntos** si no tienen ningún elemento en común:
        $\neg\exists x\ (x \in A \land x \in B)$.`)}

      ${ej('Actividad 2.2', X`
        En $U = \N$:

        - $\{\,x \;/\; x \text{ es par}\,\}$ y $\{\,x \;/\; x \text{ es impar}\,\}$ **son disjuntos**: ningún número es las dos cosas.
        - $\{\,x \;/\; 2x \text{ es par}\,\}$ y $\{\,x \;/\; x \text{ es impar}\,\}$ **no lo son**: $2x$ es par para todo $x$, así que el primero es
          todo $\N$ y comparte, por ejemplo, el $1$.
      `)}

      ${clave(P`Distintos y disjuntos no son lo mismo. $\{1, 2\}$ y $\{1, 3, 4\}$ son distintos pero no disjuntos
        (comparten el $1$). $\{1, 2\}$ y $\{3, 4, 5\}$ son distintos **y** disjuntos.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'texto', p: 'Escribí por extensión $A = \\{\\,x \\in \\Z \\;/\\; -1 < x < 3\\,\\}$.', ayuda: '{…, …}', r: conjunto(0, 1, 2), e: 'Los enteros estrictamente entre $-1$ y $3$: $\\{0, 1, 2\\}$.' },
  { tipo: 'texto', p: 'Escribí por extensión $B = \\{\\,x \\in \\R \\;/\\; x^2 = 1\\,\\}$.', ayuda: '{…, …}', r: conjunto(-1, 1), pista: 'Hay dos números cuyo cuadrado es 1.', e: '$\\{-1, 1\\}$.' },
  { tipo: 'num', p: '¿Cuál es el cardinal de $\\{\\,x \\in \\N \\;/\\; x \\le 5\\,\\}$?', r: 5, e: 'Es $\\{1, 2, 3, 4, 5\\}$: los naturales empiezan en 1.' },
  { tipo: 'vf', p: '$\\{1, 2, 3\\} = \\{3, 1, 2, 2\\}$', c: true, e: 'Tienen los mismos elementos. El orden y las repeticiones no cuentan.' },
  { tipo: 'opcion', p: '¿Cuál de estos conjuntos es vacío?', o: ['$\\{0\\}$', '$\\{\\varnothing\\}$', '$\\{\\,x \\in \\Z \\;/\\; x^2 + 1 = 0\\,\\}$', '$\\{\\,x \\in \\Z \\;/\\; x^2 = 0\\,\\}$'], c: 2,
    e: 'Ningún entero cumple $x^2 = -1$. Los otros tres tienen un elemento: el $0$, el vacío y el $0$.' },
  { tipo: 'vf', p: 'Con $A = \\{\\,x \\in \\Z \\;/\\; -1 < x < 3\\,\\}$ y $B = \\{\\,x \\in \\R \\;/\\; x^2 = 1\\,\\}$, $A$ y $B$ son disjuntos.', c: false,
    e: '$A = \\{0, 1, 2\\}$ y $B = \\{-1, 1\\}$ comparten el $1$.' },
  { tipo: 'opcion', p: '¿Cómo se escribe por comprensión $\\{1, 2, 3, 4, 5\\}$?', o: ['$\\{\\,x \\in \\Z \\;/\\; 1 < x < 5\\,\\}$', '$\\{\\,x \\in \\Z \\;/\\; 1 \\le x \\le 5\\,\\}$', '$\\{\\,x \\in \\R \\;/\\; 1 \\le x \\le 5\\,\\}$', '$\\{\\,x \\in \\N \\;/\\; x > 5\\,\\}$'], c: 1,
    e: 'Con $\\le$ entran el 1 y el 5. En $\\R$ entrarían también todos los decimales del medio.' },
  { tipo: 'gen', generar: (az) => {
    const a = az.entero(-3, 2); const b = a + az.entero(3, 6);
    const lista = []; for (let x = a + 1; x <= b; x += 1) lista.push(x);
    return { tipo: 'texto', p: `Escribí por extensión $\\{\\,x \\in \\Z \\;/\\; ${a} < x \\le ${b}\\,\\}$.`, ayuda: '{…, …}', r: conjunto(lista), e: `${porExtension(lista)}. El $${a}$ no entra (es $<$) y el $${b}$ sí (es $\\le$).` };
  } },
  { tipo: 'opcion', p: '$\\{a\\}$ y $\\{\\{a\\}\\}$…', o: ['son el mismo conjunto', 'son distintos: el primero tiene al elemento $a$ y el segundo al conjunto $\\{a\\}$', 'son distintos: el segundo tiene dos elementos', 'no se pueden comparar'], c: 1,
    e: 'Los dos son unitarios, pero sus elementos son objetos distintos: una letra y un conjunto.' },
];
