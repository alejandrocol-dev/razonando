// Unidad 3 · Lección 2: propiedades de una operación.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, teo } from '../redaccion.js';
import { tablaOperacion, operacionFormula } from '../../widgets/u3.js';

const TABLAS = [
  ['Tabla 3.4', ['a', '0', 'b'], 'b 0 a / 0 0 0 / a 0 b'], ['Tabla 3.5', ['a', 'b'], 'b b / a b'], ['Tabla 3.7', ['a', '0', 'b'], 'a 0 b / 0 0 a / a 0 b'],
  ['Tabla 3.8', ['a', '0', 'b'], 'b 0 a / 0 b 0 / a 0 b'], ['Tabla 3.10', ['a', 'b', 'c'], 'c a b / a b c / b c a'], ['TP 3 · ej. 4', ['s', 't', 'x', 'y'], 'y x s t / x y t s / s t x y / t s y x'],
];

export function contenido() {
  return [
    seccion('cuatro', 'Las propiedades, en la tabla', X`
      Una operación cerrada puede cumplir o no cuatro propiedades. Cada una se reconoce en la tabla de una manera
      distinta: cargá un ejemplo y tocá cada propiedad para ver la evidencia.

      ${fig('Qué propiedades cumple', tablaOperacion({ elementos: ['a', '0', 'b'], tabla: 'b 0 a / 0 0 0 / a 0 b', editable: true, lista: TABLAS }),
        'También podés tocar una celda para cambiar su valor y ver qué propiedades se rompen.')}

      ${def('Conmutativa', P`$\ast$ es conmutativa en $A$ si $\ a \ast b = b \ast a\ $ para todo $a, b \in A$. **En la tabla:** es simétrica
        respecto de la diagonal.`)}

      ${def('Asociativa', P`$\ast$ es asociativa en $A$ si $\ a \ast (b \ast c) = (a \ast b) \ast c\ $ para todo $a, b, c \in A$. **En la tabla:**
        no se ve a simple vista. Hay que revisar todas las ternas, y con $n$ elementos son $n^3$ (los tres no tienen por qué ser distintos).`)}

      ${def('Elemento neutro', P`$e \in A$ es el neutro (o identidad) si $\ e \ast a = a \ast e = a\ $ para todo $a \in A$. **En la tabla:**
        su fila y su columna repiten los encabezados. Si existe, es único.`)}

      ${def('Inversos', P`Si hay neutro $e$, el inverso de $a$ es un $a'$ tal que $\ a \ast a' = a' \ast a = e$. **En la tabla:** cada vez
        que aparece el neutro, la fila y la columna de ese casillero son inversos entre sí. Sin neutro no hay inversos.`)}

      ${ojo('Para negar alcanza uno; para afirmar hacen falta todos', P`Un solo par que no conmuta, o una sola terna que no asocia,
        alcanza para decir que la propiedad **no** se cumple. Para decir que **sí**, hay que cubrir todos los casos (o demostrarlo en general).`)}
    `),

    seccion('conocidas', 'En las operaciones de siempre', X`
      ${TABLA`
        Operación | Conmutativa | Asociativa | Neutro | Inverso de $a$
        Suma en $\Z$ | Sí | Sí | $0$ | $-a$ (el opuesto)
        Producto en $\R - \{0\}$ | Sí | Sí | $1$ | $\tfrac{1}{a}$ (el recíproco)
        Unión en $P(X)$ | Sí | Sí | $\varnothing$ | solo $\varnothing$ tiene
        Intersección en $P(X)$ | Sí | Sí | $X$ | solo $X$ tiene
        Potencia en $\Z^+$ | No ($2^3 \neq 3^2$) | No | no hay |
        Condicional $\to$ en proposiciones | No | No | no hay |
      `}

      ${ej('La disyunción excluyente', P`En las proposiciones, $\veebar$ es conmutativa y asociativa: se comprueba con tablas de verdad
        que $(p \veebar q) \leftrightarrow (q \veebar p)$ y $[(p \veebar q) \veebar r] \leftrightarrow [p \veebar (q \veebar r)]$ son
        tautologías. Con el condicional las dos fallan.`)}
    `),

    seccion('formula', 'Cuando la operación es una fórmula', X`
      Si el conjunto es infinito no hay tabla: las propiedades se demuestran con álgebra, desarrollando los dos
      miembros de cada igualdad. El ejemplo de la cátedra es $a \ast b = a + b + 2$ en $\Z$.

      ${fig('a ∗ b = a + b + k en ℤ', operacionFormula({ k: 2 }), 'Cambiá k: con k = 3 es la Actividad 3.9; con k = −1, el ejercicio 3 del TP.')}

      ${resuelto('Una que no llega tan lejos', P`En $\Z$ se define $a \circ b = a + b + a \cdot b$. Estudiá sus propiedades.`,
        T`**Conmutativa:** $a \circ b = a + b + ab$ y $b \circ a = b + a + ba$. Son iguales porque la suma y el producto usuales conmutan.`,
        T`**Asociativa:** $(a \circ b) \circ c = (a + b + ab) + c + (a + b + ab)c = a + b + c + ab + ac + bc + abc$. Desarrollando
          $a \circ (b \circ c)$ sale lo mismo: es asociativa.`,
        T`**Neutro:** se busca $e$ con $a \circ e = a$: $\ a + e + ae = a \Rightarrow e(1 + a) = 0$. Con $e = 0$ se cumple para todo $a$: el neutro es $0$.`,
        T`**Inversos:** $a \circ a' = 0 \Rightarrow a + a' + aa' = 0 \Rightarrow a' = \dfrac{-a}{1 + a}$, que en general no es entero (para $a = 1$ da $-\tfrac12$).`,
        T`Conclusión: es cerrada, asociativa, conmutativa y con neutro, pero **no** todos los elementos tienen inverso. Solo lo tienen $0$ (que es $0$) y $-2$ (que es $-2$).`)}
    `),

    seccion('distributiva', 'Distributividad: dos operaciones', X`
      La última propiedad relaciona dos operaciones definidas en el mismo conjunto.

      ${def('Distributiva', P`$\circ$ es distributiva respecto de $\ast$ si, para todo $a, b, c \in A$:
        $\ a \circ (b \ast c) = (a \circ b) \ast (a \circ c)\ $ (por izquierda) y $\ (b \ast c) \circ a = (b \circ a) \ast (c \circ a)\ $ (por derecha).`)}

      ${TABLA`
        En… | se cumple… | ¿y al revés?
        $\Z$, $\Q$, $\R$ | $x \cdot (y + z) = x \cdot y + x \cdot z$ | No: $2 + (3 \cdot 4) \neq (2 + 3) \cdot (2 + 4)$
        $P(X)$ | $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ | Sí: $\cup$ también distribuye respecto de $\cap$
        Proposiciones | $p \land (q \lor r) \Leftrightarrow (p \land q) \lor (p \land r)$ | Sí: son mutuamente distributivas
      `}

      ${clave(P`La distributividad no es simétrica: que una operación distribuya respecto de otra no dice nada del otro
        sentido. Cuando valen los dos, se dice que son **mutuamente distributivas**, como $\cup$ y $\cap$.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En una tabla, ¿cómo se reconoce que la operación es conmutativa?', o: ['Todos los resultados están en el conjunto', 'La tabla es simétrica respecto de la diagonal', 'Hay una fila igual a los encabezados', 'Ningún elemento se repite en una fila'], c: 1, e: 'El casillero de $a \\ast b$ y el de $b \\ast a$ son espejos respecto de la diagonal.' },
  { tipo: 'opcion', p: 'En $A = \\{a, b, c\\}$, con filas $c\\ a\\ b$ / $a\\ b\\ c$ / $b\\ c\\ a$ (en orden $a, b, c$), ¿cuál es el elemento neutro?', o: ['$a$', '$b$', '$c$', 'No tiene'], c: 1,
    e: 'La fila de $b$ es $a\\ b\\ c$ y su columna también: repiten los encabezados.' },
  { tipo: 'opcion', p: 'En esa misma tabla, ¿cuál es el inverso de $a$?', o: ['$a$', '$b$', '$c$', 'No tiene'], c: 2, pista: 'Buscá el neutro ($b$) en la fila de $a$.', e: '$a \\ast c = b$ y $c \\ast a = b$: $a$ y $c$ son inversos mutuos.' },
  { tipo: 'num', p: '¿Cuántas ternas hay que revisar para probar la asociatividad en un conjunto de 3 elementos?', r: 27, e: '$3^3 = 27$, porque los tres lugares pueden repetir elemento.' },
  { tipo: 'gen', generar: (az) => {
    const k = az.elegir([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
    return { tipo: 'num', p: `En $\\Z$ se define $a \\ast b = a + b ${k < 0 ? `- ${-k}` : `+ ${k}`}$. ¿Cuál es el elemento neutro?`, r: -k, e: `$a + e ${k < 0 ? `- ${-k}` : `+ ${k}`} = a$ da $e = ${-k}$.` };
  } },
  { tipo: 'gen', generar: (az) => {
    const k = az.elegir([1, 2, 3]); const a = az.entero(2, 7);
    return { tipo: 'num', p: `En $\\Z$, con $a \\ast b = a + b + ${k}$ (cuyo neutro es $${-k}$), ¿cuál es el inverso de $${a}$?`, r: -2 * k - a,
      pista: `Planteá $${a} + a' + ${k} = ${-k}$.`, e: `$${a} + a' + ${k} = ${-k}$ da $a' = ${-2 * k - a}$.` };
  } },
  { tipo: 'opcion', p: 'En $\\R$ se define $a \\ast b = ab + 2b$. ¿Es conmutativa?', o: ['Sí', 'No: $1 \\ast 2 = 6$ y $2 \\ast 1 = 4$', 'No se puede saber', 'Solo para números positivos'], c: 1, e: '$1 \\ast 2 = 2 + 4 = 6$ y $2 \\ast 1 = 2 + 2 = 4$.' },
  { tipo: 'vf', p: 'En $\\R$, la operación $a \\ast b = \\dfrac{ab}{3}$ es conmutativa y asociativa.', c: true, e: '$\\dfrac{ab}{3} = \\dfrac{ba}{3}$, y $(a \\ast b) \\ast c = \\dfrac{abc}{9} = a \\ast (b \\ast c)$.' },
  { tipo: 'vf', p: 'En $\\Z$, la suma es distributiva respecto del producto.', c: false, e: '$2 + (3 \\cdot 4) = 14$, pero $(2 + 3) \\cdot (2 + 4) = 30$. Es el producto el que distribuye respecto de la suma.' },
  { tipo: 'vf', p: 'Si una operación no tiene elemento neutro, ningún elemento tiene inverso.', c: true, e: 'El inverso se define a partir del neutro: sin $e$ no hay con qué comparar $a \\ast a\'$.' },
];
