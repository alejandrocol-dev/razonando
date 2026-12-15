// TP 4 · Relaciones binarias, resuelto paso a paso.

import { X, P } from './redaccion.js';
import { relacionAB, matricesBool, relacionEditor, hasseAnimado, composicion } from '../widgets/u4.js';

const B = ['−2', '−1', '0', '1', '2', '3', '4', '5'];

export const intro = 'Relaciones entre dos conjuntos, matrices booleanas, relaciones de equivalencia y de orden: los ejercicios del TP 4, con matrices, digrafos y diagramas de Hasse.';

export const ejercicios = () => [
  { n: '1', titulo: 'Relaciones de A en B', leccion: 'relaciones',
    enunciado: P`$A = \{x \in \N \,/\, 1 \leq x < 4\} = \{1, 2, 3\}$ y $B = \{x \in \Z \,/\, -2 \leq x < 6\}$. $R_1$: $x + y \geq 5$; $R_2$: $x = |y|$; $R_3$: $y - x = 1$; $R_4$: $x^2 = y$. Extensión, dominio, imagen, relativos y ¿cuál es función?`,
    pasos: [
      P`$B = \{-2, -1, 0, 1, 2, 3, 4, 5\}$. Para cada $x$ de $A$ se buscan los $y$ de $B$ que cumplen la condición: esos son su **conjunto relativo**.`,
      P`$R_1 = \{(1, 4), (1, 5), (2, 3), (2, 4), (2, 5), (3, 2), (3, 3), (3, 4), (3, 5)\}$. Dom $= \{1, 2, 3\}$, Im $= \{2, 3, 4, 5\}$. **No** es función: el 1 tiene dos imágenes.`,
      P`$R_2 = \{(1, 1), (1, -1), (2, 2), (2, -2), (3, 3)\}$ ($-3 \notin B$). Dom $= A$, Im $= \{-2, -1, 1, 2, 3\}$. **No** es función (unicidad).`,
      P`$R_3 = \{(1, 2), (2, 3), (3, 4)\}$. Cada $x$ tiene exactamente una imagen: **es función**.`,
      P`$R_4 = \{(1, 1), (2, 4)\}$, porque $3^2 = 9 \notin B$. Dom $= \{1, 2\} \neq A$: **no** es función (falla la existencia para el 3).`,
    ],
    probar: relacionAB({ A: ['1', '2', '3'], B, pares: [[0, 6], [0, 7], [1, 5], [1, 6], [1, 7], [2, 4], [2, 5], [2, 6], [2, 7]],
      lista: [['R₁', [[0, 6], [0, 7], [1, 5], [1, 6], [1, 7], [2, 4], [2, 5], [2, 6], [2, 7]]], ['R₂', [[0, 3], [0, 1], [1, 4], [1, 0], [2, 5]]], ['R₃', [[0, 4], [1, 5], [2, 6]]], ['R₄', [[0, 3], [1, 6]]]] }) },
  { n: '3', titulo: 'Operar con matrices booleanas', leccion: 'matrices',
    enunciado: P`Con las matrices $A$ y $B$ del TP, calcular $A \lor B$, $A \land B$, $A \odot B$ y $B \odot A$. ¿Alguna domina a la otra?`,
    pasos: [
      P`$\lor$ y $\land$ se hacen casillero por casillero. Como cada 1 de $A$ también es 1 en $B$, resulta $A \lor B = B$ y $A \land B = A$.`,
      P`$A \odot B$: el elemento $ij$ es 1 si hay algún $k$ con $a_{ik} = 1$ y $b_{kj} = 1$ (fila de $A$ «por» columna de $B$, con $\lor$ y $\land$). Filas: $1101$, $1111$, $1011$, $1001$.`,
      P`$B \odot A$ da filas $1111$, $1111$, $0011$, $1001$. Son distintas: el producto booleano **no es conmutativo**.`,
      P`$B$ domina a $A$ ($A \leq B$): donde $A$ tiene un 1, $B$ también. $A$ no domina a $B$: por ejemplo, $b_{12} = 1$ y $a_{12} = 0$.`,
    ],
    probar: matricesBool({ A: '1001/0111/0011/0001', B: '1101/1111/0011/1001', op: 'producto' }) },
  { n: '4', titulo: 'Composición de relaciones', leccion: 'composicion',
    enunciado: P`En $A = \{1, 2, 3, 4\}$, sean $R_1 = \{(1, 2), (2, 3), (3, 4), (4, 1)\}$ y $R_2 = \{(1, 3), (2, 4), (3, 1)\}$. Hallar $R_2 \circ R_1$ y $R_1 \circ R_2$.`,
    pasos: [
      P`$(x, z) \in R_2 \circ R_1$ si hay un $y$ con $(x, y) \in R_1$ y $(y, z) \in R_2$ (primero $R_1$, después $R_2$).`,
      P`Siguiendo cada par de $R_1$: $1 \to 2 \to 4$ da $(1, 4)$; $2 \to 3 \to 1$ da $(2, 1)$; $3 \to 4$ no sigue en $R_2$; $4 \to 1 \to 3$ da $(4, 3)$. Entonces $R_2 \circ R_1 = \{(1, 4), (2, 1), (4, 3)\}$.`,
      P`Al revés, en $R_1 \circ R_2$: $1 \to 3 \to 4$, $2 \to 4 \to 1$, $3 \to 1 \to 2$. Resulta $R_1 \circ R_2 = \{(1, 4), (2, 1), (3, 2)\} \neq R_2 \circ R_1$.`,
    ],
    probar: composicion({ elementos: ['1', '2', '3', '4'], R1: '0100/0010/0001/1000', R2: '0010/0001/1000/0000' }),
    pie: 'Cambiá entre R₂ ∘ R₁ y R₁ ∘ R₂ y tocá un par para ver el camino.' },
  { n: '5', titulo: 'Propiedades en el digrafo y la matriz', leccion: 'propiedades',
    enunciado: P`En $A = \{1, 2, 3, 4\}$, analizar si la relación de matriz $M_R$ con filas $1100$, $1100$, $0010$, $0011$ es reflexiva, simétrica, antisimétrica y transitiva.`,
    pasos: [
      P`**Reflexiva:** la diagonal es toda 1 (cada elemento tiene lazo). **Sí.**`,
      P`**Simétrica:** $(4, 3) \in R$ pero $(3, 4) \notin R$ ($m_{43} = 1$, $m_{34} = 0$). **No.**`,
      P`**Antisimétrica:** $(1, 2) \in R$ y $(2, 1) \in R$ con $1 \neq 2$. **No.**`,
      P`**Transitiva:** en $\{1, 2\}$ están todos los pares; desde $3$ solo se va a $3$; desde $4$ se va a $3$ y $4$, y $(3, 3)$ mantiene el atajo $(4, 3)$. **Sí.**`,
    ],
    probar: relacionEditor({ elementos: ['1', '2', '3', '4'], matriz: '1100/1100/0010/0011', editable: true }),
    pie: 'Tocá los casilleros de la matriz para ver qué propiedad cambia.' },
  { n: '7', titulo: '¿Relación de equivalencia?', leccion: 'equivalencia',
    enunciado: P`En $A = \{1, 2, 3, 4, 5, 6\}$, la relación del digrafo del TP: todos los vértices con lazo; flechas de ida y vuelta entre 1, 3 y 6, y entre 4 y 5. ¿Es de equivalencia? Clases y $A/R$.`,
    pasos: [
      P`**Reflexiva:** los seis vértices tienen lazo.`,
      P`**Simétrica:** cada flecha tiene su vuelta (1 y 6, 1 y 3, 3 y 6, 4 y 5).`,
      P`**Transitiva:** 1, 3 y 6 están todos unidos entre sí; 4 y 5 entre sí; el 2 solo consigo mismo. No hay un camino de dos pasos sin su atajo. **Es de equivalencia.**`,
      P`Clases: $[1] = \{1, 3, 6\} = [3] = [6]$, $[2] = \{2\}$, $[4] = \{4, 5\} = [5]$.`,
      P`$A/R = \{\{1, 3, 6\}, \{2\}, \{4, 5\}\}$: una **partición** de $A$. Es lo que se concluye: las clases de una equivalencia siempre parten al conjunto.`,
    ],
    probar: relacionEditor({ elementos: ['1', '2', '3', '4', '5', '6'], matriz: '101001/010000/101001/000110/000110/101001', editable: false }) },
  { n: '10 ii', titulo: '¿Equivalencia, orden o ninguna?', leccion: 'orden',
    enunciado: P`$B = \{1, \dots, 6\}$, $R_2 = \{(1,3), (1,6), (1,4), (1,5), (2,3), (2,4), (2,6), (2,5), (3,6), (3,5), (3,4), (6,5), (4,5)\}$.`,
    pasos: [
      P`$R_2$ no tiene ningún par $(x, x)$: **no es reflexiva**. Entonces no es de equivalencia ni de orden amplio (las dos piden reflexividad).`,
      P`Sí es antisimétrica (ningún par tiene su vuelta) y transitiva (por ejemplo, $(3,6)$ y $(6,5)$ están, y $(3,5)$ también). Es un orden **estricto**, como $<$.`,
      P`Si se le agregan los seis lazos, queda un orden amplio. Relativos: de 1, $\{1, 3, 4, 5, 6\}$; de 2, $\{2, 3, 4, 5, 6\}$; de 3, $\{3, 4, 5, 6\}$; de 4, $\{4, 5\}$; de 5, $\{5\}$; de 6, $\{5, 6\}$.`,
      P`Hasse: 1 y 2 abajo, los dos debajo de 3; 4 y 6 sobre 3; 5 arriba de todo. **Máximo:** 5. **Mínimo:** no tiene (1 y 2 son minimales y no son comparables). También 4 y 6 son no comparables: el orden es **parcial**.`,
    ],
    probar: hasseAnimado({ elementos: ['1', '2', '3', '4', '5', '6'], matriz: '101111/011111/001111/000110/000010/000011' }), pie: 'R₂ con los lazos agregados.' },
  { n: '11', titulo: 'Inclusión entre conjuntos', leccion: 'orden',
    enunciado: P`$A = \{\{a\}, \{b\}, \{c\}, \{a, d\}, \{a, b\}, \{a, b, c\}\}$ con $X \leq Y \Leftrightarrow X \subseteq Y$. Clasificar la relación, digrafo y Hasse.`,
    pasos: [
      P`La inclusión es reflexiva ($X \subseteq X$), antisimétrica (si $X \subseteq Y$ e $Y \subseteq X$, son iguales) y transitiva: **orden amplio**.`,
      P`Sucesores inmediatos: $\{a\}$ está justo debajo de $\{a, d\}$ y de $\{a, b\}$; $\{b\}$ debajo de $\{a, b\}$; $\{a, b\}$ y $\{c\}$ debajo de $\{a, b, c\}$.`,
      P`No hay máximo: $\{a, d\}$ y $\{a, b, c\}$ están arriba y no son comparables. No hay mínimo: $\{a\}$, $\{b\}$ y $\{c\}$ son minimales. El orden es parcial.`,
    ],
    probar: hasseAnimado({ elementos: ['a', 'b', 'c', 'ad', 'ab', 'abc'], matriz: '100111/010011/001001/000100/000011/000001' }), pie: 'Cada vértice es un conjunto: «ab» es {a, b}.' },
  { n: '12 a', titulo: '¿Es una relación de orden?', leccion: 'orden',
    enunciado: P`La relación de matriz $M_{R_1}$ con filas $1001$, $0101$, $1110$, $0001$ en $\{1, 2, 3, 4\}$.`,
    pasos: [
      P`**Reflexiva:** la diagonal es toda 1.`,
      P`**Antisimétrica:** no hay dos 1 simétricos fuera de la diagonal: $(1,4)$ está y $(4,1)$ no; $(3,1)$ está y $(1,3)$ no; etcétera.`,
      P`**Transitiva:** $(3, 1)$ y $(1, 4)$ están, pero $(3, 4)$ no. Falla.`,
      P`**No es de orden.** Con $M_R \odot M_R$ se ve igual: tiene un 1 en $(3, 4)$ donde $M_R$ tiene un 0.`,
    ],
    probar: relacionEditor({ elementos: ['1', '2', '3', '4'], matriz: '1001/0101/1110/0001', editable: true, foco: 'transitiva' }), pie: 'Tocá el casillero (3, 4) para agregar el par que falta y mirá qué cambia.' },
];
