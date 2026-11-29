// Unidad 5 · Lección 6: inducción matemática.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo, teo } from '../redaccion.js';
import { domino, comprobarIgualdad } from '../../widgets/u5.js';

export function contenido() {
  return [
    seccion('idea', 'Comprobar no es demostrar', X`
      Muchas afirmaciones hablan de **todos** los naturales: «la suma de los primeros $n$ naturales es
      $\tfrac{n(n+1)}{2}$». Se puede comprobar con $n = 1, 2, 3, \dots$, pero los naturales no se terminan nunca.

      ${fig('Probar con los primeros casos', comprobarIgualdad({ cual: 0 }), 'Elegí una igualdad. Las dos filas coinciden en todos los casos que se muestran.')}

      ${ej('Una que engaña', P`$n^2 + n + 41$ da un número primo para $n = 1, 2, 3, \dots, 39$: treinta y nueve casos seguidos. Pero con
        $n = 40$ da $1681 = 41 \cdot 41$, que no es primo. Que algo se cumpla muchas veces no garantiza que se cumpla siempre.`)}

      ${clave(P`Para afirmar algo de infinitos casos hace falta un argumento que los cubra a todos. Para los naturales, ese
        argumento es la inducción.`)}
    `),

    seccion('principio', 'El principio de inducción', X`
      Pensá en una fila de fichas de dominó. Para asegurar que caen todas no hace falta mirarlas una por una:
      alcanza con saber que cae la primera y que cada ficha que cae tira a la siguiente.

      ${fig('La fila de dominó', domino(), 'Sacá cada una de las dos condiciones y mirá qué pasa.')}

      ${teo('Principio de inducción matemática', X`
        Sea $P(n)$ una proposición que depende de un natural $n$. Si se cumplen:

        1. **Paso básico:** $P(1)$ es verdadera.
        2. **Paso inductivo:** para todo $k \in \N$, si $P(k)$ es verdadera entonces $P(k + 1)$ es verdadera.

        entonces $P(n)$ es verdadera para todo $n \in \N$.
      `)}

      En símbolos: $\ [\,P(1) \land \forall k\,(P(k) \Rightarrow P(k+1))\,] \Rightarrow \forall n\,P(n)$.

      En el paso inductivo, a $P(k)$ se la llama **hipótesis inductiva**: es lo que se supone. Y $P(k + 1)$ es la
      **tesis**: lo que hay que deducir a partir de esa suposición.

      ${ojo('Suponer P(k) no es hacer trampa', P`No se está suponiendo lo que se quiere demostrar. Se demuestra un **condicional**: «*si*
        vale para $k$, *entonces* vale para $k + 1$». Es probar que cada ficha tira a la siguiente, no que las fichas ya cayeron.`)}
    `),

    seccion('demostrar', 'Una demostración completa', X`
      ${metodo('El molde', X`
        1. Escribí con claridad qué dice $P(n)$.
        2. **Paso básico:** reemplazá $n$ por $1$ y comprobá que los dos miembros dan lo mismo.
        3. **Hipótesis inductiva:** escribí $P(k)$, y suponela verdadera.
        4. **Tesis:** escribí $P(k + 1)$ reemplazando $n$ por $k + 1$. Es a lo que hay que llegar.
        5. Partí del primer miembro de la tesis, separá el último sumando, usá la hipótesis y operá hasta llegar al segundo miembro.
      `)}

      ${resuelto('La suma de los primeros n naturales', P`Demostrá que $\ \displaystyle\sum_{i=1}^{n} i = \dfrac{n(n+1)}{2}\ $ para todo $n \in \N$.`,
        T`$P(n)$: $\ 1 + 2 + 3 + \dots + n = \dfrac{n(n+1)}{2}$.`,
        T`**Paso básico**, $n = 1$: el primer miembro es $1$ y el segundo, $\dfrac{1 \cdot 2}{2} = 1$. Coinciden: $P(1)$ es verdadera.`,
        T`**Hipótesis inductiva**, $P(k)$: se supone que $\ 1 + 2 + \dots + k = \dfrac{k(k+1)}{2}$.`,
        T`**Tesis**, $P(k+1)$: hay que llegar a $\ 1 + 2 + \dots + k + (k + 1) = \dfrac{(k+1)(k+2)}{2}$.`,
        X`
          Se parte del primer miembro de la tesis y se separa el último sumando. Lo que queda adelante es justo el primer miembro de la hipótesis:

          $$\underbrace{1 + 2 + \dots + k}_{\text{hipótesis}} + (k + 1) = \frac{k(k+1)}{2} + (k + 1)$$
        `,
        X`
          Se saca factor común $(k + 1)$ y se suma:

          $$\frac{k(k+1)}{2} + (k+1) = (k+1)\left(\frac{k}{2} + 1\right) = (k+1) \cdot \frac{k + 2}{2} = \frac{(k+1)(k+2)}{2}$$
        `,
        T`Se llegó al segundo miembro de la tesis: $P(k) \Rightarrow P(k+1)$. Por el principio de inducción, la igualdad vale para todo $n \in \N$.`)}

      ${clave(P`El momento clave es siempre el mismo: en la suma hasta $k + 1$, los primeros $k$ sumandos se reemplazan por lo que
        dice la hipótesis. Si en una demostración por inducción no se usa la hipótesis, algo anda mal.`)}
    `),

    seccion('mas', 'Dos más, para afianzar', X`
      ${resuelto('La suma de los primeros n impares', P`Demostrá que $\ \displaystyle\sum_{i=1}^{n} (2i - 1) = n^2\ $ para todo $n \in \N$.`,
        T`$P(n)$: $\ 1 + 3 + 5 + \dots + (2n - 1) = n^2$.`,
        T`**Paso básico**, $n = 1$: el primer miembro es $2 \cdot 1 - 1 = 1$ y el segundo, $1^2 = 1$.`,
        T`**Hipótesis**, $P(k)$: $\ 1 + 3 + \dots + (2k - 1) = k^2$.`,
        T`**Tesis**, $P(k+1)$: $\ 1 + 3 + \dots + (2k - 1) + (2(k+1) - 1) = (k+1)^2$. El sumando nuevo es $2k + 1$.`,
        T`Usando la hipótesis: $\ \underbrace{1 + 3 + \dots + (2k-1)}_{k^2} + (2k + 1) = k^2 + 2k + 1$.`,
        T`$k^2 + 2k + 1 = (k + 1)^2$, que es el segundo miembro de la tesis. La igualdad vale para todo $n \in \N$.`)}

      ${resuelto('Del TP 5: una suma con 4i − 3', P`Demostrá que $\ \displaystyle\sum_{i=1}^{n} (4i - 3) = n(2n - 1)\ $ para todo $n \in \N$.`,
        T`**Paso básico**, $n = 1$: $4 \cdot 1 - 3 = 1$ y $1 \cdot (2 - 1) = 1$.`,
        T`**Hipótesis**, $P(k)$: $\ \sum_{i=1}^{k} (4i - 3) = k(2k - 1)$.`,
        T`**Tesis**, $P(k+1)$: $\ \sum_{i=1}^{k+1} (4i - 3) = (k+1)(2(k+1) - 1) = (k+1)(2k + 1)$.`,
        T`Se separa el último sumando, que es $4(k+1) - 3 = 4k + 1$: $\ \sum_{i=1}^{k+1} (4i - 3) = k(2k - 1) + (4k + 1) = 2k^2 + 3k + 1$.`,
        T`Y el segundo miembro de la tesis, desarrollado: $(k+1)(2k+1) = 2k^2 + 3k + 1$. Son iguales: queda demostrado.`)}

      ${TABLA`
        Error frecuente | Por qué está mal
        Saltearse el paso básico | Sin la primera ficha no cae ninguna, aunque el paso inductivo sea correcto
        Escribir la tesis y «operar de los dos lados» | Se parte de lo que se quiere probar. Hay que salir de un miembro y llegar al otro
        Probar el paso inductivo con un $k$ concreto | Mostrar que de $3$ se pasa a $4$ no dice nada del resto: $k$ tiene que ser cualquiera
        Equivocarse en el sumando nuevo | Se reemplaza $i$ por $k + 1$ en el **término general**, no se le suma 1 al último
      `}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'El paso básico de una demostración por inducción consiste en…', o: ['comprobar que $P(1)$ es verdadera', 'suponer que $P(k)$ es verdadera', 'probar $P(n)$ para muchos valores de $n$', 'demostrar $P(k+1)$ sin suponer nada'], c: 0, e: 'Es la primera ficha: sin ella la cadena no arranca.' },
  { tipo: 'opcion', p: 'En el paso inductivo, la **hipótesis inductiva** es…', o: ['$P(1)$', '$P(k)$, que se supone verdadera', '$P(k+1)$, que se supone verdadera', '$\\forall n\\,P(n)$'], c: 1, e: 'Se supone $P(k)$ y con eso se deduce $P(k+1)$, que es la tesis.' },
  { tipo: 'opcion', p: 'Para $P(n)$: $\\sum_{i=1}^{n} (2i - 1) = n^2$, ¿qué dice $P(k+1)$?', o: ['$\\sum_{i=1}^{k} (2i - 1) = (k+1)^2$', '$\\sum_{i=1}^{k+1} (2i - 1) = k^2 + 1$', '$\\sum_{i=1}^{k+1} (2i - 1) = (k+1)^2$', '$\\sum_{i=1}^{k+1} (2i + 1) = (k+1)^2$'], c: 2,
    e: 'Se reemplaza $n$ por $k + 1$ en **todos** los lugares donde aparece: en el límite superior y en el segundo miembro.' },
  { tipo: 'opcion', p: 'En $\\sum_{i=1}^{k+1} (2i - 1)$, ¿cuál es el último sumando?', o: ['$2k - 1$', '$2k$', '$2k + 1$', '$2k + 2$'], c: 2, e: 'Se reemplaza $i$ por $k + 1$: $2(k+1) - 1 = 2k + 1$.' },
  { tipo: 'opcion', p: 'Para $P(n)$: $\\sum_{i=1}^{n} 2i = n(n+1)$, después de usar la hipótesis el primer miembro de la tesis queda…', o: ['$k(k+1) + 2k$', '$k(k+1) + 2(k+1)$', '$(k+1)(k+2) + 2(k+1)$', '$k(k+1) + (k+1)$'], c: 1,
    e: 'La suma hasta $k$ vale $k(k+1)$ por hipótesis, y el sumando nuevo es $2(k+1)$. Sacando factor común queda $(k+1)(k+2)$.' },
  { tipo: 'gen', generar: (az) => {
    // Término general y el sumando que aparece al reemplazar i por k + 1.
    const CASOS = [['3i - 1', '3k + 2'], ['4i - 3', '4k + 1'], ['5i', '5k + 5'], ['2i + 3', '2k + 5'], ['6i - 5', '6k + 1']];
    const [tx, f] = az.elegir(CASOS);
    const malas = az.muestra(['3k + 2', '4k + 1', '5k + 5', '2k + 5', '6k + 1', '3k - 1', '4k - 3'].filter((x) => x !== f), 3);
    const opciones = az.mezclar([f, ...malas]);
    return { tipo: 'opcion', p: `En una demostración por inducción con término general $${tx}$, ¿qué sumando se agrega al pasar de $k$ a $k + 1$?`, o: opciones.map((x) => `$${x}$`), c: opciones.indexOf(f),
      e: `Se reemplaza $i$ por $k + 1$ en $${tx}$ y se desarrolla: $${f}$.` };
  } },
  { tipo: 'vf', p: 'Si una igualdad se comprueba para $n = 1, 2, 3, \\dots, 1000$, queda demostrada para todo $n \\in \\N$.', c: false, e: 'Faltan infinitos casos. $n^2 + n + 41$ da primos del 1 al 39 y falla en el 40.' },
  { tipo: 'vf', p: 'En el paso inductivo se demuestra que $P(k)$ es verdadera.', c: false, e: 'Se demuestra el condicional $P(k) \\Rightarrow P(k+1)$. $P(k)$ solo se supone.' },
  { tipo: 'opcion', p: 'Para $P(n)$: $\\sum_{i=1}^{n} i^2 = \\dfrac{n(n+1)(2n+1)}{6}$, el paso básico comprueba que…', o: ['$1 = \\dfrac{1 \\cdot 2 \\cdot 3}{6}$', '$1 + 4 = \\dfrac{2 \\cdot 3 \\cdot 5}{6}$', '$0 = 0$', '$k^2 = \\dfrac{k(k+1)(2k+1)}{6}$'], c: 0, e: 'Con $n = 1$: el primer miembro es $1^2 = 1$ y el segundo, $\\dfrac{6}{6} = 1$.' },
  { tipo: 'opcion', p: 'Si el paso inductivo es correcto pero $P(1)$ es falsa, se puede concluir que…', o: ['$P(n)$ vale para todo $n \\ge 2$', '$P(n)$ no vale para ningún $n$', 'nada: el principio no se puede aplicar', '$P(n)$ vale para los $n$ pares'], c: 2, e: 'Sin el paso básico la conclusión no se sigue. Puede que valga para algunos $n$ o para ninguno: hay que estudiarlo aparte.' },
];
