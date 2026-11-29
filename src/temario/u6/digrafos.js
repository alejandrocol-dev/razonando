// Unidad 6 · Lección 6: digrafos. Grados de entrada y salida, caminos, matrices, grafo asociado, Euler y Hamilton.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { digrafoVisor, matricesGrafo, potencias, eulerVisor, hamiltonVisor } from '../../widgets/u6.js';
import { TP6, TP17, TP18 } from './figuras.js';

export function contenido() {
  return [
    seccion('que', 'Cuando las aristas tienen sentido', X`
      En una red de calles con mano única, ir de $a$ a $b$ no es lo mismo que ir de $b$ a $a$. Para eso están los digrafos.

      ${def('Digrafo', X`
        Un **digrafo** (grafo dirigido) es una terna $D = (V, A, \varphi)$ con $V \neq \varnothing$ y $A$ finitos, donde $\varphi$ le asigna
        a cada arista un **par ordenado** de vértices:

        $$\varphi : A \to V \times V$$

        Si $\varphi(a) = (u, v)$, la arista sale de $u$ (vértice **inicial**) y llega a $v$ (vértice **terminal**): se dibuja como una flecha.
      `)}

      ${TABLA`
        Término | En un digrafo
        **Lazo** | $\varphi(a) = (v, v)$
        **Paralelas** | mismo vértice inicial y mismo terminal: $(u, v)$ y $(u, v)$
        **Antiparalelas** | sentidos opuestos: $(u, v)$ y $(v, u)$, con $u \neq v$
        **Digrafo simple** | sin lazos, sin paralelas y sin antiparalelas
        **Fuente** | no le llega ninguna arista ($g^-(v) = 0$), y no está aislado
        **Pozo** | no sale ninguna arista ($g^+(v) = 0$), y no está aislado
      `}

      ${fig('Grados, pozos y fuentes', digrafoVisor(TP6), 'El digrafo del ejercicio 6 del TP 6. Pasá al grafo asociado para ver qué queda sin los sentidos.')}
    `),

    seccion('grados', 'Grados de entrada y de salida', X`
      ${def('Grados', X`
        Para un vértice $v$ de un digrafo:

        - $g^+(v)$, **grado positivo** (o de salida): cantidad de aristas que salen de $v$.
        - $g^-(v)$, **grado negativo** (o de entrada): cantidad de aristas que llegan a $v$.
        - $g(v) = g^+(v) + g^-(v)$, grado total; $g_n(v) = g^+(v) - g^-(v)$, grado neto.

        Un lazo suma 1 a cada uno de los dos.
      `)}

      ${teo('Propiedades de los grados', X`
        $$\sum_{v \in V} g^+(v) = \sum_{v \in V} g^-(v) = |A|, \qquad \sum_{v \in V} g(v) = 2|A|, \qquad \sum_{v \in V} g_n(v) = 0$$

        Cada flecha sale de un vértice y llega a otro: suma 1 a un $g^+$ y 1 a un $g^-$.
      `)}

      ${resuelto('TP 6, ejercicio 17', P`El digrafo simple de matriz de adyacencia $M$ (filas $1$ a $7$: $0100000$, $0010100$, $0001100$, $0000010$, $0000011$, $0000000$, $0000000$).
        Hallar pozos, fuentes y los grados.`,
        P`Las filas dicen adónde sale cada vértice: $1 \to 2$; $2 \to 3, 5$; $3 \to 4, 5$; $4 \to 6$; $5 \to 6, 7$. Las filas de 6 y 7 son ceros.`,
        P`$g^+$ es la suma de cada **fila**: $1, 2, 2, 1, 2, 0, 0$. $g^-$ es la suma de cada **columna**: $0, 1, 1, 1, 2, 2, 1$.`,
        P`**Fuente:** el 1 (su columna es de ceros). **Pozos:** el 6 y el 7 (filas de ceros).`,
        P`Verificación: $\sum g^+ = 8 = \sum g^-$, y hay 8 unos en la matriz: 8 aristas. Los netos $1, 1, 1, 0, 0, -2, -1$ suman 0.`,
        P`Con pozos y fuentes no puede haber ciclo de Hamilton ni circuito de Euler: de un pozo no se sale.`)}

      ${fig('El digrafo del ejercicio 17', digrafoVisor(TP17))}
    `),

    seccion('caminos', 'Caminos y matrices', X`
      Un **camino** en un digrafo sigue las flechas en su sentido. Simple, elemental, circuito y ciclo se definen igual que en
      los grafos. Las matrices también cambian un poco:

      ${X`
        - **Adyacencia:** $m_{ij} = 1$ si hay una arista **de** $v_i$ **a** $v_j$. Ya no es simétrica: es la matriz de la relación de la unidad 4.
        - **Incidencia** (sin lazos): $m_{ij} = 1$ si $v_i$ es el vértice inicial de $a_j$, $-1$ si es el terminal, y 0 si no incide.
        - El elemento $ij$ de $M_a^{\,k}$ cuenta los caminos dirigidos de longitud $k$ de $v_i$ a $v_j$.
      `}

      ${fig('Las matrices de un digrafo', matricesGrafo(TP6), 'Cada columna de la de incidencia tiene un 1 y un −1. Las antiparalelas a2 y a7 dan dos columnas opuestas.')}

      ${fig('Caminos dirigidos de longitud k', potencias({ ...TP17, k: 3 }), 'En el digrafo del ejercicio 17, de 1 a 6 hay un solo camino de longitud 3 (1, 2, 5, 6), pero dos de longitud 4. Tocá el casillero (1, 6) con k = 3 y con k = 4.')}
    `),

    seccion('asociado', 'El grafo asociado y la conexidad', X`
      ${def('Grafo asociado', P`El **grafo asociado** (o subyacente) de un digrafo se obtiene ignorando el sentido de las aristas y dejando una
        sola arista donde había paralelas o antiparalelas.`)}

      ${def('Digrafo conexo', P`Un digrafo es **conexo** si su grafo asociado es conexo.`)}

      ${nota('Es una conexidad «débil»: puede haber vértices a los que no se llega siguiendo las flechas, como a una fuente.')}
    `),

    seccion('euler', 'Euler y Hamilton con flechas', X`
      ${teo('Euler en digrafos', X`
        Sea $D$ un digrafo conexo.

        - $D$ tiene **circuito de Euler** si y solo si en todo vértice $g^+(v) = g^-(v)$: entran tantas como salen.
        - $D$ tiene **camino de Euler** (no cerrado) si y solo si eso vale en todos menos en dos: uno con $g^+ = g^- + 1$, donde
          empieza, y otro con $g^- = g^+ + 1$, donde termina.
      `)}

      ${fig('TP 6, ejercicio 18', eulerVisor(TP18), 'El digrafo de la matriz de incidencia del ejercicio. Junto a cada vértice: salen | llegan.')}

      ${def('Hamilton en digrafos', P`Un **camino de Hamilton** es un camino elemental dirigido que pasa por todos los vértices; cerrado, es un **ciclo de Hamilton**.`)}

      ${fig('¿Y ciclo de Hamilton?', hamiltonVisor(TP18), 'Al 2 solo se llega desde el 1 y solo se sale hacia el 1: un ciclo tendría que pasar dos veces por el 1.')}

      ${clave(P`Si un digrafo tiene **pozos o fuentes**, no tiene ciclo de Hamilton ni circuito de Euler: de un pozo no se puede salir y a una
        fuente no se puede volver.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En un digrafo, $(a, b)$ y $(b, a)$ son aristas…', o: ['antiparalelas', 'paralelas', 'lazos', 'adyacentes iguales'], c: 0, e: 'Unen los mismos vértices en sentidos opuestos.' },
  { tipo: 'vf', p: 'La matriz de adyacencia de un digrafo siempre es simétrica.', c: false, e: 'Solo si cada flecha tiene su vuelta.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(5, 9); const A = az.entero(n, 2 * n);
    return { tipo: 'num', p: `Un digrafo tiene ${n} vértices y ${A} aristas. ¿Cuánto suman los grados de entrada de todos los vértices?`, r: A, e: `Cada arista llega a un vértice: $\\sum g^- = |A| = ${A}$.` };
  } },
  { tipo: 'num', p: '¿Cuánto suman los grados netos de todos los vértices de un digrafo?', r: 0, e: '$\\sum g_n = \\sum g^+ - \\sum g^- = |A| - |A| = 0$.' },
  { tipo: 'opcion', p: 'En la matriz de adyacencia de un digrafo, un vértice es **pozo** si…', o: ['su fila es de ceros (y no está aislado)', 'su columna es de ceros', 'su diagonal tiene un 1', 'su fila es toda de unos'], c: 0, e: 'La fila dice adónde sale. Fila de ceros: no sale nada.' },
  { tipo: 'num', p: 'En el digrafo del ejercicio 6 del TP 6 ($\\varphi$: $(c,d), (a,b), (d,b), (c,b), (b,e), (a,e), (b,a)$), ¿cuál es $g^-(b)$?', r: 3, e: 'Llegan $a_2$ desde $a$, $a_3$ desde $d$ y $a_4$ desde $c$.' },
  { tipo: 'vf', p: 'Un digrafo conexo en el que todo vértice cumple $g^+(v) = g^-(v)$ tiene circuito de Euler.', c: true, e: 'Es la condición necesaria y suficiente.' },
  { tipo: 'vf', p: 'Un digrafo con una fuente puede tener ciclo de Hamilton.', c: false, e: 'A una fuente no llega ninguna flecha: un ciclo no podría volver a ella.' },
  { tipo: 'opcion', p: 'En la matriz de incidencia de un digrafo, cada columna tiene…', o: ['un 1 y un −1', 'dos unos', 'un solo 1', 'tantos unos como vértices'], c: 0, e: 'El 1 en el vértice inicial y el −1 en el terminal.' },
  { tipo: 'vf', p: 'Un digrafo es conexo si su grafo asociado es conexo.', c: true, e: 'Es la definición de la cátedra.' },
];
