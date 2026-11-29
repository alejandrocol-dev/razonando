// Unidad 6 · Lección 2: caminos, circuitos y ciclos; matrices de adyacencia y de incidencia.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { caminoTrazador, matricesGrafo, potencias } from '../../widgets/u6.js';
import { TP1_II, TP4, SUCESIONES_TP4 } from './figuras.js';

const P614 = { V: '1 2 3 4 5', A: '1-2 1-4 2-3 2-4 3-4 4-5', pos: { 1: [60, 70], 2: [190, 40], 3: [320, 70], 4: [190, 160], 5: [190, 255] } };

export function contenido() {
  return [
    seccion('camino', 'Recorrer un grafo', X`
      ${def('Camino', X`
        Un **camino** de longitud $n$ es una sucesión de $n$ aristas adyacentes, una detrás de la otra. Se escribe con sus
        aristas ($a_1, a_3, a_8$) o con los vértices por los que pasa ($v_1, v_2, \dots, v_{n+1}$). La **longitud** es la
        cantidad de aristas. Un solo vértice es un camino de longitud 0. Sinónimos: recorrido, trayectoria.
      `)}

      ${def('Simple, elemental, circuito y ciclo', X`
        - **Camino simple:** no repite aristas.
        - **Camino elemental:** no repite vértices (y por lo tanto tampoco aristas).
        - **Circuito:** un camino simple cerrado (termina donde empezó).
        - **Ciclo:** un camino elemental cerrado. El único vértice que se repite es el primero, al final.
      `)}

      ${TABLA`
        @compacta
        | ¿Repite aristas? | ¿Repite vértices? | ¿Cerrado?
        Camino | puede | puede | puede
        Camino simple | no | puede | puede
        Camino elemental | no | no | no
        Circuito | no | puede | sí
        Ciclo | no | solo el inicial | sí
      `}

      ${fig('Trazá un camino', caminoTrazador({ ...TP4, lista: SUCESIONES_TP4 }),
        'El grafo del ejercicio 4 del TP 6. Tocá vértices en orden, o cargá una de las sucesiones del ejercicio.')}

      ${clave(P`Todo ciclo es un circuito y todo camino elemental es simple: si no se repite ningún vértice, tampoco se puede repetir
        una arista. Al revés no vale.`)}
    `),

    seccion('tp', 'Clasificar sucesiones', X`
      ${resuelto('TP 6, ejercicio 4', P`En el grafo de arriba, clasificar cada sucesión e indicar su longitud.`,
        P`$2, 3, 4, 2$: aristas $a_3, a_7, a_6$, todas distintas, y vuelve a 2 sin repetir otro vértice. **Ciclo** de longitud 3.`,
        P`$a_1, a_3, a_8, a_2$: encadenadas son los vértices $1, 2, 3, 5, 1$. Cerrado, sin repetir vértices: **ciclo** de longitud 4.`,
        P`$6, 1, 2, 4, 1, 7, 6$: seis aristas distintas, pero pasa dos veces por 1. Es un **circuito** (no un ciclo) de longitud 6.`,
        P`$a_3, a_7, a_5, a_2, a_1$: vértices $2, 3, 4, 5, 1, 2$. **Ciclo** de longitud 5.`,
        P`$2, 3, 4, 2, 1, 4, 2$: la arista entre 4 y 2 ($a_6$) se usa dos veces. Es un camino cerrado, pero **no es simple**, así que no es circuito ni ciclo. Longitud 6.`)}

      ${ojo('Con aristas paralelas', P`Si entre dos vértices hay aristas paralelas, la sucesión de vértices no alcanza para saber por cuál se pasó.
        En ese caso hay que escribir el camino con las aristas.`)}
    `),

    seccion('matrices', 'Matrices de un grafo', X`
      ${def('Matriz de adyacencia', P`Para un grafo **sin aristas paralelas** con $V = \{v_1, \dots, v_n\}$, $M_a(G)$ es la matriz $n \times n$ con
        $m_{ij} = 1$ si $v_i$ y $v_j$ son adyacentes y $m_{ij} = 0$ si no.`)}

      ${def('Matriz de incidencia', P`Con $V = \{v_1, \dots, v_n\}$ y $A = \{a_1, \dots, a_k\}$, $M_i(G)$ es la matriz $n \times k$ con
        $m_{ij} = 1$ si la arista $a_j$ incide en $v_i$ y $m_{ij} = 0$ si no.`)}

      ${fig('Las dos matrices del mismo grafo', matricesGrafo(TP1_II), 'El grafo ii del ejercicio 1 del TP 6. Tocá un casillero.')}

      ${X`
        - La de adyacencia de un grafo es **simétrica**: si $v_i$ es adyacente a $v_j$, también al revés. Un lazo pone un 1 en la diagonal.
        - En la de incidencia, cada **fila** suma el grado del vértice y cada **columna** suma 2 (los dos extremos de la arista; 1 si es un lazo).
        - Un vértice aislado es una fila de ceros en las dos.
      `}

      ${clave(P`¿Cuál alcanza para representar al grafo? La de **incidencia**, siempre: dice exactamente qué vértices une cada arista.
        La de adyacencia solo dice si hay arista, no cuántas: no sirve para grafos con paralelas.`)}
    `),

    seccion('potencias', 'Contar caminos con potencias', X`
      ${teo('Potencias de la matriz de adyacencia', P`Si $M_a$ es la matriz de adyacencia de un grafo simple, el elemento $ij$ de $M_a^{\,k}$ es la cantidad
        de caminos de longitud $k$ de $v_i$ a $v_j$.`)}

      ${fig('Caminos de longitud k', potencias(P614), 'Elegí k y tocá un casillero. El (4, 4) de la matriz al cuadrado es 4: 4,1,4; 4,2,4; 4,3,4 y 4,5,4.')}

      ${ej('Por qué funciona', P`En $M_a^{\,2}$, el elemento $ij$ es $\sum_k m_{ik}\, m_{kj}$: suma 1 por cada vértice $k$ adyacente a la vez a $v_i$ y a $v_j$,
        es decir, por cada camino $v_i, k, v_j$ de longitud 2. En la diagonal, $(M_a^{\,2})_{ii}$ es el grado de $v_i$: ir y volver por cada arista.`)}

      ${nota('Estos caminos pueden repetir aristas y vértices: 4, 1, 4 cuenta como un camino de longitud 2.')}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'Un camino cerrado que no repite aristas pero sí un vértice intermedio es…', o: ['un ciclo', 'un circuito que no es ciclo', 'un camino elemental', 'no es un camino'], c: 1, e: 'Simple y cerrado: circuito. Para ser ciclo no tendría que repetir vértices.' },
  { tipo: 'vf', p: 'Todo camino elemental es simple.', c: true, e: 'Si no se repite ningún vértice, no se puede pasar dos veces por la misma arista.' },
  { tipo: 'vf', p: 'Todo circuito es un ciclo.', c: false, e: 'Un circuito puede repetir vértices; un ciclo no.' },
  { tipo: 'num', p: 'En el grafo del ejercicio 4 del TP 6, ¿cuál es la longitud del camino $6, 1, 2, 4, 1, 7, 6$?', r: 6, e: 'Siete vértices en la sucesión: seis aristas.' },
  { tipo: 'opcion', p: 'En ese mismo grafo, $2, 3, 4, 2, 1, 4, 2$ es…', o: ['un ciclo', 'un circuito', 'un camino cerrado no simple', 'un camino elemental'], c: 2, e: 'La arista entre 4 y 2 se usa dos veces.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(4, 9); const k = az.entero(n + 1, 2 * n + 3);
    return { tipo: 'opcion', p: `Un grafo tiene ${n} vértices y ${k} aristas. ¿De qué tamaño es su matriz de incidencia?`, o: [`$${n} \\times ${k}$`, `$${k} \\times ${n}$`, `$${n} \\times ${n}$`, `$${k} \\times ${k}$`], c: 0, e: 'Filas: vértices. Columnas: aristas.' };
  } },
  { tipo: 'num', p: 'Una columna de la matriz de incidencia de un grafo (no dirigido) tiene un solo 1. ¿Cuántas veces cuenta ese 1 en la suma de los grados si la arista es un lazo? Respondé cuánto aporta el lazo al grado de su vértice.', r: 2, e: 'En la matriz aparece un 1, pero el lazo suma 2 al grado.' },
  { tipo: 'vf', p: 'La matriz de adyacencia alcanza para representar cualquier grafo.', c: false, e: 'No distingue una arista de varias paralelas. La de incidencia sí representa cualquier grafo.' },
  { tipo: 'opcion', p: 'En un grafo simple, el elemento $(i, i)$ de $M_a^{\\,2}$ es…', o: ['el grado de $v_i$', 'siempre 0', 'la cantidad de lazos', 'la cantidad de vértices'], c: 0, e: 'Cuenta los caminos $v_i, k, v_i$: uno por cada vecino.' },
  { tipo: 'num', p: 'En $K_4$, ¿cuántos caminos de longitud 2 hay del vértice 1 al vértice 2?', r: 2, pista: 'Un camino 1, k, 2 necesita un k adyacente a los dos.', e: '1, 3, 2 y 1, 4, 2.' },
];
