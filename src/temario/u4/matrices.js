// Unidad 4 · Lección 2: matrices booleanas y digrafos.

import { X, P, TABLA, seccion, def, ej, ojo, clave, fig, teo } from '../redaccion.js';
import { matricesBool, relacionEditor } from '../../widgets/u4.js';
import { producto } from '../../relaciones/relaciones.js';

export function contenido() {
  return [
    seccion('booleanas', 'Matrices de ceros y unos', X`
      ${def('Matriz booleana', P`Es una matriz cuyas entradas son solamente $0$ o $1$. Con ellas se hacen tres operaciones, todas
        con los conectivos de la unidad 1 en lugar de la suma y el producto.`)}

      ${TABLA`
        Operación | Se escribe | Cada casillero del resultado | Tamaños
        Disyunción (suma lógica) | $A \lor B$ | $c_{ij} = a_{ij} \lor b_{ij}$: es $1$ si alguna de las dos tiene $1$ ahí | iguales
        Conjunción (producto lógico) | $A \land B$ | $c_{ij} = a_{ij} \land b_{ij}$: es $1$ si las dos tienen $1$ ahí | iguales
        Producto booleano | $A \odot B$ | $c_{ij} = (a_{i1} \land b_{1j}) \lor \dots \lor (a_{ir} \land b_{rj})$ | columnas de $A$ = filas de $B$
      `}

      ${fig('Casillero por casillero', matricesBool({ A: '110/010/011', B: '101/100/011', op: 'o' }), 'Cambiá la operación y tocá un casillero del resultado.')}

      El producto booleano se arma como el producto usual de matrices (fila por columna), cambiando «por» por $\land$
      y «más» por $\lor$. El resultado es $1$ si en alguna posición coinciden un $1$ de la fila con un $1$ de la columna.

      ${fig('Fila por columna', matricesBool({ A: '10/01/10', B: '110/011' }), 'Acá A es de 3 × 2 y B de 2 × 3: el producto es de 3 × 3.')}

      ${def('Dominación', P`$A$ **domina** a $B$ (se escribe $A \geq B$) si $a_{ij} \geq b_{ij}$ en todos los casilleros: donde $B$ tiene
        un $1$, $A$ también lo tiene. Solo se comparan matrices del mismo tamaño.`)}

      ${ojo('No es la suma de siempre', P`En las matrices booleanas $1 \lor 1 = 1$, no $2$. Por eso el resultado sigue siendo de ceros y unos.`)}
    `),

    seccion('adyacencia', 'La matriz de una relación', X`
      Desde acá, todas las relaciones son de un conjunto en sí mismo: $R \subseteq A \times A$.

      ${def('Matriz de adyacencia', P`Si $A = \{a_1, a_2, \dots, a_n\}$, la matriz de $R$ es la matriz booleana $M_R$ de $n \times n$ con
        $\ m_{ij} = 1$ si $(a_i, a_j) \in R\ $ y $\ m_{ij} = 0$ si no. Conviene rotular filas y columnas con los elementos, en el mismo orden.`)}

      ${ej('De la condición a la matriz', P`En $A = \{1, 2, 4\}$ con $x\,R\,y \iff y \geq x$: $\ R = \{(1,1), (1,2), (1,4), (2,2), (2,4), (4,4)\}$, y la
        matriz tiene filas $1\ 1\ 1$ / $0\ 1\ 1$ / $0\ 0\ 1$.`)}

      ${TABLA`
        Para saber… | se mira…
        el dominio de $R$ | qué **filas** tienen al menos un $1$
        la imagen de $R$ | qué **columnas** tienen al menos un $1$
        el conjunto relativo $R(a_i)$ | los $1$ de la fila $i$
      `}

      ${teo('', P`Toda relación en un conjunto finito tiene su matriz booleana y, al revés, toda matriz booleana cuadrada representa una relación.`)}
    `),

    seccion('digrafo', 'El digrafo de una relación', X`
      ${def('Digrafo', P`Un **digrafo** (grafo dirigido) es un par $D = (A, R)$: los elementos de $A$ son los **vértices** (o nodos) y
        cada par $(x, y) \in R$ es un **arco** que se dibuja como una flecha de $x$ a $y$. Un par $(x, x)$ es un **lazo** (o bucle).`)}

      ${fig('Matriz, digrafo y pares: tres caras de lo mismo', relacionEditor({ elementos: ['1', '2', '3', '4'], matriz: '0110/1010/0001/0010', ver: ['pares'] }),
        'Tocá un casillero de la matriz: aparece o desaparece una flecha. Los vértices se pueden arrastrar.')}

      ${clave(P`Conocer la matriz, el digrafo o la lista de pares es conocer la relación: se pasa de una representación a otra sin
        perder nada. El dominio son los vértices de los que **sale** alguna flecha; la imagen, aquellos a los que **llega** alguna.`)}
    `),
  ];
}

const mat = (M) => `\\begin{pmatrix} ${M.map((f) => f.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;

export const practica = [
  { tipo: 'opcion', p: 'En matrices booleanas, ¿cuánto vale $1 \\lor 1$?', o: ['$0$', '$1$', '$2$', 'No está definido'], c: 1, e: 'Es una disyunción: verdadero o verdadero es verdadero.' },
  { tipo: 'opcion', p: 'Si $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ y $B = \\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$, ¿cuál es $A \\land B$?',
    o: ['$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$', '$\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$', '$\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$', '$\\begin{pmatrix} 0 & 1 \\\\ 0 & 1 \\end{pmatrix}$'], c: 1, e: 'Solo queda $1$ donde las dos tienen $1$: arriba a la izquierda.' },
  { tipo: 'gen', generar: (az) => {
    const A = [[az.entero(0, 1), az.entero(0, 1)], [az.entero(0, 1), az.entero(0, 1)]]; const B = [[az.entero(0, 1), az.entero(0, 1)], [az.entero(0, 1), az.entero(0, 1)]];
    const i = az.entero(0, 1); const j = az.entero(0, 1); const C = producto(A, B);
    return { tipo: 'opcion', p: `Sean $A = ${mat(A)}$ y $B = ${mat(B)}$. En $A \\odot B$, ¿cuánto vale el casillero de la fila ${i + 1}, columna ${j + 1}?`, o: ['$0$', '$1$'], c: C[i][j],
      e: `$(${A[i][0]} \\land ${B[0][j]}) \\lor (${A[i][1]} \\land ${B[1][j]}) = ${C[i][j]}$.` };
  } },
  { tipo: 'vf', p: 'Si $A$ domina a $B$, entonces en todo casillero donde $B$ tiene un $1$, $A$ también tiene un $1$.', c: true, e: 'Es la definición: $a_{ij} \\geq b_{ij}$ para todo $i, j$.' },
  { tipo: 'opcion', p: 'En $A = \\{1, 2, 3\\}$, la relación $R = \\{(1, 2), (2, 2), (3, 1)\\}$ tiene matriz con filas…', o: ['$0\\,1\\,0$ / $0\\,1\\,0$ / $1\\,0\\,0$', '$0\\,0\\,1$ / $1\\,1\\,0$ / $0\\,0\\,0$', '$1\\,1\\,0$ / $0\\,1\\,0$ / $0\\,0\\,1$', '$0\\,1\\,0$ / $1\\,0\\,0$ / $0\\,1\\,0$'], c: 0,
    e: 'Fila 1: un $1$ en la columna 2. Fila 2: un $1$ en la columna 2. Fila 3: un $1$ en la columna 1.' },
  { tipo: 'opcion', p: 'La matriz de $R$ tiene la tercera **fila** toda en $0$. Eso quiere decir que…', o: ['el tercer elemento no está en la imagen', 'el tercer elemento no está en el dominio', 'la relación es vacía', 'el tercer elemento tiene un lazo'], c: 1, e: 'De ese elemento no sale ninguna flecha: no se relaciona con nadie.' },
  { tipo: 'opcion', p: 'En un digrafo, un lazo en el vértice $x$ representa el par…', o: ['$(x, y)$', '$(x, x)$', '$(y, x)$', 'ningún par'], c: 1, e: 'Una flecha que sale de $x$ y vuelve a $x$. En la matriz es un $1$ en la diagonal.' },
  { tipo: 'num', p: 'Una relación en un conjunto de 4 elementos tiene un digrafo con 6 flechas. ¿Cuántos unos tiene su matriz?', r: 6, e: 'Cada flecha es un par, y cada par es un $1$ en la matriz.' },
  { tipo: 'vf', p: 'El producto booleano $A \\odot B$ se puede hacer con $A$ de $3 \\times 2$ y $B$ de $3 \\times 2$.', c: false, e: 'Hace falta que las columnas de $A$ (2) coincidan con las filas de $B$ (3).' },
];
