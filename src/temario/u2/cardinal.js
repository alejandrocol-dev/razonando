// Unidad 2 · Lección 5: particiones, producto cartesiano y cardinal de la unión.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, teo } from '../redaccion.js';
import { particionVisor, productoVisor, encuesta } from '../../widgets/u2.js';

export function contenido() {
  return [
    seccion('particion', 'Partir un conjunto', X`
      ${def('Partición', X`
        Sean $A_1, A_2, \dots, A_k$ subconjuntos **no vacíos** de $A$. La familia $\{A_1, A_2, \dots, A_k\}$ es una
        **partición** de $A$ si:

        1. La unión de todos da $A$: $\ A_1 \cup A_2 \cup \dots \cup A_k = A$.
        2. Son disjuntos de a dos: $\ A_i \cap A_j = \varnothing$ para todo $i \neq j$.
      `)}

      En criollo: cada elemento de $A$ queda en un bloque, y solo en uno. Los pares y los impares son una partición
      de $\Z$; los alumnos de un curso repartidos en comisiones, también.

      ${fig('¿Es una partición?', particionVisor({ bloques: '{0,1,2,3}, {4,5,6}, {7}, {8,9}',
        lista: [['Act. 2.8 a', '{0,1,2,3}, {3,4,5,6}, {6,7,8,9}'], ['Act. 2.8 b', '{0,1,2,3}, {4,5,6}, {7}, {8,9}'], ['Act. 2.8 c', '{0,2,4,6,8}, {0,3,6,9}'], ['Falta uno', '{0,1,2}, {3,4,5}, {6,7,8}']] }),
      'El conjunto es A = {0, 1, …, 9}. Cada color es un bloque; en rojo, los elementos que están en más de uno; punteados, los que quedaron sueltos.')}

      ${ojo('Una partición es un conjunto de conjuntos', P`$\{\{6\}, \{12, 18\}, \{24\}\}$ es **una** partición de $\{6, 12, 18, 24\}$ con tres
        bloques, no «tres particiones». Y $\{\{6\}, \{\ \}, \{12\}, \{18\}, \{24\}\}$ no es partición, porque tiene un bloque vacío.`)}
    `),

    seccion('producto', 'Producto cartesiano', X`
      ${def('Producto cartesiano', P`El **producto cartesiano** de $A$ y $B$ es el conjunto de todos los **pares ordenados** con
        primera componente en $A$ y segunda en $B$: $\ A \times B = \{\,(x, y) \;/\; x \in A \land y \in B\,\}$.`)}

      ${fig('Todos los pares', productoVisor({ A: ['1', '2', '3'], B: ['a', 'b'] }))}

      ${teo('', P`Si $|A| = n$ y $|B| = m$, entonces $|A \times B| = n \cdot m$.`)}

      ${ojo('Un par no es un conjunto', P`En un par ordenado importa el orden: $(1, a) \neq (a, 1)$, y $(1, a) \in A \times B$ pero
        $(a, 1) \in B \times A$. Además los elementos de $A \times B$ son pares, no elementos de $A$: por eso $A \nsubseteq A \times B$.`)}

      Cuando los dos conjuntos son el mismo se escribe $A^2 = A \times A$. El más famoso es $\R^2$, el plano: cada punto es un par $(x, y)$.
    `),

    seccion('union', 'Contar una unión', X`
      Si $A$ y $B$ son **disjuntos**, contar su unión es sumar: $|A \cup B| = |A| + |B|$. Si comparten elementos, la
      suma cuenta dos veces a los de la intersección, y hay que restarlos una vez.

      ${teo('Principio de inclusión-exclusión', P`Para dos conjuntos finitos cualesquiera: $\ |A \cup B| = |A| + |B| - |A \cap B|$.`)}

      ${TABLA`
        @compacta
        Otras cuentas útiles | De dónde sale
        $|A - B| = |A| - |A \cap B|$ | $A$ se parte en $A - B$ y $A \cap B$, que son disjuntos.
        $|A'| = |U| - |A|$ | $U$ se parte en $A$ y $A'$.
        $|A| = |A_1| + \dots + |A_k|$ | si $\{A_1, \dots, A_k\}$ es una partición de $A$.
      `}

      ${resuelto('Fútbol y básquet', P`En un aula hay 40 alumnos: 30 practican fútbol, 25 practican básquet y 2 no practican
        deportes. ¿Cuántos practican al menos un deporte? ¿Cuántos practican los dos?`,
        T`Sean $F$ y $B$ los que practican fútbol y básquet. «Al menos uno» es $F \cup B$; «ninguno» es $(F \cup B)'$.`,
        T`$|F \cup B| = |U| - |(F \cup B)'| = 40 - 2 = 38$ practican al menos un deporte.`,
        T`De la fórmula se despeja la intersección: $|F \cap B| = |F| + |B| - |F \cup B| = 30 + 25 - 38 = 17$.`,
        T`17 alumnos practican los dos deportes.`)}
    `),

    seccion('encuestas', 'Tres conjuntos: problemas de encuesta', X`
      Con tres conjuntos se suma, se restan las tres intersecciones de a dos (que se contaron dos veces) y se vuelve
      a sumar la triple (que se sumó tres veces y se restó tres):

      $$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$

      Para responder preguntas del tipo «¿cuántos eligieron solo…?» conviene completar el diagrama **desde el
      centro hacia afuera**. Este es el ejemplo de la cátedra: 110 personas eligen destinos de viaje.

      ${fig('Completar el diagrama', encuesta({ nombres: ['B', 'T', 'S'], rotulos: ['Bariloche', 'Tafí del Valle', 'Ushuaia'], datos: { A: 72, B: 60, C: 52, AB: 30, AC: 28, BC: 36, ABC: 16, U: 110 } }),
        'Cambiá los datos para resolver otro problema: los números de cada región se recalculan solos.')}

      ${resuelto('Del TP 2, ejercicio 9: cuando falta la triple', P`De 150 pasajeros, 28 prefieren no beber. A 48 les gusta el té, a 78
        el vino y a 66 el jugo; 33 eligieron té y vino, 35 vino y jugo, y 27 té y jugo. ¿Cuántos gustan de las tres? ¿Cuántos toman solo té?`,
        T`Los que eligieron alguna bebida son $|T \cup V \cup J| = 150 - 28 = 122$.`,
        T`En la fórmula, la incógnita es la triple: $122 = 48 + 78 + 66 - 33 - 35 - 27 + x = 97 + x$.`,
        T`$x = 25$: a 25 personas les gustan las tres bebidas.`,
        T`Solo té: a los 48 se les restan los que comparten. Té y vino sin jugo: $33 - 25 = 8$; té y jugo sin vino: $27 - 25 = 2$; las tres: $25$.`,
        T`$48 - 8 - 2 - 25 = 13$ personas toman solo té.`)}

      ${clave(P`«Solo $A$», «$A$ y $B$ pero no $C$», «exactamente dos»: todas esas preguntas se responden sumando regiones
        del diagrama ya completo. Lo difícil es llenarlo bien; lo demás es leer.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'num', p: 'Con $A = \\{a, e, i, o, u\\}$ y $B = \\{u, v, w, x, y, z\\}$, ¿cuánto vale $|A \\cup B|$?', r: 10, e: '$|A| + |B| - |A \\cap B| = 5 + 6 - 1 = 10$: la $u$ está en los dos.' },
  { tipo: 'opcion', p: 'Sea $A = \\{a, b, c, d, e, f, g, h, i, j, k\\}$. ¿Cuál de estas familias es una partición de $A$?', o: ['$\\{\\{a,b,c,d\\}, \\{e,f,g\\}, \\{i\\}, \\{g,h,j,k\\}\\}$', '$\\{\\{a,b,c,d\\}, \\{e,f,g\\}, \\{i,j,k\\}\\}$', '$\\{\\{a,c,e\\}, \\{g,i,k\\}, \\{b,d,f,h,j\\}\\}$', 'Ninguna'], c: 2,
    e: 'En la primera, $g$ está en dos bloques. En la segunda falta $h$. La tercera cubre todo sin repetir.' },
  { tipo: 'vf', p: '$\\{\\{12, 18\\}, \\{24\\}\\}$ es una partición de $A = \\{6, 12, 18, 24\\}$.', c: false, e: 'Falta el 6: la unión de los bloques no da todo $A$.' },
  { tipo: 'num', p: 'Si $|A| = 3$ y $|B| = 2$, ¿cuántos elementos tiene $A \\times B$?', r: 6, e: '$3 \\cdot 2 = 6$ pares ordenados.' },
  { tipo: 'vf', p: 'Con $A = \\{1, 2, 3\\}$ y $B = \\{a, b\\}$: $(1, a) \\in A \\times B \\ \\land\\ (a, 1) \\in A \\times B$.', c: false, e: 'La primera parte es verdadera, pero $(a, 1)$ tiene las componentes al revés: pertenece a $B \\times A$. La conjunción es falsa.' },
  { tipo: 'gen', generar: (az) => {
    const i = az.entero(3, 12); const a = i + az.entero(5, 20); const b = i + az.entero(5, 20);
    return { tipo: 'num', p: `En un curso, ${a} alumnos rindieron Álgebra, ${b} rindieron Discreta y ${i} rindieron las dos. ¿Cuántos rindieron al menos una?`, r: a + b - i, e: `$${a} + ${b} - ${i} = ${a + b - i}$.` };
  } },
  { tipo: 'num', p: 'En una encuesta a 900 alumnos: 320 hablan inglés, 225 diseñan páginas web y 520 usan Office; 80 hablan inglés y diseñan web, 45 diseñan web y usan Office, 157 hablan inglés y usan Office, y 35 hacen las tres cosas. ¿Cuántos **no** hacen ninguna?', r: 82,
    pista: 'Primero la unión de los tres; después el complemento.', e: '$320 + 225 + 520 - 80 - 45 - 157 + 35 = 818$ hacen al menos una; $900 - 818 = 82$ no hacen ninguna.' },
  { tipo: 'num', p: 'Con los mismos datos, ¿cuántos hablan inglés pero **no** diseñan web ni usan Office?', r: 118, pista: 'Restale a los 320 las tres regiones de inglés que comparten con otro.', e: 'Inglés y web sin Office: $80 - 35 = 45$; inglés y Office sin web: $157 - 35 = 122$; los tres: $35$. Queda $320 - 45 - 122 - 35 = 118$.' },
  { tipo: 'num', p: 'En una exposición, 34 estudiantes recibieron premios: $|B| = 15$, $|Q| = 13$, $|F| = 21$, $|B \\cap Q| = 6$, $|B \\cap F| = 8$ y $|B \\cap Q \\cap F| = 2$. ¿Cuánto vale $|Q \\cap F|$?', r: 3,
    pista: 'Los 34 son la unión. Planteá la fórmula con $|Q \\cap F| = x$.', e: '$34 = 15 + 13 + 21 - 6 - 8 - x + 2 = 37 - x$, así que $x = 3$.' },
  { tipo: 'vf', p: 'Para cualquier par de conjuntos finitos, $|A \\cup B| = |A| + |B|$.', c: false, e: 'Solo si son disjuntos. En general hay que restar $|A \\cap B|$.' },
];
