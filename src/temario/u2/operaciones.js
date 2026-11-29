// Unidad 2 · Lección 3: operaciones entre conjuntos y diagramas de Venn.

import { X, P, T, TABLA, seccion, def, ojo, clave, fig, metodo, resuelto } from '../redaccion.js';
import { vennGaleria, vennExpresion, vennPintar, conjuntosConcretos } from '../../widgets/u2.js';
import { conjunto, porExtension } from '../../widgets/practica.js';
import { analizar, evaluar, aTex } from '../../conjuntos/conjuntos.js';

const U20 = Array.from({ length: 20 }, (_, i) => i + 1);

export function contenido() {
  return [
    seccion('operaciones', 'Las cinco operaciones', X`
      Cada operación entre conjuntos es un conectivo de la unidad 1 disfrazado: decide si un elemento $x$ entra en el
      resultado según en cuáles de los conjuntos está.

      ${TABLA`
        Operación | Símbolo | $x$ está en el resultado si… | Conectivo
        Unión | $A \cup B$ | $x \in A \lor x \in B$ | disyunción
        Intersección | $A \cap B$ | $x \in A \land x \in B$ | conjunción
        Diferencia | $A - B$ | $x \in A \land x \notin B$ | conjunción con una negación
        Complemento | $A'$ | $x \notin A$ | negación
        Diferencia simétrica | $A \oplus B$ | $x \in A \veebar x \in B$ | disyunción excluyente
      `}

      ${vennGaleria([['A ∪ B', 'en A, en B o en los dos'], ['A ∩ B', 'en los dos a la vez'], ['A − B', 'en A y no en B'], ['A′', 'fuera de A'], ['A ⊕ B', 'en uno solo de los dos']])}

      Tres relaciones que salen de las definiciones y se usan todo el tiempo:

      $$A - B = A \cap B' \qquad\quad A' = U - A \qquad\quad A \oplus B = (A - B) \cup (B - A)$$

      ${ojo('La diferencia no conmuta', P`$A - B$ son los de $A$ que no están en $B$; $B - A$, los de $B$ que no están en $A$.
        Son conjuntos distintos (y disjuntos). Además $A - B - C$ se lee de izquierda a derecha: $(A - B) - C$.`)}
    `),

    seccion('venn', 'Diagramas de Venn y regiones', X`
      En un **diagrama de Venn** el universo es un rectángulo y cada conjunto, una curva cerrada. Dos conjuntos
      cortan el universo en $4$ regiones y tres, en $8$: una por cada combinación de «está» y «no está».

      ${fig('De la expresión a la región', vennExpresion({ expresion: '(A ∪ B) ∩ C′', conjuntos: ['A', 'B', 'C'], editable: true,
        lista: ['A ∩ B′ ∩ C′', '(A ∪ B) ∩ C', '(C ∪ B) − A', 'A − B − C', '(A ∪ B ∪ C)′', 'A ⊕ B ⊕ C', 'A′ ∩ B'] }),
      'Escribí con las teclas o con el teclado: también vale u para ∪, n para ∩, - para la diferencia y \' para el complemento.')}

      ${metodo('Sombrear una expresión a mano', X`
        1. Resolvé primero los paréntesis, de adentro hacia afuera.
        2. Para una unión, sombreá todo lo de los dos. Para una intersección, quedate solo con lo que está sombreado en ambos.
        3. Para un complemento, invertí: lo sombreado queda en blanco y lo blanco, sombreado.
      `)}
    `),

    seccion('concretos', 'Con conjuntos concretos', X`
      El mismo cálculo se hace elemento por elemento. Este es el ejemplo de la cátedra, con $U = \{1, 2, \dots, 20\}$:

      ${fig('Operar por extensión', conjuntosConcretos({ U: U20, expresion: 'A ∩ B',
        conjuntos: { A: U20.filter((n) => n < 9), B: U20.filter((n) => n % 2 === 0 && n <= 16), C: U20.filter((n) => n % 2 === 1 && n < 15) },
        definiciones: { A: '$n < 9$', B: 'pares, $n \\le 16$', C: 'impares, $n < 15$' },
        lista: ['A ∪ B', 'A ∩ B', 'A − B', 'A − B − C', 'A′ ∩ B′', 'A ⊕ B', 'A ⊕ B ⊕ C'] }),
      'Las fichas resaltadas son los elementos del resultado.')}

      ${resuelto('A ⊕ B ⊕ C, paso a paso', P`Con los conjuntos de la figura, calculá $A \oplus B \oplus C$.`,
        T`Se va de izquierda a derecha: primero $A \oplus B = (A - B) \cup (B - A)$.`,
        T`$A - B = \{1, 3, 5, 7\}$ (los de $A$ que no son pares) y $B - A = \{10, 12, 14, 16\}$. Entonces $A \oplus B = \{1, 3, 5, 7, 10, 12, 14, 16\}$.`,
        T`Ahora $(A \oplus B) \oplus C$ con $C = \{1, 3, 5, 7, 9, 11, 13\}$: se quedan los que están en uno solo. $1, 3, 5, 7$ están en los dos: se van.`,
        T`$A \oplus B \oplus C = \{9, 10, 11, 12, 13, 14, 16\}$.`)}
    `),

    seccion('formula', 'De la zona a la fórmula', X`
      El camino inverso: te dan una zona sombreada y hay que escribir su fórmula. Tocá regiones y mirá cómo se arma.

      ${fig('Sombreá y leé la fórmula', vennPintar({ conjuntos: ['A', 'B', 'C'] }), 'Cada región sola es una intersección; varias regiones se unen con ∪.')}

      ${metodo('Escribir la fórmula de una zona', X`
        1. Describí cada región sombreada diciendo dónde está y dónde no: «en $A$, no en $B$, no en $C$» es $A \cap B' \cap C'$.
        2. Si hay varias regiones, unilas con $\cup$.
        3. Después buscá una forma más corta: «todo $A$ menos lo que toca a $C$» es $A - C$.
      `)}

      ${clave(P`La misma zona tiene muchas fórmulas. $A \cap B' \cap C'$, $A - B - C$ y $A - (B \cup C)$ sombrean
        exactamente lo mismo. Dos expresiones representan el mismo conjunto cuando ocupan las mismas regiones.`)}
    `),
  ];
}

const OPS = ['A ∪ B', 'A ∩ B', 'A − B', 'B − A', 'A ⊕ B'];

export const practica = [
  { tipo: 'tarea', p: 'Sombreá $A - B$. Tocá las regiones.', montar: ({ resolver }) => vennPintar({ conjuntos: ['A', 'B'], objetivo: 'A − B', resolver }), e: 'Solo la parte de $A$ que queda fuera de $B$.' },
  { tipo: 'tarea', p: 'Sombreá $(A \\cup B) \\cap C\'$.', montar: ({ resolver }) => vennPintar({ conjuntos: ['A', 'B', 'C'], objetivo: '(A ∪ B) ∩ C′', resolver }),
    e: 'Todo lo de $A$ y de $B$ que no toca a $C$: tres regiones.' },
  { tipo: 'tarea', p: 'Sombreá $A\' \\cap B$ (con tres conjuntos en el diagrama).', montar: ({ resolver }) => vennPintar({ conjuntos: ['A', 'B', 'C'], objetivo: 'A′ ∩ B', resolver }),
    e: 'Lo de $B$ que está fuera de $A$, esté o no en $C$: dos regiones.' },
  { tipo: 'opcion', p: '$A - B$ es igual a…', o: ['$A \\cap B$', '$A \\cup B\'$', '$A \\cap B\'$', '$A\' \\cap B$'], c: 2, e: 'Estar en $A$ **y** no estar en $B$.' },
  { tipo: 'texto', p: 'Con $A = \\{1, 2, 3, 4\\}$ y $B = \\{3, 4, 5\\}$, calculá $A \\oplus B$.', ayuda: '{…, …}', r: conjunto(1, 2, 5), pista: 'Los que están en uno solo de los dos.', e: '$(A - B) \\cup (B - A) = \\{1, 2\\} \\cup \\{5\\} = \\{1, 2, 5\\}$.' },
  { tipo: 'gen', generar: (az) => {
    const U = [1, 2, 3, 4, 5, 6, 7, 8];
    const A = az.muestra(U, az.entero(3, 5)).sort((a, b) => a - b); const B = az.muestra(U, az.entero(3, 5)).sort((a, b) => a - b);
    const op = az.elegir(OPS); const arbol = analizar(op);
    const r = evaluar(arbol, { U, A, B });
    return { tipo: 'texto', p: `Con $A = \\{${A.join(', ')}\\}$ y $B = \\{${B.join(', ')}\\}$, calculá $${aTex(arbol)}$. (Si es vacío, escribí ∅.)`, ayuda: '{…, …}', r: conjunto(r), e: `${porExtension(r)}.` };
  } },
  { tipo: 'vf', p: 'Para cualquier par de conjuntos, $A - B = B - A$.', c: false, e: 'Solo pasa si $A = B$. Con $A = \\{1, 2\\}$ y $B = \\{2, 3\\}$: $A - B = \\{1\\}$ y $B - A = \\{3\\}$.' },
  { tipo: 'opcion', p: 'Con tres conjuntos, ¿cuántas regiones tiene el diagrama de Venn (contando la de afuera)?', o: ['3', '6', '7', '8'], c: 3, e: 'Cada elemento está o no está en cada uno de los tres: $2^3 = 8$ combinaciones.' },
  { tipo: 'opcion', p: 'Con $U$ = estudiantes, $A$ = «juega al fútbol», $B$ = «trabaja» y $C$ = «recibe una beca», ¿qué conjunto es $B \\cap A\' \\cap C\'$?', o: ['Los que trabajan, juegan al fútbol y tienen beca', 'Los que trabajan pero no juegan al fútbol ni tienen beca', 'Los que no trabajan', 'Los que trabajan o no juegan al fútbol'], c: 1,
    e: 'Está en $B$ y fuera de $A$ y de $C$. Es el mismo conjunto que $B - A - C$.' },
];
