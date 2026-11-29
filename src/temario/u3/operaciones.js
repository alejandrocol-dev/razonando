// Unidad 3 · Lección 1: operaciones binarias y tablas.

import { X, P, TABLA, seccion, def, ej, ojo, clave, fig } from '../redaccion.js';
import { tablaOperacion } from '../../widgets/u3.js';
import { desdeTexto, operar } from '../../algebra/estructuras.js';

export function contenido() {
  return [
    seccion('estructura', 'Un conjunto y una operación', X`
      Los naturales con la suma, los conjuntos con la unión, las proposiciones con la conjunción: son cosas muy
      distintas, pero en las tres hay objetos que se combinan de a dos y dan otro objeto. Esta unidad estudia eso
      mismo sin importar qué objetos sean: solo importan las **reglas** que cumple la operación.

      ${def('Estructura algebraica', P`Es un conjunto no vacío $A$ junto con una o más operaciones definidas en él. Se escribe
        $(A, \ast)$, o $(A, \ast, \circ)$ si hay dos. El símbolo puede ser cualquiera: $\ast$, $\circ$, $\oplus$, $+$, $\cdot$…`)}

      ${TABLA`
        Estructura | Qué es
        $(\Z, +)$ | Los enteros con la suma usual
        $(\R, +, \cdot)$ | Los reales con la suma y el producto
        $(P(X), \cup, \cap)$ | Los subconjuntos de $X$ con la unión y la intersección
        $(\{0, 1\}, +, \cdot)$ | Los valores booleanos con la suma y el producto lógicos
      `}

      Cuando el conjunto es finito se habla de **estructura algebraica finita**: son las que más se trabajan acá,
      porque la operación entera entra en una tabla.
    `),

    seccion('cerrada', 'Operación binaria cerrada', X`
      ${def('Operación binaria', P`Una **operación binaria** en $A$ es una función que a cada par ordenado $(a, b)$ de elementos
        de $A$ le asigna un único resultado $a \ast b$. Es **cerrada** (o *ley de composición interna*) si ese resultado
        siempre vuelve a caer en $A$: $\ a \in A \land b \in A \Rightarrow a \ast b \in A$.`)}

      Que una operación sea cerrada depende del conjunto donde se la mire:

      ${TABLA`
        @compacta centrada
        Operación | $\N$ | $\Z$ | $\Q$ | $\R$ | Contraejemplo cuando no lo es
        Suma | Sí | Sí | Sí | Sí |
        Resta | **No** | Sí | Sí | Sí | $2 - 3 \notin \N$
        Producto | Sí | Sí | Sí | Sí |
        División | **No** | **No** | **No** | **No** | $2 \div 3 \notin \Z$; y $2 \div 0$ no existe
      `}

      ${ej('Conjuntos más chicos', X`
        - En $A = \{1, 2, 3, 4, 5\}$ la suma **no** es cerrada: $3 + 4 = 7 \notin A$.
        - En los enteros impares, la suma **no** es cerrada ($1 + 3 = 4$ es par) pero el producto **sí**: impar por impar da impar.
        - En $\R - \{0\}$ la división **sí** es cerrada: sacando el cero, siempre se puede dividir y nunca da cero.
      `)}

      ${clave(P`Para mostrar que una operación **no** es cerrada alcanza con un par $a, b$ cuyo resultado se escape del
        conjunto. Para mostrar que **sí** lo es hay que justificarlo para todos los pares.`)}
    `),

    seccion('tabla', 'Operaciones dadas por una tabla', X`
      Si $A$ es finito, la operación se puede definir escribiendo todos los resultados en una tabla de doble entrada.
      El resultado de $x \ast y$ está en la **fila** de $x$ y la **columna** de $y$, en ese orden.

      ${fig('Leer una tabla', tablaOperacion({ elementos: ['a', 'b', 'c'], tabla: 'a c b / b a c / c b a', foco: 'cerrada' }),
        'Por ejemplo, a ∗ b = c (fila a, columna b) y b ∗ a = b (fila b, columna a). Tocá las otras propiedades: las vas a ver en la lección que sigue.')}

      En una tabla, ser cerrada se ve de un vistazo: todos los resultados del interior tienen que ser elementos del
      conjunto. Si aparece alguno de afuera, no es cerrada.

      ${ojo('Fila primero, columna después', P`$a \ast b$ y $b \ast a$ se leen en casilleros distintos y pueden dar distinto. En la
        tabla de arriba, $a \ast b = c$ y $b \ast a = b$.`)}
    `),

    seccion('unaria', 'Operaciones unarias', X`
      Una operación **unaria** trabaja con un solo elemento: la negación de una proposición, el complemento de un
      conjunto, el valor absoluto de un número. Es cerrada si el resultado es del mismo tipo que lo que entró.

      ${TABLA`
        Operación | Conjunto | ¿Cerrada? | Por qué
        Módulo de un vector | $\R^n$ | No | Entra un vector y sale un número
        Trasposición | matrices de $2 \times 3$ | No | La traspuesta es de $3 \times 2$
        Trasposición | matrices de $3 \times 3$ | Sí | La traspuesta sigue siendo de $3 \times 3$
        Complemento | $P(X)$ | Sí | El complemento de un subconjunto de $X$ es otro subconjunto de $X$
      `}
    `),
  ];
}

const TABLA_P = desdeTexto(['a', 'b', 'c'], 'c a b / a b c / b c a');

export const practica = [
  { tipo: 'vf', p: 'La resta es una operación cerrada en $\\N$.', c: false, e: '$2 - 3 = -1 \\notin \\N$.' },
  { tipo: 'vf', p: 'La resta es una operación cerrada en $\\Z$.', c: true, e: 'La diferencia de dos enteros siempre es un entero.' },
  { tipo: 'opcion', p: 'En $\\Z^+$, ¿es cerrada $a \\ast b = \\dfrac{a}{b}$?', o: ['Sí', 'No: por ejemplo $1 \\ast 2 = \\tfrac12 \\notin \\Z^+$', 'No: no se puede dividir por cero', 'Solo si $a = b$'], c: 1,
    e: 'Alcanza un contraejemplo. (El cero no es el problema: no está en $\\Z^+$.)' },
  { tipo: 'opcion', p: 'En $\\Z$, ¿es cerrada $a \\ast b = a^b$?', o: ['Sí', 'No: por ejemplo $2 \\ast (-1) = 2^{-1} = \\tfrac12 \\notin \\Z$', 'No, porque no es conmutativa', 'Sí, porque $a$ y $b$ son enteros'], c: 1,
    e: 'Con exponente negativo el resultado deja de ser entero. En $\\Z^+$, en cambio, sí es cerrada.' },
  { tipo: 'vf', p: 'En $\\Z$, la operación $a \\ast b = 2a + b$ es cerrada.', c: true, e: 'Productos y sumas de enteros dan enteros.' },
  { tipo: 'vf', p: 'El producto usual es cerrado en el conjunto de los enteros impares.', c: true, e: '$(2k_1 + 1)(2k_2 + 1) = 2(2k_1k_2 + k_1 + k_2) + 1$, que es impar.' },
  { tipo: 'gen', generar: (az) => {
    const x = az.elegir(['a', 'b', 'c']); const y = az.elegir(['a', 'b', 'c']);
    const r = operar(TABLA_P, x, y);
    return { tipo: 'opcion', p: `En $A = \\{a, b, c\\}$ la operación $\\ast$ está dada por la tabla (filas y columnas en orden $a, b, c$): primera fila $c\\ a\\ b$; segunda $a\\ b\\ c$; tercera $b\\ c\\ a$. ¿Cuánto vale $${x} \\ast ${y}$?`,
      o: ['$a$', '$b$', '$c$'], c: ['a', 'b', 'c'].indexOf(r), e: `Fila de $${x}$, columna de $${y}$: $${r}$.` };
  } },
  { tipo: 'opcion', p: 'La operación «módulo de un vector» en $\\R^n$…', o: ['es cerrada', 'no es cerrada: el resultado es un número, no un vector', 'no es una operación', 'es binaria'], c: 1, e: 'Es unaria, y lo que devuelve no pertenece a $\\R^n$.' },
  { tipo: 'vf', p: 'La suma usual es cerrada en $A = \\{-1, 0, 1\\}$.', c: false, e: '$1 + 1 = 2 \\notin A$.' },
];
