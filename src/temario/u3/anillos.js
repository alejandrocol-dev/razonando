// Unidad 3 · Lección 4: anillo y cuerpo.

import { X, P, TABLA, seccion, def, ej, ojo, clave, fig } from '../redaccion.js';
import { dosOperaciones } from '../../widgets/u3.js';

const EJEMPLOS = [
  ['ℤ₂ (TP 3 · 14)', ['0', '1'], '0 1 / 1 0', '0 0 / 0 1'], ['ℤ₃ (TP 3 · 15)', ['0', '1', '2'], '0 1 2 / 1 2 0 / 2 0 1', '0 0 0 / 0 1 2 / 0 2 1'],
  ['ℤ₄', ['0', '1', '2', '3'], '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2', '0 0 0 0 / 0 1 2 3 / 0 2 0 2 / 0 3 2 1'],
  ['TP 3 · 13', ['0', '1', '2', '3'], '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2', '0 0 0 0 / 0 2 0 2 / 0 0 0 0 / 0 2 0 2'],
  ['TP 3 · 12', ['a', 'b', 'c'], 'c a b / a b c / b c a', 'a b c / c a b / b c a'],
  ['P(X) con ⊕ y ∩', ['∅', 'a', 'b', 'X'], '∅ a b X / a ∅ X b / b X ∅ a / X b a ∅', '∅ ∅ ∅ ∅ / ∅ a ∅ a / ∅ ∅ b b / ∅ a b X'],
];

export function contenido() {
  return [
    seccion('anillo', 'Dos operaciones a la vez', X`
      En $\Z$ no hay una operación sino dos, la suma y el producto, y están relacionadas por la distributiva. Un
      **anillo** es cualquier estructura que se comporte así.

      ${def('Anillo', X`
        $(A, +, \cdot)$ es un anillo si:

        1. $(A, +)$ es un **grupo abeliano**: la primera operación es asociativa, conmutativa, tiene neutro y cada elemento tiene inverso.
        2. $(A, \cdot)$ es un **semigrupo**: la segunda es cerrada y asociativa.
        3. La segunda es **distributiva** respecto de la primera, por izquierda y por derecha.
      `)}

      ${ojo('$+$ y $\\cdot$ son nombres', P`Se escribe $(A, +, \cdot)$ por costumbre, pero las operaciones pueden ser cualesquiera. Al
        neutro de la primera se lo llama $0$ («cero») y al de la segunda, si existe, $1$ («uno» o **unidad**), sin que tengan que ser esos números.`)}

      Según lo que cumpla **la segunda operación**, el anillo suma adjetivos:

      ${TABLA`
        Si además… | se llama…
        $\cdot$ es conmutativa | anillo **conmutativo**
        $\cdot$ tiene neutro | anillo **con unidad** (o con identidad)
        dos elementos no nulos nunca dan producto nulo | anillo **sin divisores de cero**
        todo elemento no nulo tiene inverso para $\cdot$ | anillo **de división**
      `}

      ${ej('Con los números de siempre', X`
        - $(\Z, +, \cdot)$ es un anillo conmutativo, con unidad y sin divisores de cero.
        - $(\N, +, \cdot)$ **no** es anillo: $(\N, +)$ no tiene neutro.
        - $(\N_0, +, \cdot)$ **tampoco**: tiene neutro, pero no inversos aditivos.
      `)}
    `),

    seccion('probar', 'Revisar una estructura finita', X`
      Con tablas, el trabajo es mecánico: se analiza cada operación por separado y después la distributiva.

      ${fig('¿Anillo? ¿Cuerpo?', dosOperaciones({ elementos: ['0', '1', '2', '3'], suma: '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2', prod: '0 0 0 0 / 0 1 2 3 / 0 2 0 2 / 0 3 2 1', lista: EJEMPLOS }),
        'ℤ₄ son los restos de dividir por 4. Probá los otros ejemplos: están los del TP 3.')}

      ${clave(P`En $\Z_4$ pasa algo que en $\Z$ no: $2 \cdot 2 = 0$ sin que ninguno de los dos sea $0$. Esos son los
        **divisores de cero**, y un elemento así no puede tener inverso multiplicativo. Por eso $\Z_4$ no llega a cuerpo y $\Z_3$ sí.`)}

      ${ej('Actividad 3.11', P`Con $X = \{a, b\}$, el conjunto $P(X) = \{\varnothing, \{a\}, \{b\}, X\}$ es un anillo con la diferencia
        simétrica $\oplus$ como «suma» y la intersección $\cap$ como «producto». El cero es $\varnothing$ y cada conjunto es su propio
        inverso aditivo, porque $A \oplus A = \varnothing$. Es el último ejemplo de la figura.`)}
    `),

    seccion('cuerpo', 'Cuerpo', X`
      ${def('Cuerpo', X`
        $(A, +, \cdot)$ es un cuerpo si:

        1. $(A, +)$ es un grupo abeliano, con neutro $0$.
        2. $(A - \{0\}, \cdot)$ es un grupo abeliano.
        3. $\cdot$ es distributiva respecto de $+$.

        Dicho de otro modo: es un anillo conmutativo con unidad en el que todo elemento no nulo tiene inverso multiplicativo.
      `)}

      En un cuerpo se pueden hacer las cuatro operaciones: sumar, restar, multiplicar y dividir por cualquier cosa
      que no sea cero.

      ${TABLA`
        Estructura | ¿Cuerpo? | Por qué
        $(\Q, +, \cdot)$, $(\R, +, \cdot)$, $(\mathbb{C}, +, \cdot)$ | Sí | Todo número no nulo tiene recíproco
        $(\Z, +, \cdot)$ | No | El recíproco de $2$ sería $\tfrac12 \notin \Z$
        Enteros pares | No | Ni siquiera tienen unidad: el $1$ no es par
        $\Z_2$ y $\Z_3$ | Sí | Se comprueba con las tablas
        $\Z_4$ | No | El $2$ no tiene inverso
      `}

      ${clave(P`Las estructuras se van conteniendo: todo cuerpo es un anillo, y la primera operación de todo anillo forma un
        grupo abeliano. Para clasificar una estructura se sube la escalera hasta el primer escalón que falla.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'multi', p: 'Marcá **todo** lo que se exige para que $(A, +, \\cdot)$ sea un anillo.', o: ['$(A, +)$ es un grupo abeliano', '$(A, \\cdot)$ es un grupo', '$(A, \\cdot)$ es un semigrupo', '$\\cdot$ es distributiva respecto de $+$', '$\\cdot$ es conmutativa'], c: [0, 2, 3],
    e: 'A la segunda operación solo se le pide ser cerrada y asociativa. Si además conmuta, el anillo es conmutativo; si es grupo en $A - \\{0\\}$, es un cuerpo.' },
  { tipo: 'opcion', p: '$(\\Z, +, \\cdot)$ es…', o: ['un cuerpo', 'un anillo conmutativo con unidad, pero no un cuerpo', 'un anillo sin unidad', 'no es un anillo'], c: 1, e: 'Le faltan los inversos multiplicativos: solo $1$ y $-1$ los tienen.' },
  { tipo: 'opcion', p: '¿Por qué $(\\N_0, +, \\cdot)$ no es un anillo?', o: ['Porque el producto no es asociativo', 'Porque $(\\N_0, +)$ no tiene neutro', 'Porque en $(\\N_0, +)$ no hay inversos', 'Porque no vale la distributiva'], c: 2, e: 'El neutro está (el $0$), pero el opuesto de $3$ no es un entero no negativo.' },
  { tipo: 'opcion', p: 'Los enteros pares con la suma y el producto usuales forman…', o: ['un cuerpo', 'un anillo conmutativo con unidad', 'un anillo conmutativo sin unidad', 'ninguna estructura'], c: 2,
    e: '$(\\text{pares}, +)$ es grupo abeliano, el producto es cerrado, asociativo y conmutativo, y vale la distributiva. Pero el $1$ no es par.' },
  { tipo: 'vf', p: 'En $\\Z_4$ (restos módulo 4), $2 \\cdot 2 = 0$.', c: true, e: '$2 \\cdot 2 = 4$, y el resto de dividir $4$ por $4$ es $0$. El $2$ es un divisor de cero.' },
  { tipo: 'opcion', p: 'En $\\Z_3$, con el producto módulo 3, ¿cuál es el inverso de $2$?', o: ['$0$', '$1$', '$2$', 'No tiene'], c: 2, e: '$2 \\cdot 2 = 4$, que es $1$ módulo 3. El $2$ es su propio inverso.' },
  { tipo: 'vf', p: 'Todo cuerpo es un anillo.', c: true, e: 'Un cuerpo es un anillo conmutativo con unidad al que además se le pide que los no nulos tengan inverso.' },
  { tipo: 'opcion', p: 'En un anillo, al neutro de la **primera** operación se lo llama…', o: ['unidad', 'cero', 'identidad', 'inverso'], c: 1, e: 'Cero, aunque no sea el número 0. La unidad es el neutro de la segunda, cuando existe.' },
  { tipo: 'opcion', p: 'En $P(X)$ con $\\oplus$ como suma, ¿cuál es el inverso aditivo de $\\{a\\}$?', o: ['$\\varnothing$', '$\\{a\\}$', '$\\{b\\}$', '$X$'], c: 1, e: '$\\{a\\} \\oplus \\{a\\} = \\varnothing$, que es el cero. Cada conjunto es su propio inverso.' },
];
