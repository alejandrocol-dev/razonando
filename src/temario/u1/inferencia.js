// Unidad 1 · Lección 5: implicación lógica, reglas de inferencia y razonamientos.

import { X, P, T, TABLA, seccion, def, ej, ojo, clave, fig, resuelto, metodo, tabla } from '../redaccion.js';
import { tablaVerdad, razonamientoVisor } from '../../widgets/u1.js';
import { SIMBOLOS_LOGICA } from '../../widgets/comunes.js';
import { equivale, analizar, razonamiento, aTex } from '../../logica/formulas.js';

// Una demostración en dos columnas, como la pide la cátedra: pasos y razones.
const pasosYRazones = (filas) => tabla(['Paso', 'Razón'], filas.map(([f, r], i) => [`${i + 1}) $${aTex(analizar(f))}$`, r]), { clase: 'compacta pasos-razones' });

export function contenido() {
  return [
    seccion('implicacion', 'De → a ⇒', X`
      Razonar es pasar de cosas que se saben a otra que se sigue de ellas. Para que ese paso sea seguro, tiene que ser
      imposible que lo que se sabe sea verdadero y lo que se concluye, falso.

      ${def('Implicación lógica', P`$A$ **implica lógicamente** a $B$, y se escribe $A \Rightarrow B$, si en todos los
        renglones donde $A$ vale $1$, $B$ también vale $1$. Es lo mismo que decir que el condicional $A \to B$ es una tautología.`)}

      Por ejemplo, $[(p \to q) \land p] \Rightarrow q$: si es cierto que «si llueve, me mojo» y es cierto que «llueve»,
      entonces seguro «me mojo». La tabla lo confirma: el condicional completo da siempre $1$.

      ${fig('[(p → q) ∧ p] → q es una tautología', tablaVerdad({ formula: '((p → q) ∧ p) → q' }))}

      ${ojo('$\\to$ no es $\\Rightarrow$', P`$p \to q$ es una fórmula que puede ser verdadera o falsa. $A \Rightarrow B$ afirma
        algo más fuerte: que $A \to B$ **nunca** es falsa. Es la misma diferencia que había entre $\leftrightarrow$ y $\Leftrightarrow$.`)}
    `),

    seccion('reglas', 'Las reglas de inferencia', X`
      Las implicaciones lógicas más usadas tienen nombre. Arriba de la raya van las **premisas** (lo que se sabe);
      abajo, después de $\therefore$ («por lo tanto»), la **conclusión**.

      ${TABLA`
        Regla | Premisas | Conclusión | En castellano
        **Modus ponens** (MP) | $p \to q$ y $p$ | $q$ | Si el banco deposita, pago. El banco depositó. Por lo tanto, pago.
        **Modus tollens** (MT) | $p \to q$ y $\neg q$ | $\neg p$ | Si llueve, la calle se moja. La calle no está mojada. Por lo tanto, no llueve.
        **Silogismo hipotético** (SH) | $p \to q$ y $q \to r$ | $p \to r$ | Si estudio Sistemas, aprendo a programar. Si aprendo a programar, sé C++. Por lo tanto, si estudio Sistemas, sé C++.
        **Silogismo disyuntivo** (SD) | $p \lor q$ y $\neg q$ | $p$ | Las llaves están en el bolso o en el auto. No están en el auto. Por lo tanto, están en el bolso.
        **Simplificación** | $p \land q$ | $p$ | Andrea programa en Java y en C++. Por lo tanto, programa en C++.
        **Adición** | $p$ | $p \lor q$ | Llueve. Por lo tanto, llueve o hace frío.
        **Conjunción** | $p$ y $q$ | $p \land q$ | Estudio. Trabajo. Por lo tanto, estudio y trabajo.
      `}

      ${clave(P`Cada regla es una implicación lógica: MP es $[(p \to q) \land p] \Rightarrow q$, MT es
        $[(p \to q) \land \neg q] \Rightarrow \neg p$, SD es $[(p \lor q) \land \neg q] \Rightarrow p$. Se pueden usar con
        cualquier fórmula en el lugar de $p$ y de $q$.`)}

      ${ojo('Dos que parecen reglas y no lo son', X`
        - **Afirmar el consecuente:** «Si llueve, la calle se moja. La calle está mojada. Por lo tanto, llueve.»
          No vale: pudo mojarla otra cosa. De $p \to q$ y $q$ **no** sale $p$.
        - **Negar el antecedente:** «Si no llueve, voy al cine. Llueve. Por lo tanto, no voy al cine.» Tampoco: nadie
          dijo qué hago cuando llueve. De $p \to q$ y $\neg p$ **no** sale $\neg q$.
      `)}
    `),

    seccion('validez', 'Cuándo un razonamiento es válido', X`
      ${def('Razonamiento válido', P`Un razonamiento con premisas $P_1, P_2, \dots, P_n$ y conclusión $C$ es **válido** si
        $(P_1 \land P_2 \land \dots \land P_n) \Rightarrow C$: no existe ningún caso con todas las premisas verdaderas y la conclusión falsa.`)}

      En la tabla, alcanza con mirar los renglones donde **todas** las premisas valen $1$. Si en alguno la conclusión
      vale $0$, ese renglón es un **contraejemplo** y el razonamiento no es válido.

      ${fig('Probá un razonamiento', razonamientoVisor({ premisas: ['p → q', '¬q'], conclusion: '¬p', editable: true, lista: [
        ['Modus ponens', ['p → q', 'p'], 'q'], ['Afirmar el consecuente', ['p → q', 'q'], 'p'], ['TP 1 · 9 a', ['¬p', '¬p → q'], '¬q'],
        ['TP 1 · 9 c', ['(p ∨ q) → r', '¬r'], '¬q ∧ ¬p'], ['TP 1 · 9 d', ['p → ¬t', '¬q → t', '¬q'], '¬p'], ['TP 1 · 10 e', ['(p ∧ q) → r', '¬q → s', '¬r ∧ ¬s'], '¬p']] }),
      'Los renglones resaltados son los que importan: los que tienen todas las premisas en 1.')}

      ${ojo('Válido no quiere decir verdadero', P`La validez mira la **forma**, no el contenido. «Si la Luna es de queso,
        2 + 2 = 5. La Luna es de queso. Por lo tanto, 2 + 2 = 5» es un razonamiento válido (es un modus ponens) con
        premisas falsas. Lo que la lógica garantiza es: *si* las premisas son verdaderas, la conclusión también.`)}
    `),

    seccion('demostrar', 'Demostrar la validez paso a paso', X`
      Con muchas variables la tabla se hace larga. La otra manera es llegar de las premisas a la conclusión aplicando
      reglas de inferencia y leyes, anotando en cada paso de dónde sale.

      ${metodo('Pasos y razones', X`
        1. Anotá las premisas, numeradas.
        2. Buscá dos renglones que encajen en una regla (un condicional y su antecedente, una disyunción y la negación de una parte…).
        3. Escribí lo que sale como un renglón nuevo, indicando qué renglones usaste y qué regla.
        4. Repetí hasta que aparezca la conclusión.
      `)}

      ${resuelto('Actividad 1.8 a', P`Premisas: $p \to q$ y $p \to \neg q$. Conclusión: $\neg p$.`,
        T`La idea: si $p$ llevara a $q$ y también a $\neg q$, $p$ no puede ser verdadera. Para encadenar los dos condicionales hace falta que uno termine donde empieza el otro.`,
        pasosYRazones([['p → q', 'premisa'], ['p → ¬q', 'premisa'], ['q → ¬p', 'de 2, contrarrecíproco'], ['p → ¬p', 'de 1 y 3, silogismo hipotético'], ['¬p ∨ ¬p', 'de 4, ley del condicional'], ['¬p', 'de 5, idempotencia']]),
        T`Se llegó a la conclusión: el razonamiento es válido.`)}

      ${resuelto('Del TP 1, ejercicio 10 e', P`«Si mis cálculos son correctos y pago la cuenta de la electricidad, me quedaré
        sin dinero. Si no pago la cuenta, me cortarán la corriente. No me he quedado sin dinero y no me han cortado la
        corriente. Por lo tanto, mis cálculos son incorrectos.»`,
        T`$p$: «mis cálculos son correctos», $q$: «pago la cuenta», $r$: «me quedo sin dinero», $s$: «me cortan la corriente».
          Premisas: $(p \land q) \to r$, $\neg q \to s$, $\neg r \land \neg s$. Conclusión: $\neg p$.`,
        pasosYRazones([['(p ∧ q) → r', 'premisa'], ['¬q → s', 'premisa'], ['¬r ∧ ¬s', 'premisa'], ['¬r', 'de 3, simplificación'], ['¬s', 'de 3, simplificación'],
          ['¬(p ∧ q)', 'de 1 y 4, modus tollens'], ['¬p ∨ ¬q', 'de 6, De Morgan'], ['¬¬q', 'de 2 y 5, modus tollens'], ['¬p', 'de 7 y 8, silogismo disyuntivo']]),
        T`Es válido. Como no me cortaron la corriente, pagué; como no me quedé sin dinero, no puede ser que haya pagado *y* que los cálculos estuvieran bien.`)}

      ${ej('Cuando no es válido', P`Para mostrar que un razonamiento **no** es válido no hace falta ninguna demostración:
        alcanza con un contraejemplo. En «$\neg p$; $\neg p \to q$; por lo tanto $\neg q$», con $p = 0$ y $q = 1$ las dos
        premisas son verdaderas y la conclusión es falsa. Lo que sí se deduce de esas premisas, por modus ponens, es $q$.`)}
    `),

    seccion('metodos', 'Método directo y por la contrarrecíproca', X`
      Lo que hiciste en la sección anterior tiene nombre: es el **método directo** (el apunte lo llama *deducción
      natural* o *derivación formal*). Se parte de las premisas, que se suponen verdaderas, y se llega a la conclusión.
      Funciona porque en un condicional con antecedente verdadero, la única manera de que sea verdadero es que el
      consecuente también lo sea.

      Cuando el camino directo se complica, hay **métodos indirectos**. El apunte nombra dos (por la contrarrecíproca y
      por el absurdo) y en el curso se ve uno: el de la contrarrecíproca.

      ${def('Método por la contrarrecíproca', P`Se apoya en la ley $p \to q \Leftrightarrow \neg q \to \neg p$. Para
        probar $P_1 \land P_2 \land \dots \land P_n \Rightarrow C$ se prueba, en cambio,
        $\neg C \Rightarrow \neg(P_1 \land P_2 \land \dots \land P_n)$: se parte de la **negación de la conclusión**
        y se llega a la **negación de las premisas**.`)}

      ${resuelto('El ejemplo del apunte', P`Probar que $p \to q$ y $p \to r$, por lo tanto, $p \to (q \land r)$ es un razonamiento válido.`,
        T`Por la contrarrecíproca hay que probar $\neg[p \to (q \land r)] \Rightarrow \neg[(p \to q) \land (p \to r)]$. Por De Morgan, lo de la derecha es $\neg(p \to q) \lor \neg(p \to r)$.`,
        pasosYRazones([['¬(p → (q ∧ r))', 'premisa (la conclusión negada)'], ['p ∧ ¬(q ∧ r)', 'de 1, negación del condicional'], ['p ∧ (¬q ∨ ¬r)', 'de 2, De Morgan'],
          ['(p ∧ ¬q) ∨ (p ∧ ¬r)', 'de 3, distributiva'], ['¬(p → q) ∨ ¬(p → r)', 'de 4, negación del condicional en cada parte']]),
        T`Se llegó a la negación de las premisas. Entonces vale la contrarrecíproca, y con ella lo pedido: $(p \to q) \land (p \to r) \Rightarrow p \to (q \land r)$.`)}

      ${clave(P`Directo: de las premisas a la conclusión. Por la contrarrecíproca: de la conclusión negada a las premisas
        negadas. Las dos usan las mismas reglas y leyes; lo que cambia es el punto de partida.`)}

      ${ej('Una demostración es como un programa', P`El apunte compara las dos cosas: las premisas son los datos de entrada,
        la conclusión es la salida, las reglas de inferencia son las instrucciones del lenguaje y la lista de pasos y
        razones es la traza del programa.`)}
    `),
  ];
}

const ARGUMENTOS = [
  [['p → q', 'p'], 'q'], [['p → q', 'q'], 'p'], [['p → q', '¬q'], '¬p'], [['p → q', '¬p'], '¬q'], [['p ∨ q', '¬p'], 'q'], [['p ∨ q', 'p'], '¬q'],
  [['p → q', 'q → r'], 'p → r'], [['p → q', 'r → q'], 'p → r'], [['p ∧ q'], 'p'], [['p'], 'p ∧ q'], [['p → q', 'p → r'], 'p → (q ∧ r)'], [['p → r', 'q → r'], '(p ∨ q) → r'], [['p → q', '¬p → q'], 'q'],
];

export const practica = [
  { tipo: 'opcion', p: '«Si el banco deposita el dinero, pagaré. No pagué. Por lo tanto, el banco no depositó el dinero.» ¿Qué regla es?', o: ['Modus ponens', 'Modus tollens', 'Silogismo hipotético', 'Silogismo disyuntivo'], c: 1,
    e: 'De $p \\to q$ y $\\neg q$ se concluye $\\neg p$: se niega el consecuente y sale negado el antecedente.' },
  { tipo: 'opcion', p: 'Completá para que valga la implicación: $[(\\neg p \\to q) \\land \\neg p] \\Rightarrow \\dots$', o: ['$p$', '$\\neg q$', '$q$', '$p \\lor \\neg q$'], c: 2,
    e: 'Es un modus ponens: el condicional $\\neg p \\to q$ y su antecedente $\\neg p$ dan el consecuente, $q$.' },
  { tipo: 'opcion', p: 'Completá: $[(p \\to \\neg q) \\land q] \\Rightarrow \\dots$', o: ['$\\neg p$', '$p$', '$\\neg q$', '$p \\land q$'], c: 0,
    pista: '$q$ es la negación del consecuente $\\neg q$.', e: 'Modus tollens: se tiene el condicional y la negación de su consecuente, así que sale la negación del antecedente.' },
  { tipo: 'opcion', p: 'Completá: $[(p \\lor \\neg q) \\land q] \\Rightarrow \\dots$', o: ['$\\neg p$', '$\\neg q$', '$p$', '$q \\to p$ solamente'], c: 2,
    e: 'Silogismo disyuntivo: de las dos opciones de la disyunción, $\\neg q$ quedó descartada. Queda $p$.' },
  { tipo: 'vf', p: '«Si llueve, la calle se moja. La calle está mojada. Por lo tanto, llueve.» es un razonamiento válido.', c: false,
    e: 'Es la falacia de afirmar el consecuente. Contraejemplo: no llueve ($p = 0$) y la calle está mojada ($q = 1$): premisas verdaderas, conclusión falsa.' },
  { tipo: 'opcion', p: '«Si no llueve, voy al cine. Está lloviendo. Por lo tanto, voy al cine.» Con $p$: «llueve» y $q$: «voy al cine», el razonamiento…', o: ['es válido, por modus ponens', 'es válido, por modus tollens', 'no es válido: con $p = 1$ y $q = 0$ las premisas son verdaderas y la conclusión falsa', 'no se puede saber'], c: 2,
    e: 'Las premisas son $\\neg p \\to q$ y $p$. Con $p = 1$ el condicional es verdadero pase lo que pase con $q$: no dice nada de qué hago cuando llueve.' },
  { tipo: 'texto', p: 'Escribí una conclusión que se deduzca de las premisas $p \\to q$ y $\\neg q$.', teclas: SIMBOLOS_LOGICA, r: (t) => equivale(t, '¬p'), e: '$\\neg p$, por modus tollens.' },
  { tipo: 'opcion', p: 'En una demostración se tiene 1) $p \\to \\neg t$, 2) $\\neg q \\to t$, 3) $\\neg q$. ¿Qué se obtiene de 2 y 3, y con qué regla?', o: ['$t$, por modus ponens', '$\\neg t$, por modus tollens', '$q$, por silogismo disyuntivo', '$\\neg p$, por silogismo hipotético'], c: 0,
    e: 'El condicional 2 y su antecedente 3 dan $t$. Después, con 1 y $t$ (que niega a $\\neg t$), un modus tollens da $\\neg p$.' },
  { tipo: 'gen', generar: (az) => {
    const [ps, c] = az.elegir(ARGUMENTOS);
    const r = razonamiento(ps.map(analizar), analizar(c));
    return { tipo: 'vf', p: `El razonamiento con premisas ${ps.map((x) => `$${aTex(analizar(x))}$`).join(' y ')} y conclusión $${aTex(analizar(c))}$ es válido.`, c: r.valido,
      e: r.valido ? 'No hay ningún caso con las premisas verdaderas y la conclusión falsa.' : `Contraejemplo: ${Object.entries(r.contraejemplo).map(([k, v]) => `$${k} = ${v}$`).join(', ')}.` };
  } },
  { tipo: 'opcion', p: 'Para probar $P \\Rightarrow C$ por el método de la contrarrecíproca, ¿de dónde se parte y a dónde hay que llegar?', o: ['De $P$ a $C$', 'De $\\neg C$ a $\\neg P$', 'De $C$ a $P$', 'De $\\neg P$ a $\\neg C$'], c: 1,
    pista: 'Se usa la ley del contrarrecíproco: $p \\to q \\Leftrightarrow \\neg q \\to \\neg p$.', e: 'Se parte de la conclusión negada y se llega a las premisas negadas. Partir de $C$ hacia $P$ sería probar la recíproca, que no equivale.' },
  { tipo: 'vf', p: 'Si un razonamiento es válido, su conclusión es verdadera.', c: false, e: 'Solo se garantiza que es verdadera **si las premisas lo son**. Un razonamiento válido puede partir de premisas falsas.' },
];
