// Unidad 2 · Lección 4: leyes del álgebra de conjuntos.

import { X, P, T, TABLA, seccion, ojo, clave, fig, metodo, resuelto, tabla } from '../redaccion.js';
import { vennGaleria } from '../../widgets/u2.js';
import { derivacion } from '../../widgets/u1.js';
import { SIMBOLOS_CONJUNTOS } from '../../widgets/comunes.js';
import { iguales, tex } from '../../conjuntos/conjuntos.js';

const cadena = (inicio, pasos) => derivacion(inicio, pasos, { signo: '=', escribir: tex, verificar: (a, b) => iguales(a, b, ['A', 'B', 'C']) });
// Una demostración elemento por elemento, en dos columnas: lo que se afirma y por qué.
const elemento = (filas) => tabla(['Afirmación', 'Por qué'], filas.map(([a, b]) => [`$${a}$`, b]), { clase: 'compacta pasos-razones' });

export function contenido() {
  return [
    seccion('leyes', 'Las mismas leyes, con otro traje', X`
      Como cada operación es un conectivo, cada ley lógica tiene su versión con conjuntos. Se cambia $\land$ por
      $\cap$, $\lor$ por $\cup$, $\neg$ por el complemento, $F$ por $\varnothing$ y $V$ por $U$.

      ${TABLA`
        @leyes
        Con $\cup$ | Con $\cap$ | Ley
        $(A')' = A$ | | Involución
        $A \cup A = A$ | $A \cap A = A$ | Idempotencia
        $A \cup B = B \cup A$ | $A \cap B = B \cap A$ | Conmutativas
        $A \cup (B \cup C) = (A \cup B) \cup C$ | $A \cap (B \cap C) = (A \cap B) \cap C$ | Asociativas
        $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ | $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ | Distributivas
        $A \cup (A \cap B) = A$ | $A \cap (A \cup B) = A$ | Absorción
        $A \cup A' = U$ | $A \cap A' = \varnothing$ | Complementos
        $(A \cup B)' = A' \cap B'$ | $(A \cap B)' = A' \cup B'$ | De Morgan
        $A \cup \varnothing = A$ | $A \cap U = A$ | Neutros
        $A \cup U = U$ | $A \cap \varnothing = \varnothing$ | Dominación
      `}

      ${clave(P`Las dos columnas son **duales**: una sale de la otra cambiando $\cup$ por $\cap$ y $\varnothing$ por $U$.
        Por eso alcanza con demostrar una de cada par: la otra «se cumple por dualidad».`)}

      Un diagrama de Venn no es una demostración, pero sirve para convencerse. Las dos primeras tarjetas son De
      Morgan; las dos últimas muestran lo que pasa si uno se olvida de dar vuelta la operación:

      ${vennGaleria([['(A ∪ B)′', 'fuera de los dos'], ['A′ ∩ B′', 'la misma zona'], ['A′ ∪ B′', 'no es lo mismo'], ['(A ∩ B)′', 'esta sí coincide con la anterior']])}
    `),

    seccion('demostrar', 'Demostrar elemento por elemento', X`
      Dos conjuntos son iguales cuando tienen los mismos elementos. Para demostrarlo se toma un $x$ **cualquiera**
      del universo y se prueba que «$x$ está en el primero» equivale a «$x$ está en el segundo».

      ${metodo('El molde de toda demostración', X`
        1. «Sea $x$ un elemento arbitrario de $U$.»
        2. Traducí la pertenencia a lógica usando las definiciones de las operaciones.
        3. Aplicá la ley **lógica** que corresponde.
        4. Volvé a traducir a conjuntos con las definiciones.
        5. Como $x$ era cualquiera, vale para todos (generalización universal): los conjuntos son iguales.
      `)}

      ${resuelto('Ley de De Morgan: (A ∪ B)′ = A′ ∩ B′', P`Demostrala elemento por elemento.`,
        T`Sea $x$ un elemento arbitrario de $U$. Se parte de $x \in (A \cup B)'$ y se transforma con equivalencias:`,
        elemento([['x \\in (A \\cup B)\'', 'punto de partida'], ['\\Leftrightarrow \\neg[\\,x \\in (A \\cup B)\\,]', 'definición de complemento'], ['\\Leftrightarrow \\neg[\\,x \\in A \\lor x \\in B\\,]', 'definición de unión'],
          ['\\Leftrightarrow \\neg(x \\in A) \\land \\neg(x \\in B)', 'ley **lógica** de De Morgan'], ['\\Leftrightarrow x \\in A\' \\land x \\in B\'', 'definición de complemento'], ['\\Leftrightarrow x \\in A\' \\cap B\'', 'definición de intersección']]),
        T`Como $x$ es arbitrario, $\forall x\ [x \in (A \cup B)' \Leftrightarrow x \in A' \cap B']$. Por lo tanto $(A \cup B)' = A' \cap B'$.`)}

      ${resuelto('Distributiva: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)', P`Es la Actividad 2.7 a.`,
        T`Sea $x$ arbitrario en $U$:`,
        elemento([['x \\in A \\cap (B \\cup C)', 'punto de partida'], ['\\Leftrightarrow x \\in A \\land x \\in (B \\cup C)', 'definición de intersección'], ['\\Leftrightarrow x \\in A \\land (x \\in B \\lor x \\in C)', 'definición de unión'],
          ['\\Leftrightarrow (x \\in A \\land x \\in B) \\lor (x \\in A \\land x \\in C)', 'distributiva de $\\land$ respecto de $\\lor$'], ['\\Leftrightarrow x \\in (A \\cap B) \\lor x \\in (A \\cap C)', 'definición de intersección'], ['\\Leftrightarrow x \\in (A \\cap B) \\cup (A \\cap C)', 'definición de unión']]),
        T`Por la arbitrariedad de $x$, los dos conjuntos tienen los mismos elementos: son iguales.`)}

      ${ojo('Con inclusiones es una sola flecha', P`Para probar $A \cap B \subseteq A$ no hace falta un «si y solo si»: alcanza con
        $x \in A \cap B \Rightarrow x \in A \land x \in B \Rightarrow x \in A$ (simplificación). Del mismo modo salen $A - B \subseteq A$ y $A \subseteq A \cup B$.`)}
    `),

    seccion('simplificar', 'Simplificar con leyes', X`
      Una vez demostradas, las leyes se usan directamente sobre los conjuntos, igual que se hacía con las fórmulas
      lógicas. El truco que más rinde es cambiar la diferencia por $A - B = A \cap B'$.

      ${fig('(A ∩ B) ∪ (A − B) = A', cadena('(A ∩ B) ∪ (A − B)', [['(A ∩ B) ∪ (A ∩ B′)', 'definición de diferencia'], ['A ∩ (B ∪ B′)', 'distributiva'], ['A ∩ U', 'complementos'], ['A', 'neutros']]),
        'Lo que tiene sentido: los de A que están en B, junto con los de A que no están en B, son todo A.')}

      ${fig('(A ∪ B)′ − C = A′ ∩ B′ ∩ C′', cadena('(A ∪ B)′ − C', [['(A ∪ B)′ ∩ C′', 'definición de diferencia'], ['(A′ ∩ B′) ∩ C′', 'De Morgan'], ['A′ ∩ B′ ∩ C′', 'asociativa']]),
        'Del TP 2, ejercicio 5: por eso las expresiones c y d representan el mismo conjunto.')}
    `),
  ];
}

export const practica = [
  { tipo: 'opcion', p: '¿Qué ley es $A \\cup (A \\cap B) = A$?', o: ['Idempotencia', 'Absorción', 'Distributiva', 'Dominación'], c: 1, e: 'Todo lo de $A \\cap B$ ya estaba en $A$: unirlo no agrega nada.' },
  { tipo: 'opcion', p: '¿Qué ley es $A \\cap \\varnothing = \\varnothing$?', o: ['Neutros', 'Complementos', 'Dominación', 'Involución'], c: 2, e: 'El vacío «domina» a la intersección, igual que $F$ domina a la conjunción.' },
  { tipo: 'opcion', p: '¿Cuál es la ley dual de $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$?', o: ['$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$', '$A \\cup (B \\cup C) = (A \\cup B) \\cup C$', '$(A \\cup B)\' = A\' \\cap B\'$', '$A \\cap (B \\cap C) = (A \\cap B) \\cap C$'], c: 0,
    e: 'Se cambia cada $\\cup$ por $\\cap$ y cada $\\cap$ por $\\cup$.' },
  { tipo: 'vf', p: '$(A \\cap B)\' = A\' \\cap B\'$', c: false, e: 'De Morgan da vuelta la operación: $(A \\cap B)\' = A\' \\cup B\'$.' },
  { tipo: 'texto', p: 'Simplificá $(A \\cup B) \\cap (A \\cup B\')$. Escribí el resultado más corto.', teclas: SIMBOLOS_CONJUNTOS, r: (t) => iguales(t, 'A', ['A', 'B']) && t.replace(/\s/g, '').length <= 1,
    pista: 'Distributiva al revés: sacá $A$ como factor común.', e: '$A \\cup (B \\cap B\') = A \\cup \\varnothing = A$.' },
  { tipo: 'texto', p: 'Escribí $A - B$ usando solo $\\cap$ y complemento.', teclas: SIMBOLOS_CONJUNTOS, r: (t) => iguales(t, "A ∩ B'", ['A', 'B']) && !/[−\-\\]/.test(t), e: '$A \\cap B\'$: los que están en $A$ y no en $B$.' },
  { tipo: 'opcion', p: 'En una demostración, de $\\neg[\\,x \\in A \\lor x \\in B\\,]$ se pasa a $\\neg(x \\in A) \\land \\neg(x \\in B)$. ¿Qué se usó?', o: ['La definición de unión', 'La definición de complemento', 'La ley lógica de De Morgan', 'La generalización universal'], c: 2,
    e: 'Ese paso es pura lógica: la negación entra y cambia $\\lor$ por $\\land$.' },
  { tipo: 'opcion', p: '¿Por qué las demostraciones empiezan con «sea $x$ un elemento **arbitrario**»?', o: ['Porque así alcanza con probarlo para un solo elemento que uno elija', 'Porque si no se usa nada especial de $x$, lo probado vale para todos los elementos', 'Porque $x$ tiene que pertenecer a los dos conjuntos', 'Por costumbre: no cambia nada'], c: 1,
    e: 'Es la regla de generalización universal: lo que vale para un $x$ cualquiera vale para todo $x$.' },
  { tipo: 'texto', p: 'Simplificá $(A\' \\cup B\')\'$.', teclas: SIMBOLOS_CONJUNTOS, r: (t) => iguales(t, 'A ∩ B', ['A', 'B']) && !/[′']/.test(t), pista: 'De Morgan y después involución.', e: '$(A\')\' \\cap (B\')\' = A \\cap B$.' },
];
