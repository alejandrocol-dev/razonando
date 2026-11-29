// Unidad 5 · Lección 4: resolver una recurrencia (lineales, homogéneas, de coeficientes constantes).

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo, teo } from '../redaccion.js';
import { resolver } from '../../widgets/u5.js';
import { conjunto } from '../../widgets/practica.js';

const EJEMPLOS = [
  ['Cátedra · raíces distintas', -5, 6, 3, 5, 0], ['Cátedra · raíz doble', -4, 4, -3, 2, 1], ['Act. 5.7 · 4', 1, -6, 1, 3, 1], ['Act. 5.7 · 5', -6, 9, 1, 2, 0],
  ['TP 5 · 7 d', 1, -6, 1, -2, 0], ['TP 5 · 7 e', -4, 4, 1, 3, 0], ['Fibonacci', -1, -1, 1, 1, 1],
];

export function contenido() {
  return [
    seccion('idea', 'De la fórmula recursiva a la explícita', X`
      Con una fórmula recursiva, para saber $a_{100}$ hay que calcular antes los 99 términos anteriores.
      **Resolver** una recurrencia es encontrar una fórmula explícita que genere la misma sucesión: una que dé
      $a_n$ directamente a partir de $n$.

      En este curso se resuelven las recurrencias más prolijas: **lineales**, **homogéneas** y de **coeficientes
      constantes**, de primer y de segundo orden. Para cada orden hay un teorema que da la forma de la solución.

      ${clave(P`Antes de aplicar un teorema hay que clasificar la recurrencia. Si no es lineal, o no es homogénea, o sus
        coeficientes dependen de $n$, estos métodos no sirven.`)}
    `),

    seccion('orden1', 'Primer orden', X`
      Una recurrencia lineal homogénea de primer orden dice que cada término es el anterior multiplicado por una
      constante: $a_n = k \cdot a_{n-1}$. Desarmándola hacia atrás se ve el patrón:

      $$a_1 = k\,a_0 \qquad a_2 = k\,a_1 = k^2\,a_0 \qquad a_3 = k\,a_2 = k^3\,a_0 \qquad \dots$$

      ${teo('Teorema 1', P`La solución de $\ a_n = k \cdot a_{n-1}\ $ con condición inicial $a_0$ es $\ a_n = a_0 \cdot k^{\,n}$, para $n \in \N_0$.`)}

      Es una progresión geométrica de razón $k$. Con $a_{n+1} = 3\,a_n$ y $a_0 = 2$: $\ a_n = 2 \cdot 3^n$, y entonces
      $a_4 = 2 \cdot 81 = 162$ sin pasar por los anteriores.

      ${ojo('Si la condición inicial es a₁', P`El exponente cuenta cuántas veces se multiplicó por $k$ desde el término inicial. Si el
        dato es $a_1$, se multiplicó $n - 1$ veces: $\ a_n = a_1 \cdot k^{\,n-1}$.`)}

      ${resuelto('Una que viene desordenada', P`Resolvé $\ 3\,a_{n+1} - 5\,a_n = 0\ $ con $a_1 = 4$.`,
        T`Primero se despeja el término de mayor subíndice: $\ a_{n+1} = \tfrac{5}{3}\,a_n$. La constante es $k = \tfrac53$.`,
        T`La condición inicial es $a_1$, así que el exponente es $n - 1$.`,
        T`$a_n = 4 \cdot \left(\tfrac{5}{3}\right)^{n-1}$, con $n \in \N$.`,
        T`Verificación: la fórmula da $a_1 = 4$ y $a_2 = 4 \cdot \tfrac53 = \tfrac{20}{3}$. Con la recurrencia: $3\,a_2 = 5 \cdot 4$, o sea $a_2 = \tfrac{20}{3}$. Coinciden.`)}
    `),

    seccion('orden2', 'Segundo orden: la ecuación característica', X`
      En una recurrencia de segundo orden cada término depende de los **dos** anteriores:

      $$a_n + k_1\,a_{n-1} + k_2\,a_{n-2} = 0 \qquad \text{con } a_0 \text{ y } a_1 \text{ dados}$$

      La idea es probar con una solución geométrica, $a_n = x^n$. Al reemplazar y simplificar queda una ecuación de
      segundo grado en $x$, la **ecuación característica**:

      $$x^2 + k_1\,x + k_2 = 0$$

      ${teo('Teorema 2', X`
        Sean $r_1$ y $r_2$ las raíces de la ecuación característica.

        - Si son reales y **distintas**: $\ a_n = u \cdot r_1^{\,n} + v \cdot r_2^{\,n}$
        - Si son reales e **iguales** ($r_1 = r_2 = r$): $\ a_n = u \cdot r^{\,n} + v \cdot n \cdot r^{\,n}$

        Las constantes $u$ y $v$ se calculan con las dos condiciones iniciales.
      `)}

      ${metodo('Los cinco pasos', X`
        1. Pasá todo a un miembro, con el término de mayor subíndice primero y coeficiente $1$.
        2. Escribí la ecuación característica: los mismos coeficientes, con $x^2$, $x$ y el término independiente.
        3. Hallá las raíces.
        4. Escribí la forma de la solución según sean distintas o iguales.
        5. Reemplazá $n$ por los dos valores iniciales: queda un sistema de dos ecuaciones con incógnitas $u$ y $v$. Resolvelo.
      `)}

      ${fig('Resolver, paso por paso', resolver({ k1: -5, k2: 6, v0: 3, v1: 5, n0: 0, lista: EJEMPLOS }),
        'Cambiá los coeficientes y las condiciones iniciales, o cargá un ejemplo. Al final se comprueba que la fórmula da los mismos términos que la recurrencia.')}

      ${ojo('El factor n de la raíz doble', P`Cuando las dos raíces coinciden, $u \cdot r^n + v \cdot r^n$ sería una sola constante por $r^n$ y
        no alcanzaría para cumplir dos condiciones iniciales. Por eso el segundo sumando lleva una $n$ adelante.`)}
    `),

    seccion('ejemplos', 'Dos resueltos a mano', X`
      ${resuelto('Raíces distintas', P`Resolvé $\ a_n - 5\,a_{n-1} + 6\,a_{n-2} = 0\ $ con $a_0 = 3$ y $a_1 = 5$.`,
        T`Ecuación característica: $\ x^2 - 5x + 6 = 0$.`,
        T`Raíces: $x = \dfrac{5 \pm \sqrt{25 - 24}}{2}$, es decir $r_1 = 2$ y $r_2 = 3$. Son distintas.`,
        T`Forma de la solución: $\ a_n = u \cdot 2^n + v \cdot 3^n$.`,
        T`Con $n = 0$: $\ u + v = 3$. Con $n = 1$: $\ 2u + 3v = 5$.`,
        T`De la primera, $u = 3 - v$. En la segunda: $2(3 - v) + 3v = 5$, así que $v = -1$ y $u = 4$.`,
        T`$a_n = 4 \cdot 2^n - 3^n$. Comprobación: $a_2 = 16 - 9 = 7$, y con la recurrencia $a_2 = 5 \cdot 5 - 6 \cdot 3 = 7$.`)}

      ${resuelto('Raíz doble', P`Resolvé $\ a_{n+2} = 4\,a_{n+1} - 4\,a_n\ $ con $a_1 = -3$ y $a_2 = 2$.`,
        T`Se ordena: $\ a_{n+2} - 4\,a_{n+1} + 4\,a_n = 0$. Ecuación característica: $\ x^2 - 4x + 4 = 0$.`,
        T`$(x - 2)^2 = 0$: una raíz doble, $r = 2$.`,
        T`Forma de la solución: $\ a_n = u \cdot 2^n + v \cdot n \cdot 2^n$.`,
        T`Las condiciones iniciales están en $n = 1$ y $n = 2$: $\ 2u + 2v = -3\ $ y $\ 4u + 8v = 2$.`,
        T`Multiplicando la primera por $2$ y restando: $4v = 8$, así que $v = 2$ y $u = -\tfrac72$.`,
        T`$a_n = 2^n \left(-\tfrac{7}{2} + 2n\right)$. Comprobación: $a_3 = 8 \cdot \tfrac52 = 20$, y con la recurrencia $a_3 = 4 \cdot 2 - 4 \cdot (-3) = 20$.`)}

      ${ej('Fibonacci también se resuelve', P`$c_n = c_{n-1} + c_{n-2}$ tiene ecuación característica $x^2 - x - 1 = 0$, con raíces
        $\dfrac{1 \pm \sqrt5}{2}$. El método es el mismo, pero las cuentas quedan con raíces cuadradas. Los ejercicios de la cátedra
        tienen raíces racionales.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: 'Si $a_n = 3\\,a_{n-1}$ y $a_0 = 2$, ¿cuánto vale $a_4$?', r: 162, e: '$a_n = 2 \\cdot 3^n$, así que $a_4 = 2 \\cdot 81 = 162$.' },
  { tipo: 'opcion', p: '¿Cuál es la solución de $a_n = 5\\,a_{n-1}$ con $a_1 = 2$?', o: ['$a_n = 2 \\cdot 5^n$', '$a_n = 2 \\cdot 5^{\\,n-1}$', '$a_n = 5 \\cdot 2^n$', '$a_n = 2 + 5n$'], c: 1, e: 'El dato es $a_1$: desde ahí se multiplicó $n - 1$ veces por 5. Con $n = 1$ da $2$.' },
  { tipo: 'opcion', p: '¿Cuál es la ecuación característica de $a_n - 5\\,a_{n-1} + 6\\,a_{n-2} = 0$?', o: ['$x^2 - 5x + 6 = 0$', '$x^2 + 5x - 6 = 0$', '$6x^2 - 5x + 1 = 0$', '$x - 5 + 6 = 0$'], c: 0, e: 'Los mismos coeficientes: $x^2$ por $a_n$, $x$ por $a_{n-1}$ y el término independiente por $a_{n-2}$.' },
  { tipo: 'opcion', p: '¿Cuál es la ecuación característica de $a_n = 2\\,a_{n-1} + 3\\,a_{n-2}$?', o: ['$x^2 + 2x + 3 = 0$', '$x^2 - 2x - 3 = 0$', '$x^2 = 2 + 3$', '$x^2 - 2x + 3 = 0$'], c: 1, pista: 'Primero pasá todo a un miembro.', e: '$a_n - 2\\,a_{n-1} - 3\\,a_{n-2} = 0$ da $x^2 - 2x - 3 = 0$.' },
  { tipo: 'gen', generar: (az) => {
    const [r1, r2] = az.muestra([-3, -2, -1, 1, 2, 3, 4, 5], 2).sort((a, b) => a - b);
    const k1 = -(r1 + r2); const k2 = r1 * r2;
    const t = (k, x) => (k === 0 ? '' : `${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`);
    return { tipo: 'texto', p: `Escribí las raíces de la ecuación característica de $a_n ${t(k1, '\\,a_{n-1}')} ${t(k2, '\\,a_{n-2}')} = 0$.`, ayuda: '…, …', r: conjunto(r1, r2),
      e: `La ecuación es $x^2 ${t(k1, 'x')} ${k2 < 0 ? `- ${-k2}` : `+ ${k2}`} = 0$, con raíces $${r1}$ y $${r2}$.` };
  } },
  { tipo: 'opcion', p: 'Si las raíces son $r_1 = 2$ y $r_2 = -3$, la solución tiene la forma…', o: ['$a_n = u \\cdot 2^n + v \\cdot (-3)^n$', '$a_n = u \\cdot 2^n + v \\cdot n \\cdot (-3)^n$', '$a_n = (u + v) \\cdot (-6)^n$', '$a_n = 2u - 3v$'], c: 0, e: 'Raíces reales y distintas: una potencia de cada raíz, cada una con su constante.' },
  { tipo: 'opcion', p: 'Si la ecuación característica tiene una raíz doble $r = 3$, la solución tiene la forma…', o: ['$a_n = u \\cdot 3^n + v \\cdot 3^n$', '$a_n = u \\cdot 3^n + v \\cdot n \\cdot 3^n$', '$a_n = u \\cdot 3^n$', '$a_n = u \\cdot 3^n + v \\cdot 3^{2n}$'], c: 1, e: 'El segundo sumando lleva el factor $n$.' },
  { tipo: 'num', p: 'La solución de una recurrencia es $a_n = 4 \\cdot 2^n - 3^n$. ¿Cuánto vale $a_3$?', r: 5, e: '$4 \\cdot 8 - 27 = 5$.' },
  { tipo: 'opcion', p: 'Para $a_n = u \\cdot 2^n + v \\cdot 3^n$ con $a_0 = 1$ y $a_1 = 4$, ¿cuánto valen $u$ y $v$?', o: ['$u = 1,\\ v = 0$', '$u = -1,\\ v = 2$', '$u = 2,\\ v = -1$', '$u = 0,\\ v = 1$'], c: 1,
    pista: 'El sistema es $u + v = 1$ y $2u + 3v = 4$.', e: 'De $u = 1 - v$: $2 - 2v + 3v = 4$, así que $v = 2$ y $u = -1$.' },
  { tipo: 'vf', p: 'El teorema de la ecuación característica se puede aplicar tal cual a $a_n = 2\\,a_{n-1} + a_{n-2} + 5$.', c: false, e: 'No es homogénea, por el $+5$. Los teoremas de esta lección valen para recurrencias lineales homogéneas de coeficientes constantes.' },
];
