// Unidad 6 · Lección 8: recorridos de árboles binarios y notaciones prefija, infija y posfija.

import { h } from '../../nucleo/dom.js';
import { X, P, TABLA, seccion, def, teo, ej, ojo, clave, fig, resuelto, metodo, nota, rico } from '../redaccion.js';
import { recorridos, expresionVisor, reduccionVisor, arbolBinarioFijo } from '../../widgets/u6.js';
import { ab, preorden, entreorden, posorden, etiquetas, analizar, aPrefija, aPosfija, aInfija } from '../../grafos/arboles.js';
import { LISTA_RECORRIDOS, TP22_T2, EXPRESIONES } from './figuras.js';

// Para comparar respuestas escritas a mano: sin espacios ni comas, y con los símbolos de la cátedra.
const ALIAS = { '-': '−', '–': '−', '*': '×', '·': '×', '/': '÷', ':': '÷', '^': '↑' };
const limpio = (t) => [...String(t).toLowerCase().replace(/[\s,;]+/g, '')].map((c) => ALIAS[c] ?? c).join('');
const igual = (meta) => (t) => limpio(t) === limpio(meta);
const enunciado = (texto, nodo) => h('div', {}, h('p', {}, rico(texto)), nodo);

// Un árbol binario al azar con las letras dadas (cada vértice nuevo cuelga de un lugar libre).
function arbolAlAzar(az, letras) {
  const raiz = ab(letras[0]);
  const libres = [[raiz, 'i'], [raiz, 'd']];
  letras.slice(1).forEach((l) => {
    const k = az.entero(0, libres.length - 1);
    const [padre, lado] = libres.splice(k, 1)[0];
    padre[lado] = ab(l);
    libres.push([padre[lado], 'i'], [padre[lado], 'd']);
  });
  return raiz;
}
const RECORRIDO = { preorden: preorden, entreorden: entreorden, posorden: posorden };

export function contenido() {
  return [
    seccion('recorrer', 'Visitar todos los vértices', X`
      Recorrer un árbol es visitar cada vértice una vez, siguiendo una regla, y anotar el orden. En los árboles binarios
      posicionales hay tres reglas clásicas. Las tres son **recursivas**: se aplican igual a cada subárbol.

      ${metodo('Los tres recorridos', X`
        Para un árbol binario posicional con raíz $r$:

        - **Preorden:** visitar $r$; recorrer en preorden $T(r_i)$; recorrer en preorden $T(r_d)$.
        - **Entreorden** (orden simétrico): recorrer $T(r_i)$; visitar $r$; recorrer $T(r_d)$.
        - **Posorden:** recorrer $T(r_i)$; recorrer $T(r_d)$; visitar $r$.

        Si un subárbol no existe, ese paso se saltea.
      `)}

      ${fig('Los tres recorridos, paso a paso', recorridos({ arbol: LISTA_RECORRIDOS[0][1], lista: LISTA_RECORRIDOS }),
        'El nombre dice cuándo se visita la raíz: antes (pre), entre (entre) o después (pos) de sus subárboles.')}

      ${clave(P`El truco del contorno: dibujá una línea que rodee el árbol por afuera, empezando a la izquierda de la raíz. En **preorden** se anota
        cada vértice al pasar por su izquierda; en **entreorden**, al pasar por debajo; en **posorden**, al pasar por su derecha.`)}

      ${resuelto('TP 6, ejercicio 22, árbol T₂', X`
        Raíz $b$; hijos de $b$: $e$ (izquierdo) y $a$ (derecho); hijos de $e$: $d$ y $j$; $d$ tiene solo un hijo derecho, $h$; $a$ tiene solo un hijo derecho, $c$;
        hijos de $c$: $f$ y $g$; $g$ tiene solo un hijo izquierdo, $i$.

        ${arbolBinarioFijo(TP22_T2)}
      `,
        P`**Preorden:** $b$, después todo el subárbol de $e$ ($e, d, h, j$) y después el de $a$ ($a, c, f, g, i$). Queda $b\ e\ d\ h\ j\ a\ c\ f\ g\ i$.`,
        P`**Entreorden:** el subárbol de $e$ en entreorden ($d\ h\ e\ j$), después $b$, después el de $a$ ($a\ f\ c\ i\ g$). Queda $d\ h\ e\ j\ b\ a\ f\ c\ i\ g$.`,
        P`**Posorden:** el de $e$ ($h\ d\ j\ e$), el de $a$ ($f\ i\ g\ c\ a$) y al final $b$. Queda $h\ d\ j\ e\ f\ i\ g\ c\ a\ b$.`,
        P`Cuidado con $d$: su único hijo es **derecho**. En entreorden, $d$ va antes que $h$; si $h$ fuera hijo izquierdo, iría después.`)}
    `),

    seccion('expresiones', 'Una expresión es un árbol', X`
      Una operación binaria tiene un operador y dos argumentos: es un árbol binario con el operador en la raíz. Una expresión
      entera es un árbol con los **operadores** en los vértices internos y los **números y variables** en las hojas.

      ${metodo('Armar el árbol de una expresión', X`
        1. La raíz es el **operador principal**: la última operación que se hace.
        2. Sus hijos izquierdo y derecho son los árboles de los argumentos de la izquierda y de la derecha.
        3. Un argumento que es un número o una variable es una hoja.
        4. Se repite hasta terminar.
      `)}

      ${fig('De la expresión al árbol', expresionVisor({ lista: EXPRESIONES }),
        'Escribí una expresión (también se puede escribir en notación prefija o posfija, con espacios entre los símbolos). Tocá ▶ en cada notación.')}

      ${TABLA`
        @compacta
        Notación infija | Notación usual
        $a \div b$ | $\frac{a}{b}$
        $a \uparrow n$ | $a^{n}$
        $a \uparrow (1 \div n)$ | $a^{1/n} = \sqrt[n]{a}$
      `}

      ${nota('Los operadores de la cátedra: + − × ÷ y ↑ (potencia). Al escribir valen también - * / y ^. La multiplicación se puede dejar implícita: 5(1 + x), 3x.')}
    `),

    seccion('notaciones', 'Prefija, infija y posfija', X`
      ${def('Las tres notaciones', X`
        Cada recorrido del árbol de una expresión da una manera de escribirla:

        - **Prefija** (o polaca): el preorden. El operador va **antes** de sus argumentos: $\div\ a\ 2$.
        - **Infija:** el entreorden. El operador va **entre** sus argumentos, y casi siempre hacen falta paréntesis: $a \div 2$.
        - **Posfija:** el posorden. El operador va **después**: $a\ 2\ \div$.
      `)}

      ${clave(P`La prefija y la posfija **no necesitan paréntesis**: el orden de los símbolos alcanza para saber qué se opera con qué. Por eso
        las usan las calculadoras y los compiladores.`)}

      ${resuelto('TP 6, ejercicio 24 i', P`Identificar la notación de $2\ 5\ 2\ a \uparrow \div + b\ c - 2 \uparrow -$, armar el árbol y dar las otras dos.`,
        P`Empieza con números y termina con un operador: es **posfija**.`,
        P`Se lee de izquierda a derecha con una pila: cada operador toma los dos últimos resultados. $2\ a \uparrow$ es $2^a$; $5\ (2^a) \div$ es $\frac{5}{2^a}$;
          $2\ (\ldots) +$ es $2 + \frac{5}{2^a}$; $b\ c\ -$ es $b - c$; $(b - c)\ 2\ \uparrow$ es $(b - c)^2$; el último $-$ resta los dos.`,
        P`Expresión: $2 + \dfrac{5}{2^{a}} - (b - c)^{2}$. La raíz es el último $-$.`,
        P`**Prefija:** $- + 2 \div 5 \uparrow 2\ a \uparrow - b\ c\ 2$.`,
        P`**Infija:** $(2 + (5 \div (2 \uparrow a))) - ((b - c) \uparrow 2)$.`)}
    `),

    seccion('evaluar', 'Evaluar sin paréntesis', X`
      Una expresión prefija o posfija se puede calcular a mano por etapas: en cada una se resuelven todas las operaciones
      que ya tienen sus dos números.

      ${fig('Por etapas', reduccionVisor({ lista: [['Pág. 58 a', ['× − + 3 4 − 7 2 ÷ 12 × 3 − 6 4']], ['Pág. 58 b (x = 2, y = 3)', ['÷ − × 3 x × 4 y + 15 × 2 − 6 y', { x: 2, y: 3 }]],
        ['Una posfija', ['4 5 1 3 + × + 6 2 − 3 ÷ −']]] }), 'En prefija se busca un operador seguido de dos números; en posfija, dos números seguidos de un operador.')}

      ${resuelto('TP 6, ejercicio 25', P`Sabiendo que $6\ a \div = 2$ y $+\ a \times b\ 2 = 5$, calcular $a\ 2 \uparrow b\ 7 \times 2 + +$.`,
        P`$6\ a\ \div$ es posfija: $6 \div a = 2$, así que $a = 3$.`,
        P`$+\ a \times b\ 2$ es prefija: $a + b \cdot 2 = 5$, así que $3 + 2b = 5$ y $b = 1$.`,
        P`$a\ 2 \uparrow$ es $a^2 = 9$; $b\ 7 \times$ es $7b = 7$; $7\ 2 +$ es $9$; el último $+$ suma: $9 + 9 = 18$.`,
        P`En el enunciado del TP la expresión aparece como $a\ 2 \uparrow b\ 7 \times 2 +$, con un $+$ de menos: así quedarían dos números sin operar. Ver las notas.`)}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: 'En el recorrido en **entreorden**, la raíz se visita…', o: ['después del subárbol izquierdo y antes del derecho', 'primero', 'al final', 'después de los dos subárboles'], c: 0, e: 'Izquierdo, raíz, derecho.' },
  { tipo: 'gen', generar: (az) => {
    const letras = az.mezclar(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']).slice(0, az.entero(6, 8));
    const t = arbolAlAzar(az, letras);
    const cual = az.elegir(['preorden', 'entreorden', 'posorden']);
    const r = etiquetas(RECORRIDO[cual](t)).join(' ');
    return { tipo: 'texto', p: enunciado(`Escribí el recorrido en **${cual}** de este árbol binario posicional (las letras separadas por espacios).`, arbolBinarioFijo(t)), r: igual(r), ayuda: 'a b c …', e: `${cual[0].toUpperCase()}${cual.slice(1)}: ${r}.`, sol: `${r}` };
  } },
  { tipo: 'opcion', p: '¿En qué notación está $\\times - 2 \\times 3 \\uparrow 2\\ a \\uparrow + b\\ c\\ 2$ (TP 6, ejercicio 24 iii)?', o: ['Prefija', 'Infija', 'Posfija'], c: 0, e: 'Empieza con un operador y termina con un número.' },
  { tipo: 'texto', p: 'Escribí en notación **prefija** la expresión $x \\uparrow (m + n)$.', r: igual('↑ x + m n'), ayuda: 'Con espacios: ↑ x …', e: 'Preorden del árbol: $\\uparrow\\ x + m\\ n$.', sol: '$\\uparrow\\ x + m\\ n$' },
  { tipo: 'texto', p: 'Escribí en notación **posfija** la expresión $(4 + 5(1 + x)) - (z - 2) \\div 3$.', r: igual('4 5 1 x + × + z 2 − 3 ÷ −'), ayuda: 'Podés usar * y /', e: '$4\\ 5\\ 1\\ x + \\times + z\\ 2 - 3 \\div -$.', sol: '$4\\ 5\\ 1\\ x + \\times + z\\ 2 - 3 \\div -$' },
  { tipo: 'num', p: 'Calculá el valor de la expresión prefija $\\times - + 3\\ 4 - 7\\ 2 \\div 12 \\times 3 - 6\\ 4$.', r: 4, e: '$(3 + 4 - (7 - 2)) \\times (12 \\div (3 \\times (6 - 4))) = 2 \\times 2 = 4$.' },
  { tipo: 'gen', generar: (az) => {
    const a = az.entero(2, 9); const b = az.entero(2, 9); const c = az.entero(2, 9);
    const [o1, o2] = [az.elegir(['+', '−', '×']), az.elegir(['+', '×'])];
    const f = (o, x, y) => (o === '+' ? x + y : o === '−' ? x - y : x * y);
    const posf = `${a} ${b} ${o1} ${c} ${o2}`;
    return { tipo: 'num', p: `Calculá el valor de la expresión posfija $${posf.replaceAll('×', '\\times').replaceAll('−', '-')}$.`, r: f(o2, f(o1, a, b), c), e: `$${a}\\ ${b}\\ ${o1 === '×' ? '\\times' : o1 === '−' ? '-' : '+'}$ da ${f(o1, a, b)}; después, con ${c}, da ${f(o2, f(o1, a, b), c)}.` };
  } },
  { tipo: 'gen', generar: (az) => {
    const v = az.mezclar(['a', 'b', 'c', 'x', 'y']).slice(0, 3);
    const ops = [az.elegir(['+', '−', '×', '÷']), az.elegir(['+', '−', '×'])];
    const expr = az.moneda() ? `(${v[0]} ${ops[0]} ${v[1]}) ${ops[1]} ${v[2]}` : `${v[0]} ${ops[1]} (${v[1]} ${ops[0]} ${v[2]})`;
    const t = analizar(expr);
    const cual = az.elegir(['prefija', 'posfija']);
    const r = cual === 'prefija' ? aPrefija(t) : aPosfija(t);
    const tex = (s) => s.replaceAll('×', '\\times').replaceAll('÷', '\\div').replaceAll('−', '-');
    return { tipo: 'texto', p: `Escribí en notación **${cual}** la expresión $${tex(aInfija(t))}$.`, r: igual(r), ayuda: 'Símbolos separados por espacios', e: `$${tex(r)}$.`, sol: `$${tex(r)}$` };
  } },
  { tipo: 'vf', p: 'La notación posfija necesita paréntesis para indicar el orden de las operaciones.', c: false, e: 'Ni la prefija ni la posfija los necesitan. La infija sí.' },
  { tipo: 'opcion', p: 'En el árbol de una expresión algebraica, las hojas son…', o: ['números y variables', 'operadores', 'paréntesis', 'cualquier símbolo'], c: 0, e: 'Los operadores tienen dos argumentos: son vértices internos.' },
];
