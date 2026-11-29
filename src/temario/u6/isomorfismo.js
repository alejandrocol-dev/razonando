// Unidad 6 · Lección 5: isomorfismo de grafos y árboles no dirigidos.

import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, metodo, nota } from '../redaccion.js';
import { isomorfismoVisor, arbolProbador } from '../../widgets/u6.js';
import { ISO_PENTAGONO, LISTA_ISO } from './figuras.js';

const PRUEBA_ARBOL = { V: '1 2 3 4 5 6 7', candidatas: '1-2 1-3 2-4 2-5 3-6 3-7 4-5 6-7 5-6', iniciales: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'],
  pos: { 1: [190, 40], 2: [110, 125], 3: [270, 125], 4: [60, 230], 5: [150, 230], 6: [230, 230], 7: [320, 230] } };

export function contenido() {
  return [
    seccion('iso', 'Dos dibujos del mismo grafo', X`
      Como la forma del dibujo no importa, el mismo grafo puede verse muy distinto. Un pentágono y una estrella de cinco
      puntas son, como grafos, lo mismo: cinco vértices en ronda, cada uno unido a dos.

      ${def('Grafos isomorfos', X`
        $G_1 = (V_1, A_1, \varphi_1)$ y $G_2 = (V_2, A_2, \varphi_2)$ son **isomorfos** si existe una función **biyectiva**
        $f : V_1 \to V_2$ que conserva las adyacencias:

        $$\{v, w\} \in A_1 \;\Rightarrow\; \{f(v), f(w)\} \in A_2$$

        A vértices adyacentes les corresponden vértices adyacentes (y, si hay paralelas, la misma cantidad de aristas).
      `)}

      ${fig('Llevar un dibujo al otro', isomorfismoVisor({ uno: ISO_PENTAGONO[0], dos: ISO_PENTAGONO[1], lista: LISTA_ISO }),
        'Con el botón, los vértices de G₁ se mueven hasta el lugar de su imagen en G₂: queda el mismo dibujo. Probá los otros pares.')}
    `),

    seccion('invariantes', 'Invariantes: para decir que no', X`
      Si dos grafos son isomorfos, todo lo que se pueda contar en uno se cuenta igual en el otro. Esas características se
      llaman **invariantes**:

      ${TABLA`
        @compacta
        Invariante | Ejemplo
        Cantidad de vértices y de aristas | $|V_1| = |V_2|$, $|A_1| = |A_2|$
        Sucesión de grados | 3, 3, 2, 2, 2 en los dos
        Lazos y aristas paralelas | la misma cantidad
        Ciclos de cada longitud | triángulos, cuadrados…
        Conexidad | los dos conexos, o los dos no
      `}

      ${clave(P`Los invariantes son condiciones **necesarias**, no suficientes. Si **uno** no coincide, los grafos no son isomorfos. Si coinciden
        todos, todavía hay que encontrar la función $f$.`)}

      ${metodo('Investigar un isomorfismo', X`
        1. Comparar invariantes: vértices, aristas, grados, ciclos cortos.
        2. Si alguno no coincide: **no son isomorfos**, y ese invariante es la justificación.
        3. Si coinciden, buscar $f$: emparejar vértices del mismo grado y con vecinos de los mismos grados.
        4. Verificar que cada arista de $G_1$ va a una arista de $G_2$ (o comparar las matrices de adyacencia reordenadas).
      `)}

      ${resuelto('K₃,₃ y el prisma', P`Los dos tienen 6 vértices, 9 aristas y todos los vértices de grado 3. ¿Son isomorfos?`,
        P`Vértices, aristas y grados coinciden: con eso no alcanza para decidir.`,
        P`El prisma tiene dos triángulos (las dos tapas). $K_{3,3}$ es bipartito: no tiene ciclos de longitud impar, y en particular ningún triángulo.`,
        P`La cantidad de ciclos de longitud 3 es un invariante y no coincide: **no son isomorfos**.`)}

      ${ojo('Mismos grados no alcanza', P`$C_6$ y dos triángulos sueltos tienen 6 vértices de grado 2 y 6 aristas. Pero uno es conexo y el otro no.`)}
    `),

    seccion('arboles', 'Árboles', X`
      ${def('Árbol no dirigido', P`Un grafo es un **árbol** si es **conexo y acíclico** (no tiene ciclos). Un árbol con un solo vértice es trivial.
        Un vértice de grado 1 se llama **hoja** (o pendiente).`)}

      ${teo('Propiedades de los árboles', X`
        Si $G$ es un árbol:

        - Entre dos vértices hay **un único** camino elemental.
        - Todas sus aristas son puentes: sacar cualquiera lo desconecta.
        - Agregar una arista nueva crea un ciclo.
        - $|V| = |A| + 1$.
      `)}

      ${fig('Poner y sacar aristas', arbolProbador(PRUEBA_ARBOL), 'Arranca como árbol. Agregá una de las punteadas: aparece un ciclo. Sacá una de las llenas: se parte.')}

      ${resuelto('TP 6, ejercicio 14', P`Verdadero o falso, justificando.`,
        P`**a)** Existe un árbol de 21 vértices y 19 aristas: **falso**. Un árbol de 21 vértices tiene exactamente 20 aristas.`,
        P`**b)** Si un grafo tiene 21 vértices y 20 aristas, es un árbol: **falso**. Puede tener un ciclo y un vértice aislado; $|V| = |A| + 1$ es necesaria, no suficiente.`,
        P`**c)** En un árbol no existen puentes: **falso**. Es al revés: todas sus aristas son puentes.`,
        P`**d)** En un árbol no hay vértices de grado 1: **falso**. Todo árbol con al menos dos vértices tiene por lo menos dos hojas.`,
        P`**e)** Si un grafo tiene lazos, no es árbol: **verdadero**. Un lazo es un ciclo de longitud 1.`)}

      ${nota('Para los árboles dirigidos y con raíz, ver la lección 7.')}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'Para probar que dos grafos **no** son isomorfos alcanza con…', o: ['mostrar un invariante que no coincida', 'mostrar que tienen los mismos grados', 'dibujarlos distinto', 'probar una función cualquiera que no conserve adyacencias'], c: 0, e: 'Una función que no sirve no prueba nada: podría haber otra. Un invariante distinto sí lo prueba.' },
  { tipo: 'vf', p: 'Si dos grafos tienen la misma cantidad de vértices, de aristas y la misma sucesión de grados, son isomorfos.', c: false, e: 'Son condiciones necesarias, no suficientes: $K_{3,3}$ y el prisma coinciden en todo eso y no son isomorfos.' },
  { tipo: 'vf', p: 'Un pentágono y una estrella de cinco puntas (dibujada de un solo trazo) son grafos isomorfos.', c: true, e: 'Los dos son $C_5$: cinco vértices en ronda.' },
  { tipo: 'gen', generar: (az) => { const n = az.entero(5, 60); return { tipo: 'num', p: `¿Cuántas aristas tiene un árbol de ${n} vértices?`, r: n - 1, e: `$|A| = |V| - 1 = ${n - 1}$.` }; } },
  { tipo: 'vf', p: 'Existe un árbol de 21 vértices y 19 aristas.', c: false, e: 'Tendría que tener 20.' },
  { tipo: 'vf', p: 'En un árbol, todas las aristas son puentes.', c: true, e: 'Si una no lo fuera, sus extremos seguirían unidos por otro camino, y con ella habría un ciclo.' },
  { tipo: 'opcion', p: 'Un grafo conexo tiene 10 vértices y 10 aristas. Entonces…', o: ['tiene exactamente un ciclo', 'es un árbol', 'no tiene ciclos', 'no puede existir'], c: 0, e: 'Un árbol de 10 vértices tendría 9 aristas: la arista de más forma un ciclo.' },
  { tipo: 'opcion', p: '¿Cuál es un invariante bajo isomorfismo?', o: ['La cantidad de triángulos', 'El nombre de los vértices', 'La posición de los vértices en el dibujo', 'El largo de las aristas'], c: 0, e: 'Los ciclos de cada longitud se conservan; los nombres y el dibujo no importan.' },
  { tipo: 'vf', p: 'Si un grafo tiene un lazo, no es un árbol.', c: true, e: 'El lazo es un ciclo.' },
];
