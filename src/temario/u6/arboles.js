// Unidad 6 · Lección 7: árboles dirigidos, árboles con raíz, árboles n-arios y binarios.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { arbolRaiz, binarioCrecer, digrafoVisor } from '../../widgets/u6.js';
import { ARBOL_664 } from './figuras.js';

const R2 = { V: 'a b c d e f', A: 'a>b c>e f>a f>c f>d', pos: { f: [190, 40], a: [90, 140], c: [190, 140], d: [290, 140], b: [90, 240], e: [190, 240] } };

export function contenido() {
  return [
    seccion('dirigido', 'Árboles dirigidos y árboles con raíz', X`
      ${def('Árbol dirigido', P`Un digrafo simple $D$ es un **árbol dirigido** si su grafo asociado es un árbol (conexo y sin ciclos). Igual que en
        los no dirigidos, $|V| = |A| + 1$, y entre dos vértices distintos hay un único camino en el asociado.`)}

      ${def('Árbol con raíz', X`
        Un digrafo simple es un **árbol con raíz** (o enraizado) si existe un vértice $r$, la **raíz**, tal que:

        - $g^-(r) = 0$: a la raíz no le llega ninguna arista;
        - $g^-(v) = 1$ para todo $v \neq r$: a cada uno de los demás le llega exactamente una.

        Se escribe $T = (V, r)$. Desde la raíz hay un único camino a cada vértice.
      `)}

      ${resuelto('Teoría, pág. 51: ¿cuál es un árbol con raíz?', X`
        Sobre $A = \{a, b, c, d, e\}$: $R_1 = \{(a, b), (b, e), (c, d), (d, b), (c, a)\}$. Sobre $A = \{a, \dots, f\}$: $R_2 = \{(a, b), (c, e), (f, a), (f, c), (f, d)\}$.
      `,
        P`$R_1$: a $b$ le llegan dos aristas, desde $a$ y desde $d$. Además, de $c$ a $b$ hay dos caminos: $c, a, b$ y $c, d, b$. **No** es un árbol con raíz.`,
        P`$R_2$: a $f$ no le llega nada y a cada uno de los demás le llega exactamente una. Es un árbol con raíz $r = f$.`,
        X`${digrafoVisor(R2)}`)}

      ${TABLA`
        @compacta
        Propiedad del árbol con raíz | Por qué
        La raíz es única | es el único vértice sin aristas que lleguen
        Hay un único camino de $r$ a cada vértice | se puede subir desde cualquier vértice siguiendo a su único «padre»
        Como relación, es arreflexiva, asimétrica y atransitiva | no hay lazos, ni ida y vuelta, ni atajos
      `}
    `),

    seccion('vocabulario', 'Raíz, niveles, hojas y altura', X`
      ${def('Vocabulario del árbol con raíz', X`
        En $T = (V, r)$:

        - **Hoja** (o terminal): un vértice con $g^+(v) = 0$, sin hijos. Si no es hoja, es **interno**.
        - **Nivel:** la raíz está en el nivel 0; un vértice está en el nivel $t$ si el camino desde la raíz tiene longitud $t$.
        - **Altura:** el mayor nivel.
        - Si hay una arista de $w$ a $v$, $w$ es el **padre** de $v$ y $v$ es **hijo** de $w$. Los hijos de un mismo padre son **hermanos**.
        - $w$ es **antecesor** de $v$ (y $v$ **sucesor** o descendiente de $w$) si hay un camino de $w$ a $v$.
      `)}

      ${fig('Cualquier vértice puede ser la raíz', arbolRaiz(ARBOL_664),
        'El árbol de la fig. 6.64 (TP 6, ejercicio 20 c). Tocá otro vértice: el árbol se cuelga de él, y cambian los niveles, la altura y las hojas.')}

      ${nota('Se dibuja con la raíz arriba y las aristas hacia abajo, un renglón por nivel: así la recomienda el apunte.')}
    `),

    seccion('binarios', 'Árboles n-arios y binarios', X`
      ${def('n-ario, binario, completo y total', X`
        Sea $T = (V, r)$ un árbol con raíz.

        - $T$ es **$n$-ario** si cada vértice tiene a lo sumo $n$ hijos. **Binario** si $n = 2$.
        - $T$ es **$n$-ario completo** (o regular) si cada vértice interno tiene **exactamente** $n$ hijos.
        - Un binario completo es **total** (o pleno) si además todas las hojas están en el mismo nivel.
      `)}

      ${teo('Árboles binarios completos', X`
        Si $T$ es binario completo con $n$ vértices, $i$ internos y $h$ hojas:

        $$h = i + 1 \qquad n = 2i + 1$$

        Si además es total, de altura $a$:

        $$h = 2^{a} \qquad n = 2^{a+1} - 1$$
      `)}

      ${fig('Un árbol binario completo que crece', binarioCrecer(), 'Cada toque convierte una hoja en un vértice interno con dos hijos: suma un interno y una hoja neta.')}

      ${resuelto('TP 6, ejercicio 21', P`Sobre un árbol binario completo.`,
        P`**a)** Internos y hojas: $h = i + 1$.`,
        P`**b)** Si es total y de altura $a$: $h = 2^a$.`,
        P`**c)** ¿Uno con 10 internos y 11 hojas? Sí: $11 = 10 + 1$.`,
        P`**d)** ¿Uno completo y total con 100 hojas? No: 100 no es una potencia de 2 ($2^6 = 64$, $2^7 = 128$).`,
        P`**e)** ¿Uno con todos los vértices de grado de entrada 1? No: la raíz siempre tiene $g^- = 0$.`)}
    `),

    seccion('subarbol', 'Subárboles y árboles posicionales', X`
      ${def('Subárbol', P`Si $v \neq r$ es un vértice de $T$, el **subárbol** $T(v)$ es el árbol de raíz $v$ formado por $v$ y todos sus
        descendientes. Si $v$ es una hoja, $T(v)$ es trivial.`)}

      ${def('Árbol binario posicional', P`Un árbol binario es **posicional** si cada hijo tiene una posición: **izquierdo** o **derecho**. Si $r_i$ y $r_d$ son los
        hijos de la raíz, $T(r_i)$ es el **subárbol izquierdo** y $T(r_d)$, el **derecho**.`)}

      ${ojo('La posición importa', P`En un árbol posicional, un vértice con un único hijo a la izquierda no es lo mismo que con un único hijo a la derecha.
        Esa diferencia cambia los recorridos de la próxima lección.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En un árbol con raíz, ¿cuál es el grado de entrada de la raíz?', o: ['0', '1', '2', 'depende del árbol'], c: 0, e: 'Es la condición que la define: $g^-(r) = 0$.' },
  { tipo: 'vf', p: 'En un árbol con raíz, a cada vértice distinto de la raíz le llega exactamente una arista.', c: true, e: 'Es la segunda condición: $g^-(v) = 1$ para $v \\neq r$.' },
  { tipo: 'num', p: 'En el árbol de la fig. 6.64 con raíz $i$ ($i \\to a, f, g$; $a \\to c$; $f \\to b$; $g \\to h, e$; $h \\to d$), ¿cuál es la altura?', r: 3, e: '$d$ está en el nivel 3: $i, g, h, d$.' },
  { tipo: 'num', p: 'En ese mismo árbol, ¿cuántas hojas hay?', r: 4, e: '$c$, $b$, $e$ y $d$.' },
  { tipo: 'gen', generar: (az) => { const i = az.entero(3, 40); return { tipo: 'num', p: `Un árbol binario completo tiene ${i} vértices internos. ¿Cuántas hojas tiene?`, r: i + 1, e: `$h = i + 1 = ${i + 1}$.` }; } },
  { tipo: 'gen', generar: (az) => { const i = az.entero(3, 40); return { tipo: 'num', p: `Un árbol binario completo tiene ${i} vértices internos. ¿Cuántos vértices tiene en total?`, r: 2 * i + 1, e: `$n = 2i + 1 = ${2 * i + 1}$.` }; } },
  { tipo: 'gen', generar: (az) => { const a = az.entero(2, 7); return { tipo: 'num', p: `Un árbol binario completo y total tiene altura ${a}. ¿Cuántas hojas tiene?`, r: 2 ** a, e: `$h = 2^{${a}} = ${2 ** a}$.` }; } },
  { tipo: 'vf', p: 'Existe un árbol binario completo y total con 100 hojas.', c: false, e: 'Las hojas de un binario completo y total son $2^a$, y 100 no es potencia de 2.' },
  { tipo: 'vf', p: 'Existe un árbol binario completo con 10 vértices internos y 11 hojas.', c: true, e: '$h = i + 1$.' },
  { tipo: 'opcion', p: 'Si $w$ es el padre de $v$, entonces…', o: ['hay una arista de $w$ a $v$', 'hay una arista de $v$ a $w$', '$v$ y $w$ están en el mismo nivel', '$w$ es una hoja'], c: 0, e: 'El padre es el antecesor inmediato: camino de longitud 1 de $w$ a $v$.' },
];
