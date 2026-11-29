// Unidad 4 · Lección 4: propiedades de las relaciones.

import { X, P, TABLA, seccion, def, ej, ojo, clave, fig, nota } from '../redaccion.js';
import { relacionEditor } from '../../widgets/u4.js';

const EJEMPLOS = [
  ['Reflexiva', ['1', '2', '3'], '101/110/101'], ['No reflexiva', ['1', '2', '3'], '101/100/101'], ['Simétrica', ['1', '2', '3'], '011/110/100'], ['Antisimétrica', ['1', '2', '3'], '001/111/000'],
  ['Transitiva', ['1', '2', '3'], '001/111/000'], ['No transitiva', ['1', '2', '3'], '011/111/100'], ['Fig. 4.10', ['1', '2', '3', '4'], '1010/0110/1110/0001'], ['Pág. 25', ['a', 'b', 'c', 'd', 'e'], '11111/01100/00000/00011/00001'],
];

export function contenido() {
  return [
    seccion('explorar', 'Cuatro propiedades', X`
      Una relación definida en un conjunto puede cumplir, o no, cuatro propiedades. Con ellas se arman las dos
      familias de relaciones más importantes de la materia: las de equivalencia y las de orden.

      ${fig('Probá con cada ejemplo', relacionEditor({ elementos: ['1', '2', '3'], matriz: '101/110/101', ver: ['propiedades'], lista: EJEMPLOS, foco: 'reflexiva' }),
        'Tocá cada propiedad para ver por qué se cumple o qué par la rompe. Modificá la matriz y volvé a mirar.')}
    `),

    seccion('reflexiva', 'Reflexiva', X`
      ${def('Reflexiva', P`$R$ es reflexiva si **cada** elemento está relacionado consigo mismo: $\ \forall x \in A,\ (x, x) \in R$.`)}

      ${TABLA`
        | En el digrafo | En la matriz
        **Reflexiva** | Todos los vértices tienen lazo | La diagonal es toda $1$
        **No reflexiva** | A algún vértice le falta el lazo | Algún $0$ en la diagonal
        **Arreflexiva** | Ningún vértice tiene lazo | La diagonal es toda $0$
      `}

      ${ojo('No reflexiva no es arreflexiva', P`Negar «todos tienen lazo» da «alguno no tiene», no «ninguno tiene». Una relación con
        lazos en unos vértices y en otros no es *no reflexiva* y tampoco es *arreflexiva*.`)}
    `),

    seccion('simetrica', 'Simétrica y antisimétrica', X`
      ${def('Simétrica', P`$R$ es simétrica si cada vez que $x$ se relaciona con $y$, también $y$ se relaciona con $x$:
        $\ \forall x, y \in A,\ [(x, y) \in R \Rightarrow (y, x) \in R]$.`)}

      ${def('Antisimétrica', P`$R$ es antisimétrica si dos elementos **distintos** nunca están relacionados en los dos sentidos:
        $\ \forall x, y \in A,\ [(x, y) \in R \land (y, x) \in R \Rightarrow x = y]$.`)}

      ${TABLA`
        | En el digrafo | En la matriz
        **Simétrica** | Entre dos vértices distintos hay dos flechas (ida y vuelta) o ninguna | Es simétrica respecto de la diagonal: $m_{ij} = m_{ji}$
        **Antisimétrica** | Entre dos vértices distintos hay a lo sumo una flecha | Para $i \neq j$, $m_{ij}$ y $m_{ji}$ no valen $1$ los dos
        **Asimétrica** | Lo mismo, y además sin lazos | Lo mismo, y la diagonal toda $0$
      `}

      ${ojo('No son opuestas', P`Antisimétrica no quiere decir «no simétrica». La igualdad $\{(1,1), (2,2), (3,3)\}$ es simétrica **y**
        antisimétrica a la vez. Y una relación con $(1, 2), (2, 1)$ y $(1, 3)$ no es ninguna de las dos. Los lazos no molestan a ninguna.`)}
    `),

    seccion('transitiva', 'Transitiva', X`
      ${def('Transitiva', P`$R$ es transitiva si cada vez que $x$ se relaciona con $y$, e $y$ con $z$, también $x$ se relaciona con $z$:
        $\ \forall x, y, z \in A,\ [(x, y) \in R \land (y, z) \in R \Rightarrow (x, z) \in R]$. Los tres no tienen por qué ser distintos.`)}

      En el digrafo: cada vez que hay una trayectoria de longitud 2 de $x$ a $z$, tiene que estar la flecha directa
      de $x$ a $z$. Como $R^2$ es justamente la relación «se llega en dos pasos», queda una prueba con matrices:

      ${def('Con matrices', P`$R$ es transitiva si y solo si $M_R$ **domina** a $M_{R^2} = M_R \odot M_R$. Es decir, $M_R \geq M_{R^2}$: todo
        $1$ del cuadrado booleano ya estaba en la matriz.`)}

      ${ej('Una que engaña', P`En $A = \{1, 2, 3\}$, $R = \{(1, 2), (2, 1)\}$ parece inofensiva, pero no es transitiva: de $(1, 2)$ y
        $(2, 1)$ tendría que salir $(1, 1)$, y no está. En la definición, $x$ y $z$ pueden ser el mismo elemento.`)}

      ${clave(P`Para afirmar que una propiedad se cumple hay que revisar todos los casos; para negarla alcanza con un
        contraejemplo: un vértice sin lazo, una flecha sin vuelta, o dos flechas encadenadas sin la directa.`)}

      ${nota('La cátedra aclara que en el curso se trabaja con cuatro propiedades: reflexiva, simétrica, antisimétrica y transitiva. Las variantes (arreflexiva, asimétrica, atransitiva) se nombran pero no se piden.')}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En la matriz de una relación reflexiva…', o: ['la diagonal es toda $0$', 'la diagonal es toda $1$', 'la matriz es simétrica', 'todas las entradas valen $1$'], c: 1, e: 'Cada par $(x, x)$ está en la relación.' },
  { tipo: 'multi', p: 'En $A = \\{1, 2, 3\\}$, sea $R = \\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\\}$. Marcá **todas** las propiedades que cumple.', o: ['Reflexiva', 'Simétrica', 'Antisimétrica', 'Transitiva'], c: [0, 1, 3],
    e: 'Tiene todos los lazos, cada flecha tiene su vuelta y no falta ningún atajo. No es antisimétrica: $1$ y $2$ están relacionados en los dos sentidos.' },
  { tipo: 'multi', p: 'En $\\Z$, la relación «$x \\le y$». Marcá **todas** las propiedades que cumple.', o: ['Reflexiva', 'Simétrica', 'Antisimétrica', 'Transitiva'], c: [0, 2, 3],
    e: '$x \\le x$ siempre; si $x \\le y$ e $y \\le x$ entonces $x = y$; y si $x \\le y \\le z$ entonces $x \\le z$. No es simétrica: $1 \\le 2$ pero $2 \\not\\le 1$.' },
  { tipo: 'multi', p: 'En $\\Z$, la relación «$x < y$». Marcá **todas** las propiedades que cumple.', o: ['Reflexiva', 'Simétrica', 'Antisimétrica', 'Transitiva'], c: [2, 3],
    e: 'Ningún número es menor que sí mismo. Es antisimétrica porque nunca pasa $x < y$ e $y < x$ a la vez: el antecedente es siempre falso.' },
  { tipo: 'opcion', p: 'En $A = \\{1, 2, 3\\}$, $R = \\{(1, 2), (2, 3)\\}$ no es transitiva porque…', o: ['falta $(1, 1)$', 'falta $(2, 1)$', 'falta $(1, 3)$', 'falta $(3, 3)$'], c: 2, e: 'Están $(1, 2)$ y $(2, 3)$: tendría que estar el atajo $(1, 3)$.' },
  { tipo: 'vf', p: 'Una relación puede ser simétrica y antisimétrica a la vez.', c: true, e: 'Por ejemplo, la igualdad: solo tiene lazos.' },
  { tipo: 'vf', p: 'Si una relación no es simétrica, entonces es antisimétrica.', c: false, e: 'Con $(1, 2)$, $(2, 1)$ y $(1, 3)$ no es simétrica (falta $(3, 1)$) ni antisimétrica (por $1$ y $2$).' },
  { tipo: 'opcion', p: 'Con matrices, $R$ es transitiva si y solo si…', o: ['$M_R$ es simétrica', '$M_R \\geq M_R \\odot M_R$', '$M_R \\odot M_R \\geq M_R$', '$M_R$ tiene la diagonal en $1$'], c: 1, e: 'Todo par que se alcanza en dos pasos ya tiene que estar en la relación.' },
  { tipo: 'opcion', p: 'La relación vacía ($R = \\varnothing$) en $A = \\{1, 2\\}$ es…', o: ['reflexiva', 'simétrica, antisimétrica y transitiva, pero no reflexiva', 'solo transitiva', 'ninguna de las cuatro'], c: 1,
    e: 'Sin pares, los tres condicionales tienen antecedente falso y se cumplen. Pero para ser reflexiva tendría que contener $(1, 1)$ y $(2, 2)$.' },
];
