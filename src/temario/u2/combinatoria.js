// Unidad 2 · Lección 7: permutaciones y combinaciones.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { seleccion } from '../../widgets/u2.js';
import { P as perm, C as comb } from '../../conjuntos/conteo.js';

export function contenido() {
  return [
    seccion('preguntas', 'Dos preguntas antes de contar', X`
      De un conjunto de $n$ objetos distintos se eligen $r$. ¿De cuántas maneras? Depende de dos cosas:

      - **¿Importa el orden?** La clave «AXW» no es la misma que «WXA», pero el grupo {Ana, Xavier, Walter} sí es el mismo que {Walter, Xavier, Ana}.
      - **¿Se puede repetir?** En una clave puede aparecer dos veces la misma letra; en un podio no puede subir dos veces el mismo caballo.

      ${TABLA`
        | No se repite | Se puede repetir
        **Importa el orden** | Permutación: $P(n, r) = \dfrac{n!}{(n - r)!}$ | Permutación con repetición: $P'(n, r) = n^r$
        **No importa el orden** | Combinación: $C(n, r) = \dfrac{n!}{r!\,(n - r)!}$ | (no se ve en este curso)
      `}

      ${fig('Elegí r de n', seleccion({ n: 4, r: 2, orden: true, repetir: false }), 'Cambiá las cuatro opciones y mirá cómo cambian la fórmula, la cuenta y la lista.')}
    `),

    seccion('permutaciones', 'Permutaciones: el orden importa', X`
      ${def('Permutación sin repetición', P`Es un arreglo **ordenado** de $r$ objetos elegidos entre $n$ distintos, sin repetir
        ($r \le n$). Por el principio de multiplicación: $\ P(n, r) = n \cdot (n - 1) \cdot (n - 2) \cdots (n - r + 1)$, un producto de $r$ factores.`)}

      ${ej('Claves y carreras', X`
        - Claves de tres letras **distintas** con un alfabeto de 26: $P(26, 3) = 26 \cdot 25 \cdot 24 = 15\,600$.
        - Ocho caballos, y hay que contar los podios posibles (1.º, 2.º y 3.º): $P(8, 3) = 8 \cdot 7 \cdot 6 = 336$.
      `)}

      ${def('Permutación con repetición', P`Si los objetos se pueden repetir, cada lugar tiene las $n$ opciones:
        $\ P'(n, r) = n \cdot n \cdots n = n^r$.`)}

      Las mismas claves, pero permitiendo repetir letras: $P'(26, 3) = 26^3 = 17\,576$.

      ${def('Factorial', P`$n!$ («$n$ factorial») es el producto de todos los enteros desde $n$ hasta $1$:
        $\ n! = n \cdot (n - 1) \cdots 2 \cdot 1$. Se cumple $n! = n \cdot (n - 1)!$ y, por convención, $0! = 1$.`)}

      Si se ordenan **todos** los objetos ($r = n$), quedan $P(n, n) = n!$ maneras. Cinco libros distintos se
      acomodan en un estante de $5! = 120$ formas, y las letras de COMPUTER se pueden ordenar de $8! = 40\,320$.

      El factorial también da una fórmula compacta: como $n! = P(n, r) \cdot (n - r)!$,

      $$P(n, r) = \frac{n!}{(n - r)!} \qquad\text{por ejemplo}\qquad P(365, 2) = \frac{365!}{363!} = 365 \cdot 364 = 132\,860$$

      ${ojo('Simplificá antes de calcular', P`Nadie calcula $365!$. En un cociente de factoriales, el más grande se desarma hasta
        llegar al más chico y se cancela: $\dfrac{10!}{8!} = \dfrac{10 \cdot 9 \cdot 8!}{8!} = 90$.`)}
    `),

    seccion('combinaciones', 'Combinaciones: el orden no importa', X`
      ${def('Combinación', P`Es una selección de $r$ objetos entre $n$ distintos, sin repetir, en la que **no importa el orden**.
        La cantidad se escribe $C(n, r)$ o $\binom{n}{r}$ («$n$ sobre $r$», número combinatorio).`)}

      Con las letras $\{a, b, c, d\}$ hay $P(4, 2) = 12$ pares ordenados, pero $ab$ y $ba$ son la misma selección.
      Cada grupo de $r$ objetos aparece $r!$ veces entre las permutaciones (una por cada forma de ordenarlo), así que:

      $$C(n, r) = \frac{P(n, r)}{r!} = \frac{n!}{r!\,(n - r)!} \qquad 0 \le r \le n$$

      ${ej('Grupos y exámenes', X`
        - Grupos de 3 estudiantes entre 10: $C(10, 3) = \dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$.
        - Responder 7 preguntas cualesquiera de 10: $C(10, 7) = \dfrac{10!}{7!\,3!} = 120$.
      `)}

      ${clave(P`$C(10, 7) = C(10, 3)$: elegir las 7 que se responden es lo mismo que elegir las 3 que se dejan. En general
        $C(n, r) = C(n, n - r)$.`)}

      ${nota('En el apunte de la cátedra (pág. 54) el ejemplo de las 7 preguntas figura con resultado 280; la cuenta correcta da 120. Está anotado en ', T`[Notas](#/notas).`)}
    `),

    seccion('condiciones', 'Problemas con condiciones', X`
      Cuando el enunciado pone restricciones, el problema se parte en elecciones independientes (que se multiplican) o
      en casos excluyentes (que se suman).

      ${resuelto('Cartas', P`De una baraja de 52 cartas (13 de cada palo) se elige una mano de 5. ¿Cuántas manos tienen **exactamente** 2 corazones? ¿Y **al menos** 2?`,
        T`Una mano es una combinación: no importa el orden en que llegan las cartas.`,
        T`Exactamente 2 corazones: se eligen 2 de los 13 corazones **y** 3 de las otras 39 cartas. $C(13, 2) \cdot C(39, 3) = 78 \cdot 9139 = 712\,842$.`,
        T`«Al menos 2» son cuatro casos excluyentes: exactamente 2, 3, 4 o 5 corazones.`,
        T`$C(13,2)\,C(39,3) + C(13,3)\,C(39,2) + C(13,4)\,C(39,1) + C(13,5) = 712\,842 + 211\,926 + 27\,885 + 1287 = 953\,940$.`)}

      ${resuelto('Saltar la piola', P`Diez niños juegan a la piola y hay que elegir a 2 para que la muevan. ¿De cuántas maneras si
        a) todos quieren; b) uno no puede saltar y entonces siempre la mueve; c) tres solo quieren saltar?`,
        T`a) Se eligen 2 entre 10, sin orden: $C(10, 2) = 45$.`,
        T`b) Uno ya está elegido. Falta elegir al otro entre los 9 restantes: $C(9, 1) = 9$.`,
        T`c) Los tres que no quieren quedan fuera: se eligen 2 entre 7. $C(7, 2) = 21$.`)}

      ${ej('Con bits', P`¿Cuántas cadenas de 8 bits tienen exactamente tres ceros? Hay que elegir en cuáles de las 8 posiciones van
        los ceros, y el orden en que se eligen no importa: $C(8, 3) = 56$.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: 'Calculá $P(5, 3)$.', r: 60, e: '$5 \\cdot 4 \\cdot 3 = 60$.' },
  { tipo: 'num', p: 'Calculá $P(4) + P(3)$.', r: 30, e: '$4! + 3! = 24 + 6 = 30$.' },
  { tipo: 'num', p: 'Calculá $\\dbinom{5}{3} + \\dbinom{5}{2}$.', r: 20, e: 'Los dos valen 10 (son iguales porque $3 + 2 = 5$): $10 + 10 = 20$.' },
  { tipo: 'opcion', p: 'Simplificá $\\dfrac{(n + 1)!}{(n - 1)!}$.', o: ['$n + 1$', '$n(n + 1)$', '$n(n - 1)$', '$2$'], c: 1, pista: 'Desarmá $(n+1)!$ hasta llegar a $(n-1)!$.', e: '$(n + 1)! = (n + 1) \\cdot n \\cdot (n - 1)!$, y el último factor se cancela.' },
  { tipo: 'opcion', p: 'Un alumno decide rendir tres de los cinco finales. ¿Qué cuenta corresponde?', o: ['$P(5, 3) = 60$', '$C(5, 3) = 10$', '$5^3 = 125$', '$3! = 6$'], c: 1, e: 'Solo importa **cuáles** tres rinde, no en qué orden los elige: es una combinación.' },
  { tipo: 'num', p: '¿Cuántos números de tres cifras **distintas** se pueden formar con las cifras del 1 al 9?', r: 504, e: 'Importa el orden y no se repite: $P(9, 3) = 9 \\cdot 8 \\cdot 7 = 504$.' },
  { tipo: 'num', p: 'Con las letras de la palabra LIBRE, ¿cuántas cadenas de 3 letras distintas se pueden formar?', r: 60, e: '$P(5, 3) = 5 \\cdot 4 \\cdot 3 = 60$.' },
  { tipo: 'num', p: 'Un estudiante tiene que contestar 8 de 10 preguntas. ¿De cuántas maneras puede elegirlas si está obligado a contestar las tres primeras?', r: 21,
    pista: 'Tres ya están elegidas: ¿cuántas faltan, y entre cuántas?', e: 'Le quedan 5 por elegir entre las otras 7: $C(7, 5) = C(7, 2) = 21$.' },
  { tipo: 'num', p: 'Una clase tiene 9 varones y 3 mujeres. ¿Cuántos comités de 3 varones y 2 mujeres se pueden formar?', r: 252, e: '$C(9, 3) \\cdot C(3, 2) = 84 \\cdot 3 = 252$.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(5, 9); const r = az.entero(2, 3); const esP = az.moneda();
    return { tipo: 'num', p: `Calculá $${esP ? 'P' : 'C'}(${n}, ${r})$.`, r: Number(esP ? perm(n, r) : comb(n, r)),
      e: esP ? `$${Array.from({ length: r }, (_, i) => n - i).join(' \\cdot ')} = ${perm(n, r)}$.` : `$\\dfrac{P(${n}, ${r})}{${r}!} = \\dfrac{${perm(n, r)}}{${r === 2 ? 2 : 6}} = ${comb(n, r)}$.` };
  } },
  { tipo: 'vf', p: '$C(30, 5)$ cuenta cuántos grupos de 5 alumnos se pueden formar con los 30 de una clase.', c: true, e: 'En un grupo no importa el orden: $C(30, 5) = 142\\,506$.' },
];
