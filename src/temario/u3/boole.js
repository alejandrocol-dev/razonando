// Unidad 3 · Lección 5: álgebra de Boole.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, teo, resuelto } from '../redaccion.js';
import { divisoresVisor } from '../../widgets/u3.js';
import { esBooleD, factorizar, mcm, mcd } from '../../algebra/estructuras.js';

export function contenido() {
  return [
    seccion('que', 'La estructura que une a las dos primeras unidades', X`
      Las leyes de la lógica y las de los conjuntos eran las mismas con otros símbolos. No es casualidad: las
      proposiciones con $\lor, \land, \neg$ y los subconjuntos con $\cup, \cap, {}'$ son dos ejemplos de la misma
      estructura. Es también la de los circuitos digitales.

      ${def('Álgebra de Boole', X`
        Es un conjunto $B$ con al menos dos elementos distintos, $0$ y $1$, dos operaciones binarias cerradas $+$ y $\cdot$
        y una operación unaria $'$ (complemento), que cumplen para todo $x, y, z \in B$:

        1. **Asociativas:** $\ x + (y + z) = (x + y) + z\ $ y $\ x \cdot (y \cdot z) = (x \cdot y) \cdot z$
        2. **Conmutativas:** $\ x + y = y + x\ $ y $\ x \cdot y = y \cdot x$
        3. **Distributivas:** $\ x + (y \cdot z) = (x + y) \cdot (x + z)\ $ y $\ x \cdot (y + z) = (x \cdot y) + (x \cdot z)$
        4. **Identidad:** $\ x + 0 = x\ $ y $\ x \cdot 1 = x$
        5. **Complemento:** $\ x + x' = 1\ $ y $\ x \cdot x' = 0$
      `)}

      ${ojo('No es un anillo', P`En un álgebra de Boole **las dos** operaciones distribuyen, cada una respecto de la otra. En un anillo
        solo una. Y acá $x + x' = 1$, no $0$: el complemento no es un inverso aditivo.`)}

      ${TABLA`
        Álgebra de Boole | $+$ | $\cdot$ | Complemento | $0$ | $1$
        Proposiciones | $\lor$ | $\land$ | $\neg$ | $F$ | $V$
        $P(X)$, subconjuntos de $X$ | $\cup$ | $\cap$ | complemento | $\varnothing$ | $X$
        $\{0, 1\}$, un bit | suma lógica | producto lógico | negar el bit | $0$ | $1$
        $B^n$, cadenas de $n$ bits | OR bit a bit | AND bit a bit | invertir todos | $00\dots0$ | $11\dots1$
        $D_n$, divisores de $n$ | mcm | mcd | $n / x$ | $1$ | $n$
      `}

      ${ej('En P(X)', P`Con $X = \{a, b, c\}$, el complemento de $\{a\}$ es $\{b, c\}$, porque $\{a\} \cup \{b, c\} = X$ (el «uno») y
        $\{a\} \cap \{b, c\} = \varnothing$ (el «cero»).`)}
    `),

    seccion('divisores', 'Los divisores de n', X`
      El último ejemplo de la tabla es el menos obvio. $D_n$ es el conjunto de los divisores positivos de $n$, con

      $$x + y = \text{mcm}(x, y) \qquad\qquad x \cdot y = \text{mcd}(x, y)$$

      El neutro de $+$ es $1$ (porque $\text{mcm}(x, 1) = x$) y el neutro de $\cdot$ es $n$ (porque $\text{mcd}(x, n) = x$). El
      complemento de $x$, si existe, es un divisor $x'$ con $\text{mcm}(x, x') = n$ y $\text{mcd}(x, x') = 1$.

      ${fig('Dₙ, sus complementos y sus operaciones', divisoresVisor({ n: 30 }), 'Cada línea une un divisor con otro que es ese mismo multiplicado por un primo. Probá con 20: el 2 y el 10 se quedan sin complemento.')}

      ${teo('¿Para qué n es un álgebra de Boole?', P`$D_n$ es un álgebra de Boole si y solo si $n$ es producto de primos **distintos**:
        $\ n = p_1 \cdot p_2 \cdots p_k$, sin ninguno repetido.`)}

      ${TABLA`
        @compacta
        $n$ | Factorización | ¿$D_n$ es álgebra de Boole?
        $6$ | $2 \cdot 3$ | Sí
        $20$ | $2^2 \cdot 5$ | No: el $2$ se repite
        $30$ | $2 \cdot 3 \cdot 5$ | Sí
        $105$ | $3 \cdot 5 \cdot 7$ | Sí
        $1848$ | $2^3 \cdot 3 \cdot 7 \cdot 11$ | No: el $2$ se repite
      `}

      ${resuelto('Complementos en D₃₀', P`Hallá el complemento de cada elemento de $D_{30} = \{1, 2, 3, 5, 6, 10, 15, 30\}$.`,
        T`Los neutros son complementos entre sí: $1' = 30$ y $30' = 1$, porque $\text{mcm}(1, 30) = 30$ y $\text{mcd}(1, 30) = 1$.`,
        T`Para $2$ se busca un divisor sin factores en común con $2$ y que junto con él arme el $30$: es $15$. $\text{mcm}(2, 15) = 30$, $\text{mcd}(2, 15) = 1$.`,
        T`Del mismo modo: $3' = 10$ y $5' = 6$.`,
        T`En general, cuando $n$ es producto de primos distintos, $x' = n / x$: el complemento se queda con los primos que a $x$ le faltan.`)}
    `),

    seccion('propiedades', 'Lo que vale en toda álgebra de Boole', X`
      De los cinco axiomas se deducen las demás leyes. Son las que ya usaste en lógica y en conjuntos, y ahora valen
      de una vez para cualquier álgebra de Boole.

      ${TABLA`
        @leyes
        Con $+$ | Con $\cdot$ | Ley
        $a + a = a$ | $a \cdot a = a$ | Idempotencia
        $a + 1 = 1$ | $a \cdot 0 = 0$ | Acotación
        $a + (a \cdot b) = a$ | $a \cdot (a + b) = a$ | Absorción
        $(a + b)' = a' \cdot b'$ | $(a \cdot b)' = a' + b'$ | De Morgan
        $0' = 1$ | $1' = 0$ | Complemento de los neutros
        $(a')' = a$ | | Involución
      `}

      ${clave(P`Probar una ley en general, a partir de los axiomas, la deja probada a la vez para las proposiciones, los
        conjuntos, los bits y los divisores. Esa es la gracia de estudiar estructuras y no ejemplos sueltos.`)}

      ${ej('En D₃₀', P`La absorción dice $a + (a \cdot b) = a$. Con $a = 6$ y $b = 10$:
        $\ \text{mcm}(6, \text{mcd}(6, 10)) = \text{mcm}(6, 2) = 6$. Y De Morgan: $(6 + 10)' = 30' = 1$, y $6' \cdot 10' = \text{mcd}(5, 3) = 1$.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: 'En $D_{30}$, ¿cuál es el complemento de $6$?', r: 5, e: '$\\text{mcm}(6, 5) = 30$ y $\\text{mcd}(6, 5) = 1$. También sale de $30 / 6 = 5$.' },
  { tipo: 'num', p: 'En $D_{30}$, ¿cuánto vale $6 + 10$? (Recordá: $+$ es el mcm.)', r: 30, e: '$\\text{mcm}(6, 10) = 30$.' },
  { tipo: 'num', p: 'En $D_{30}$, ¿cuánto vale $6 \\cdot 10$? (El producto es el mcd.)', r: 2, e: '$\\text{mcd}(6, 10) = 2$.' },
  { tipo: 'opcion', p: '¿Cuál de estos conjuntos es un álgebra de Boole?', o: ['$D_{21}$', '$D_{25}$', '$D_{40}$', '$D_{60}$'], c: 0, e: '$21 = 3 \\cdot 7$, primos distintos. En cambio $25 = 5^2$, $40 = 2^3 \\cdot 5$ y $60 = 2^2 \\cdot 3 \\cdot 5$ repiten algún primo.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.elegir([10, 12, 14, 15, 18, 22, 28, 33, 35, 42, 45, 50, 66, 70, 75, 90]);
    const f = factorizar(n).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join(' \\cdot ');
    return { tipo: 'vf', p: `$D_{${n}}$ es un álgebra de Boole.`, c: esBooleD(n), e: `$${n} = ${f}$: ${esBooleD(n) ? 'todos los primos son distintos' : 'hay un primo repetido'}.` };
  } },
  { tipo: 'gen', generar: (az) => {
    const [x, y] = az.muestra([2, 3, 5, 6, 10, 15], 2); const suma = az.moneda();
    return { tipo: 'num', p: `En $D_{30}$, ¿cuánto vale $${x} ${suma ? '+' : '\\cdot'} ${y}$?`, r: suma ? mcm(x, y) : mcd(x, y), e: `Es el ${suma ? 'mcm' : 'mcd'} de ${x} y ${y}: $${suma ? mcm(x, y) : mcd(x, y)}$.` };
  } },
  { tipo: 'opcion', p: 'En el álgebra de Boole $P(X)$ con $X = \\{a, b, c\\}$, el complemento de $\\{a, c\\}$ es…', o: ['$\\varnothing$', '$\\{b\\}$', '$\\{a, b, c\\}$', '$\\{a\\}$'], c: 1, e: '$\\{a, c\\} \\cup \\{b\\} = X$ y $\\{a, c\\} \\cap \\{b\\} = \\varnothing$.' },
  { tipo: 'vf', p: 'En toda álgebra de Boole, $a + 1 = 1$.', c: true, e: 'Es la ley de acotación. En lógica: $p \\lor V \\Leftrightarrow V$; en conjuntos: $A \\cup U = U$.' },
  { tipo: 'opcion', p: 'En $D_{30}$, ¿cuál es el elemento «$0$» (el neutro de $+$)?', o: ['$0$', '$1$', '$30$', 'No tiene'], c: 1, e: '$\\text{mcm}(x, 1) = x$ para todo divisor $x$. El «$1$» del álgebra, en cambio, es el $30$.' },
  { tipo: 'opcion', p: 'En $B^4$ (cadenas de 4 bits), ¿cuál es el complemento de $1010$?', o: ['$1010$', '$0101$', '$0000$', '$1111$'], c: 1, e: 'Se invierte cada bit. $1010 + 0101 = 1111$ y $1010 \\cdot 0101 = 0000$.' },
];
