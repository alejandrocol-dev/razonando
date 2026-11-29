// Unidad 4 · Lección 5: relaciones de equivalencia.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, teo, resuelto, nota } from '../redaccion.js';
import { relacionEditor } from '../../widgets/u4.js';
import { conjunto } from '../../widgets/practica.js';

const EJEMPLOS = [
  ['Pág. 27', ['1', '2', '3', '4'], '1100/1100/0011/0011'], ['Pág. 31', ['a', 'b', 'c'], '100/011/011'], ['TP 4 · 9 a', ['1', '2', '3', '4'], '1001/0110/0110/1001'], ['TP 4 · 9 b (igualdad)', ['1', '2', '3', '4', '5'], '10000/01000/00100/00010/00001'],
  ['Mismo resto al dividir por 3', ['1', '2', '3', '4', '5', '6'], '100100/010010/001001/100100/010010/001001'], ['No es de equivalencia', ['1', '2', '3'], '110/111/011'],
];

export function contenido() {
  return [
    seccion('que', 'Relaciones que clasifican', X`
      «Tener la misma edad», «cursar en la misma comisión», «dejar el mismo resto al dividir por 3»: son relaciones
      que agrupan a los elementos según algo que tienen en común. Todas cumplen las mismas tres propiedades.

      ${def('Relación de equivalencia', X`
        Una relación $R$ en $A$ es de **equivalencia** si es:

        - **Reflexiva:** $\ \forall x \in A,\ (x, x) \in R$
        - **Simétrica:** $\ \forall x, y \in A,\ (x, y) \in R \Rightarrow (y, x) \in R$
        - **Transitiva:** $\ \forall x, y, z \in A,\ (x, y) \in R \land (y, z) \in R \Rightarrow (x, z) \in R$
      `)}

      ${fig('¿Es de equivalencia?', relacionEditor({ elementos: ['1', '2', '3', '4'], matriz: '1100/1100/0011/0011', lista: EJEMPLOS, ver: ['propiedades', 'tipo'] }),
        'Cuando lo es, cada clase se pinta de un color. Rompé una propiedad cambiando un casillero y mirá qué pasa con las clases.')}

      ${ej('Con la matriz es más rápido', P`Para $R = \{(1,1), (1,2), (2,1), (2,2), (3,4), (4,3), (3,3), (4,4)\}$ revisar la transitividad par
        por par lleva doce comprobaciones. Con la matriz: la diagonal es toda $1$ (reflexiva), la matriz es simétrica (simétrica) y
        $M_R \odot M_R = M_R$, así que $M_R \geq M_{R^2}$ (transitiva).`)}
    `),

    seccion('clases', 'Clases de equivalencia y conjunto cociente', X`
      ${def('Clase de equivalencia', P`Si $R$ es de equivalencia en $A$ y $a \in A$, la **clase** de $a$ es el conjunto de todos los elementos
        relacionados con $a$: $\ [a] = \{\,y \in A \;/\; (a, y) \in R\,\}$. Es su conjunto relativo, y nunca es vacía porque $a \in [a]$.`)}

      ${teo('', P`Si $R$ es de equivalencia: $\ (a, b) \in R \iff [a] = [b]$. Dos elementos están relacionados exactamente cuando tienen la misma clase.`)}

      ${def('Conjunto cociente', P`El **conjunto cociente** $A/R$ es el conjunto de todas las clases de equivalencia **distintas**.`)}

      ${resuelto('Hallar el cociente', P`En $A = \{a, b, c, d\}$, $R = \{(a,a), (a,b), (b,a), (b,b), (c,c), (c,d), (d,c), (d,d)\}$. Hallá las clases y $A/R$.`,
        T`Se arma la clase de cada elemento mirando con quiénes está relacionado: $[a] = \{a, b\}$.`,
        T`$[b] = \{a, b\}$: la misma. Era de esperar, porque $a\,R\,b$.`,
        T`$[c] = \{c, d\}$ y $[d] = \{c, d\}$.`,
        T`Hay solo dos clases distintas: $\ A/R = \{[a], [c]\} = \{\{a, b\}, \{c, d\}\}$.`)}

      ${clave(P`En la matriz, la clase de un elemento se lee en su fila. Dos elementos de la misma clase tienen filas idénticas.`)}
    `),

    seccion('particion', 'Equivalencias y particiones son lo mismo', X`
      Las clases del ejemplo no se pisan y entre todas cubren $A$: forman una partición. No es casualidad.

      ${teo('De la relación a la partición', P`Toda relación de equivalencia en $A \neq \varnothing$ determina una partición de $A$: sus clases de equivalencia.`)}

      ${teo('De la partición a la relación', P`Toda partición de $A$ genera una única relación de equivalencia: $x\,R\,y$ si y solo si $x$ e
        $y$ están **en el mismo bloque**.`)}

      ${resuelto('De una partición a su relación', P`Sea $A = \{1, 2, 3, 4\}$ y la partición $\{\{1, 2, 3\}, \{4\}\}$. Escribí la relación de equivalencia que genera.`,
        T`Dentro de cada bloque, todos se relacionan con todos (incluido cada uno consigo mismo).`,
        T`Bloque $\{1, 2, 3\}$: los $3 \cdot 3 = 9$ pares $(1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3)$.`,
        T`Bloque $\{4\}$: solo $(4, 4)$.`,
        T`$R$ tiene $9 + 1 = 10$ pares. En general, un bloque de $k$ elementos aporta $k^2$ pares.`)}

      ${ojo('Los casos extremos', P`$R = A \times A$ (todos con todos) es de equivalencia y tiene una sola clase. La **igualdad** (solo los
        lazos) también, y cada elemento es su propia clase. En cambio la relación vacía no lo es: no es reflexiva.`)}

      ${nota('El apunte de la cátedra (pág. 27) lista a R = ∅ como caso particular de equivalencia; para un conjunto no vacío no lo es, porque le faltan los pares (x, x). Ver ', T`[Notas](#/notas).`)}
    `),
  ];
}

export const practica = [
  { tipo: 'multi', p: 'Marcá las **tres** propiedades que definen a una relación de equivalencia.', o: ['Reflexiva', 'Simétrica', 'Antisimétrica', 'Transitiva'], c: [0, 1, 3], e: 'Con antisimétrica en lugar de simétrica se obtiene una relación de orden.' },
  { tipo: 'texto', p: 'En $A = \\{1, 2, 3, 4, 5, 6\\}$, $x\\,R\\,y$ si $x$ e $y$ dejan el mismo resto al dividirlos por 3. Escribí la clase $[1]$.', ayuda: '{…}', r: conjunto(1, 4), e: '$1$ y $4$ dejan resto $1$: $[1] = \\{1, 4\\}$.' },
  { tipo: 'num', p: 'Con esa misma relación, ¿cuántos elementos tiene el conjunto cociente $A/R$?', r: 3, e: 'Hay tres clases: $\\{1, 4\\}$, $\\{2, 5\\}$ y $\\{3, 6\\}$.' },
  { tipo: 'opcion', p: 'La matriz con filas $1\\,0\\,0\\,1$ / $0\\,1\\,1\\,0$ / $0\\,1\\,1\\,0$ / $1\\,0\\,0\\,1$ representa una relación de equivalencia en $\\{1, 2, 3, 4\\}$. Su conjunto cociente es…',
    o: ['$\\{\\{1, 2\\}, \\{3, 4\\}\\}$', '$\\{\\{1, 4\\}, \\{2, 3\\}\\}$', '$\\{\\{1\\}, \\{2, 3\\}, \\{4\\}\\}$', '$\\{\\{1, 2, 3, 4\\}\\}$'], c: 1, e: 'Las filas 1 y 4 son iguales, y las filas 2 y 3 también: esas son las clases.' },
  { tipo: 'num', p: 'La partición $\\{\\{1, 2, 3\\}, \\{4, 5\\}\\}$ de $A = \\{1, 2, 3, 4, 5\\}$ genera una relación de equivalencia. ¿Cuántos pares tiene?', r: 13, pista: 'Cada bloque de $k$ elementos aporta $k^2$ pares.', e: '$3^2 + 2^2 = 9 + 4 = 13$.' },
  { tipo: 'vf', p: 'Si $R$ es de equivalencia y $(a, b) \\in R$, entonces $[a] = [b]$.', c: true, e: 'Dos elementos relacionados tienen exactamente la misma clase.' },
  { tipo: 'vf', p: 'En $A = \\{1, 2, 3\\}$, $R = \\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\\}$ es de equivalencia.', c: false, e: 'Es reflexiva y simétrica, pero no transitiva: están $(1, 2)$ y $(2, 3)$ y falta $(1, 3)$.' },
  { tipo: 'opcion', p: 'Si $R$ es la igualdad en $A = \\{a, b, c\\}$, ¿cuál es $A/R$?', o: ['$\\{\\{a, b, c\\}\\}$', '$\\{\\{a\\}, \\{b\\}, \\{c\\}\\}$', '$\\varnothing$', '$\\{a, b, c\\}$'], c: 1, e: 'Cada elemento solo se relaciona consigo mismo: cada clase es unitaria.' },
  { tipo: 'vf', p: 'Dos clases de equivalencia distintas pueden tener un elemento en común.', c: false, e: 'Las clases forman una partición: o son la misma, o son disjuntas.' },
];
