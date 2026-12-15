// TP 3 · Estructuras algebraicas, resuelto paso a paso.

import { X, P } from './redaccion.js';
import { tablaOperacion, dosOperaciones, divisoresVisor } from '../widgets/u3.js';

export const intro = 'Propiedades de una operación, grupos, tablas para completar, anillos, cuerpos y álgebras de Boole: los ejercicios del TP 3, con las tablas de la unidad.';

export const ejercicios = () => [
  { n: '1', titulo: '¿Es una operación cerrada?', leccion: 'operaciones',
    enunciado: P`Decidir si cada operación es cerrada en el conjunto indicado: a) la resta en $\N$; b) $a * b = a + b + 1$ en $\Z$; c) la tabla de $*$ en $A = \{a, b, c\}$ con todos sus resultados en $A$ salvo $b * c = d$.`,
    pasos: [
      P`Una operación binaria $*$ es **cerrada** en $A$ si para todo $x, y \in A$ el resultado $x * y$ también pertenece a $A$.`,
      P`**a)** **No es cerrada** en $\N$: por ejemplo, $2, 5 \in \N$, pero $2 - 5 = -3 \notin \N$.`,
      P`**b)** **Sí es cerrada** en $\Z$: la suma de enteros es entera, así que $a + b + 1 \in \Z$ para todo $a, b \in \Z$.`,
      P`**c)** **No es cerrada** en $A$: el resultado $b * c = d \notin A$ se sale del conjunto.`,
    ] },
  { n: '3', titulo: 'Una operación definida por una fórmula', leccion: 'propiedades',
    enunciado: P`En $\Z$, $a * b = a + b - 1$. ¿Qué propiedades cumple?`,
    pasos: [
      P`**Cerrada:** si $a, b \in \Z$, también $a + b - 1 \in \Z$.`,
      P`**Conmutativa:** $a * b = a + b - 1 = b + a - 1 = b * a$.`,
      P`**Asociativa:** $(a * b) * c = (a + b - 1) + c - 1 = a + b + c - 2$, y $a * (b * c) = a + (b + c - 1) - 1 = a + b + c - 2$. Son iguales.`,
      P`**Neutro:** $a * e = a$ pide $a + e - 1 = a$, o sea $e = 1$. Y $1 * a = a$ también.`,
      P`**Inversos:** $a * a' = 1$ pide $a + a' - 1 = 1$: $a' = 2 - a$, que es entero. Por ejemplo, $5' = -3$.`,
      P`Cumple todo: $(\Z, *)$ es un **grupo abeliano**.`,
    ] },
  { n: '4', titulo: 'Leer una tabla', leccion: 'propiedades',
    enunciado: P`La tabla define $+$ en $A = \{s, t, x, y\}$. a) ¿Es conmutativa? b) ¿Tiene neutro? c) ¿Qué elementos tienen inverso?`,
    pasos: [
      P`**a)** La tabla es simétrica respecto de la diagonal principal: **es conmutativa**.`,
      P`**b)** La fila y la columna de $x$ repiten los encabezados: $x$ es el **neutro**.`,
      P`**c)** Se busca el neutro $x$ en cada fila: $s + t = x$, $t + s = x$, $x + x = x$, $y + y = x$. **Todos** tienen inverso: $s' = t$, $t' = s$, $x' = x$, $y' = y$.`,
    ],
    probar: tablaOperacion({ elementos: ['s', 't', 'x', 'y'], tabla: 'y x s t / x y t s / s t x y / t s y x', simbolo: '+' }), pie: 'Tocá cada propiedad para ver dónde se lee en la tabla.' },
  { n: '5', titulo: '¿Semigrupo con neutro?', leccion: 'grupos',
    enunciado: P`En $A = \{a, b\}$: a) $a * a = a$, $a * b = b$, $b * a = b$, $b * b = a$. b) $a * a = a$, $a * b = b$, $b * a = a$, $b * b = a$. ¿Cuáles son semigrupos con neutro?`,
    pasos: [
      P`**a)** Es cerrada y asociativa (es la tabla de la suma módulo 2, con $a$ en el lugar del 0). El neutro es $a$. **Sí**: de hecho es un grupo abeliano.`,
      P`**b)** No es asociativa: $(b * a) * b = a * b = b$, pero $b * (a * b) = b * b = a$.`,
      P`Tampoco tiene neutro: $a$ deja igual a todos por la izquierda ($a * b = b$), pero $b * a = a \neq b$. **No** es un semigrupo con neutro.`,
    ],
    probar: tablaOperacion({ elementos: ['a', 'b'], tabla: 'a b / b a', lista: [['a)', ['a', 'b'], 'a b / b a'], ['b)', ['a', 'b'], 'a b / a a']] }) },
  { n: '7', titulo: 'Dos grupos de cuatro elementos', leccion: 'grupos',
    enunciado: P`En $A = \{x, y, z, t\}$, mostrar que $(A, *)$ y $(A, \#)$ son grupos.`,
    pasos: [
      P`En las dos tablas, la fila y la columna de $x$ repiten los encabezados: $x$ es el neutro de las dos.`,
      P`En cada fila aparece una vez cada elemento (y $x$ en particular): todos tienen inverso. En $*$, cada elemento es su propio inverso; en $\#$, $z$ y $t$ son inversos entre sí.`,
      P`La asociatividad no se ve a simple vista: hay que revisar las 64 ternas, o reconocer las tablas. La de $*$ es el grupo de Klein y la de $\#$ es la suma módulo 4 (con $x, y, z, t$ en el lugar de $0, 2, 1, 3$). Las dos son grupos abelianos.`,
    ],
    probar: tablaOperacion({ elementos: ['x', 'y', 'z', 't'], tabla: 'x y z t / y x t z / z t x y / t z y x', lista: [['(A, *)', ['x', 'y', 'z', 't'], 'x y z t / y x t z / z t x y / t z y x'], ['(A, #)', ['x', 'y', 'z', 't'], 'x y z t / y x t z / z t y x / t z x y']] }) },
  { n: '8', titulo: 'Completar la tabla de un grupo', leccion: 'grupos',
    enunciado: P`Completar la tabla de $*$ en $A = \{1, 2, 3, 4\}$ para que sea grupo, con 3 como neutro y $2' = 4$.`,
    pasos: [
      P`El neutro completa su fila y su columna: $3 * a = a * 3 = a$. Y $2' = 4$ da $2 * 4 = 4 * 2 = 3$.`,
      P`En la tabla de un grupo cada elemento aparece una vez por fila. ¿Cuánto es $2 * 2$? No es 3 (entonces $2' = 2$), ni 2 (entonces 2 sería el neutro). Si fuera 4, en la fila de 2 quedaría $2 * 1 = 1 = 3 * 1$, y cancelando, $2 = 3$. Entonces $2 * 2 = 1$.`,
      P`La fila de 2 se completa con lo que falta: $2 * 1 = 4$. Por conmutatividad (o completando columnas), $1 * 2 = 4$.`,
      P`Fila de 1: ya tiene $1 * 2 = 4$ y $1 * 3 = 1$; faltan 2 y 3. La columna de 4 ya tiene un 3 ($2 * 4 = 3$), así que $1 * 4 = 2$ y $1 * 1 = 3$. La fila de 4 se completa igual: $4 * 1 = 2$ y $4 * 4 = 1$.`,
      P`Queda la tabla de la suma módulo 4, con 2 como generador: $2, 2 * 2 = 1, 2 * 2 * 2 = 4, 2 * 2 * 2 * 2 = 3$.`,
    ],
    probar: tablaOperacion({ elementos: ['1', '2', '3', '4'], tabla: '3 4 1 2 / 4 1 2 3 / 1 2 3 4 / 2 3 4 1' }), pie: 'La tabla completa: verificá que es un grupo y que 2 y 4 son inversos.' },
  { n: '12', titulo: '¿Es un anillo?', leccion: 'anillos',
    enunciado: P`En $A = \{a, b, c\}$, $+$ y $*$ dadas por sus tablas. ¿Es $(A, +, *)$ un anillo?`,
    pasos: [
      P`$(A, +)$: la tabla es simétrica, $b$ es el neutro y $a, c$ son inversos entre sí. Es un **grupo abeliano**, como pide un anillo.`,
      P`$(A, *)$ tiene que ser asociativa. Probando: $(b * a) * a = c * a = b$, pero $b * (a * a) = b * a = c$.`,
      P`Como $b \neq c$, $*$ no es asociativa: $(A, +, *)$ **no es un anillo**.`,
    ],
    probar: dosOperaciones({ elementos: ['a', 'b', 'c'], suma: 'c a b / a b c / b c a', prod: 'a b c / c a b / b c a' }) },
  { n: '13', titulo: 'Un anillo sin unidad', leccion: 'anillos',
    enunciado: P`En $A = \{0, 1, 2, 3\}$, $+$ es la suma módulo 4 y $*$ tiene filas $0\,0\,0\,0$, $0\,2\,0\,2$, $0\,0\,0\,0$, $0\,2\,0\,2$. ¿Es un anillo? ¿Conmutativo con unidad?`,
    pasos: [
      P`$(A, +)$ es la suma módulo 4: grupo abeliano con neutro 0.`,
      P`$*$ es cerrada, asociativa y distributiva respecto de $+$ (se verifica con las tablas). **Es un anillo**, y como la tabla de $*$ es simétrica, es **conmutativo**.`,
      P`¿Unidad? Ninguna fila de $*$ repite los encabezados: no hay elemento que deje igual a los demás. **No tiene unidad**.`,
      P`Además tiene divisores de cero: $1 * 2 = 0$ con $1 \neq 0$ y $2 \neq 0$. No puede ser cuerpo.`,
    ],
    probar: dosOperaciones({ elementos: ['0', '1', '2', '3'], suma: '0 1 2 3 / 1 2 3 0 / 2 3 0 1 / 3 0 1 2', prod: '0 0 0 0 / 0 2 0 2 / 0 0 0 0 / 0 2 0 2' }) },
  { n: '15', titulo: '¿Es un cuerpo?', leccion: 'anillos',
    enunciado: P`$C = \{0, 1, 2\}$ con la suma y el producto módulo 3. ¿Es un cuerpo?`,
    pasos: [
      P`$(C, +)$ es grupo abeliano (neutro 0; $1' = 2$). El producto es asociativo, conmutativo y distributivo: es un anillo conmutativo, con unidad 1.`,
      P`Para ser cuerpo, cada elemento distinto de 0 tiene que tener inverso para el producto: $1 \cdot 1 = 1$ y $2 \cdot 2 = 4 \equiv 1$. Los dos lo tienen.`,
      P`**Sí**, $(C, +, \cdot)$ es un cuerpo. Pasa lo mismo con $\Z_p$ para cualquier primo $p$; con $\Z_4$ no, porque $2 \cdot 2 = 0$.`,
    ],
    probar: dosOperaciones({ elementos: ['0', '1', '2'], suma: '0 1 2 / 1 2 0 / 2 0 1', prod: '0 0 0 / 0 1 2 / 0 2 1' }) },
  { n: '17', titulo: 'El conjunto potencia es un álgebra de Boole', leccion: 'boole',
    enunciado: P`$X = \{a, b\}$. Mostrar que $(P(X), \cup, \cap)$ es un álgebra de Boole.`,
    pasos: [
      P`$P(X) = \{\varnothing, \{a\}, \{b\}, X\}$. La unión y la intersección de subconjuntos de $X$ son subconjuntos de $X$: las dos son cerradas.`,
      P`Las dos son conmutativas y asociativas, y cada una es distributiva respecto de la otra (leyes del álgebra de conjuntos).`,
      P`Neutros: $\varnothing$ para la unión ($A \cup \varnothing = A$) y $X$ para la intersección ($A \cap X = A$).`,
      P`Complementos: el de $A$ es $X - A$, porque $A \cup (X - A) = X$ y $A \cap (X - A) = \varnothing$. $\{a\}' = \{b\}$, $\varnothing' = X$.`,
      P`Se cumplen todos los axiomas: **es un álgebra de Boole**. Tiene $2^2 = 4$ elementos, como $D_6$ (los divisores de 6), que tiene la misma estructura.`,
    ],
    probar: divisoresVisor({ n: 6 }), pie: 'Los divisores de 6 con mcm y mcd: la misma estructura que P({a, b}) con ∪ y ∩.' },
];
