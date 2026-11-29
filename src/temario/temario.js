// La materia en orden: seis unidades y sus lecciones. Solo metadatos (lo que necesitan la portada y el índice);
// el contenido de cada lección vive en src/temario/uN/<id>.js y se carga al abrirla.

const U = (n, titulo, corto, lema, lab, lecciones) => ({ n, titulo, corto, lema, lab, lecciones });
const L = (id, titulo, resumen, objetivos) => ({ id, titulo, resumen, objetivos });

export const UNIDADES = [
  U(1, 'Lógica proposicional y de predicados', 'Lógica', 'Cuándo algo es verdad, y por qué una conclusión se sigue de otra.', 'verdad', [
    L('proposiciones', 'Proposiciones y conectivos', 'Qué se puede afirmar o negar, y cómo se arman frases compuestas con «no», «y», «o», «si… entonces» y «si y solo si».',
      ['Reconocer si una expresión es una proposición', 'Pasar una frase al lenguaje simbólico y volver', 'Dar el valor de verdad de una proposición compuesta']),
    L('tablas', 'Tablas de verdad', 'Todos los casos posibles en una tabla: el conectivo principal, y cuándo una fórmula es tautología, contradicción o contingencia.',
      ['Armar la tabla de verdad de cualquier fórmula', 'Encontrar el conectivo principal', 'Clasificar una fórmula y deducir valores sin hacer la tabla']),
    L('leyes', 'Equivalencias y leyes lógicas', 'Dos formas distintas de decir lo mismo. Las leyes que permiten transformar, simplificar y negar sin hacer tablas.',
      ['Decidir si dos fórmulas son equivalentes', 'Demostrar una equivalencia aplicando leyes', 'Negar una frase y dar otra equivalente']),
    L('circuitos', 'Circuitos lógicos y compuertas', 'Las proposiciones hechas con cables: llaves en serie y en paralelo, y las compuertas NOT, AND, OR y XOR.',
      ['Pasar de una fórmula a su circuito de llaves y volver', 'Decidir si pasa corriente para valores dados', 'Reconocer las compuertas y su tabla de entrada/salida']),
    L('inferencia', 'Implicación lógica y razonamientos', 'Cuándo una conclusión se sigue de las premisas: las reglas de inferencia y la validez de un razonamiento.',
      ['Distinguir → de ⇒', 'Reconocer y aplicar las reglas de inferencia', 'Probar que un razonamiento es válido, o mostrar por qué no']),
    L('predicados', 'Predicados y cuantificadores', 'Frases con una variable: «para todo», «existe», el universo de discurso y cómo se niegan.',
      ['Identificar predicado y universo en una frase', 'Dar el valor de verdad de una frase cuantificada', 'Negar frases con ∀ y ∃']),
  ]),
  U(2, 'Conjuntos y análisis combinatorio', 'Conjuntos y conteo', 'Agrupar, operar con grupos y contar sin enumerar.', 'venn', [
    L('conjuntos', 'Conjuntos y elementos', 'Qué es un conjunto, cómo se escribe por extensión o por comprensión, y cuándo dos conjuntos son iguales o disjuntos.',
      ['Escribir un conjunto por extensión y por comprensión', 'Calcular el cardinal de un conjunto finito', 'Decidir si dos conjuntos son iguales o disjuntos']),
    L('inclusion', 'Inclusión y conjunto potencia', 'Un conjunto adentro de otro, la diferencia entre ∈ y ⊆, y el conjunto de todos los subconjuntos.',
      ['Distinguir pertenencia de inclusión', 'Probar si un conjunto está incluido en otro', 'Armar el conjunto potencia y contar sus elementos']),
    L('operaciones', 'Operaciones y diagramas de Venn', 'Unión, intersección, diferencia, complemento y diferencia simétrica, vistas como regiones de un diagrama.',
      ['Calcular operaciones entre conjuntos', 'Sombrear la región de una expresión', 'Escribir la fórmula de una zona sombreada']),
    L('leyes', 'Leyes del álgebra de conjuntos', 'Las mismas leyes de la lógica, ahora con conjuntos: cómo se usan y cómo se demuestran elemento por elemento.',
      ['Reconocer cada ley y su dual', 'Demostrar una igualdad de conjuntos', 'Simplificar una expresión con leyes']),
    L('cardinal', 'Particiones, producto cartesiano y cardinal', 'Cortar un conjunto en partes, armar pares ordenados y contar los elementos de una unión sin contar dos veces.',
      ['Decidir si una familia de conjuntos es una partición', 'Armar un producto cartesiano', 'Resolver problemas de encuestas con inclusión-exclusión']),
    L('conteo', 'Principios de conteo', 'Multiplicar cuando las tareas van juntas, sumar cuando son excluyentes. Los diagramas de árbol.',
      ['Elegir entre el principio de multiplicación y el de adición', 'Contar con un diagrama de árbol', 'Resolver problemas con y sin repetición']),
    L('combinatoria', 'Permutaciones y combinaciones', 'Importa el orden o no importa; se puede repetir o no. Factoriales, P(n, r) y C(n, r).',
      ['Distinguir permutación de combinación', 'Calcular con factoriales', 'Plantear problemas con restricciones']),
  ]),
  U(3, 'Estructuras algebraicas', 'Estructuras', 'Un conjunto, una operación y las reglas que cumple.', 'estructuras', [
    L('operaciones', 'Operaciones y tablas', 'Qué es una operación binaria, cuándo es cerrada y cómo se lee una operación dada por una tabla.',
      ['Decidir si una operación es cerrada en un conjunto', 'Leer y completar la tabla de una operación', 'Distinguir operaciones binarias de unarias']),
    L('propiedades', 'Propiedades de una operación', 'Conmutativa, asociativa, elemento neutro, inversos y distributividad: cómo se ven en una tabla y cómo se prueban con una fórmula.',
      ['Reconocer cada propiedad en una tabla', 'Hallar el neutro y los inversos', 'Estudiar una operación definida por una fórmula']),
    L('grupos', 'Monoide, semigrupo y grupo', 'Según las propiedades que cumple la operación, la estructura sube de categoría. Grupos abelianos y subgrupos.',
      ['Clasificar una estructura (A, ∗)', 'Completar una tabla para que sea un grupo', 'Decidir si un subconjunto es subgrupo']),
    L('anillos', 'Anillo y cuerpo', 'Dos operaciones a la vez: qué se le pide a cada una y cómo se relacionan.',
      ['Verificar si (A, +, ·) es un anillo', 'Distinguir anillo conmutativo, con unidad y cuerpo', 'Justificar por qué una estructura no llega a cuerpo']),
    L('boole', 'Álgebra de Boole', 'La estructura que comparten la lógica, los conjuntos y los circuitos. Los divisores de n como ejemplo.',
      ['Enunciar los axiomas de un álgebra de Boole', 'Hallar complementos en P(X) y en Dₙ', 'Decidir para qué n el conjunto Dₙ es un álgebra de Boole']),
  ]),
  U(4, 'Relaciones binarias', 'Relaciones', 'Quién está relacionado con quién: pares, matrices y flechas.', 'relaciones', [
    L('relaciones', 'Relaciones y funciones', 'Una relación es un conjunto de pares. Dominio, imagen, conjunto relativo y cuándo una relación es función.',
      ['Escribir una relación por extensión', 'Dar dominio, imagen y conjuntos relativos', 'Decidir si una relación es función']),
    L('matrices', 'Matrices booleanas y digrafos', 'Dos maneras de dibujar una relación: una matriz de ceros y unos, y puntos con flechas.',
      ['Operar con matrices booleanas (∨, ∧, ⊙)', 'Armar la matriz de una relación', 'Pasar de la matriz al digrafo y volver']),
    L('composicion', 'Composición y trayectorias', 'Encadenar relaciones: de x a z y de z a y. La matriz de la composición y los caminos de longitud n.',
      ['Componer dos relaciones', 'Calcular la matriz de R₂ ∘ R₁ y de Rⁿ', 'Leer trayectorias en un digrafo']),
    L('propiedades', 'Propiedades de las relaciones', 'Reflexiva, simétrica, antisimétrica y transitiva: qué significa cada una y cómo se reconoce en el digrafo y en la matriz.',
      ['Reconocer cada propiedad en un digrafo', 'Verificarlas con la matriz', 'Dar un contraejemplo cuando no se cumple']),
    L('equivalencia', 'Relaciones de equivalencia', 'Relaciones que clasifican: las clases de equivalencia, el conjunto cociente y la partición que generan.',
      ['Probar que una relación es de equivalencia', 'Hallar las clases y el conjunto cociente', 'Pasar de una partición a su relación']),
    L('orden', 'Relaciones de orden y diagrama de Hasse', 'Relaciones que ordenan: elementos comparables, orden total o parcial, el diagrama de Hasse y los extremos.',
      ['Probar que una relación es de orden amplio', 'Dibujar su diagrama de Hasse', 'Encontrar máximo, mínimo y elementos no comparables']),
  ]),
  U(5, 'Sucesiones, recurrencia e inducción', 'Sucesiones', 'Reglas que generan listas infinitas, y cómo probar algo para todos los naturales.', 'sucesiones', [
    L('sucesiones', 'Sucesiones, arreglos y palabras', 'Una sucesión es una lista con orden. Las formas de describirla, y dos casos de la informática: arreglos y palabras.',
      ['Describir una sucesión de cuatro maneras', 'Hallar su conjunto imagen', 'Generar las palabras de un alfabeto']),
    L('progresiones', 'Progresiones aritméticas y geométricas', 'Sumar siempre lo mismo o multiplicar siempre por lo mismo: cómo encontrar el término general.',
      ['Encontrar la fórmula explícita de una sucesión', 'Reconocer progresiones aritméticas y geométricas', 'Calcular cualquier término sin pasar por los anteriores']),
    L('recurrencia', 'Recursión y relaciones de recurrencia', 'Definir cada término a partir de los anteriores: el caso base, la fórmula recursiva y cómo se clasifica.',
      ['Generar términos con una fórmula recursiva', 'Pasar de una lista de términos a su recurrencia', 'Clasificar una relación de recurrencia']),
    L('resolver', 'Resolver una recurrencia', 'Pasar de la fórmula recursiva a la explícita: recurrencias lineales homogéneas de primer y segundo orden.',
      ['Resolver recurrencias de primer orden', 'Usar la ecuación característica en las de segundo orden', 'Verificar la solución con los primeros términos']),
    L('sumas', 'El símbolo de suma', 'Escribir sumas largas en una línea: Σ, sus límites, cuántos términos tiene y las sumas de progresiones.',
      ['Leer, desarrollar y escribir sumas con Σ', 'Contar los términos de una suma', 'Calcular sumas aritméticas y geométricas']),
    L('induccion', 'Inducción matemática', 'Probar que algo vale para todos los naturales con dos pasos: el primero y el salto de k a k + 1.',
      ['Enunciar el principio de inducción', 'Plantear el paso básico y el inductivo', 'Demostrar igualdades con sumas']),
  ]),
  U(6, 'Grafos, digrafos y árboles', 'Grafos y árboles', 'Puntos y líneas para modelar redes, recorridos y jerarquías.', 'grafos', [
    L('grafos', 'Grafos: vértices, aristas y grados', 'Qué es un grafo, cómo se define con su función de incidencia y qué dice el grado de cada vértice.',
      ['Dibujar un grafo a partir de su definición', 'Reconocer lazos, aristas paralelas y vértices aislados', 'Usar la propiedad de los grados']),
    L('caminos', 'Caminos y matrices de un grafo', 'Recorrer un grafo: caminos simples y elementales, circuitos y ciclos. Las matrices de adyacencia y de incidencia.',
      ['Clasificar un camino', 'Armar las matrices de un grafo', 'Contar caminos de longitud k con potencias de la matriz']),
    L('especiales', 'Grafos especiales', 'Conexos, completos, bipartitos y regulares. Vértices istmo y aristas puente.',
      ['Reconocer cada tipo de grafo', 'Calcular la cantidad de aristas de Kₙ y Kₙ,ₘ', 'Encontrar istmos y puentes']),
    L('euler', 'Euler y Hamilton', 'Pasar una vez por cada arista, o una vez por cada vértice. Cuándo se puede y cómo saberlo sin probar.',
      ['Decidir si un grafo tiene camino o circuito de Euler', 'Encontrar un recorrido de Euler', 'Buscar caminos y ciclos de Hamilton']),
    L('isomorfismo', 'Isomorfismo y árboles', 'Dos dibujos distintos del mismo grafo, y los grafos conexos sin ciclos.',
      ['Usar invariantes para descartar un isomorfismo', 'Dar la función que prueba que dos grafos son isomorfos', 'Reconocer árboles y usar sus propiedades']),
    L('digrafos', 'Digrafos', 'Cuando las aristas tienen sentido: grados de entrada y de salida, pozos, fuentes y recorridos dirigidos.',
      ['Calcular los grados de un digrafo', 'Armar sus matrices', 'Decidir si tiene circuito de Euler o ciclo de Hamilton']),
    L('arboles', 'Árboles con raíz', 'Un árbol dirigido con un punto de partida: niveles, altura, hojas y árboles binarios.',
      ['Reconocer un árbol con raíz', 'Dar niveles, altura, hojas y vértices internos', 'Usar las propiedades de los árboles binarios completos']),
    L('recorridos', 'Recorridos y notaciones', 'Visitar todos los vértices de un árbol binario en preorden, entreorden o posorden, y escribir expresiones sin paréntesis.',
      ['Recorrer un árbol de las tres maneras', 'Armar el árbol de una expresión algebraica', 'Pasar entre notación prefija, infija y posfija']),
  ]),
];

export const claveDe = (n, id) => `u${n}/${id}`;
export const unidad = (n) => UNIDADES.find((u) => u.n === Number(n));

// Lista plana de lecciones con su unidad, su posición y su ruta.
export const LECCIONES = UNIDADES.flatMap((u) => u.lecciones.map((l, i) => Object.assign(l, {
  unidad: u, clave: claveDe(u.n, l.id), href: `#/u/${u.n}/${l.id}`, enUnidad: i + 1,
})));
LECCIONES.forEach((l, i) => { l.global = i + 1; });

export const leccion = (n, id) => LECCIONES.find((l) => l.unidad.n === Number(n) && l.id === id);
export const leccionPorClave = (clave) => LECCIONES.find((l) => l.clave === clave);

export const HERRAMIENTAS = [
  { id: 'verdad', u: 1, titulo: 'Tablas de verdad', texto: 'Escribí una fórmula y mirá su tabla, su clasificación y si equivale a otra.' },
  { id: 'venn', u: 2, titulo: 'Diagramas de Venn', texto: 'Escribí una expresión con conjuntos y mirá qué región sombrea.' },
  { id: 'estructuras', u: 3, titulo: 'Tablas de operaciones', texto: 'Cargá la tabla de una operación y mirá qué propiedades cumple y qué estructura es.' },
  { id: 'relaciones', u: 4, titulo: 'Relaciones', texto: 'Armá una relación y mirá su matriz, su digrafo, sus propiedades y su diagrama de Hasse.' },
  { id: 'sucesiones', u: 5, titulo: 'Recurrencias y sumas', texto: 'Resolvé una recurrencia paso a paso o calculá una suma.' },
  { id: 'grafos', u: 6, titulo: 'Grafos', texto: 'Dibujá un grafo y mirá sus grados, sus matrices y si tiene recorridos de Euler o de Hamilton.' },
];
