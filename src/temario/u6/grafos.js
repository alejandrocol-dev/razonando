// Unidad 6 · Lección 1: grafos, vértices, aristas, grados y subgrafos.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, nota } from '../redaccion.js';
import { grafoDefinicion, gradosVisor, subgrafoVisor } from '../../widgets/u6.js';
import { TP1_II, TP3 } from './figuras.js';

const MULTI = { V: '1 2 3 4 5', A: [['1', '2', 'a1'], ['1', '2', 'a2'], ['2', '3', 'a3'], ['3', '3', 'a4'], ['3', '1', 'a5'], ['3', '4', 'a6']],
  pos: { 1: [70, 80], 2: [70, 220], 3: [220, 150], 4: [330, 80], 5: [330, 230] } };

export function contenido() {
  return [
    seccion('que', 'Puntos y líneas', X`
      Un mapa de rutas, una red de computadoras, las amistades de un curso: en todos hay **cosas** y **conexiones**
      entre ellas. Un grafo se queda solo con eso. No importa dónde está cada punto ni cómo se dibuja cada línea:
      importa quién está unido con quién.

      ${def('Grafo', X`
        Dados dos conjuntos finitos $V \neq \varnothing$ y $A$, un **grafo** es una terna $G = (V, A, \varphi)$, donde
        $\varphi$ es una función que a cada elemento de $A$ le asigna un conjunto de uno o dos elementos de $V$:

        $$\varphi : A \to \big\{\{u, v\} : u, v \in V\big\}$$

        Los elementos de $V$ son los **vértices** (o nodos) y los de $A$, las **aristas** (o lados). Si
        $\varphi(a) = \{u, v\}$, la arista $a$ une $u$ con $v$: esos son sus **extremos**.
      `)}

      ${fig('La función de incidencia y el dibujo', grafoDefinicion(TP1_II),
        'El grafo ii del ejercicio 1 del TP 6. Cada columna de la tabla es una arista; tocala y se marca en el dibujo.')}

      ${ojo('El dibujo no es el grafo', P`La posición de los vértices, el largo o la forma de las líneas no tienen ninguna importancia.
        Dos dibujos muy distintos pueden ser el mismo grafo: lo único que cuenta es $\varphi$. Los vértices de los gráficos de esta
        guía se pueden arrastrar: el grafo no cambia.`)}
    `),

    seccion('vocabulario', 'Vértices y aristas: el vocabulario', X`
      ${TABLA`
        Término | Significa
        **Adyacentes** (vértices) | hay una arista que los une
        **Incidente** | la arista $a$ incide en $v$ si $v$ es uno de sus extremos
        **Adyacentes** (aristas) | tienen un extremo en común
        **Lazo** (bucle) | una arista que une un vértice consigo mismo: $\varphi(a) = \{v\}$
        **Paralelas** | dos o más aristas con los mismos extremos
        **Vértice aislado** | no es adyacente a ningún otro
        **Grafo simple** | no tiene lazos ni aristas paralelas
        **Multígrafo** | tiene lazos o aristas paralelas
      `}

      ${fig('Un multígrafo', grafoDefinicion(MULTI),
        'a1 y a2 son paralelas y a4 es un lazo: es un multígrafo. El 5 está aislado.')}

      ${nota('Si |V| = 1 y A = ∅, el grafo se llama trivial: un solo punto, sin líneas.')}
    `),

    seccion('grados', 'El grado de un vértice', X`
      ${def('Grado', P`El **grado** de un vértice $v$, $g(v)$, es la cantidad de aristas que inciden en él. **Un lazo cuenta dos veces**:
        sale del vértice y vuelve a entrar. Un vértice de grado 0 está aislado; uno de grado 1 se llama **pendiente**.`)}

      ${teo('Propiedad de los grados', X`
        En todo grafo $G = (V, A, \varphi)$,

        $$\sum_{v \in V} g(v) = 2\,|A|$$

        Cada arista suma 1 al grado de cada uno de sus dos extremos (un lazo suma 2 al suyo): en total, cada arista aporta 2.
      `)}

      ${fig('Sacá aristas y mirá la suma', gradosVisor(MULTI), 'Cada arista que sacás baja la suma en 2, sea un lazo o no.')}

      ${clave(P`Como la suma de los grados es par, **la cantidad de vértices de grado impar siempre es par**. No existe un grafo con
        exactamente un vértice (o tres, o cinco) de grado impar.`)}

      ${resuelto('TP 6, ejercicio 10 a', P`Un grafo tiene 7 vértices y 12 aristas: un vértice de grado 3, dos de grado 5 y tres de grado 2. ¿Cuál es el grado del séptimo?`,
        P`Por la propiedad, la suma de los siete grados es $2 \cdot 12 = 24$.`,
        P`Los seis conocidos suman $3 + 2 \cdot 5 + 3 \cdot 2 = 19$.`,
        P`El séptimo tiene grado $24 - 19 = 5$.`)}

      ${resuelto('TP 6, ejercicio 9 b', P`¿Existe un grafo de 12 vértices con dos de grado 4, tres de grado 1, cuatro de grado 2 y tres aislados?`,
        P`Son $2 + 3 + 4 + 3 = 12$ vértices: la cuenta de vértices cierra.`,
        P`La suma de los grados sería $2 \cdot 4 + 3 \cdot 1 + 4 \cdot 2 + 3 \cdot 0 = 19$.`,
        P`19 es impar, y la suma de los grados siempre es $2|A|$, par. **No existe** (hay tres vértices de grado impar).`)}
    `),

    seccion('subgrafos', 'Subgrafos', X`
      ${def('Subgrafo', X`
        $G_1 = (V_1, A_1, \varphi_1)$ es un **subgrafo** de $G = (V, A, \varphi)$ si $V_1 \subseteq V$, $A_1 \subseteq A$ y $\varphi_1$
        es la restricción de $\varphi$ a $A_1$ (cada arista conserva sus extremos). Todo grafo es subgrafo de sí mismo.
      `)}

      ${def('Subgrafos que se obtienen suprimiendo', X`
        - $\widetilde{G}_v$: se suprime el vértice $v$ **y todas las aristas que inciden en él**.
        - $\widetilde{G}_a$: se suprime solo la arista $a$; sus extremos quedan.
        - $\widetilde{G}_B$ y $\widetilde{G}_E$: lo mismo con un conjunto de vértices $B \subseteq V$ o de aristas $E \subseteq A$.
      `)}

      ${fig('Suprimir vértices y aristas', subgrafoVisor(TP3), 'El grafo del ejercicio 3 del TP 6, con las aristas numeradas del 1 al 12.')}

      ${resuelto('TP 6, ejercicio 3', P`Obtener $\widetilde{G}_c$, $\widetilde{G}_9$, $\widetilde{G}_{V_2}$ con $V_2 = \{a, g\}$ y $\widetilde{G}_{A_2}$ con $A_2 = \{7, 10, 8\}$.`,
        P`$\widetilde{G}_c$: se va $c$ con las aristas 2, 4, 5, 6 y 9. Quedan $V_1 = \{a, b, d, e, f, g\}$ y $A_1 = \{1, 3, 7, 8, 10, 11, 12\}$.`,
        P`$\widetilde{G}_9$: solo se va la arista 9 (de $a$ a $c$). Los siete vértices quedan.`,
        P`$\widetilde{G}_{V_2}$: se van $a$ y $g$, y con ellos las aristas 1, 3, 9, 8 y 10. Quedan $\{b, c, d, e, f\}$ y $\{2, 4, 5, 6, 7, 11, 12\}$.`,
        P`$\widetilde{G}_{A_2}$: se van las aristas 7, 8 y 10. Quedan los siete vértices, pero $g$ queda **aislado**: sus dos aristas eran 8 y 10.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'vf', p: 'En un grafo, la posición de los vértices en el dibujo forma parte de su definición.', c: false, e: 'Un grafo es $(V, A, \\varphi)$: solo importa qué vértices une cada arista.' },
  { tipo: 'opcion', p: 'Si $\\varphi(a_4) = \\{3\\}$, la arista $a_4$ es…', o: ['un lazo', 'una arista paralela', 'un vértice aislado', 'una arista colgante'], c: 0, e: 'Une el vértice 3 consigo mismo.' },
  { tipo: 'num', p: 'Un vértice tiene un lazo y otras dos aristas que llegan a vértices distintos. ¿Cuál es su grado?', r: 4, pista: 'El lazo cuenta dos veces.', e: '$2 + 1 + 1 = 4$.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(5, 9);
    const gs = Array.from({ length: n }, () => az.entero(1, 5));
    if (gs.reduce((x, y) => x + y, 0) % 2) gs[0] += 1;
    const s = gs.reduce((x, y) => x + y, 0);
    return { tipo: 'num', p: `Los grados de los vértices de un grafo son ${gs.join(', ')}. ¿Cuántas aristas tiene?`, r: s / 2, e: `La suma de los grados es ${s} $= 2|A|$, así que $|A| = ${s / 2}$.` };
  } },
  { tipo: 'vf', p: 'Existe un grafo con 5 vértices cuyos grados son 3, 3, 2, 2, 1.', c: false, e: 'La suma es 11, impar. Tendría tres vértices de grado impar, y eso es imposible.' },
  { tipo: 'num', p: 'TP 6, ejercicio 1 ii: $V = \\{a, \\dots, h\\}$, $\\varphi$: $\\{a,c\\}, \\{a,b\\}, \\{d,c\\}, \\{b,d\\}, \\{e,a\\}, \\{e,d\\}, \\{f,e\\}, \\{e,g\\}, \\{f,g\\}$. ¿Cuál es el grado de $e$?', r: 4, e: '$e$ es extremo de $a_5$, $a_6$, $a_7$ y $a_8$.' },
  { tipo: 'multi', p: 'Marcá lo que hace que un grafo sea un **multígrafo**.', o: ['Tener un lazo', 'Tener aristas paralelas', 'Tener un vértice aislado', 'Tener un vértice de grado impar'], c: [0, 1], e: 'Simple = sin lazos y sin paralelas. Los aislados y los grados impares no tienen nada que ver.' },
  { tipo: 'opcion', p: 'En el grafo del ejercicio 3 del TP 6 (vértice $g$ con las aristas 8 y 10), ¿qué le pasa a $g$ en $\\widetilde{G}_{\\{8, 10\\}}$?', o: ['Desaparece', 'Queda aislado', 'Queda con un lazo', 'Sigue con grado 2'], c: 1, e: 'Suprimir aristas no borra vértices: $g$ se queda, pero sin aristas.' },
  { tipo: 'vf', p: 'Al suprimir un vértice $v$ se suprimen también todas las aristas que inciden en $v$.', c: true, e: 'Una arista no puede quedar sin uno de sus extremos.' },
  { tipo: 'gen', generar: (az) => {
    const n = az.entero(6, 10); const A = az.entero(n + 2, 2 * n); const k = az.entero(2, 4);
    const otros = 2 * A - k * (n - 1);
    if (otros < 0) return { tipo: 'num', p: `Un grafo tiene ${n} vértices y ${A} aristas. ¿Cuánto suman los grados?`, r: 2 * A, e: `$2 \\cdot ${A} = ${2 * A}$.` };
    return { tipo: 'num', p: `Un grafo tiene ${n} vértices y ${A} aristas. ${n - 1} vértices tienen grado ${k}. ¿Cuál es el grado del que falta?`, r: otros, e: `$2 \\cdot ${A} - ${n - 1} \\cdot ${k} = ${otros}$.` };
  } },
];
