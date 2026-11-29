// Unidad 5 · Lección 2: progresiones aritméticas y geométricas.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { progresion } from '../../widgets/u5.js';

export function contenido() {
  return [
    seccion('explicita', 'Buscar la fórmula explícita', X`
      Una **sucesión numérica** es una sucesión cuyos términos son números reales. Si se conoce su fórmula explícita,
      cualquier término se calcula directamente.

      ${metodo('De la lista a la fórmula', X`
        1. Escribí cada término junto a su posición: $a_1 = \dots,\ a_2 = \dots$
        2. Buscá qué cambia de un término al siguiente: ¿se suma siempre lo mismo? ¿se multiplica siempre por lo mismo?
        3. Expresá cada término usando su subíndice, y comprobá con los primeros.
      `)}

      ${resuelto('1, 1/2, 1/4, 1/8, …', P`Hallá el término general.`,
        T`El numerador es siempre $1$. Los denominadores son $1, 2, 4, 8$: las potencias de $2$, empezando por $2^0$.`,
        T`$a_1 = \dfrac{1}{2^0},\ a_2 = \dfrac{1}{2^1},\ a_3 = \dfrac{1}{2^2}$: el exponente es siempre uno menos que el subíndice.`,
        T`$a_n = \dfrac{1}{2^{\,n-1}}$, con $n \in \N$.`)}

      ${ej('Signos que alternan', P`Para que los signos se alternen se multiplica por una potencia de $-1$. La sucesión
        $-3, 7, -11, 15, -19, \dots$ es la aritmética $3, 7, 11, 15, \dots$ con el signo cambiado en los lugares impares:
        $\ a_n = (-1)^n\,(4n - 1)$.`)}
    `),

    seccion('aritmetica', 'Progresión aritmética', X`
      ${def('Progresión aritmética', P`Es una sucesión numérica en la que cada término, salvo el primero, se obtiene **sumando** al
        anterior una constante $d$, la **diferencia**: $\ d = a_n - a_{n-1}$. Su término general es
        $\ a_n = a_1 + d\,(n - 1),\ n \in \N$.`)}

      ${fig('Sumar siempre lo mismo, o multiplicar siempre por lo mismo', progresion({ tipo: 'aritmetica', a1: 3, paso: 4 }),
        'Cambiá el primer término y la diferencia. Después pasá a «Geométrica» y compará cómo crecen las barras.')}

      ${ej('El alquiler que sube un monto fijo', P`Se pagan \$ 9000 por mes el primer año y cada año el alquiler sube \$ 500. Es una
        progresión aritmética con $a_1 = 9000$ y $d = 500$: $\ A_n = 9000 + 500\,(n - 1)$. El cuarto año se pagan
        $A_4 = 9000 + 3 \cdot 500 = 10\,500$.`)}

      ${ojo('Empezar en 0 o en 1', P`Si la sucesión arranca en $n = 0$, la fórmula es $a_n = a_0 + d\,n$. Para $3, 7, 11, 15, \dots$ valen
        $a_n = -1 + 4n$ con $n \in \N$ y también $a_n = 3 + 4n$ con $n \in \N_0$. Las dos dan $79$ en el vigésimo lugar.`)}
    `),

    seccion('geometrica', 'Progresión geométrica', X`
      ${def('Progresión geométrica', P`Es una sucesión numérica en la que cada término, salvo el primero, se obtiene **multiplicando**
        el anterior por una constante $r$, la **razón**: $\ r = \dfrac{a_n}{a_{n-1}}$. Su término general es
        $\ a_n = a_1 \cdot r^{\,n-1},\ n \in \N$.`)}

      ${TABLA`
        Sucesión | $a_1$ | $r$ | Término general
        $2, 6, 18, 54, \dots$ | $2$ | $3$ | $a_n = 2 \cdot 3^{\,n-1}$
        $1, \tfrac12, \tfrac14, \tfrac18, \dots$ | $1$ | $\tfrac12$ | $a_n = \left(\tfrac12\right)^{n-1}$
        $3, -9, 27, -81, \dots$ | $3$ | $-3$ | $a_n = 3 \cdot (-3)^{\,n-1}$
      `}

      ${ej('El alquiler que sube un porcentaje', P`Si en cambio el alquiler de \$ 9000 sube un 5 % por año, cada año se multiplica por
        $1{,}05$: es geométrica con $r = 1{,}05$. $\ A_n = 9000 \cdot 1{,}05^{\,n-1}$, y el cuarto año se pagan $9000 \cdot 1{,}05^3 \approx 10\,419$.`)}

      ${clave(P`Para reconocerlas: restá términos consecutivos. Si la resta da siempre lo mismo, es aritmética. Si no,
        dividilos: si el cociente da siempre lo mismo, es geométrica. Una razón negativa hace que los signos alternen.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: '¿Cuál es el término general de $2, 7, 12, 17, 22, \\dots$ con $n \\in \\N$?', o: ['$a_n = 5n$', '$a_n = 5n - 3$', '$a_n = 2n + 5$', '$a_n = 2 \\cdot 5^{\\,n-1}$'], c: 1, e: 'Aritmética con $a_1 = 2$ y $d = 5$: $2 + 5(n - 1) = 5n - 3$.' },
  { tipo: 'opcion', p: '¿Cuál es el término general de $3, -9, 27, -81, \\dots$ con $n \\in \\N$?', o: ['$a_n = 3^n$', '$a_n = (-3)^n$', '$a_n = 3 \\cdot (-3)^{\\,n-1}$', '$a_n = -3n$'], c: 2, e: 'Geométrica con $a_1 = 3$ y $r = -3$. (También se puede escribir $-(-3)^n$.)' },
  { tipo: 'opcion', p: '¿Cuál es el término general de $1, -1, 1, -1, 1, \\dots$ con $n \\in \\N$?', o: ['$a_n = (-1)^n$', '$a_n = (-1)^{n+1}$', '$a_n = 1 - n$', '$a_n = -1$'], c: 1, e: 'Para $n = 1$ tiene que dar $1$: $(-1)^2 = 1$. Con $(-1)^n$ empezaría en $-1$.' },
  { tipo: 'gen', generar: (az) => {
    const a1 = az.entero(-5, 9); const d = az.elegir([-4, -3, -2, 2, 3, 4, 5, 6]); const n = az.entero(10, 30);
    return { tipo: 'num', p: `En la progresión aritmética $${[0, 1, 2, 3].map((i) => a1 + d * i).join(', ')}, \\dots$ ¿cuánto vale $a_{${n}}$?`, r: a1 + d * (n - 1), e: `$a_{${n}} = ${a1} + (${d}) \\cdot ${n - 1} = ${a1 + d * (n - 1)}$.` };
  } },
  { tipo: 'gen', generar: (az) => {
    const a1 = az.elegir([1, 2, 3, 5]); const r = az.elegir([2, 3, -2]); const n = az.entero(5, 7);
    return { tipo: 'num', p: `En la progresión geométrica $${[0, 1, 2].map((i) => a1 * r ** i).join(', ')}, \\dots$ ¿cuánto vale $a_{${n}}$?`, r: a1 * r ** (n - 1), e: `$a_{${n}} = ${a1} \\cdot (${r})^{${n - 1}} = ${a1 * r ** (n - 1)}$.` };
  } },
  { tipo: 'opcion', p: 'A cada natural $n$ le corresponde «el triple de su anterior». El término general es…', o: ['$a_n = 3n - 1$', '$a_n = 3(n - 1)$', '$a_n = 3n + 1$', '$a_n = (n - 1)^3$'], c: 1, e: 'El anterior de $n$ es $n - 1$, y después se triplica. «Su triple disminuido en 1» sería $3n - 1$.' },
  { tipo: 'num', p: 'La sucesión $-5, -13, -21, -29, \\dots$ es aritmética. ¿Cuál es su diferencia?', r: -8, e: '$-13 - (-5) = -8$.' },
  { tipo: 'opcion', p: '$10,\\ 1,\\ \\tfrac{1}{10},\\ \\tfrac{1}{100}, \\dots$ es…', o: ['aritmética con $d = -9$', 'geométrica con $r = \\tfrac{1}{10}$', 'geométrica con $r = 10$', 'ninguna de las dos'], c: 1, e: 'Cada término es el anterior dividido por 10.' },
  { tipo: 'num', p: 'Un alquiler empieza en \\$ 9000 y sube \\$ 500 por año. ¿Cuánto se paga el sexto año?', r: 11500, e: '$9000 + 5 \\cdot 500 = 11\\,500$.' },
];
