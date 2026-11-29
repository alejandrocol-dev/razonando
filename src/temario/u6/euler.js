// Unidad 6 · Lección 4: caminos y circuitos de Euler; caminos y ciclos de Hamilton.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { eulerVisor, hamiltonVisor, caminoTrazador } from '../../widgets/u6.js';
import { CASITA, LISTA_EULER, K6, LISTA_HAMILTON, HEXA_HOJAS } from './figuras.js';

export function contenido() {
  return [
    seccion('konigsberg', 'Los puentes de Königsberg', X`
      En Königsberg, el río Pregel rodeaba dos islas unidas a las orillas por siete puentes. Los vecinos se preguntaban si se
      podía dar un paseo cruzando cada puente **una sola vez**. En 1736, Euler dejó solo lo importante: cuatro regiones (vértices)
      y siete puentes (aristas). Y demostró que no se podía. Fue el comienzo de la teoría de grafos.

      ${def('Camino y circuito de Euler', X`
        - Un **camino de Euler** es un camino simple que recorre **todas las aristas** del grafo (cada una, exactamente una vez).
        - Un **circuito de Euler** es un camino de Euler cerrado: termina donde empezó.
      `)}

      ${fig('Recorrer cada arista una vez', eulerVisor({ ...CASITA, lista: LISTA_EULER }),
        'Elegí un grafo y reproducí el recorrido. Junto a cada vértice, su grado: los impares están resaltados.')}
    `),

    seccion('teorema', 'Cuándo se puede, sin probar', X`
      ${teo('Euler', X`
        Sea $G$ un grafo.

        - $G$ tiene un **camino de Euler** si y solo si es conexo y tiene **exactamente dos** vértices de grado impar. Esos dos son
          el principio y el fin del camino.
        - $G$ tiene un **circuito de Euler** si y solo si es conexo y **todos** sus vértices tienen grado par.
      `)}

      ${clave(P`Cada vez que el recorrido pasa por un vértice, entra por una arista y sale por otra: usa dos. Por eso, en un vértice que
        no es ni el principio ni el fin, las aristas tienen que venir de a pares. Solo el inicio y el final pueden quedar «impares».`)}

      ${fig('La casita, sin levantar el lápiz', caminoTrazador({ ...CASITA, etiquetas: false }),
        'Tocá los vértices en orden. ¿Desde dónde hay que empezar para dibujarla entera? Pista: mirá los grados.')}

      ${ej('Königsberg', P`Las cuatro regiones tienen grado impar (5, 3, 3 y 3). Haría falta que fueran 0 o 2: no hay ni camino ni circuito.`)}
    `),

    seccion('hamilton', 'Hamilton: una vez por cada vértice', X`
      En 1859 Hamilton inventó un juego: un dodecaedro de madera con una ciudad en cada uno de sus 20 vértices. Había que
      encontrar un viaje que pasara **una sola vez por cada ciudad** y volviera al punto de partida.

      ${def('Camino y ciclo de Hamilton', X`
        - Un **camino de Hamilton** es un camino elemental que pasa por **todos los vértices** del grafo.
        - Un **ciclo de Hamilton** es un camino de Hamilton cerrado.
      `)}

      ${fig('Buscar un ciclo de Hamilton', hamiltonVisor({ ...K6, lista: LISTA_HAMILTON }),
        'Probá con el dodecaedro: el juego tiene solución. Con un istmo, en cambio, no hay ciclo.')}

      ${teo('Condiciones suficientes', X`
        Sea $G$ simple con $n \geq 3$ vértices. Si se cumple **alguna** de estas, $G$ tiene ciclo de Hamilton:

        - $g(v) \geq \frac{n}{2}$ para todo vértice $v$.
        - $|A| \geq \frac{n^2 - 3n + 6}{2}$.
      `)}

      ${ojo('Suficientes, no necesarias', P`Si no se cumplen, **no se puede concluir nada**: $C_6$ no cumple ninguna (cada vértice tiene grado 2 < 3) y es, él mismo,
        un ciclo de Hamilton. A diferencia de Euler, no hay un criterio simple que diga siempre sí o no: hay que buscar.`)}

      ${X`
        Algunas pistas de que **no** hay ciclo de Hamilton:

        - un vértice istmo (habría que pasar dos veces por él para volver),
        - un vértice de grado 1 (se entra y no se puede salir),
        - un grafo no conexo.
      `}
    `),

    seccion('comparar', 'Euler o Hamilton', X`
      ${TABLA`
        | Euler | Hamilton
        Recorre cada… | arista, una vez | vértice, una vez
        Puede repetir | vértices | nada (es elemental)
        Criterio | sí: paridad de los grados y conexo | no hay; solo condiciones suficientes
        Todo $K_n$ con $n \geq 3$ | circuito si $n$ es impar | siempre tiene ciclo
      `}

      ${resuelto('TP 6, ejercicio 11 (un hexágono con hojas)', X`
        Un hexágono $1, 2, \dots, 6$ y, colgado de cada uno de sus vértices, una hoja ($7$ a $12$). ¿Tiene istmos, puentes, recorridos de Euler o de Hamilton?

        ${eulerVisor(HEXA_HOJAS)}
      `,
        P`**Puentes:** las seis aristas que cuelgan las hojas ($\{1, 7\}, \{2, 8\}, \dots$). Las del hexágono no: sin una de ellas, el hexágono sigue unido por el otro lado.`,
        P`**Istmos:** los seis vértices del hexágono. Sacar el 1 deja suelto al 7. Las hojas no son istmos.`,
        P`**Euler:** los vértices del hexágono tienen grado 3 y las hojas grado 1: doce vértices de grado impar. No hay camino ni circuito.`,
        P`**Hamilton:** hay hojas (grado 1) y hay istmos. No hay ciclo; y tampoco camino, porque un camino podría empezar en una hoja y terminar en otra, pero no visitar las seis.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'Un grafo conexo tiene grados 2, 4, 3, 2, 3. ¿Qué tiene?', o: ['Un camino de Euler, pero no un circuito', 'Un circuito de Euler', 'Ni camino ni circuito de Euler', 'Un ciclo de Hamilton seguro'], c: 0, e: 'Exactamente dos vértices de grado impar: camino de Euler, que empieza en uno de ellos y termina en el otro.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(3, 12);
    return { tipo: 'vf', p: `$K_{${n}}$ tiene circuito de Euler.`, c: n % 2 === 1, e: `En $K_{${n}}$ todos los vértices tienen grado ${n - 1}, que es ${(n - 1) % 2 ? 'impar: no hay circuito' : 'par: sí hay circuito'}.` };
  } },
  { tipo: 'vf', p: 'Si un grafo tiene exactamente un vértice de grado impar, tiene camino de Euler.', c: false, e: 'Ningún grafo tiene un solo vértice de grado impar: siempre son una cantidad par.' },
  { tipo: 'opcion', p: 'En un camino de Euler que no es circuito, ¿dónde empieza?', o: ['En uno de los dos vértices de grado impar', 'En cualquier vértice', 'En el de mayor grado', 'En un vértice de grado par'], c: 0, e: 'Los dos impares son el principio y el fin.' },
  { tipo: 'vf', p: 'Todo grafo completo $K_n$ con $n \\geq 3$ tiene ciclo de Hamilton.', c: true, e: 'Se pueden visitar los vértices en cualquier orden: todos están unidos con todos.' },
  { tipo: 'vf', p: 'Si un grafo simple con $n \\geq 3$ no cumple $g(v) \\geq n/2$ para todo $v$, entonces no tiene ciclo de Hamilton.', c: false, e: 'La condición es suficiente, no necesaria. $C_6$ no la cumple y es un ciclo de Hamilton.' },
  { tipo: 'num', p: 'Para un grafo simple de 6 vértices, ¿cuántas aristas como mínimo garantizan un ciclo de Hamilton según la segunda condición?', r: 12, e: '$\\dfrac{36 - 18 + 6}{2} = 12$.' },
  { tipo: 'opcion', p: 'Un grafo tiene un vértice istmo. Entonces…', o: ['no tiene ciclo de Hamilton', 'no tiene camino de Euler', 'no es conexo', 'tiene circuito de Euler'], c: 0, e: 'Para volver al punto de partida habría que pasar dos veces por el istmo.' },
  { tipo: 'multi', p: 'Marcá las afirmaciones verdaderas sobre los puentes de Königsberg (cuatro regiones, siete puentes).', o: ['Los cuatro vértices tienen grado impar', 'Hay camino de Euler', 'No hay circuito de Euler', 'El grafo es conexo'], c: [0, 2, 3], e: 'Es conexo, pero con cuatro vértices impares no hay ni camino ni circuito.' },
  { tipo: 'vf', p: 'Al sacarle una arista a un ciclo de Hamilton queda un camino de Hamilton.', c: true, e: 'Sigue pasando una vez por cada vértice, pero ya no vuelve.' },
];
