// Unidad 5 · Lección 1: sucesiones, arreglos y palabras.

import { X, P, TABLA, seccion, def, ej, ojo, clave, fig } from '../redaccion.js';
import { lenguaje, pertenece } from '../../widgets/u5.js';
import { conjunto } from '../../widgets/practica.js';

export function contenido() {
  return [
    seccion('que', 'Una lista con orden', X`
      Una sucesión es una lista en la que importa qué va primero, qué va segundo y así: los valores de una señal
      digital, los saldos de una cuenta mes a mes, los caracteres de un texto.

      ${def('Sucesión', P`Una **sucesión** es una función cuyo dominio es $\N$ (o $\N_0$) y cuya imagen es un conjunto $A$ cualquiera.
        A cada posición $n$ le corresponde un **término** $a_n$. Se escribe $(a_n): a_1, a_2, a_3, \dots$; el subíndice dice la posición.`)}

      ${TABLA`
        Sucesión | Tipo | Conjunto imagen
        $0, 1, 0, 1, 0, 1, \dots$ | infinita | $\{0, 1\}$
        $a, b, c, d, e$ | finita, de 5 términos | $\{a, b, c, d, e\}$
        $1, 0, 0, 1, 0, 0, 0, 1, 1$ | finita, con repetidos | $\{0, 1\}$
        $1, 2, 4, 8, 16, 32, \dots$ | infinita | $\{\,x \;/\; x = 2^n,\ n \in \N_0\,\}$
      `}

      ${ojo('Sucesión no es conjunto', P`En una sucesión el orden importa y los términos se pueden repetir. Su **conjunto imagen** junta
        los valores distintos, sin orden. Las sucesiones $a, b, a, b, a$ y $b, a, b, a, b$ son distintas, pero tienen la misma imagen $\{a, b\}$.`)}

      Dos sucesiones son **iguales** solo si coinciden término a término: $a_n = b_n$ para todo $n$.
    `),

    seccion('describir', 'Cuatro maneras de describirla', X`
      ${TABLA`
        Forma | Qué da | Ejemplo
        **Verbal** | El patrón, en palabras | «cada término es el doble del anterior»
        **Lista de términos** | Los primeros, para que se vea el patrón | $2, 4, 8, 16, \dots$
        **Explícita** | Una fórmula para $a_n$ en función de $n$ | $a_n = 2^n,\ n \in \N$
        **Recursiva** | Cada término a partir de los anteriores | $a_1 = 2,\quad a_n = 2\,a_{n-1}$
      `}

      ${clave(P`La explícita permite saltar directo a cualquier término: $a_{50} = 2^{50}$. La recursiva obliga a pasar por todos
        los anteriores, pero suele ser la más fácil de descubrir. Buena parte de la unidad es pasar de una a la otra.`)}

      ${ej('La misma sucesión, dos fórmulas', P`$1, \tfrac12, \tfrac14, \tfrac18, \dots$ se puede escribir $a_n = \dfrac{1}{2^{\,n-1}}$ con
        $n \in \N$, o $a_n = \dfrac{1}{2^n}$ con $n \in \N_0$. La fórmula explícita no es única: depende de dónde empieza $n$.`)}
    `),

    seccion('arreglos', 'Arreglos y palabras', X`
      Dos tipos de sucesión aparecen todo el tiempo en informática.

      Un **arreglo** es una sucesión de posiciones de memoria a las que se les puede asignar un valor: los vectores
      y las matrices. $S(n)$ es el valor guardado en la posición $n$.

      ${def('Alfabeto, palabra y lenguaje', X`
        - Un **alfabeto** $\Sigma$ es un conjunto no vacío de símbolos.
        - Una **palabra** (o cadena) es una sucesión finita de símbolos de $\Sigma$. Su **longitud** es la cantidad de símbolos.
          La **palabra vacía** $\lambda$ no tiene símbolos: su longitud es $0$.
        - Un **lenguaje** $L$ es un conjunto de palabras. El **lenguaje universal** $\Sigma^*$ es el de todas las palabras posibles.
      `)}

      ${fig('Σ* por longitud', lenguaje({ alfabeto: ['a', 'b', 'c'], hasta: 3 }), 'Con Σ = {a, b, c}. Σ* = Σ⁰ ∪ Σ¹ ∪ Σ² ∪ … es infinito: no termina nunca.')}

      ${ojo('Vacío no es λ', P`El lenguaje vacío $\{\ \}$ no tiene palabras. El lenguaje $\{\lambda\}$ tiene una: la palabra vacía. Es la misma
        diferencia que había entre $\varnothing$ y $\{\varnothing\}$.`)}

      Los símbolos de un alfabeto pueden tener más de una letra. Con $\Sigma = \{ab, bc, ba\}$, una cadena pertenece
      a $\Sigma^*$ si se puede cortar en trozos que sean símbolos del alfabeto.

      ${fig('¿Pertenece a Σ*?', pertenece(), 'Del TP 5, ejercicio 2. Probá las seis cadenas del enunciado o escribí la tuya.')}
    `),
  ];
}

export const practica = [
  { tipo: 'texto', p: 'Escribí el conjunto imagen de la sucesión $1, -1, 1, -1, 1$.', ayuda: '{…}', r: conjunto(1, -1), e: 'Los valores distintos son dos: $\\{-1, 1\\}$.' },
  { tipo: 'vf', p: 'La sucesión $2, 4, 6, \\dots, 12$ es finita y tiene 6 términos.', c: true, e: '$2, 4, 6, 8, 10, 12$.' },
  { tipo: 'vf', p: 'Las sucesiones $a, b, a, b, a$ y $b, a, b, a, b$ son iguales, porque tienen el mismo conjunto imagen.', c: false, e: 'Tienen la misma imagen, $\\{a, b\\}$, pero difieren ya en el primer término.' },
  { tipo: 'num', p: 'Con $\\Sigma = \\{a, b, c\\}$, ¿cuántas palabras de longitud 2 hay?', r: 9, e: 'Cada una de las dos posiciones se elige de 3 maneras: $3^2 = 9$.' },
  { tipo: 'num', p: 'Con $\\Sigma = \\{a, b, c\\}$, sea $L$ el lenguaje formado por la palabra vacía y todas las palabras de longitud 2. ¿Cuánto vale $|L|$?', r: 10, e: 'Las 9 de longitud 2 y $\\lambda$.' },
  { tipo: 'num', p: 'Con $\\Sigma = \\{a, b, c, d\\}$, ¿cuántas palabras de longitud 3 con símbolos **distintos** empiezan con $c$?', r: 6, pista: 'La primera está fija. Quedan dos lugares y tres símbolos, sin repetir.', e: '$1 \\cdot 3 \\cdot 2 = 6$: $cab, cad, cba, cbd, cda, cdb$.' },
  { tipo: 'opcion', p: 'Con $\\Sigma = \\{ab, bc, ba\\}$, ¿cuál de estas cadenas pertenece a $\\Sigma^*$?', o: ['$abc$', '$abba$', '$bcabbab$', '$abbbcba$'], c: 1, e: '$abba = ab \\cdot ba$. Las otras no se pueden cortar en símbolos del alfabeto.' },
  { tipo: 'opcion', p: 'La longitud de la palabra vacía $\\lambda$ es…', o: ['$0$', '$1$', 'no tiene', 'infinita'], c: 0, e: 'No tiene símbolos.' },
  { tipo: 'opcion', p: '¿Cuál es una fórmula explícita para $7, 9, 11, 13, 15, \\dots$ con $n \\in \\N$?', o: ['$a_n = n + 6$', '$a_n = 2n + 5$', '$a_n = 7n$', '$a_n = a_{n-1} + 2$'], c: 1, e: '$2 \\cdot 1 + 5 = 7$, $2 \\cdot 2 + 5 = 9$… La última opción es correcta pero es recursiva, no explícita.' },
];
