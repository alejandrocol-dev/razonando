// Unidad 6 · Lección 3: grafos conexos, istmos y puentes; completos, bipartitos y regulares.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { istmosPuentes, especiales, bipartitoVisor } from '../../widgets/u6.js';

// Dos bloques unidos por un camino, con una hoja: tiene istmos y puentes (como la fig. 6.15 de la teoría, más chico).
const CON_PUENTES = { V: '1 2 3 4 5 6 7 8', A: '1-2 2-3 3-1 3-4 4-5 5-6 6-7 7-5 7-8',
  pos: { 1: [40, 70], 2: [40, 210], 3: [110, 140], 4: [190, 140], 5: [265, 140], 6: [330, 60], 7: [330, 220], 8: [250, 255] } };
const BIP = [
  ['Un hexágono', { V: '1 2 3 4 5 6', A: '1-2 2-3 3-4 4-5 5-6 6-1' }],
  ['Un pentágono', { V: '1 2 3 4 5', A: '1-2 2-3 3-4 4-5 5-1' }],
  ['Fig. 6.20', { V: '1 2 3 4 5 6', A: '5-3 5-1 4-1 4-6 2-3 2-6 4-3', pos: { 5: [80, 50], 4: [80, 140], 2: [80, 230], 3: [300, 50], 1: [300, 140], 6: [300, 230] } }],
  ['Un cubo', { V: '1 2 3 4 5 6 7 8', A: '1-2 2-3 3-4 4-1 5-6 6-7 7-8 8-5 1-5 2-6 3-7 4-8',
    pos: { 1: [70, 60], 2: [250, 60], 3: [250, 230], 4: [70, 230], 5: [140, 110], 6: [310, 110], 7: [310, 270], 8: [140, 270] } }],
];

export function contenido() {
  return [
    seccion('conexo', 'Conexos, istmos y puentes', X`
      ${def('Grafo conexo', P`$G$ es **conexo** si hay al menos un camino entre cualquier par de vértices. Si no, es **no conexo**: queda partido
        en varios pedazos, sus **componentes conexas**.`)}

      ${def('Istmo y puente', X`
        Sea $G$ conexo.

        - Un vértice $v$ es un **istmo** si $\widetilde{G}_v$ no es conexo: al sacarlo, el grafo se parte.
        - Una arista $a$ es un **puente** si $\widetilde{G}_a$ no es conexo.
      `)}

      ${fig('Suprimí y mirá', istmosPuentes(CON_PUENTES), 'Cada parte que queda se pinta de un color. «Mostrar todos» marca los istmos y los puentes.')}

      ${ojo('Una hoja no es istmo', P`Sacar un vértice de grado 1 no desconecta nada: el resto sigue unido. Pero la arista que lo cuelga **sí** es un
        puente: sin ella, la hoja queda sola.`)}
    `),

    seccion('completos', 'Grafos completos', X`
      ${def('Grafo completo', P`Un grafo simple con $n$ vértices es **completo**, y se escribe $K_n$, si cada vértice es adyacente a todos los demás.`)}

      ${teo('Aristas de un completo', X`
        $$|A(K_n)| = \frac{n(n-1)}{2}$$

        Cada uno de los $n$ vértices tiene grado $n - 1$; la suma de los grados es $n(n-1) = 2|A|$.
      `)}

      ${fig('Kₙ, Kₙ,ₘ y Cₙ', especiales({ tipo: 'K', n: 5 }), 'Cambiá n y m: las aristas se dibujan de a una.')}

      ${resuelto('TP 6, ejercicio 8 b', P`Escribir la sucesión de la cantidad de aristas de $K_n$, en forma explícita y recursiva.`,
        P`Para $n = 1, 2, 3, 4, 5, 6$: $0, 1, 3, 6, 10, 15$.`,
        P`Explícita: $a_n = \dfrac{n(n-1)}{2}$.`,
        P`Recursiva: al agregar el vértice $n$-ésimo hay que unirlo con los $n - 1$ anteriores. $a_1 = 0$, $a_n = a_{n-1} + (n - 1)$ para $n \geq 2$.`)}

      ${resuelto('TP 6, ejercicio 9 e', P`¿Existe un grafo completo con 45 aristas?`,
        P`Hay que resolver $\dfrac{n(n-1)}{2} = 45$, o sea $n(n-1) = 90$.`,
        P`$n^2 - n - 90 = 0$ tiene raíces $10$ y $-9$. Sí: es $K_{10}$.`)}
    `),

    seccion('bipartitos', 'Grafos bipartitos', X`
      ${def('Bipartito', P`Un grafo simple es **bipartito** si sus vértices se pueden separar en dos conjuntos $V_1$ y $V_2$ (una partición de $V$)
        de manera que cada arista une un vértice de $V_1$ con uno de $V_2$. Es **bipartito completo**, $K_{n,m}$, si además cada vértice
        de $V_1$ ($|V_1| = n$) es adyacente a cada uno de $V_2$ ($|V_2| = m$).`)}

      ${teo('Aristas de un bipartito completo', P`$|A(K_{n,m})| = n \cdot m$.`)}

      ${fig('¿Se puede pintar con dos colores?', bipartitoVisor({ ...BIP[0][1], lista: BIP }),
        'Se pinta un vértice y cada vecino del otro color. Si dos vecinos quedan del mismo color, no es bipartito.')}

      ${clave(P`Un grafo es bipartito si y solo si **no tiene ciclos de longitud impar**. Por eso el pentágono no lo es y el hexágono sí.`)}

      ${resuelto('TP 6, ejercicios 9 g y 10 c', P`¿Hay un bipartito completo con 8 vértices y 15 aristas? Y si un bipartito completo tiene 9 vértices de grado 4, ¿cuántos tiene de grado 9?`,
        P`$n + m = 8$ y $n \cdot m = 15$: son 3 y 5. Es $K_{3,5}$.`,
        P`En $K_{n,m}$, los vértices de $V_1$ tienen grado $m$ y los de $V_2$, grado $n$.`,
        P`9 vértices de grado 4: es $V_1$ con $n = 9$ y $m = 4$. Entonces hay **4** vértices de grado 9, y $9 + 4 = 13$ en total: $K_{9,4}$.`)}
    `),

    seccion('regulares', 'Grafos regulares', X`
      ${def('Regular', P`$G$ es **$k$-regular** si todos sus vértices tienen grado $k$.`)}

      ${teo('Aristas de un regular', P`Si $G$ es $k$-regular con $n$ vértices, $|A| = \dfrac{n \cdot k}{2}$.`)}

      ${TABLA`
        Grafo | ¿Regular? | Aristas
        $K_n$ | $(n - 1)$-regular | $\frac{n(n-1)}{2}$
        $C_n$ (ciclo de $n$ vértices) | 2-regular | $n$
        $K_{n,n}$ | $n$-regular | $n^2$
        $K_{n,m}$ con $n \neq m$ | no | $n \cdot m$
      `}

      ${resuelto('TP 6, ejercicios 9 c y 10 b', P`¿Hay un grafo regular con 5 vértices y 10 aristas? ¿Cuántas aristas tiene uno 3-regular con 10 vértices?`,
        P`$\dfrac{5k}{2} = 10$ da $k = 4$: cada vértice unido a los otros cuatro. Es $K_5$.`,
        P`$\dfrac{10 \cdot 3}{2} = 15$ aristas.`)}

      ${nota('Un grafo k-regular con n vértices solo existe si n · k es par: no hay un grafo 3-regular de 5 vértices.')}
    `),
  ];
}

export const practica = [
  { tipo: 'gen', generar: (az) => { const n = az.entero(4, 30); return { tipo: 'num', p: `¿Cuántas aristas tiene $K_{${n}}$?`, r: (n * (n - 1)) / 2, e: `$\\dfrac{${n} \\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}$.` }; } },
  { tipo: 'num', p: 'TP 6, ejercicio 10 d: ¿cuántas aristas tiene un grafo completo de 25 vértices?', r: 300, e: '$\\dfrac{25 \\cdot 24}{2} = 300$.' },
  { tipo: 'gen', generar: (az) => { const n = az.entero(2, 7); const m = az.entero(2, 7); return { tipo: 'num', p: `¿Cuántas aristas tiene $K_{${n},${m}}$?`, r: n * m, e: `$${n} \\cdot ${m} = ${n * m}$.` }; } },
  { tipo: 'gen', generar: (az) => {
    const k = az.entero(2, 5); let n = az.entero(5, 12); if ((n * k) % 2) n += 1;
    return { tipo: 'num', p: `¿Cuántas aristas tiene un grafo ${k}-regular con ${n} vértices?`, r: (n * k) / 2, e: `$\\dfrac{${n} \\cdot ${k}}{2} = ${(n * k) / 2}$.` };
  } },
  { tipo: 'vf', p: '$C_5$ (el pentágono) es bipartito.', c: false, e: 'Es un ciclo de longitud impar: al pintarlo con dos colores, dos vecinos quedan iguales.' },
  { tipo: 'vf', p: 'Existe un grafo 3-regular con 7 vértices.', c: false, e: '$|A| = \\frac{7 \\cdot 3}{2}$ no es entero.' },
  { tipo: 'opcion', p: '¿Cuál de estos es 4-regular?', o: ['$K_5$', '$K_4$', '$K_{2,4}$', '$C_4$'], c: 0, e: 'En $K_5$ cada vértice está unido a los otros 4.' },
  { tipo: 'opcion', p: 'En un grafo conexo, un vértice es istmo si…', o: ['al suprimirlo el grafo deja de ser conexo', 'tiene grado 1', 'tiene un lazo', 'es adyacente a todos'], c: 0, e: 'Definición de istmo: $\\widetilde{G}_v$ no es conexo.' },
  { tipo: 'vf', p: 'La arista que une una hoja (vértice de grado 1) con el resto es siempre un puente.', c: true, e: 'Sin esa arista, la hoja queda aislada.' },
  { tipo: 'num', p: 'TP 6, ejercicio 10 c: un bipartito completo tiene 9 vértices de grado 4. ¿Cuántos vértices tiene en total?', r: 13, e: 'Es $K_{9,4}$: 9 de grado 4 y 4 de grado 9.' },
];
