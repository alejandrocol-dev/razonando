// Unidad 5 · Lección 5: el símbolo de suma.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, teo } from '../redaccion.js';
import { sumatoria } from '../../widgets/u5.js';

export function contenido() {
  return [
    seccion('notacion', 'Una suma larga en una línea', X`
      Escribir $1 + 2 + 3 + \dots + 100$ con puntos suspensivos funciona mientras el patrón sea obvio. El símbolo
      $\sum$ (la letra griega sigma mayúscula) dice lo mismo sin ambigüedad.

      ${def('Notación sigma', X`
        $$\sum_{k=m}^{n} a_k = a_m + a_{m+1} + a_{m+2} + \dots + a_n$$

        - $k$ es el **índice**: toma, uno por uno, todos los enteros desde $m$ hasta $n$.
        - $m$ es el **límite inferior** y $n$, el **límite superior**.
        - $a_k$ es el **término general**: la fórmula que da cada sumando.
      `)}

      ${fig('Desarmar una suma', sumatoria({ termino: 0, desde: 1, hasta: 5 }), 'Elegí el término general y mové los límites. Abajo aparece cada sumando con el valor de k que lo produce.')}

      ${ojo('El índice es mudo', P`La letra del índice no importa: $\sum_{k=1}^{4} k^2$ y $\sum_{i=1}^{4} i^2$ son la misma suma,
        $1 + 4 + 9 + 16$. Lo que sí importa es no usar una letra que ya tenga otro significado en la cuenta.`)}
    `),

    seccion('terminos', 'Cuántos términos tiene', X`
      ${def('Cantidad de términos', P`Una suma $\sum_{k=m}^{n} a_k$ tiene $\ n - m + 1\ $ términos.`)}

      El $+1$ es el error más común: de $k = 10$ a $k = 500$ no hay $490$ términos sino $491$, porque se cuentan
      los dos extremos. Con números chicos se ve: de $k = 3$ a $k = 5$ hay tres ($3, 4, 5$), y $5 - 3 + 1 = 3$.

      ${resuelto('Escribir una suma con Σ', P`Escribí $1 + 3 + 5 + \dots + 999$ con el símbolo de suma. ¿Cuántos términos tiene?`,
        T`Los sumandos son los impares: una progresión aritmética con $a_1 = 1$ y $d = 2$. Su término general es $a_k = 2k - 1$.`,
        T`Falta el límite superior: ¿para qué $k$ vale $2k - 1 = 999$? Para $k = 500$.`,
        T`$\displaystyle\sum_{k=1}^{500} (2k - 1)$. Tiene $500 - 1 + 1 = 500$ términos.`)}

      ${ej('La misma suma, otros límites', P`Cambiando dónde empieza el índice cambia el término general:
        $\ \sum_{k=1}^{500} (2k - 1) = \sum_{k=0}^{499} (2k + 1)$. Las dos escriben $1 + 3 + \dots + 999$.`)}
    `),

    seccion('propiedades', 'Propiedades', X`
      Como una suma finita se puede reordenar y agrupar, el símbolo $\sum$ hereda tres propiedades:

      ${TABLA`
        Propiedad | En símbolos | En palabras
        Suma de sumas | $\sum (a_k + b_k) = \sum a_k + \sum b_k$ | Se puede separar en dos sumas
        Constante que multiplica | $\sum c \cdot a_k = c \cdot \sum a_k$ | Una constante sale como factor común
        Suma de una constante | $\sum_{k=1}^{n} c = n \cdot c$ | Sumar $n$ veces lo mismo
      `}

      ${ej('Las tres juntas', P`$\sum_{k=1}^{n} (4k - 3) = 4 \sum_{k=1}^{n} k - \sum_{k=1}^{n} 3 = 4 \cdot \dfrac{n(n+1)}{2} - 3n = 2n^2 - n$.`)}

      ${ojo('Con el producto no vale', P`$\sum (a_k \cdot b_k)$ **no** es $\left(\sum a_k\right) \cdot \left(\sum b_k\right)$. Con dos términos:
        $1 \cdot 1 + 2 \cdot 2 = 5$, pero $(1 + 2)(1 + 2) = 9$.`)}
    `),

    seccion('progresiones', 'Sumar una progresión', X`
      Las sumas de progresiones tienen fórmula. La de la aritmética sale de un truco viejo: escribir la suma dos
      veces, una al derecho y otra al revés. Con $1 + 2 + \dots + 100$, cada columna suma $101$ y hay $100$ columnas:
      el doble de la suma es $100 \cdot 101$, así que la suma es $5050$.

      ${teo('Suma de una progresión aritmética', P`La suma de $n$ términos consecutivos es $\ S_n = \dfrac{n\,(a_1 + a_n)}{2}$:
        la cantidad de términos por el promedio del primero y el último.`)}

      ${teo('Suma de una progresión geométrica', P`Si la razón es $r \neq 1$, la suma de los primeros $n$ términos es
        $\ S_n = a_1 \cdot \dfrac{r^n - 1}{r - 1}$.`)}

      ${resuelto('Una aritmética que empieza en 0', P`Calculá $\ \displaystyle\sum_{i=0}^{30} (1 - 4i)$.`,
        T`Cantidad de términos: $30 - 0 + 1 = 31$.`,
        T`Primer término ($i = 0$): $1$. Último ($i = 30$): $1 - 120 = -119$.`,
        T`Es aritmética (cada término es el anterior menos 4), así que $S = \dfrac{31\,(1 + (-119))}{2} = \dfrac{31 \cdot (-118)}{2}$.`,
        T`$S = 31 \cdot (-59) = -1829$.`)}

      ${resuelto('Una geométrica', P`Calculá $\ \displaystyle\sum_{i=0}^{10} 3^i$.`,
        T`Es $1 + 3 + 9 + \dots + 3^{10}$: geométrica con $a_1 = 1$ y $r = 3$.`,
        T`Tiene $10 - 0 + 1 = 11$ términos, así que en la fórmula $n = 11$.`,
        T`$S = 1 \cdot \dfrac{3^{11} - 1}{3 - 1} = \dfrac{177\,147 - 1}{2} = 88\,573$.`)}

      ${clave(P`En la fórmula, $n$ es la **cantidad de términos**, no el límite superior. Si el índice arranca en $0$, hay un
        término más de lo que parece.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: '¿Cuántos términos tiene $\\displaystyle\\sum_{k=10}^{500} a_k$?', r: 491, e: '$500 - 10 + 1 = 491$.' },
  { tipo: 'num', p: 'Calculá $\\displaystyle\\sum_{k=1}^{4} k^2$.', r: 30, e: '$1 + 4 + 9 + 16 = 30$.' },
  { tipo: 'opcion', p: '¿Cómo se escribe $2 + 4 + 6 + \\dots + 100$ con el símbolo de suma?', o: ['$\\sum_{k=1}^{100} 2k$', '$\\sum_{k=1}^{50} 2k$', '$\\sum_{k=2}^{100} k$', '$\\sum_{k=1}^{50} (2k - 1)$'], c: 1, e: 'El último término es $2k = 100$, o sea $k = 50$. La tercera opción sumaría también los impares.' },
  { tipo: 'gen', generar: (az) => {
    const a = az.entero(2, 5); const b = az.entero(-4, 4); const m0 = az.entero(0, 2); const n = m0 + az.entero(3, 5);
    let s = 0; const partes = [];
    for (let k = m0; k <= n; k += 1) { s += a * k + b; partes.push(a * k + b); }
    return { tipo: 'num', p: `Calculá $\\displaystyle\\sum_{k=${m0}}^{${n}} (${a}k ${b < 0 ? `- ${-b}` : `+ ${b}`})$.`, r: s, e: `$${partes.map((x) => (x < 0 ? `(${x})` : x)).join(' + ')} = ${s}$.` };
  } },
  { tipo: 'num', p: 'Calculá $1 + 2 + 3 + \\dots + 100$.', r: 5050, e: '$\\dfrac{100 \\cdot (1 + 100)}{2} = 5050$.' },
  { tipo: 'num', p: 'Calculá $\\displaystyle\\sum_{i=0}^{4} 2^i$.', r: 31, e: '$1 + 2 + 4 + 8 + 16 = 31$. Con la fórmula: cinco términos, $\\dfrac{2^5 - 1}{2 - 1} = 31$.' },
  { tipo: 'num', p: 'Calculá la suma de los primeros 100 términos de la progresión aritmética $7, 10, 13, \\dots$', r: 15550, pista: 'Primero hallá el término número 100.', e: '$a_{100} = 7 + 99 \\cdot 3 = 304$, y $S = \\dfrac{100\\,(7 + 304)}{2} = 15\\,550$.' },
  { tipo: 'opcion', p: '$\\displaystyle\\sum_{k=1}^{n} 5$ es igual a…', o: ['$5$', '$5n$', '$5 + n$', '$\\dfrac{5n(n+1)}{2}$'], c: 1, e: 'Se suma $n$ veces el número 5.' },
  { tipo: 'vf', p: '$\\displaystyle\\sum_{k=1}^{n} (a_k \\cdot b_k) = \\left(\\sum_{k=1}^{n} a_k\\right) \\cdot \\left(\\sum_{k=1}^{n} b_k\\right)$', c: false, e: 'La suma se separa respecto de la suma, no del producto.' },
  { tipo: 'gen', generar: (az) => {
    const m0 = az.entero(0, 12); const n = m0 + az.entero(8, 60);
    return { tipo: 'num', p: `¿Cuántos términos tiene una suma cuyo índice va de $${m0}$ a $${n}$?`, r: n - m0 + 1, e: `$${n} - ${m0} + 1 = ${n - m0 + 1}$.` };
  } },
];
