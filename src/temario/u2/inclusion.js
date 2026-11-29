// Unidad 2 · Lección 2: inclusión y conjunto potencia.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto } from '../redaccion.js';
import { potenciaVisor } from '../../widgets/u2.js';

export function contenido() {
  return [
    seccion('inclusion', 'Un conjunto dentro de otro', X`
      ${def('Inclusión', P`$A$ está **incluido** en $B$ (o es **subconjunto** de $B$) si cada elemento de $A$ es también
        elemento de $B$. Se escribe $A \subseteq B$: $\ \forall x\ (x \in A \Rightarrow x \in B)$.`)}

      Si además en $B$ hay algún elemento que no está en $A$, se dice que $A$ es **subconjunto propio** de $B$ y se
      escribe $A \subset B$.

      ${TABLA`
        Conjuntos | Relación | Por qué
        $A = \{4, 2, 3\}$, $B = \{2, 3, 4, 5\}$ | $A \subseteq B$ y también $A \subset B$ | Todo elemento de $A$ está en $B$, y a $B$ le sobra el 5.
        $A = \{5, 2, 3, 4\}$, $B = \{2, 3, 4, 5\}$ | $A \subseteq B$, y además $A = B$ | Tienen los mismos elementos.
        $\N$ y $\Z$ | $\N \subset \Z$ | Todo natural es entero, y hay enteros que no son naturales.
        $\R$ y $\Z$ | $\R \nsubseteq \Z$ | $\tfrac12$ es real y no es entero.
      `}

      ${clave(P`Para probar $A \subseteq B$ hay que revisar **todos** los elementos de $A$. Para probar
        $A \nsubseteq B$ alcanza con **uno** que esté en $A$ y no en $B$: es el contraejemplo de un «para todo».`)}

      ${resuelto('Con una ecuación', P`Sean $A = \{\,x \in \R \;/\; x^2 - 3x + 2 = 0\,\}$ y $B = \{1, 2, 4\}$. ¿$A \subseteq B$? ¿$B \subseteq A$?`,
        T`Primero se escribe $A$ por extensión. Las soluciones de $x^2 - 3x + 2 = 0$ son $x = 1$ y $x = 2$: $A = \{1, 2\}$.`,
        T`$1 \in B$ y $2 \in B$: todos los elementos de $A$ están en $B$. Entonces $A \subseteq B$.`,
        T`Al revés no: $4 \in B$ pero $4^2 - 3 \cdot 4 + 2 = 6 \neq 0$, así que $4 \notin A$. Entonces $B \nsubseteq A$.`)}
    `),

    seccion('propiedades', 'Propiedades de la inclusión', X`
      Para cualquier conjunto $A$ de un universo $U$:

      ${TABLA`
        Propiedad | Por qué
        $\varnothing \subseteq A$ | «Si $x \in \varnothing$, entonces $x \in A$» tiene antecedente siempre falso: el condicional es verdadero para todo $x$.
        $A \subseteq A$ | «Si $x \in A$, entonces $x \in A$» es verdadero siempre.
        $A \subseteq U$ | «$x \in U$» es verdadero siempre: el consecuente nunca falla.
        $A = B \iff A \subseteq B \ \land\ B \subseteq A$ | Tener los mismos elementos es estar incluido cada uno en el otro.
        Si $A \subseteq B$ y $B \subseteq C$, entonces $A \subseteq C$ | Encadenando los dos condicionales (silogismo hipotético).
      `}

      ${ej('Para qué sirve la cuarta', P`Es la forma estándar de demostrar que dos conjuntos son iguales: se prueba la
        inclusión en un sentido y después en el otro. A eso se le llama **doble inclusión**.`)}
    `),

    seccion('pertenece', '∈ no es ⊆', X`
      Son dos relaciones distintas y se confunden todo el tiempo:

      - $\in$ relaciona un **elemento** con un conjunto: $2 \in \{1, 2, 3\}$.
      - $\subseteq$ relaciona un **conjunto** con otro conjunto: $\{2\} \subseteq \{1, 2, 3\}$.

      La cosa se complica porque un conjunto puede ser elemento de otro. $A = \{\{1, 2\}, \{1, 3\}, \{2\}, \{3\}\}$ tiene
      cuatro elementos, y cada uno es un conjunto.

      ${TABLA`
        @compacta
        Con $A = \{1, 2, \{3\}\}$ | ¿Verdadero? | Por qué
        $2 \in A$ | Sí | $2$ es uno de los tres elementos.
        $\{2\} \subseteq A$ | Sí | El único elemento de $\{2\}$ está en $A$.
        $\{2\} \in A$ | No | $\{2\}$ no figura en la lista de elementos.
        $\{3\} \in A$ | Sí | $\{3\}$ sí figura: es el tercer elemento.
        $3 \in A$ | No | En la lista está $\{3\}$, no $3$.
        $\{3\} \subseteq A$ | No | Pediría $3 \in A$.
        $\varnothing \subseteq A$ | Sí | El vacío está incluido en todo conjunto.
      `}

      ${ojo('Con el vacío', P`$\varnothing \subseteq \{\varnothing\}$ (siempre) y también $\varnothing \in \{\varnothing\}$ (porque es su
        elemento). Pero $\varnothing \notin \varnothing$: el vacío no tiene elementos.`)}
    `),

    seccion('potencia', 'El conjunto potencia', X`
      ${def('Conjunto potencia', P`El **conjunto potencia** de $A$, $P(A)$, es el conjunto de todos los subconjuntos de $A$:
        $\ X \in P(A) \iff X \subseteq A$. Siempre contiene a $\varnothing$ y al propio $A$.`)}

      ${fig('Todos los subconjuntos', potenciaVisor({ elementos: ['a', 'b', 'c'] }), 'Agregá o sacá elementos y mirá cómo se duplica la cantidad de subconjuntos.')}

      ${def('Teorema', P`Si $|A| = n$, entonces $|P(A)| = 2^n$.`)}

      La cantidad de subconjuntos de cada cardinal es la que muestra la figura: para $|A| = 4$ hay $1, 4, 6, 4$ y $1$.
      Son los números combinatorios $C(4, k)$, que vas a ver en la última lección de la unidad.

      ${ej('Dos casos raros', P`$P(\varnothing) = \{\varnothing\}$ tiene **un** elemento ($2^0 = 1$). Y
        $P(\{\varnothing\}) = \{\varnothing, \{\varnothing\}\}$ tiene dos ($2^1 = 2$).`)}

      ${ojo('Los elementos de $P(A)$ son conjuntos', P`Si $A = \{x, y, z\}$, entonces $\{x\} \in P(A)$ pero $x \notin P(A)$. Y
        $\{z, y\} \in P(A)$, mientras que $\{z, y\} \subseteq A$. Del TP 2, ejercicio 2: $\varnothing \in P(A)$ y también $\varnothing \subseteq P(A)$, las dos son verdaderas.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'Completá con el símbolo que corresponde: $\\N \\ \\dots\\ \\Z$', o: ['$\\in$', '$\\subset$', '$\\nsubseteq$', '$=$'], c: 1, e: 'Todo natural es entero y hay enteros que no son naturales: inclusión estricta.' },
  { tipo: 'vf', p: '$\\{a\\} \\subseteq \\{a, b\\}$', c: true, e: 'El único elemento de $\\{a\\}$ está en $\\{a, b\\}$.' },
  { tipo: 'vf', p: '$a \\subseteq \\{a, b\\}$', c: false, e: '$a$ es un elemento, no un conjunto: lo correcto es $a \\in \\{a, b\\}$.' },
  { tipo: 'vf', p: 'Con $A = \\{\\,x \\in \\Z \\;/\\; x = 3k\\,\\}$ y $C = \\{\\,x \\in \\Z \\;/\\; x = 6k\\,\\}$ ($k$ entero), se cumple $C \\subseteq A$.', c: true,
    e: 'Todo múltiplo de 6 es múltiplo de 3 ($6k = 3 \\cdot 2k$). Al revés no: $3 \\in A$ y $3 \\notin C$.' },
  { tipo: 'num', p: 'Si $|A| = 5$, ¿cuántos elementos tiene $P(A)$?', r: 32, e: '$2^5 = 32$.' },
  { tipo: 'num', p: 'Sea $A = \\{u, v, x, y\\}$. ¿Cuántos elementos de $P(A)$ tienen cardinal 2?', r: 6, pista: 'Listalos: $\\{u, v\\}$, $\\{u, x\\}$…', e: '$\\{u,v\\}, \\{u,x\\}, \\{u,y\\}, \\{v,x\\}, \\{v,y\\}, \\{x,y\\}$: son 6.' },
  { tipo: 'opcion', p: 'Con $A = \\{x, y, z, v, w\\}$, ¿cuál es verdadera?', o: ['$x \\in P(A)$', '$\\{x\\} \\in P(A)$', '$\\{x\\} \\subseteq P(A)$', '$x \\subseteq A$'], c: 1,
    e: '$\\{x\\}$ es un subconjunto de $A$, así que es un elemento de $P(A)$.' },
  { tipo: 'multi', p: 'Con $A = \\{1, \\{2\\}\\}$, marcá **todas** las verdaderas.', o: ['$1 \\in A$', '$\\{1\\} \\subseteq A$', '$2 \\in A$', '$\\{2\\} \\in A$', '$\\varnothing \\subseteq A$'], c: [0, 1, 3, 4],
    e: 'Los elementos de $A$ son $1$ y $\\{2\\}$. El $2$ suelto no es elemento.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(2, 8);
    return { tipo: 'num', p: `Un conjunto tiene ${n} elementos. ¿Cuántos subconjuntos tiene?`, r: 2 ** n, e: `$2^{${n}} = ${2 ** n}$, contando al vacío y al propio conjunto.` };
  } },
  { tipo: 'vf', p: 'Si $A \\subseteq B$ y $B \\subseteq A$, entonces $A = B$.', c: true, e: 'Es la doble inclusión: cada elemento de uno está en el otro.' },
];
