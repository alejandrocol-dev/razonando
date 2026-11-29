// Unidad 1 · Lección 1: proposiciones y conectivos.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo } from '../redaccion.js';
import { conectivos, arbolFormula } from '../../widgets/u1.js';
import { SIMBOLOS_LOGICA } from '../../widgets/comunes.js';
import { equivale, analizar, evaluar, aTex } from '../../logica/formulas.js';

export function contenido() {
  return [
    seccion('que', 'Qué es una proposición', X`
      La lógica empieza por lo más chico que se puede afirmar. Una **proposición** es una oración que dice algo que es
      verdadero o falso, una de las dos cosas y nunca las dos.

      ${def('Proposición', P`Es una oración declarativa a la que se le puede asignar un único **valor de verdad**:
        verdadero ($1$) o falso ($0$). Se nombran con letras minúsculas: $p$, $q$, $r$…`)}

      Lo que importa no es que sea verdadera, sino que tenga sentido preguntarse si lo es.

      ${TABLA`
        Expresión | ¿Es proposición? | Por qué
        «2 + 3 = 5» | Sí | Afirma algo, y es verdadero.
        «2 + 3 = 6» | Sí | Afirma algo, y es falso. Ser falsa no le quita lo de proposición.
        «¿Habla usted inglés?» | No | Es una pregunta: no afirma nada.
        «Cerrá la puerta.» | No | Es una orden.
        «Desde la calle Catamarca hasta la calle Salta» | No | No es una oración completa: no afirma nada.
        «$x + 3$ es un número entero positivo» | No | Depende de cuánto valga $x$. Es un *predicado* (lección 6).
        «7 trae suerte» | No | Es una opinión: no hay manera de decidir si es verdadera.
      `}

      Una proposición es **simple** si no se puede partir en otras («6 es múltiplo de 3») y **compuesta** si está armada
      con otras más chicas unidas por palabras como *no*, *y*, *o*, *si… entonces* («17 y 31 son números impares» junta
      «17 es impar» con «31 es impar»).

      ${ojo('Una «y» que no une proposiciones', P`«Marcelo e Imanol son hermanos» es **simple**: la «y» es relacional.
        No se puede partir en «Marcelo es hermano» e «Imanol es hermano», porque cada parte pierde el sentido. Lo mismo
        con «Euclides y Boole son condiscípulos». En cambio, «17 y 31 son impares» sí se parte: afirma algo de cada uno.`)}

      ${clave(P`El valor de verdad de una compuesta depende solo de dos cosas: el valor de cada parte y la palabra que
        las une. Esas palabras son los **conectivos**, y cada uno tiene una regla fija.`)}
    `),

    seccion('conectivos', 'Los seis conectivos', X`
      Elegí los valores de $p$ y $q$ y mirá cómo cambia cada compuesta. Llena vale 1 (verdadero); hueca vale 0 (falso).

      ${fig('Los conectivos, con un ejemplo', conectivos(), 'Probá las cuatro combinaciones. ¿Cuál es la única que hace falso al «si… entonces»?')}

      ${TABLA`
        Conectivo | Símbolo | Cuándo es verdadera | También se dice
        Negación | $\neg p$ | Cuando $p$ es falsa | «no es cierto que…», «es falso que…»
        Conjunción | $p \land q$ | Solo cuando las dos son verdaderas | «pero», «aunque», «sin embargo», «además»
        Disyunción | $p \lor q$ | Cuando al menos una es verdadera | «o» (una, la otra, o las dos)
        Disyunción excluyente | $p \veebar q$ | Cuando es verdadera exactamente una | «o… o…, pero no ambas»
        Condicional | $p \to q$ | Siempre, salvo cuando $p$ es verdadera y $q$ falsa | «si $p$, $q$», «$q$ si $p$», «$p$ implica $q$»
        Bicondicional | $p \leftrightarrow q$ | Cuando las dos valen lo mismo | «si y solo si», «es necesario y suficiente»
      `}

      ${ojo('«Pero» es «y»', P`En castellano «pero» suena distinto de «y», pero para la lógica afirma las dos cosas:
        «Estudio guitarra, pero no violín» es $p \land \neg q$. Lo mismo con «ni»: «ni $p$ ni $q$» es $\neg p \land \neg q$.`)}
    `),

    seccion('condicional', 'El condicional, despacio', X`
      De los seis, el condicional es el que más cuesta. En $p \to q$, a $p$ se la llama **antecedente** y a $q$,
      **consecuente**. Sirve pensarlo como una promesa: «Si aprobás el parcial, te invito una pizza».

      ${TABLA`
        @compacta
        Aprobás ($p$) | Hay pizza ($q$) | $p \to q$ | ¿Se rompió la promesa?
        1 | 1 | **1** | No: aprobaste y hubo pizza.
        1 | 0 | **0** | **Sí.** Es el único caso en que quedó mal.
        0 | 1 | **1** | No: nadie dijo qué pasaba si no aprobabas.
        0 | 0 | **1** | No: no aprobaste, no hay pizza, nadie mintió.
      `}

      ${clave(P`$p \to q$ es falsa en un solo caso: antecedente verdadero y consecuente falso. Si el antecedente es
        falso, el condicional es verdadero sin importar el consecuente.`)}

      El condicional tiene muchas formas de decirse, y no siempre el antecedente viene primero:

      - «**Si** hay combustible, el auto funciona» y «El auto funciona **si** hay combustible» son la misma
        proposición: lo que sigue al «si» es el antecedente.
      - «$p$ es **suficiente** para $q$» es $p \to q$: con que pase $p$, alcanza.
      - «$q$ es **necesario** para $p$» también es $p \to q$: sin $q$ no puede darse $p$.

      ${ojo('El orden importa', P`$p \to q$ y $q \to p$ no dicen lo mismo. «Si llueve, la calle se moja» es razonable;
        «si la calle se moja, llueve» no (pudo pasar el camión regador). A $q \to p$ se la llama la *recíproca*.`)}
    `),

    seccion('simbolizar', 'Del castellano a los símbolos', X`
      ${metodo('Simbolizar una frase', X`
        1. Buscá las proposiciones simples y ponele una letra a cada una, **en afirmativo** («estudio violín», no «no estudio violín»).
        2. Buscá las palabras que las unen y cambialas por su conectivo.
        3. Si hay más de un conectivo, usá paréntesis para dejar claro qué se une con qué.
      `)}

      ${resuelto('«15 es impar si y solo si 15 es múltiplo de 3 o de 7»', P`Simbolizala indicando qué significa cada letra.`,
        T`Las simples son tres: $p$: «15 es impar», $q$: «15 es múltiplo de 3», $r$: «15 es múltiplo de 7».`,
        T`«o de 7» une a $q$ con $r$: $q \lor r$. «Si y solo si» une a $p$ con todo eso.`,
        T`Queda $p \leftrightarrow (q \lor r)$. Como las tres partes son verdaderas ($1 \leftrightarrow 1$), la proposición es verdadera.`)}

      ${resuelto('«Si la luna está brillando y no está nevando, entonces Felipe sale a dar un paseo»', P`Tiene tres simples y tres conectivos.`,
        T`$p$: «la luna está brillando», $q$: «está nevando» (en afirmativo), $r$: «Felipe sale a dar un paseo».`,
        T`El antecedente es todo lo que va entre «si» y «entonces»: $p \land \neg q$.`,
        T`Queda $(p \land \neg q) \to r$. El conectivo que manda es el condicional: toda la frase es un «si… entonces».`)}

      Y al revés, de los símbolos al castellano. Con $p$: «el automóvil arranca», $q$: «el tanque tiene nafta» y
      $r$: «la batería tiene corriente»:

      ${TABLA`
        Fórmula | Se lee
        $\neg(q \land r)$ | No es cierto que el tanque tiene nafta y la batería tiene corriente.
        $\neg q \land \neg r$ | El tanque no tiene nafta y la batería no tiene corriente.
        $\neg q \to \neg p$ | Si el tanque no tiene nafta, el automóvil no arranca.
        $q \to (r \to p)$ | Si el tanque tiene nafta, entonces, si la batería tiene corriente, el automóvil arranca.
      `}

      ${ojo('Dónde va el «no»', P`$\neg(q \land r)$ y $\neg q \land \neg r$ no dicen lo mismo. La primera niega que pasen las
        dos cosas juntas (alcanza con que falle una); la segunda dice que fallan las dos. En la lección 3 vas a ver la ley que las relaciona.`)}
    `),

    seccion('valor', 'El valor de una compuesta', X`
      Si se conoce el valor de cada simple, el de la compuesta se calcula de adentro hacia afuera: primero las
      negaciones y lo que está entre paréntesis, al final el conectivo que une todo.

      ${fig('Los valores suben desde las hojas', arbolFormula({ formula: '(p ∧ ¬q) → r' }), 'Cambiá los valores de p, q y r. Cada nodo se enciende si lo que tiene debajo lo hace verdadero.')}

      ${ej('En un programa', P`Un {{if}} evalúa justo esto. Con {{m = 3}} y {{n = 8}}, la condición
        {{(n < 8) or (m div 2 = 2)}} es $0 \lor 0 = 0$: es falsa, y se ejecuta la rama {{else}}. En cambio
        {{(m < 20) and (n div 6 = 1)}} es $1 \land 1 = 1$: se ejecuta el {{then}}.`)}
    `),
  ];
}

const FORMULAS = ['¬p ∨ q', 'p ∧ ¬q', '¬(p ∧ q)', 'p → ¬q', '¬p → q', '(p ∨ q) ∧ ¬r', 'p → (q ∧ r)', '¬p ↔ q', '(p ⊻ q) ∨ r', '¬(p → q)'];

export const practica = [
  { tipo: 'opcion', p: '¿Cuál de estas expresiones es una proposición?', o: ['«¿Habla usted inglés?»', '«Cerrá la puerta, por favor.»', '«17 y 31 son números impares.»', '«$x + 3$ es un número entero positivo.»'], c: 2,
    e: 'Afirma algo que es verdadero o falso (es verdadera). La pregunta y la orden no afirman nada, y la última depende de $x$.' },
  { tipo: 'vf', p: '«Marcelo e Imanol son hermanos» es una proposición compuesta, porque tiene una «y».', c: false,
    e: 'Es simple: la «y» es relacional. Partida en dos («Marcelo es hermano», «Imanol es hermano») pierde el sentido.' },
  { tipo: 'vf', p: '«$2 + 3 = 6$» **no** es una proposición, porque es falsa.', c: false, e: 'Es una proposición, y su valor de verdad es 0. Lo que se pide es que se pueda decir si es verdadera o falsa, no que sea verdadera.' },
  { tipo: 'opcion', p: 'Con $p$: «estudio guitarra» y $q$: «estudio violín», ¿cómo se simboliza «Estudio guitarra, pero no violín»?', o: ['$p \\lor \\neg q$', '$p \\land \\neg q$', '$\\neg(p \\land q)$', '$p \\to \\neg q$'], c: 1,
    e: '«Pero» afirma las dos cosas: es una conjunción entre $p$ y la negación de $q$.' },
  { tipo: 'texto', p: 'Con $p$: «estudiaré electrónica» y $q$: «estudiaré informática», simbolizá «No estudiaré electrónica ni informática».', ayuda: 'Por ejemplo: ¬p ∨ q', teclas: SIMBOLOS_LOGICA,
    r: (t) => equivale(t, '¬p ∧ ¬q'), pista: '«Ni… ni…» niega las dos cosas.', e: '$\\neg p \\land \\neg q$: no una **y** tampoco la otra. (También vale $\\neg(p \\lor q)$, que dice lo mismo.)' },
  { tipo: 'opcion', p: 'Con $p$: «mi automóvil funciona» y $q$: «hay combustible en el tanque», «Mi automóvil funciona si hay combustible en el tanque» es…', o: ['$p \\to q$', '$q \\to p$', '$p \\leftrightarrow q$', '$p \\land q$'], c: 1,
    pista: 'El antecedente es lo que sigue a la palabra «si».', e: 'Lo que sigue al «si» es el antecedente: «si hay combustible ($q$), funciona ($p$)».' },
  { tipo: 'opcion', p: '¿En cuál de estos casos $p \\to q$ es falsa?', o: ['$p = 1,\\ q = 1$', '$p = 1,\\ q = 0$', '$p = 0,\\ q = 1$', '$p = 0,\\ q = 0$'], c: 1,
    e: 'Solo con antecedente verdadero y consecuente falso. Con $p = 0$ el condicional es verdadero pase lo que pase con $q$.' },
  { tipo: 'multi', p: 'Marcá **todas** las frases que dicen $p \\to q$.', o: ['Si $p$, entonces $q$.', '$q$ si $p$.', '$p$ si $q$.', '$p$ es suficiente para $q$.', '$q$ es necesario para $p$.'], c: [0, 1, 3, 4],
    e: 'La única que no es «$p$ si $q$»: ahí el antecedente es $q$, así que dice $q \\to p$.' },
  { tipo: 'gen', generar: (az) => {
    const f = az.elegir(FORMULAS);
    const arbol = analizar(f);
    const asig = { p: az.entero(0, 1), q: az.entero(0, 1), r: az.entero(0, 1) };
    const usaR = f.includes('r');
    const v = evaluar(arbol, asig);
    return { tipo: 'opcion', p: `Si $p = ${asig.p}$${usaR ? `, $q = ${asig.q}$ y $r = ${asig.r}$` : ` y $q = ${asig.q}$`}, ¿cuánto vale $${aTex(arbol)}$?`, o: ['1 (verdadera)', '0 (falsa)'], c: v ? 0 : 1,
      e: `Reemplazando y calculando de adentro hacia afuera, da ${v}.` };
  } },
  { tipo: 'texto', p: 'Con $p$: «la luna está brillando», $q$: «está nevando» y $r$: «Felipe sale a dar un paseo», simbolizá «Si la luna está brillando y no está nevando, entonces Felipe sale a dar un paseo».',
    teclas: SIMBOLOS_LOGICA, r: (t) => equivale(t, '(p ∧ ¬q) → r'), pista: 'Todo lo que va entre «si» y «entonces» es el antecedente: va entre paréntesis.', e: '$(p \\land \\neg q) \\to r$.' },
  { tipo: 'opcion', p: 'Con $p$: «el automóvil arranca» y $q$: «el tanque tiene nafta», ¿cómo se lee $\\neg q \\to \\neg p$?', o: ['Si el automóvil no arranca, el tanque no tiene nafta.', 'Si el tanque no tiene nafta, el automóvil no arranca.', 'El tanque no tiene nafta y el automóvil no arranca.', 'No es cierto que si el tanque tiene nafta el automóvil arranca.'], c: 1,
    e: 'El antecedente es $\\neg q$ («el tanque no tiene nafta») y el consecuente, $\\neg p$ («el automóvil no arranca»).' },
];
