// Unidad 4 · Lección 3: composición y trayectorias.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, teo, resuelto } from '../redaccion.js';
import { composicion, matricesBool } from '../../widgets/u4.js';

export function contenido() {
  return [
    seccion('componer', 'Encadenar dos relaciones', X`
      Si $x$ se relaciona con $z$ por una relación y $z$ con $y$ por otra, $x$ queda vinculado con $y$ «en dos pasos».
      Eso es componer.

      ${def('Composición', X`
        Sean $R_1$ y $R_2$ relaciones en $A$. La **composición** de $R_1$ con $R_2$ es

        $$R_2 \circ R_1 = \{\,(x, y) \;/\; \exists z \in A \text{ tal que } (x, z) \in R_1 \land (z, y) \in R_2\,\}$$
      `)}

      ${ojo('Se lee de derecha a izquierda', P`En $R_2 \circ R_1$ se aplica **primero** $R_1$ y **después** $R_2$, igual que en la
        composición de funciones $g(f(x))$.`)}

      ${fig('Dos pasos', composicion(), 'Es el ejemplo de la cátedra, con A = {1, 2, 3, 4, 5}. Cambiá el orden y compará los resultados.')}

      ${clave(P`La composición **no es conmutativa**: en general $R_2 \circ R_1 \neq R_1 \circ R_2$. En el ejemplo,
        $(1, 5) \in R_2 \circ R_1$ (se va $1 \to 3 \to 5$) pero $(1, 5) \notin R_1 \circ R_2$.`)}
    `),

    seccion('matriz', 'La matriz de una composición', X`
      ${teo('', P`Si $M_{R_1}$ y $M_{R_2}$ son las matrices de $R_1$ y $R_2$, la matriz de la composición es su producto booleano, en el
        orden en que se aplican: $\ M_{R_2 \circ R_1} = M_{R_1} \odot M_{R_2}$.`)}

      Tiene sentido: el casillero $(i, j)$ del producto booleano vale $1$ cuando existe un $k$ con un $1$ en la fila
      $i$ de la primera matriz y en la columna $j$ de la segunda. Ese $k$ es justamente el elemento intermedio $z$.

      ${fig('Un ejemplo chico', matricesBool({ A: '010/001/000', B: '001/100/010' }),
        'A es la matriz de R₁ = {(1,2), (2,3)} y B la de R₂ = {(1,3), (2,1), (3,2)}. El producto es la matriz de R₂ ∘ R₁. Tocá un 1 del resultado para ver el elemento intermedio.')}

      ${ojo('El orden se da vuelta', P`En $R_2 \circ R_1$ la que se aplica primero está a la derecha, pero en el producto su matriz va a la
        izquierda: $M_{R_1} \odot M_{R_2}$. Lo más seguro es pensar «primero $R_1$» y poner primero su matriz.`)}
    `),

    seccion('potencias', 'Una relación consigo misma', X`
      ${def('Potencias de una relación', P`$R^n = R \circ R \circ \dots \circ R$ ($n$ veces). Un par $(x, y)$ está en $R^n$ si se puede ir de $x$
        a $y$ encadenando $n$ pares de $R$. Su matriz es $\ M_{R^n} = M_R \odot M_R \odot \dots \odot M_R$ ($n$ veces).`)}

      ${def('Trayectoria', P`Una **trayectoria** de $x$ a $y$ en el digrafo de $R$ es una sucesión $x, z_1, z_2, \dots, z_{n-1}, y$ en la que cada
        elemento está relacionado con el siguiente. Su **longitud** es $n$, la cantidad de flechas que recorre.`)}

      ${clave(P`$R^n$ es la relación «se puede llegar en exactamente $n$ pasos». $(x, y) \in R^2$ significa que en el digrafo hay
        una trayectoria de longitud 2 de $x$ a $y$. Esto vuelve en la unidad 6, donde las potencias de la matriz **cuentan** los caminos.`)}

      ${resuelto('Las potencias de un ciclo', P`En $A = \{1, 2, 3\}$ sea $R = \{(1, 2), (2, 3), (3, 1)\}$. Hallá $R^2$ y $R^3$.`,
        T`El digrafo es un triángulo: $1 \to 2 \to 3 \to 1$.`,
        T`$R^2$: en dos pasos, de $1$ se llega a $3$; de $2$, a $1$; de $3$, a $2$. $\ R^2 = \{(1, 3), (2, 1), (3, 2)\}$.`,
        T`$R^3$: en tres pasos cada uno vuelve a sí mismo. $\ R^3 = \{(1, 1), (2, 2), (3, 3)\}$, la relación de igualdad.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En $R_2 \\circ R_1$, ¿qué relación se aplica primero?', o: ['$R_1$', '$R_2$', 'Las dos a la vez', 'Da lo mismo'], c: 0, e: 'Como en las funciones: la de la derecha va primero.' },
  { tipo: 'opcion', p: 'Con $R_1 = \\{(1, 2), (2, 3)\\}$ y $R_2 = \\{(2, 4), (3, 1)\\}$, ¿cuál es $R_2 \\circ R_1$?', o: ['$\\{(1, 4), (2, 1)\\}$', '$\\{(2, 2), (3, 2)\\}$', '$\\{(1, 2), (2, 3), (2, 4), (3, 1)\\}$', '$\\varnothing$'], c: 0,
    pista: 'Primero $R_1$: $1 \\to 2$ y $2 \\to 3$. ¿A dónde manda $R_2$ al $2$ y al $3$?', e: '$1 \\to 2 \\to 4$ y $2 \\to 3 \\to 1$.' },
  { tipo: 'opcion', p: 'Con las mismas relaciones, ¿cuál es $R_1 \\circ R_2$?', o: ['$\\{(1, 4), (2, 1)\\}$', '$\\{(3, 2)\\}$', '$\\{(2, 3), (3, 2)\\}$', '$\\varnothing$'], c: 1,
    e: 'Ahora primero $R_2$: $2 \\to 4$ (y $R_1$ no sigue desde el $4$) y $3 \\to 1 \\to 2$.' },
  { tipo: 'opcion', p: 'La matriz de $R_2 \\circ R_1$ se calcula como…', o: ['$M_{R_2} \\odot M_{R_1}$', '$M_{R_1} \\odot M_{R_2}$', '$M_{R_1} \\lor M_{R_2}$', '$M_{R_1} \\land M_{R_2}$'], c: 1, e: 'Primero la matriz de la relación que se aplica primero.' },
  { tipo: 'vf', p: 'Para cualquier par de relaciones, $R_2 \\circ R_1 = R_1 \\circ R_2$.', c: false, e: 'La composición no es conmutativa.' },
  { tipo: 'opcion', p: '$(x, y) \\in R^3$ significa que en el digrafo de $R$…', o: ['hay tres flechas que salen de $x$', 'hay una trayectoria de longitud 3 de $x$ a $y$', '$x$ e $y$ están a lo sumo a 3 pasos', 'hay tres trayectorias de $x$ a $y$'], c: 1, e: 'Exactamente tres flechas encadenadas.' },
  { tipo: 'opcion', p: 'En $A = \\{1, 2, 3\\}$ con $R = \\{(1, 2), (2, 3)\\}$, ¿cuál es $R^2$?', o: ['$\\{(1, 3)\\}$', '$\\{(1, 2), (2, 3), (1, 3)\\}$', '$\\{(1, 1), (2, 2)\\}$', '$\\varnothing$'], c: 0, e: 'La única trayectoria de longitud 2 es $1 \\to 2 \\to 3$.' },
  { tipo: 'num', p: 'La trayectoria $a, c, b, d, a$ en un digrafo, ¿qué longitud tiene?', r: 4, e: 'Se cuentan las flechas, no los vértices: cuatro.' },
];
