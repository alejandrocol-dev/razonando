// Unidad 4 · Lección 6: relaciones de orden y diagrama de Hasse.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo, nota } from '../redaccion.js';
import { hasseAnimado, hasseFijo } from '../../widgets/u4.js';

const MASCARAS = [0, 1, 2, 4, 3, 5, 6, 7];
const DIV12 = [1, 2, 3, 4, 6, 12];
const EJEMPLOS = [
  ['≤₁ (pág. 37)', ['a', 'b', 'c', 'd'], '1111/0101/0111/0001'], ['≤₂ (pág. 37)', ['a', 'b', 'c', 'd', 'e'], '11111/01011/00111/00011/00001'],
  ['P({a, b, c}) con ⊆', ['∅', 'a', 'b', 'c', 'ab', 'ac', 'bc', 'X'], MASCARAS.map((i) => MASCARAS.map((j) => ((i & j) === i ? 1 : 0)).join('')).join('/')],
  ['Divisores de 12', DIV12.map(String), DIV12.map((i) => DIV12.map((j) => (j % i === 0 ? 1 : 0)).join('')).join('/')], ['Orden total', ['1', '2', '3', '4'], '1111/0111/0011/0001'],
];
// Un diagrama para practicar, con elementos 1 a 7: 6 abajo; 5 y 7 sobre 6; 1 sobre 5 y 7; 2 sobre 5; 3 sobre 7; 4 arriba de 1, 2 y 3.
const EJ = { elementos: ['1', '2', '3', '4', '5', '6', '7'], cubre: [[5, 4], [5, 6], [4, 0], [6, 0], [4, 1], [6, 2], [0, 3], [1, 3], [2, 3]] };

export function contenido() {
  return [
    seccion('que', 'Relaciones que ordenan', X`
      Las de equivalencia agrupan; las de orden **comparan**: dicen quién va antes que quién. Cambia una sola
      propiedad respecto de la lección anterior.

      ${def('Relación de orden amplio', X`
        $R$ en $A$ es de **orden amplio** si es:

        - **Reflexiva:** $\ \forall x \in A,\ (x, x) \in R$
        - **Antisimétrica:** $\ \forall x, y \in A,\ (x, y) \in R \land (y, x) \in R \Rightarrow x = y$
        - **Transitiva:** $\ \forall x, y, z \in A,\ (x, y) \in R \land (y, z) \in R \Rightarrow (x, z) \in R$

        El par $(A, R)$ se llama **conjunto ordenado**. La relación se suele escribir $\le$, y $x \le y$ se lee «$x$ precede o es igual a $y$».
      `)}

      ${TABLA`
        Conjunto ordenado | Qué compara
        $(\R, \le)$ | el orden usual de los números
        $(P(X), \subseteq)$ | la inclusión entre subconjuntos
        $(D_n, \mid)$ | «$x$ divide a $y$» entre los divisores de $n$
        Palabras con el orden lexicográfico | el orden del diccionario
      `}

      ${nota('El orden estricto (arreflexiva, asimétrica y transitiva, como < o ⊂) se menciona en el apunte pero no se estudia en este curso.')}
    `),

    seccion('comparables', 'Comparables: orden total o parcial', X`
      ${def('Elementos comparables', P`En $(A, \le)$, $x$ e $y$ son **comparables** si $x \le y$ o $y \le x$. Si no pasa ninguna de las dos,
        son **no comparables**.`)}

      ${def('Total o parcial', P`El orden es **total** (o lineal) si todo par de elementos es comparable; entonces $(A, \le)$ es una
        **cadena**. Si existe algún par no comparable, el orden es **parcial**.`)}

      ${ej('Uno de cada', X`
        - $(\N, \le)$ es un orden total: dados dos números, siempre uno es menor o igual que el otro.
        - $(P(\{a, b\}), \subseteq)$ es parcial: $\{a\}$ y $\{b\}$ no son comparables, porque ninguno está incluido en el otro.
      `)}
    `),

    seccion('hasse', 'El diagrama de Hasse', X`
      El digrafo de un orden tiene mucha tinta que no hace falta: los lazos están siempre, y muchas flechas se
      deducen de otras por transitividad. El **diagrama de Hasse** dibuja solo lo imprescindible.

      ${metodo('Del digrafo al diagrama', X`
        1. Se sacan los lazos.
        2. Se sacan las flechas que son consecuencia de la transitividad: si están $a \to b$ y $b \to c$, sobra $a \to c$.
        3. Se redibuja con las flechas apuntando hacia arriba, y se borran las puntas.
      `)}

      ${fig('Tres pasos', hasseAnimado({ elementos: ['a', 'b', 'c', 'd'], matriz: '1111/0101/0111/0001', lista: EJEMPLOS }),
        'Avanzá con las flechas. Probá con P({a, b, c}): de 27 flechas quedan 12, y aparece un cubo.')}

      ${clave(P`En un diagrama de Hasse, $x \le y$ si se puede subir de $x$ a $y$ siguiendo líneas, siempre hacia arriba. Dos
        elementos son no comparables cuando no hay un camino ascendente de uno al otro.`)}

      ${ej('Truco para armarlo a mano', P`Listá los pares del orden estricto (sin los lazos) y buscá, para cada elemento, sus **sucesores
        inmediatos**: los que lo siguen sin nadie en el medio. Con $\le_2$: $b$ y $c$ siguen a $a$; $d$ sigue a $b$ y a $c$; $e$ sigue a $d$.`)}
    `),

    seccion('extremos', 'Máximo y mínimo', X`
      ${def('Elementos extremos', X`
        En un conjunto ordenado $(A, \le)$:

        - $a$ es el **máximo** si todos lo preceden: $\ x \le a\ $ para todo $x \in A$.
        - $b$ es el **mínimo** si precede a todos: $\ b \le x\ $ para todo $x \in A$.
      `)}

      En el diagrama, el máximo es un elemento que está arriba de **todos** y el mínimo, uno que está debajo de todos.
      Pueden no existir.

      ${fig('Un diagrama sin mínimo', hasseFijo({ elementos: ['a', 'e', 'b', 'c', 'd'], cubre: [[0, 2], [1, 3], [2, 4], [3, 4]], alto: 230 }),
        'd es el máximo: todos lo preceden. No hay mínimo: a y e están abajo, pero no son comparables entre sí, así que ninguno precede a todos.')}

      ${ojo('Arriba no alcanza', P`Que un elemento no tenga a nadie encima no lo hace máximo: tiene que ser comparable con todos y mayor que
        todos. Si hay dos elementos «arriba de todo», no hay máximo.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'multi', p: 'Marcá las **tres** propiedades de una relación de orden amplio.', o: ['Reflexiva', 'Simétrica', 'Antisimétrica', 'Transitiva'], c: [0, 2, 3], e: 'Con simétrica en lugar de antisimétrica sería de equivalencia.' },
  { tipo: 'vf', p: '$(P(\\{a, b, c\\}), \\subseteq)$ es un orden total.', c: false, e: '$\\{a\\}$ y $\\{b\\}$ no son comparables: ninguno está incluido en el otro. Es un orden parcial.' },
  { tipo: 'opcion', p: 'En el conjunto de los divisores de 12 ordenado por «divide a», ¿cuáles **no** son comparables?', o: ['$2$ y $4$', '$3$ y $6$', '$4$ y $6$', '$1$ y $12$'], c: 2, e: '$4$ no divide a $6$ y $6$ no divide a $4$. En cambio $2 \\mid 4$, $3 \\mid 6$ y $1 \\mid 12$.' },
  { tipo: 'opcion', p: 'En el diagrama de Hasse de los divisores de 12, ¿quiénes están justo encima del $2$?', o: ['$4$ y $6$', '$4$, $6$ y $12$', 'solo $4$', '$3$ y $4$'], c: 0, e: 'Los sucesores inmediatos: $2 \\mid 4$ y $2 \\mid 6$ sin nadie en el medio. El $12$ queda más arriba.' },
  { tipo: 'tarea', p: 'Mirá el diagrama de Hasse de un orden en $A = \\{1, 2, \\dots, 7\\}$ y respondé: ¿cuál es el **máximo**?', montar: ({ resolver }) => {
    const el = hasseFijo(EJ);
    const fila = document.createElement('div'); fila.className = 'opciones vf';
    ['4', '6', 'No tiene'].forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opcion'; b.textContent = t; b.onclick = () => resolver(i === 0, 'Buscá un elemento al que se pueda subir desde todos los demás.'); fila.append(b); });
    el.append(fila);
    return el;
  }, e: 'El $4$: desde cualquier otro elemento se puede subir hasta él. El mínimo es el $6$.' },
  { tipo: 'opcion', p: 'En un diagrama de Hasse con dos elementos «arriba de todo» que no están unidos entre sí, el conjunto…', o: ['tiene dos máximos', 'no tiene máximo', 'tiene como máximo al de la izquierda', 'no es un conjunto ordenado'], c: 1, e: 'El máximo tiene que estar por encima de **todos**, y esos dos no son comparables entre sí.' },
  { tipo: 'opcion', p: 'Al pasar del digrafo al diagrama de Hasse, ¿qué flechas se sacan en el segundo paso?', o: ['Los lazos', 'Las que salen por transitividad', 'Las que apuntan hacia abajo', 'Ninguna'], c: 1, e: 'Si están $a \\to b$ y $b \\to c$, la flecha $a \\to c$ se sobreentiende.' },
  { tipo: 'vf', p: 'En un orden total, el diagrama de Hasse es una sola línea vertical.', c: true, e: 'Todos son comparables: forman una cadena.' },
  { tipo: 'num', p: 'El digrafo de $(P(\\{a, b\\}), \\subseteq)$ tiene 9 flechas contando los lazos. ¿Cuántas líneas tiene su diagrama de Hasse?', r: 4, pista: 'Sacá los 4 lazos y la flecha de $\\varnothing$ a $\\{a, b\\}$, que sale por transitividad.', e: '$\\varnothing$–$\\{a\\}$, $\\varnothing$–$\\{b\\}$, $\\{a\\}$–$\\{a, b\\}$ y $\\{b\\}$–$\\{a, b\\}$: un rombo.' },
];
