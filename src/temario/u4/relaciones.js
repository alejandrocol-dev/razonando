// Unidad 4 · Lección 1: relaciones y funciones.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto } from '../redaccion.js';
import { relacionAB } from '../../widgets/u4.js';
import { conjunto } from '../../widgets/practica.js';

const FUNCIONES = [['R₁', [[1, 0], [2, 0]]], ['R₂', [[1, 0], [1, 1], [0, 1], [2, 2]]], ['R₃', [[0, 0], [1, 0], [2, 0]]], ['R₄', [[0, 0], [1, 1], [2, 2]]]];

export function contenido() {
  return [
    seccion('pares', 'Una relación es un conjunto de pares', X`
      «Es menor que», «es amigo de», «cursa»: una relación dice qué elementos de un conjunto están vinculados con
      cuáles de otro. Para la matemática, eso es simplemente la lista de los pares vinculados.

      ${def('Relación binaria', P`Una **relación** $R$ de $A$ en $B$ es cualquier subconjunto del producto cartesiano:
        $R \subseteq A \times B$. Si $(x, y) \in R$ se dice que $x$ **está relacionado con** $y$, y también se escribe $x\,R\,y$.
        Cuando $A = B$ se habla de una relación **definida en** $A$.`)}

      ${ej('Dos relaciones', X`
        - En $\Z$, $R = \{\,(a, b) \;/\; a > b\,\}$: $(8, -2) \in R$ pero $(-2, 8) \notin R$. El orden del par importa.
        - En $A = \{a, b, c\}$, $R = \{(a, a), (a, b), (a, c), (c, c)\}$: se cumple $a\,R\,a$, $a\,R\,b$, $a\,R\,c$ y $c\,R\,c$, y nada más.
      `)}

      Como es un conjunto, una relación se puede dar **por extensión** (la lista de pares) o **por comprensión**
      (la condición que cumplen).
    `),

    seccion('dominio', 'Dominio, imagen y conjunto relativo', X`
      ${def('Tres conjuntos que salen de una relación', X`
        Para $R$ de $A$ en $B$:

        - **Dominio:** los elementos de $A$ que se relacionan con alguien. $\ \text{Dom}\,R = \{\,x \in A \;/\; (x, y) \in R\,\}$
        - **Imagen:** los elementos de $B$ a los que llega alguien. $\ \text{Im}\,R = \{\,y \in B \;/\; (x, y) \in R\,\}$
        - **Conjunto relativo de $a$:** todos los que están relacionados con $a$. $\ R(a) = \{\,y \in B \;/\; (a, y) \in R\,\}$
      `)}

      El ejemplo de la cátedra: $A = \{2, 4, 6\}$, $B = \{1, 6, 8, 9\}$ y $x\,R\,y \iff x < y$.

      ${fig('Flechas de A a B', relacionAB({ A: ['2', '4', '6'], B: ['1', '6', '8', '9'], pares: [[0, 1], [0, 2], [0, 3], [1, 1], [1, 2], [1, 3], [2, 2], [2, 3]] }),
        'Cada flecha es un par. Tocá un casillero de la tabla para agregar o sacar pares y ver cómo cambian el dominio, la imagen y los relativos.')}
    `),

    seccion('funcion', 'Cuándo una relación es función', X`
      Una función es una relación especial: a cada entrada le corresponde **una** salida, ni más ni menos.

      ${def('Función', X`
        Una relación $f$ de $A$ en $B$ es una **función** si cumple dos condiciones:

        1. **Existencia:** todo elemento de $A$ tiene imagen. Es decir, $\text{Dom}\,f = A$.
        2. **Unicidad:** ningún elemento de $A$ tiene dos imágenes distintas. Si $f(x) = y$ y $f(x) = z$, entonces $y = z$.
      `)}

      Con $A = \{1, 3, 5\}$ y $B = \{a, b, c, d\}$, probá las cuatro relaciones del apunte:

      ${fig('¿Es función?', relacionAB({ A: ['1', '3', '5'], B: ['a', 'b', 'c', 'd'], pares: FUNCIONES[0][1], lista: FUNCIONES }),
        'En el dibujo: de cada punto de A tiene que salir exactamente una flecha. En rojo, el elemento que lo impide.')}

      ${ojo('Mirá las salidas, no las llegadas', P`Que dos flechas lleguen al mismo elemento de $B$ no rompe nada: $R_3$ manda todo a $a$ y
        es función. Tampoco hace falta que se use todo $B$. Lo que no puede pasar es que de un elemento de $A$ salgan dos flechas, o ninguna.`)}
    `),

    seccion('extension', 'De la condición a los pares', X`
      ${resuelto('Del TP 4, ejercicio 1', P`Sean $A = \{1, 2, 3\}$ y $B = \{-2, -1, 0, 1, 2, 3, 4, 5\}$. Escribí por extensión
        $R_3 = \{\,(x, y) \;/\; y - x = 1\,\}$ y $R_4 = \{\,(x, y) \;/\; x^2 = y\,\}$, y decí si son funciones.`,
        T`Se recorre $A$ y, para cada $x$, se buscan los $y$ de $B$ que cumplen la condición.`,
        T`$R_3$: $y = x + 1$. Para $x = 1, 2, 3$ da $y = 2, 3, 4$, todos en $B$. $\ R_3 = \{(1, 2), (2, 3), (3, 4)\}$.`,
        T`$R_3$ es función: $\text{Dom}\,R_3 = A$ y cada $x$ tiene una sola imagen. $\ \text{Im}\,R_3 = \{2, 3, 4\}$.`,
        T`$R_4$: $y = x^2$. Para $x = 1$ da $1$; para $x = 2$ da $4$; para $x = 3$ daría $9$, que no está en $B$. $\ R_4 = \{(1, 1), (2, 4)\}$.`,
        T`$R_4$ **no** es función: el $3$ se queda sin imagen ($\text{Dom}\,R_4 = \{1, 2\} \neq A$). Falla la existencia.`)}

      ${clave(P`Para decir que una relación no es función alcanza con señalar un elemento de $A$ sin imagen, o uno con dos.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'texto', p: 'Sean $A = \\{1, 2, 3\\}$ y $B = \\{1, 2, 3, 4\\}$, y $R = \\{\\,(x, y) \\;/\\; y = 2x\\,\\}$. Escribí la **imagen** de $R$.', ayuda: '{…}', r: conjunto(2, 4), pista: 'Primero listá los pares: para cada $x$, ¿$2x$ está en $B$?', e: '$R = \\{(1, 2), (2, 4)\\}$ (el $6$ no está en $B$), así que $\\text{Im}\\,R = \\{2, 4\\}$.' },
  { tipo: 'texto', p: 'Con la misma relación, escribí el **dominio**.', ayuda: '{…}', r: conjunto(1, 2), e: '$\\text{Dom}\\,R = \\{1, 2\\}$: el $3$ no se relaciona con nadie.' },
  { tipo: 'vf', p: 'Esa relación $R = \\{(1, 2), (2, 4)\\}$ de $A = \\{1, 2, 3\\}$ en $B$ es una función.', c: false, e: 'El $3$ no tiene imagen: falla la condición de existencia.' },
  { tipo: 'opcion', p: 'Con $A = \\{1, 3, 5\\}$ y $B = \\{a, b, c, d\\}$, $R = \\{(3, a), (3, b), (1, b), (5, c)\\}$ no es función porque…', o: ['$d$ no es imagen de nadie', '$b$ es imagen de dos elementos', 'el $3$ tiene dos imágenes', 'el dominio no es todo $A$'], c: 2, e: 'Falla la unicidad: $(3, a)$ y $(3, b)$.' },
  { tipo: 'texto', p: 'En $A = \\{2, 4, 6\\}$ y $B = \\{1, 6, 8, 9\\}$ con $x\\,R\\,y \\iff x < y$, escribí el conjunto relativo $R(6)$.', ayuda: '{…}', r: conjunto(8, 9), e: 'Los elementos de $B$ mayores que $6$: $\\{8, 9\\}$.' },
  { tipo: 'num', p: 'Sea $A = \\{1, 2, 3, 4, 5\\}$ y $R = \\{\\,(x, y) \\in A \\times A \\;/\\; x = y + 1\\,\\}$. ¿Cuántos pares tiene $R$?', r: 4, e: '$(2, 1), (3, 2), (4, 3), (5, 4)$.' },
  { tipo: 'opcion', p: '¿Cómo se escribe por comprensión $R = \\{(1, 1), (2, 2), (3, 3), (4, 4), (5, 5)\\}$ en $A = \\{1, \\dots, 5\\}$?', o: ['$\\{(x, y) \\;/\\; x < y\\}$', '$\\{(x, y) \\;/\\; x = y\\}$', '$\\{(x, y) \\;/\\; x + y = 5\\}$', '$\\{(x, y) \\;/\\; x \\le y\\}$'], c: 1, e: 'Es la relación de igualdad (o identidad): cada elemento con sí mismo.' },
  { tipo: 'vf', p: 'Una relación puede ser función aunque dos elementos de $A$ tengan la misma imagen.', c: true, e: 'Lo prohibido es que **un** elemento tenga dos imágenes, no que dos elementos compartan una.' },
  { tipo: 'gen', generar: (az) => {
    const k = az.entero(1, 3);
    const A = [1, 2, 3, 4, 5, 6]; const pares = A.filter((x) => x + k <= 6);
    return { tipo: 'num', p: `En $A = \\{1, 2, 3, 4, 5, 6\\}$ se define $R = \\{\\,(x, y) \\;/\\; y - x = ${k}\\,\\}$. ¿Cuántos pares tiene?`, r: pares.length, e: `Para $x = ${pares.join(', ')}$ el valor $x + ${k}$ sigue en $A$: ${pares.length} pares.` };
  } },
];
