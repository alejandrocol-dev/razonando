# Razonando | Lógica y Estructuras Discretas / Matemática Discreta (UTN-FRT)

Guía de estudio hermana de `procesando/`. Sitio estático, módulos ES, sin build. Material de la cátedra en `../Logica/` (PDF 2024: teoría de las seis unidades, los seis TP y actividades resueltas de las unidades 1, 2, 3 y 5). No se publica ni se copia al sitio.

Servir en local: `cd razonando && python -m http.server 8770`. Pruebas: `npm test` (o `node tests/<archivo>.test.js`).

## Idea

- Seis unidades, 38 lecciones. Cada lección: teoría corta, gráficos que se tocan, ejemplos resueltos paso a paso y un bloque «Practicá» que se corrige solo (con pistas y resolución).
- Por unidad, «El TP paso a paso» (`#/u/N/tp`): ejercicios del TP resueltos con los mismos motores.
- «Laboratorio» (`#/lab`): seis herramientas libres para verificar el TP (tabla de verdad, Venn, estructuras, relaciones, recurrencias y sumas, grafos).
- «Guía rápida y notas» (`#/notas`): las fórmulas de cada unidad en pestañas, el material, las erratas (plegadas) y la notación.

## Dirección de arte

- Fondo negro neutro y sólido (`--fondo`), sin cuadrícula, brillos ni degradados. Punto, línea y plano: los objetos de la materia (elementos, relaciones, conjuntos) son el lenguaje visual. Logo: «∴» (tres puntos) + «Razon*ando*».
- Paleta de seis tintas saturadas (no pastel: sin filtro de luz nocturna los pasteles se ven lavados) sobre el papel oscuro cálido de Procesando (`--fondo` #161513), en vez de un solo color sobre negro. Violeta (`--acento`) = lo verdadero, lo activo, lo que se toca. Cada unidad tiene su tinta (`--u1`…`--u6`: violeta, coral, turquesa, rosa, ámbar, azul) para rótulos y dibujos; las piezas marcan su unidad con `data-u` y la hoja define `--t`. Verde y rojo, solo para corregir respuestas.
- Tipos: Bodoni Moda (titulares, `--titular`), Instrument Sans (texto e interfaz, `--fuente`), Chivo Mono (rótulos, `--mono`), KaTeX para toda la matemática; las cifras de tablas, matrices y monedas van en la letra de KaTeX (`--cifra`). `vendor/fuentes/simbolos.woff2` es un recorte de Noto Sans Math con los símbolos de lógica para el texto plano.
- Los 1 van en violeta y los 0 apagados, en toda la guía (tablas de verdad, matrices booleanas).
- Nada se reacomoda al tocar: los gráficos reservan su alto y los mensajes tienen su lugar fijo.

## Estructura

```
index.html · styles/{base,sitio,lecciones,widgets,vitrina}.css · vendor/{katex,fuentes}
src/main.js                 rutas por hash, barra, índice
src/nucleo/                 dom.js (h, s), mate.js (KaTeX: m, M, F), progreso.js, azar.js
src/temario/temario.js      metadatos de unidades y lecciones (liviano; lo usa la portada)
src/temario/redaccion.js    P`…`, seccion, def, teo, ej, ojo, clave, tabla, fig, resuelto
src/temario/uN/<leccion>.js contenido de cada lección (se carga al abrirla): export contenido(), practica
src/temario/tpN.js          ejercicios del TP resueltos
src/<motor>/                lógica pura con pruebas: logica, conjuntos, algebra, relaciones, sucesiones, grafos
src/widgets/                comunes.js, practica.js, lienzo.js (grafos en SVG) y un archivo de gráficos por unidad
src/vistas/                 inicio, unidad, leccion, tp, lab, notas, indice
src/vitrina/                carrusel de demos de la portada
tests/                      una prueba por motor
```

Rutas: `#/` · `#/u/N` · `#/u/N/<leccion>` · `#/u/N/tp` · `#/lab` · `#/lab/<herramienta>` · `#/notas`.

## Convenciones

- Texto de las lecciones con plantillas etiquetadas (cadenas crudas, sin doble barra): `P\`La **negación** de $p \to q$ es $p \land \neg q$.\``. Marcas: `**negrita**`, `*cursiva*`, `$mate$`, `{{código}}`, `[texto](#/ruta)`.
- Notación de la cátedra: ¬ ∧ ∨ ⊻ → ↔; ⇒ y ⇔ para implicación y equivalencia lógicas; valores 1 y 0; complemento A′; diferencia simétrica A ⊕ B; producto booleano ⊙; monoide = operación cerrada (Gentile), semigrupo = cerrada y asociativa; circuito = camino simple cerrado, ciclo = camino elemental cerrado.
- Las clases de los gráficos llevan prefijo propio (`tv-`, `venn-`, `op-`, `rel-`, `suc-`, `gr-`).
- El avance se guarda en `localStorage` con la clave `razonando-avance`.

## Estado

Todo hecho: armazón, las seis unidades (38 lecciones con práctica), la vitrina de la portada (una demo por unidad), el laboratorio (seis herramientas), el TP paso a paso de las seis unidades y las notas. Pruebas: seis motores (`npm test`), `tests/humo.html` (lecciones, TP, laboratorio y notas), `tests/movil.html` (desbordes a 390 px) y `tests/vitrina.html`.

Teoría de la unidad 1 (Romano y Esper, 54 págs.) incorporada después: lección nueva «Circuitos lógicos y compuertas» (llaves en serie y paralelo, compuertas NOT, AND, OR, XOR), sección de métodos de demostración en la lección de inferencia (directo y por la contrarrecíproca, con el ejemplo del apunte), las leyes de la excluyente, su asociativa y la negación del bicondicional, y la «y» relacional. Notas pasó a «Guía rápida y notas», con las fórmulas de cada unidad.

## Erratas y diferencias del material (para `#/notas`)

- U1 p. 29: la fig. 1.3 «circuito de la negación» muestra la llave p (abierta y cerrada), no ¬p.
- U1 p. 41: en la tabla 1.13, el SD tiene premisas p ∨ q y ¬p, pero la implicación de al lado es [(p ∨ q) ∧ ¬q] ⇒ p.
- U1 págs. 22 y 24: T (sección 1.4) y V (tabla de leyes) para la tautología.
- U1 págs. 56 y 57: la aplicación 2 dice r(z): z = 3, pero el código PSeint usa Z>3.
- U2 p. 54: C(10, 7) = 120, no 280. Resueltas U2, act. 2.12: P(10, 3) = 720, no 72.
- U3: la definición de monoide y semigrupo de las págs. 17 y 18 (Gentile) no coincide con el «En síntesis» de la pág. 21; las actividades resueltas usan la primera.
- U4 p. 27: la relación vacía en un conjunto no vacío no es reflexiva, así que no es de equivalencia.
- U6 págs. 14, 40 y 58: referencias con la numeración de la unidad 5 («Figura 5.14», «Actividad 5.12», «Actividad 5.18»).
- TP 6 ej. 6: el digrafo figura con llaves {c, d}; son pares ordenados.
- TP 6 ej. 25: a la expresión «a 2 ↑ b 7 × 2 +» le falta un + al final (con él vale 18).
- U6: circuito = camino simple cerrado y ciclo = camino elemental cerrado (otros libros las usan al revés).
