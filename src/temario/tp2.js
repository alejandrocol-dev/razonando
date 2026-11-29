// TP 2 · Conjuntos y análisis combinatorio, resuelto paso a paso.

import { X, P } from './redaccion.js';
import { encuesta, particionVisor, seleccion } from '../widgets/u2.js';

export const intro = 'Conjuntos por extensión, particiones, encuestas con tres conjuntos y problemas de conteo: los ejercicios del TP 2, con los gráficos de la unidad.';

export const ejercicios = () => [
  { n: '1', titulo: 'Por extensión, disjuntos e inclusiones', leccion: 'conjuntos',
    enunciado: P`a) $A = \{x \in \Z \,/\, -1 < x < 3\}$ y $B = \{x \in \R \,/\, x^2 = 1\}$. b) $C = \{x \in \Z \,/\, |x| < 3\}$ y $D = \{x \in \Z \,/\, x^2 < 7\}$. ¿Son disjuntos? ¿Hay inclusiones?`,
    pasos: [
      P`**a)** Los enteros entre $-1$ y $3$, sin incluirlos: $A = \{0, 1, 2\}$. Los reales con $x^2 = 1$: $B = \{-1, 1\}$.`,
      P`$A \cap B = \{1\} \neq \varnothing$: **no son disjuntos**. Ninguno está incluido en el otro: $0 \in A$ pero $0 \notin B$, y $-1 \in B$ pero $-1 \notin A$.`,
      P`**b)** $|x| < 3$: $C = \{-2, -1, 0, 1, 2\}$. $x^2 < 7$: como $2^2 = 4 < 7$ y $3^2 = 9 > 7$, $D = \{-2, -1, 0, 1, 2\}$.`,
      P`$C = D$: no son disjuntos, y cada uno está incluido en el otro ($C \subseteq D$ y $D \subseteq C$).`,
    ] },
  { n: '7', titulo: '¿Es una partición?', leccion: 'cardinal',
    enunciado: P`$A = \{a, b, c, d, e, f, g, h, i, j, k\}$. ¿Cuáles son particiones de $A$? a) $\{\{a,b,c,d\}, \{e,f,g\}, \{i\}, \{g,h,j,k\}\}$ b) $\{\{a,b,c,d\}, \{e,f,g\}, \{i,j,k\}\}$ c) $\{\{a,c,e\}, \{g,i,k\}, \{b,d,f,h,j\}\}$ d) $\{\{c,e\}, \{a,h\}, \{g,i,k\}, \{b,d\}, \{f,j\}\}$`,
    pasos: [
      P`Una partición: bloques no vacíos, **disjuntos dos a dos**, cuya unión es todo $A$. Cada elemento tiene que estar en exactamente un bloque.`,
      P`**a)** $g$ está en dos bloques: **no** es partición.`,
      P`**b)** Falta $h$: la unión no es $A$. **No** es partición.`,
      P`**c)** Cada letra está en exactamente un bloque: **sí** es partición.`,
      P`**d)** También: los cinco bloques son disjuntos y juntos tienen las 11 letras. **Sí** es partición.`,
    ],
    probar: particionVisor({ A: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k'], bloques: '{a,b,c,d}, {e,f,g}, {i}, {g,h,j,k}',
      lista: ['{a,b,c,d}, {e,f,g}, {i}, {g,h,j,k}', '{a,b,c,d}, {e,f,g}, {i,j,k}', '{a,c,e}, {g,i,k}, {b,d,f,h,j}', '{c,e}, {a,h}, {g,i,k}, {b,d}, {f,j}'] }) },
  { n: '9', titulo: 'La encuesta de las bebidas', leccion: 'cardinal',
    enunciado: P`150 pasajeros: 28 no beben nada, 48 eligen té, 78 vino, 66 jugo; 33 té y vino, 35 vino y jugo, 27 té y jugo. i) ¿Cuántos eligen las tres? ii) ¿Solo té? iii) ¿Té y jugo? iv) ¿Ni té ni jugo?`,
    pasos: [
      P`Los que beben algo: $|T \cup V \cup J| = 150 - 28 = 122$.`,
      P`Inclusión-exclusión: $122 = 48 + 78 + 66 - 33 - 35 - 27 + x = 97 + x$, así que $x = |T \cap V \cap J| = $ **25**.`,
      P`**ii)** Solo té: $48 - 33 - 27 + 25 = $ **13** (a los de té se les restan los que también eligen vino o jugo, sin descontar dos veces a los 25).`,
      P`**iii)** Té y jugo (con o sin vino): el dato, **27**. Si se pregunta por «solo té y jugo»: $27 - 25 = 2$.`,
      P`**iv)** $|T \cup J| = 48 + 66 - 27 = 87$; ni té ni jugo: $150 - 87 = $ **63**.`,
    ],
    probar: encuesta({ nombres: ['T', 'V', 'J'], rotulos: ['Té', 'Vino', 'Jugo'], datos: { A: 48, B: 78, C: 66, AB: 33, AC: 27, BC: 35, ABC: 25, U: 150 } }),
    pie: 'El diagrama se completa de adentro hacia afuera: primero los 25 de las tres.' },
  { n: '10', titulo: 'Premios de ciencias', leccion: 'cardinal',
    enunciado: P`34 premiados. $|B| = 15$, $|Q| = 13$, $|F| = 21$, $|B \cap Q| = 6$, $|B \cap Q \cap F| = 2$, $|B \cap F| = 8$. i) ¿Cuántos recibieron exactamente dos premios? ii) ¿Cuántos solo el de Física?`,
    pasos: [
      P`Falta $|Q \cap F|$: $34 = 15 + 13 + 21 - 6 - 8 - |Q \cap F| + 2$, así que $|Q \cap F| = 3$.`,
      P`**i)** Exactamente dos: en cada intersección de a dos se descuentan los 2 que tienen los tres: $(6 - 2) + (8 - 2) + (3 - 2) = $ **11**.`,
      P`**ii)** Solo Física: $21 - 8 - 3 + 2 = $ **12**.`,
    ],
    probar: encuesta({ nombres: ['B', 'Q', 'F'], rotulos: ['Biología', 'Química', 'Física'], datos: { A: 15, B: 13, C: 21, AB: 6, AC: 8, BC: 3, ABC: 2, U: 34 } }) },
  { n: '11', titulo: 'Factoriales y números combinatorios', leccion: 'combinatoria',
    enunciado: P`a) $P(5, 3)$ b) $P(4) + P(3)$ c) $\dfrac{(n+1)!}{(n-1)!}$ d) $\binom{4}{3}$ e) $\binom{8}{8}$ f) $\binom{5}{3} + \binom{5}{2}$`,
    pasos: [
      P`**a)** $P(5, 3) = 5 \cdot 4 \cdot 3 = 60$. **b)** $4! + 3! = 24 + 6 = 30$.`,
      P`**c)** $(n+1)! = (n+1) \cdot n \cdot (n-1)!$, así que el cociente es $(n+1)\,n$.`,
      P`**d)** $\binom{4}{3} = \binom{4}{1} = 4$. **e)** $\binom{8}{8} = 1$.`,
      P`**f)** $10 + 10 = 20$. Es la fórmula de Stifel: $\binom{5}{3} + \binom{5}{2} = \binom{6}{3} = 20$.`,
    ] },
  { n: '12', titulo: 'Contar sin enumerar', leccion: 'combinatoria',
    enunciado: P`Una selección de los problemas de conteo del ejercicio 12.`,
    pasos: [
      P`**c)** Cadenas de 8 bits que empiezan con 11 y terminan con 00: quedan 4 bits libres, $2^4 = $ **16**.`,
      P`**e)** Dos de matemática (de 10), una de lenguaje (de 3) y dos de historia (de 4), en orden: $P(10, 2) \cdot 3 \cdot P(4, 2) = 90 \cdot 3 \cdot 12 = $ **3240**.`,
      P`**h)** Tres cifras distintas con 1 a 9: importa el orden y no se repite: $P(9, 3) = 9 \cdot 8 \cdot 7 = $ **504**. **k)** Si se pueden repetir: $9^3 = $ **729**.`,
      P`**l)** Cuatro cifras distintas: $P(9, 4) = $ **3024**. Si empieza con 3, quedan tres lugares para 8 cifras: $P(8, 3) = $ **336**.`,
      P`**m)** Tres exámenes de cinco: no importa el orden, $C(5, 3) = $ **10**. **n)** Grupos de 5 entre 30: $C(30, 5) = $ **142.506**.`,
      P`**ñ)** Ocho de diez preguntas: $C(10, 8) = 45$. Si las tres primeras son obligatorias, se eligen 5 de las otras 7: $C(7, 5) = $ **21**.`,
      P`**o)** Comité de 4 entre 12: $C(12, 4) = 495$. Con tres varones y dos mujeres: $C(9, 3) \cdot C(3, 2) = 84 \cdot 3 = $ **252**.`,
    ],
    probar: seleccion({ n: 9, r: 3, orden: true, repetir: false }), pie: 'Cambiá n y r, y si importa el orden o se puede repetir.' },
];
