// Unidad 5 · Lección 3: recursión y relaciones de recurrencia.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto } from '../redaccion.js';
import { desplegar } from '../../widgets/u5.js';

export function contenido() {
  return [
    seccion('recursion', 'Definir algo usándose a sí mismo', X`
      Una definición **recursiva** explica un caso a partir de otro más chico del mismo problema. En programación,
      una función recursiva es la que se llama a sí misma.

      ${def('Las dos partes de toda recursión', X`
        - Un **caso base**: el caso más chico, que se resuelve directamente y frena la recursión.
        - Una **regla recursiva**: cómo se obtiene cada caso a partir de otro más cercano al caso base.
      `)}

      El ejemplo clásico es el factorial: $\ 0! = 1\ $ (caso base) y $\ n! = n \cdot (n - 1)!\ $ para $n > 0$. Para saber
      $4!$ hace falta $3!$, que necesita $2!$, y así hasta llegar a $0!$.

      ${fig('El factorial, término a término', desplegar({ iniciales: [1], desde: 0, cantidad: 7, regla: (t, n) => n * t[n - 1], cuenta: (t, n, i) => `${i} \\cdot a_{${i - 1}} = ${i} \\cdot ${t[n - 1]}`, definicion: 'a_0 = 1,\\quad a_n = n \\cdot a_{n-1} \\qquad (a_n = n!)' }),
        'Usá las flechas: cada término nuevo se calcula con el anterior.')}

      ${ojo('Sin caso base no termina', P`Una recursión sin caso base, o que no se acerca a él, sigue para siempre. Es el origen del
        «desbordamiento de pila» de los programas.`)}
    `),

    seccion('formula', 'Fórmula recursiva de una sucesión', X`
      ${def('Relación de recurrencia', P`Una sucesión $(a_n)$ está dada por una **fórmula recursiva de orden $k$** cuando se conocen sus
        primeros $k$ términos (las **condiciones iniciales**) y, a partir de ahí, cada término se calcula con los $k$ anteriores
        mediante una **relación de recurrencia**.`)}

      ${TABLA`
        Sucesión | Fórmula recursiva | Orden
        $2, 4, 6, 8, 10, \dots$ | $a_1 = 2,\quad a_n = a_{n-1} + 2$ | 1
        $3, 9, 27, 81, \dots$ | $b_1 = 3,\quad b_n = 3\,b_{n-1}$ | 1
        $1, 1, 2, 3, 5, 8, 13, \dots$ (Fibonacci) | $c_1 = 1,\ c_2 = 1,\quad c_n = c_{n-1} + c_{n-2}$ | 2
      `}

      ${fig('Fibonacci: cada término, la suma de los dos anteriores', desplegar(), 'Las dos fichas punteadas son las condiciones iniciales.')}

      ${clave(P`La relación de recurrencia sola no alcanza para definir la sucesión. $2, 8, 32, 128, \dots$ y $3, 12, 48, 192, \dots$
        cumplen las dos $a_{n+1} = 4\,a_n$, y solo difieren en la condición inicial.`)}

      ${resuelto('De la lista a la recurrencia', P`Hallá la fórmula recursiva de $0, 2, 6, 14, 30, 62, \dots$ (TP 5, ejercicio 4 c).`,
        T`Las diferencias son $2, 4, 8, 16, 32$: no son constantes, no es aritmética. Los cocientes tampoco son constantes.`,
        T`Se prueba relacionar cada término con el anterior: $2 = 2 \cdot 0 + 2$, $\ 6 = 2 \cdot 2 + 2$, $\ 14 = 2 \cdot 6 + 2$, $\ 30 = 2 \cdot 14 + 2$.`,
        T`$a_1 = 0,\quad a_n = 2\,a_{n-1} + 2$.`)}

      ${resuelto('De la explícita a la recursiva', P`Hallá la fórmula recursiva de $a_n = -2n + 5$, $n \in \N$.`,
        T`Los primeros términos son $3, 1, -1, -3, \dots$: cada uno es el anterior menos $2$. Es aritmética con $d = -2$.`,
        T`También sale con álgebra: $a_n - a_{n-1} = (-2n + 5) - (-2(n - 1) + 5) = -2$.`,
        T`$a_1 = 3,\quad a_n = a_{n-1} - 2$.`)}
    `),

    seccion('clasificar', 'Clasificar una recurrencia', X`
      Antes de resolver una recurrencia hay que saber de qué tipo es. Se miran cuatro cosas:

      ${TABLA`
        Característica | Qué se mira
        **Orden** | La mayor diferencia entre los subíndices que aparecen
        **Grado** | El mayor exponente al que están elevados los términos de la sucesión. Si es 1, es **lineal**
        **Homogénea** | Si la sucesión nula ($a_n = 0$ para todo $n$) la cumple. Si queda un término suelto sin $a$, no lo es
        **Coeficientes** | Constantes si ningún coeficiente depende de $n$; variables si alguno depende
      `}

      ${TABLA`
        Recurrencia | Orden | Grado | ¿Homogénea? | Coeficientes
        $b_n = 2\,b_{n-1} + 3$ | 1 | lineal | No (por el $+3$) | constantes
        $a_n = 2\,a_{n-1} + a_{n-2}$ | 2 | lineal | Sí | constantes
        $a_n^{\,2} = a_{n-1} - 3$ | 1 | 2 | No | constantes
        $2\,a_n = n^2 \cdot a_{n-2}$ | 2 | lineal | Sí | variables (por $n^2$)
      `}

      ${ojo('El orden no es la cantidad de términos', P`En $2\,a_n = n^2 \cdot a_{n-2}$ aparecen solo dos términos, pero los subíndices son
        $n$ y $n - 2$: el orden es $2$. En $a_{n+2} - 2\,a_{n-1} + 3\,a_{n-2} = 0$ van de $n + 2$ a $n - 2$: orden $4$.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'Los primeros términos de $c_0 = 5,\\ c_n = -2\\,c_{n-1}$ son…', o: ['$5, 3, 1, -1$', '$5, -10, 20, -40$', '$5, -10, -20, -40$', '$-2, 5, -10, 20$'], c: 1, e: 'Cada término es el anterior por $-2$: los signos alternan.' },
  { tipo: 'gen', generar: (az) => {
    const a = az.entero(1, 4); const k = az.entero(2, 3); const b = az.entero(-3, 4);
    const t = [a]; for (let i = 1; i < 4; i += 1) t.push(k * t[i - 1] + b);
    return { tipo: 'num', p: `Si $a_1 = ${a}$ y $a_n = ${k}\\,a_{n-1} ${b < 0 ? `- ${-b}` : `+ ${b}`}$, ¿cuánto vale $a_4$?`, r: t[3], e: `$a_2 = ${t[1]}$, $a_3 = ${t[2]}$, $a_4 = ${t[3]}$.` };
  } },
  { tipo: 'num', p: 'En la sucesión de Fibonacci ($1, 1, 2, 3, 5, \\dots$), ¿cuánto vale el décimo término?', r: 55, e: '$1, 1, 2, 3, 5, 8, 13, 21, 34, 55$.' },
  { tipo: 'opcion', p: '¿Cuál es la fórmula recursiva de $1, 3, 12, 60, 360, \\dots$?', o: ['$a_1 = 1,\\ a_n = 3\\,a_{n-1}$', '$a_1 = 1,\\ a_n = (n + 1)\\,a_{n-1}$', '$a_1 = 1,\\ a_n = a_{n-1} + 2n$', '$a_1 = 1,\\ a_n = a_{n-1} \\cdot a_{n-2}$'], c: 1,
    pista: 'Dividí cada término por el anterior.', e: 'Los cocientes son $3, 4, 5, 6$: el término $n$ es el anterior por $n + 1$.' },
  { tipo: 'opcion', p: '¿Cuál es la fórmula recursiva de $3, 3, 6, 9, 15, 24, \\dots$?', o: ['$a_n = 2\\,a_{n-1}$', '$a_n = a_{n-1} + 3$', '$a_1 = a_2 = 3,\\ a_n = a_{n-1} + a_{n-2}$', '$a_n = a_{n-1} \\cdot a_{n-2}$'], c: 2, e: 'Como Fibonacci, pero empezando en $3, 3$.' },
  { tipo: 'opcion', p: 'La recurrencia $a_n = 4\\,a_{n-1} + 5$ es…', o: ['de orden 1, lineal, homogénea', 'de orden 1, lineal, no homogénea', 'de orden 2, lineal, no homogénea', 'de orden 1, de grado 2, homogénea'], c: 1, e: 'El $+5$ impide que la sucesión nula la cumpla: $0 = 4 \\cdot 0 + 5$ es falso.' },
  { tipo: 'opcion', p: 'La recurrencia $a_n = n \\cdot a_{n-1} + a_{n-2}$ es…', o: ['de orden 1 y coeficientes constantes', 'de orden 2 y coeficientes constantes', 'de orden 2 y coeficientes variables', 'no lineal'], c: 2, e: 'Los subíndices van de $n$ a $n - 2$, y el coeficiente $n$ depende de $n$. Es lineal y homogénea.' },
  { tipo: 'num', p: '¿De qué orden es $a_{n+1} + a_n^{\\,2} - 2n\\,a_{n-1} + 5\\,a_{n-2} = 0$?', r: 3, e: 'La mayor diferencia entre subíndices es $(n + 1) - (n - 2) = 3$.' },
  { tipo: 'vf', p: 'Dos sucesiones con la misma relación de recurrencia son necesariamente iguales.', c: false, e: 'Pueden tener condiciones iniciales distintas, como $2, 8, 32, \\dots$ y $3, 12, 48, \\dots$' },
];
