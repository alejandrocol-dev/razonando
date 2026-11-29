// Unidad 3 · Lección 3: monoide, semigrupo y grupo.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, teo, nota } from '../redaccion.js';
import { tablaOperacion, tablaParaCompletar } from '../../widgets/u3.js';

const TABLAS = [
  ['Tabla 3.16', ['a', 'b', 'c', 'd'], 'a b c d / b a d c / c d a b / d c b a'], ['Act. 3.7 b', ['1', '2', '3'], '3 2 1 / 2 3 1 / 1 1 1'], ['TP 3 · 7 b', ['x', 'y', 'z', 't'], 'x y z t / y x t z / z t y x / t z x y'],
  ['TP 3 · 5 b', ['a', 'b'], 'a b / a a'], ['Suma módulo 3', ['0', '1', '2'], '0 1 2 / 1 2 0 / 2 0 1'], ['Producto módulo 4', ['0', '1', '2', '3'], '0 0 0 0 / 0 1 2 3 / 0 2 0 2 / 0 3 2 1'],
];

export function contenido() {
  return [
    seccion('escalera', 'Una escalera de estructuras', X`
      Según cuántas propiedades cumple la operación, la estructura $(A, \ast)$ recibe un nombre. Cada escalón pide
      todo lo del anterior y algo más.

      ${TABLA`
        Estructura | Qué se le pide a $\ast$ | Ejemplo
        **Monoide** | Que sea cerrada | $(\N, +)$ sí; $(\N, -)$ no
        **Semigrupo** | Cerrada y asociativa | $(\N, +)$
        Semigrupo **con unidad** | Además, que haya neutro | $(\N_0, +)$, con neutro $0$; $(\N, \cdot)$, con neutro $1$
        **Grupo** | Asociativa, con neutro, y cada elemento con su inverso | $(\Z, +)$; $(\R - \{0\}, \cdot)$
        Grupo **abeliano** | Además, conmutativa | Los dos anteriores
      `}

      En cualquier escalón, si la operación es conmutativa se agrega el adjetivo: semigrupo conmutativo, grupo
      conmutativo o **abeliano** (por Niels Henrik Abel).

      ${ej('Por qué cada uno se queda donde se queda', X`
        - $(\N, +)$ es semigrupo conmutativo, pero no tiene neutro: el $0$ no es natural.
        - $(\N_0, +)$ ya tiene neutro, pero no es grupo: el único con inverso es el $0$ (el opuesto de $3$ sería $-3$).
        - $(\Z, +)$ es grupo abeliano: el inverso de $a$ es $-a$.
      `)}

      ${nota('La cátedra adopta la definición de Gentile, en la que al monoide solo se le pide una operación cerrada. Otros libros llaman monoide a lo que acá es un semigrupo con unidad. Más detalle en ', T`[Notas](#/notas).`)}

      ${fig('¿Qué estructura es?', tablaOperacion({ elementos: ['a', 'b', 'c', 'd'], tabla: 'a b c d / b a d c / c d a b / d c b a', editable: true, lista: TABLAS }),
        'A la derecha se encienden los escalones que alcanza. Cambiá una celda y mirá hasta dónde baja.')}
    `),

    seccion('propiedades', 'Lo que vale en todo grupo', X`
      ${teo('Propiedades de los grupos', X`
        Si $(A, \ast)$ es un grupo, entonces:

        - El neutro es **único**, y el inverso de cada elemento también.
        - Vale la **cancelación**: $\ a \ast b = a \ast c \Rightarrow b = c\ $ y $\ b \ast a = c \ast a \Rightarrow b = c$.
        - $(a^{-1})^{-1} = a\ $ y $\ (a \ast b)^{-1} = b^{-1} \ast a^{-1}$ (se da vuelta el orden).
        - Las ecuaciones $a \ast x = b$ y $x \ast a = b$ tienen **solución única**: $x = a^{-1} \ast b$ y $x = b \ast a^{-1}$.
      `)}

      ${clave(P`En la tabla de un grupo, cada elemento aparece **exactamente una vez** en cada fila y en cada columna. Si en
        una fila se repitiera un resultado, $a \ast b = a \ast c$ con $b \neq c$, y eso contradice la cancelación.`)}

      ${ej('Resolver una ecuación', P`Las matrices de $2 \times 2$ con determinante no nulo forman un grupo con el producto. Por eso
        $A \cdot X = B$ se resuelve multiplicando a izquierda por $A^{-1}$: $\ X = A^{-1} \cdot B$, y esa solución es la única.`)}
    `),

    seccion('completar', 'Completar una tabla', X`
      Un ejercicio clásico: te dan una tabla vacía y condiciones, y hay que llenarla para que sea un grupo. Se
      resuelve con tres ideas, en este orden.

      ${resuelto('Actividad 3.9 b', P`Completá la tabla de $\ast$ en $A = \{a, b, c\}$ para que $(A, \ast)$ sea un grupo con neutro $b$ y $a' = c$.`,
        T`**El neutro copia los encabezados.** La fila de $b$ es $a\ b\ c$ y la columna de $b$ también.`,
        T`**Los inversos dan el neutro.** Como $a' = c$: $\ a \ast c = b\ $ y $\ c \ast a = b$.`,
        T`**Nada se repite en una fila ni en una columna.** En la fila de $a$ ya están $a$ (de $a \ast b$) y $b$ (de $a \ast c$): falta $c$, así que $a \ast a = c$.`,
        T`En la fila de $c$ ya están $b$ y $c$: $c \ast c = a$.`,
        T`La tabla queda con filas $c\ a\ b$ / $a\ b\ c$ / $b\ c\ a$. Es simétrica, así que además el grupo es abeliano.`)}
    `),

    seccion('subgrupo', 'Subgrupos', X`
      ${def('Subgrupo', P`Sea $(A, \ast)$ un grupo y $B \subseteq A$ no vacío. $(B, \ast)$ es **subgrupo** de $(A, \ast)$ si es un grupo por
        sí mismo con la misma operación.`)}

      No hace falta revisar todo de nuevo: la asociatividad se hereda. Alcanza con dos condiciones.

      ${teo('Cómo se comprueba', X`
        $B$ es subgrupo de $A$ si y solo si:

        1. $a \ast b \in B\ $ para todo $a, b \in B$ (es cerrado para la operación).
        2. $a^{-1} \in B\ $ para todo $a \in B$ (es cerrado para los inversos).
      `)}

      ${TABLA`
        Subconjunto | ¿Subgrupo? | Por qué
        $(\Z, +)$ dentro de $(\Q, +)$ | Sí | Sumar enteros da enteros, y el opuesto de un entero es entero
        $\{a, b\}$ en el grupo de la tabla 3.16 | Sí | Sus cuatro resultados son $a$ o $b$, y cada uno es su propio inverso
        $\{a, b, c\}$ en ese mismo grupo | No | $b \ast c = d \notin \{a, b, c\}$
        Las matrices $\begin{pmatrix} a & 0 \\ 0 & 0 \end{pmatrix}$ con la suma | Sí | La suma de dos tiene la misma forma, y la opuesta también
        Las matrices $\begin{pmatrix} a & 0 \\ 0 & 1 \end{pmatrix}$ con la suma | No | Al sumar dos, abajo a la derecha queda un $2$; además no contiene a la matriz nula
      `}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: '$(\\N, +)$ es…', o: ['un grupo abeliano', 'un semigrupo conmutativo, sin neutro', 'un semigrupo con unidad', 'no es ni monoide'], c: 1, e: 'La suma es cerrada, asociativa y conmutativa en $\\N$, pero el $0$ no es natural.' },
  { tipo: 'opcion', p: '$(\\N_0, +)$ no es grupo porque…', o: ['la suma no es asociativa', 'no tiene neutro', 'no todos los elementos tienen inverso', 'la suma no es cerrada'], c: 2, e: 'Tiene neutro (el $0$), pero el opuesto de $3$ sería $-3 \\notin \\N_0$.' },
  { tipo: 'opcion', p: '$(\\Z, \\cdot)$, los enteros con el producto, es…', o: ['un grupo abeliano', 'un semigrupo conmutativo con unidad', 'un semigrupo sin neutro', 'un monoide que no es semigrupo'], c: 1,
    e: 'El producto es asociativo, conmutativo y tiene neutro (el $1$), pero solo $1$ y $-1$ tienen inverso entero.' },
  { tipo: 'vf', p: 'En la tabla de un grupo puede aparecer dos veces el mismo elemento en una fila.', c: false, e: 'Por la propiedad cancelativa, cada elemento aparece exactamente una vez por fila y por columna.' },
  { tipo: 'tarea', p: 'Completá la tabla para que $A = \\{1, 2, 3, 4\\}$ sea un grupo con neutro $3$ y $2\' = 4$ (TP 3, ejercicio 8). La fila y la columna del neutro ya están puestas. Tocá cada casilla hasta dejar el valor.',
    montar: ({ resolver }) => tablaParaCompletar({ elementos: ['1', '2', '3', '4'], tabla: '· · 1 · / · · 2 · / 1 2 3 4 / · · 4 ·', condicion: (a) => a.neutro === '3' && a.inversos['2'] === '4', resolver }),
    pista: 'Poné primero $2 \\ast 4 = 4 \\ast 2 = 3$. El inverso de $1$ solo puede ser $1$. Después, que nada se repita.', e: 'Filas: $3\\ 4\\ 1\\ 2$ / $4\\ 1\\ 2\\ 3$ / $1\\ 2\\ 3\\ 4$ / $2\\ 3\\ 4\\ 1$.' },
  { tipo: 'opcion', p: 'En un grupo, la solución de $a \\ast x = b$ es…', o: ['$x = b \\ast a^{-1}$', '$x = a^{-1} \\ast b$', '$x = a \\ast b^{-1}$', 'puede no existir'], c: 1, e: 'Se opera a izquierda con $a^{-1}$ en los dos miembros. El lado importa si el grupo no es abeliano.' },
  { tipo: 'opcion', p: 'En un grupo, $(a \\ast b)^{-1}$ es igual a…', o: ['$a^{-1} \\ast b^{-1}$', '$b^{-1} \\ast a^{-1}$', '$a \\ast b$', '$(b \\ast a)^{-1}$'], c: 1, e: 'Se invierte cada uno y se da vuelta el orden, como al sacarse los zapatos y las medias.' },
  { tipo: 'vf', p: 'En el grupo $A = \\{a, b, c, d\\}$ con filas $a\\ b\\ c\\ d$ / $b\\ a\\ d\\ c$ / $c\\ d\\ a\\ b$ / $d\\ c\\ b\\ a$, el subconjunto $\\{a, c\\}$ es un subgrupo.', c: true,
    e: '$a \\ast a = a$, $a \\ast c = c$, $c \\ast a = c$ y $c \\ast c = a$: todos los resultados están en $\\{a, c\\}$, y cada uno es su propio inverso.' },
  { tipo: 'opcion', p: 'Los enteros pares con la suma, ¿son subgrupo de $(\\Z, +)$?', o: ['Sí: par más par es par, y el opuesto de un par es par', 'No: no contienen al 1', 'No: la suma no es cerrada', 'Sí, pero solo los positivos'], c: 0, e: 'Se cumplen las dos condiciones. (El neutro de la suma es el $0$, que es par.)' },
];
