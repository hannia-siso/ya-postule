# Design tokens

<!--
Every visual value the product may use, with a name and a purpose. Extracted from the chosen prototype.
This is a neutral list. The format the code consumes is decided in Architecture and must stay in step with this file.
A value that is not here may not be used.
-->

- Updated: 2026-12-23

Salen del tablero aprobado (D4). El prototipo usaba medidas sueltas (por ejemplo 18, 20, 22, 23, 24 y 26 px de radio); aquí están ordenadas en una escala corta. Se probó la escala en una copia del prototipo y el estilo se conserva (`prototypes/vista-tablero-medidas.png`). Donde el prototipo y este archivo difieran en unos píxeles, manda este archivo.

## Color

| Token | Value | Used for |
|---|---|---|
| fondo | #f7f3ea | Fondo de toda la app (blanco hueso) |
| blanco | #ffffff | Relleno de campos, chips y botones secundarios |
| tinta | #2b2140 | Texto principal, títulos, chip elegido y etiqueta "Verificada" |
| tinta-2 | #574d6e | Texto de apoyo: fechas, ayudas, datos secundarios |
| accion | #46337a | Botón principal, "Agregar", texto de botón secundario y contorno del foco |
| accion-hover | #37275f | Botón principal al pasar el cursor |
| error | #9c2743 | Texto y borde de un campo con error |
| borde | #776c8e | Borde de campos, chips y etiqueta "Sin verificar"; subrayado de enlaces |
| linea | rgba(43, 33, 64, .16) | Líneas que separan filas. Solo decora |
| espera | rgba(43, 33, 64, .12) | Barras que ocupan el lugar del texto mientras carga |
| azul-suave | #dbe8f7 | Campo de "Enviada" |
| azul-mancha | #b5d0ef | Mancha sobre azul-suave |
| azul-trazo | #7fa6d6 | Scribble azul |
| morado-suave | #e6dff6 | Campo de "En revisión"; botón secundario al pasar el cursor |
| morado-mancha | #cbbcee | Mancha sobre morado-suave |
| morado-trazo | #9c84d6 | Scribble morado, subrayado de títulos y círculo del menú |
| rosa-suave | #f8e0e7 | Campo de "Entrevista o prueba" |
| rosa-mancha | #f0bccb | Mancha sobre rosa-suave |
| rosa-trazo | #df8aa3 | Scribble rosa y corazón de una oferta guardada |
| verde-suave | #dbefe0 | Campo de "Oferta recibida" |
| verde-mancha | #b3dcc0 | Mancha sobre verde-suave |
| verde-trazo | #74b98a | Scribble verde |
| beige-suave | #ebe4d7 | Campo de "Cerrada"; chip al pasar el cursor |
| beige-mancha | #d8ccb8 | Mancha sobre beige-suave |
| beige-trazo | #b09f82 | Scribble beige |
| vidrio | rgba(255, 255, 255, .58) | Fondo de menú, tarjetas y bloques, con desenfoque-vidrio |
| vidrio-hover | rgba(255, 255, 255, .76) | Tarjeta al pasar el cursor |
| vidrio-borde | rgba(255, 255, 255, .95) | Borde de todo lo que es de vidrio |
| vidrio-panel | rgba(255, 253, 249, .6) | Fondo del panel lateral, con desenfoque-panel |
| vidrio-solido | #fffdf8 | Reemplaza el vidrio cuando la persona pide menos transparencia |
| velo | rgba(255, 252, 246, .42) | Lo que queda detrás del panel abierto |

Contraste medido el 22 de diciembre de 2026, con la fórmula de WCAG 2.2. El texto pide 4.5 y los bordes de controles, 3.

| Texto | Sobre fondo | Sobre blanco | Sobre los cinco suaves | Sobre las cinco manchas, sin vidrio |
|---|---|---|---|---|
| tinta | 13.60 | 15.06 | 11.65 a 12.50 | 8.58 a 9.98 |
| tinta-2 | 7.04 | 7.80 | 6.04 a 6.48 | 4.45 a 5.17: no cumple sobre morado-mancha |
| accion | 9.41 | 10.42 | 8.06 a 8.65 | 5.94 a 6.91 |
| error | 6.81 | 7.54 | 5.84 a 6.26 | 4.30 a 5.00: no cumple sobre morado-mancha |
| borde (pide 3) | 4.39 | 4.86 | 3.76 a 4.04 | 2.77 a 3.22: no cumple sobre morado-mancha ni rosa-mancha |

Blanco sobre accion, 10.42; sobre accion-hover, 12.98; sobre tinta, 15.06. Los trazos dan cerca de 2 sobre su suave: son decoración y nunca llevan información.

## Typography

| Token | Value | Used for |
|---|---|---|
| familia-titulo | Fraunces, 400, SOFT 100, WONK 0; respaldo Georgia, serif | Títulos y frases de "Un respiro". El logo no usa la fuente: va en trazos |
| familia-texto | Schibsted Grotesk; respaldo system-ui, sans-serif | Todo lo demás |
| peso-normal | 400 | Texto y títulos |
| peso-medio | 500 | Etiquetas, notas de la tarjeta y datos del detalle |
| peso-fuerte | 600 | Nombre de la tarjeta, botones, nombre de los campos y sección activa |
| letra-portada | 56 px; 44 px en celular | Título de Inicio y de las pantallas de cuenta |
| letra-pagina | 44 px; 34 px en celular | Título de cada sección |
| letra-panel | 28 px | Título del panel lateral |
| letra-bloque | 24 px | Título de un bloque dentro de una pantalla |
| letra-columna | 20 px; 17 px por debajo de pantalla-amplia | Título de columna, "Lo próximo", y frase de "Un respiro" |
| letra-intro | 17 px | Párrafo bajo el título y nombre de una oferta |
| letra-tarjeta | 16 px | Nombre de la postulación en su tarjeta |
| letra-texto | 15 px | Texto base, botones y campos |
| letra-apoyo | 14 px | Fechas, ayudas, etiquetas, chips, enlaces y errores |
| letra-menu | 13 px | Nombre de las secciones en el menú |
| letra-contador | 12 px | Número de avisos. La más pequeña permitida |
| interlinea-corta | 1.15 | Portada y panel |
| interlinea-titulo | 1.25 | Los demás títulos y el nombre de las tarjetas |
| interlinea-texto | 1.45 | Texto |
| espaciado-pagina | -0.01em | Solo en letra-portada y letra-pagina |

## Spacing and size

| Token | Value | Used for |
|---|---|---|
| espacio-1 | 2 px | Entre dos líneas que se leen juntas |
| espacio-2 | 4 px | Entre filas de datos de una tarjeta |
| espacio-3 | 8 px | Entre ícono y texto, y entre chips |
| espacio-4 | 12 px | Entre tarjetas, entre columnas y entre botones |
| espacio-5 | 16 px | Dentro de una tarjeta; margen de la pantalla en celular |
| espacio-6 | 20 px | Entre bloques; dentro de los bloques en celular |
| espacio-7 | 24 px | Dentro de los bloques y del panel |
| espacio-8 | 32 px | Del encabezado al contenido; margen de arriba |
| espacio-9 | 48 px | Entre partes de una página larga; abajo de la página |
| espacio-10 | 64 px | Entre las dos mitades de Inicio |
| alto-control | 44 px | Botones y campos |
| alto-chip | 36 px | Chips y selector del detalle |
| alto-etiqueta | 30 px | Etiqueta de verificación. El control más bajo permitido |
| boton-icono | 40 px | Cerrar y guardar |
| boton-agregar | 54 px | Círculo de "Agregar" |
| icono | 16 px, trazo 1.6 | Íconos junto al texto |
| icono-menu | 24 px, trazo 1.25 | Íconos del menú |
| trazo | 2.4 px, puntas redondas | Todos los scribbles. No cambia al agrandar el dibujo |
| grosor-linea | 1 px | Bordes y líneas. Aprobado por Hannia al definir la spec 000 |
| ancho-menu | 110 px, separado 16 px del borde | Menú lateral. El contenido empieza a 144 px |
| ancho-panel | 440 px, o la pantalla menos 24 px | Panel lateral |
| ancho-columna | mínimo 220 px; 200 px por debajo de pantalla-amplia | Columnas del tablero |
| ancho-respiro | 330 px | "Un respiro" en computador |
| ancho-lectura | 54 caracteres | Ancho máximo de un párrafo |
| ancho-pagina | 1300 px | Ancho máximo de Inicio y las pantallas de cuenta |
| logo-linea | 146 x 34 px; 122 x 28 px en la franja de Ofertas | Logo en una línea. Mínimo 110 px de ancho |
| logo-pila | 80 x 45 px | Logo en dos líneas, en el menú. Mínimo 72 px de ancho |
| logo-yp | mínimo 16 px de alto | Versión reducida. En el ícono va en blanco sobre accion, con esquinas de 23 % del lado |
| logo-aire | la altura de la "a" del logo, por los cuatro lados | Espacio libre alrededor del logo |

## Other

| Token | Value | Used for |
|---|---|---|
| radio-etiqueta | 10 px | Etiqueta de verificación |
| radio-control | 14 px | Botones, campos y aviso |
| radio-tarjeta | 16 px | Tarjetas de postulación y recuadros dentro del panel |
| radio-bloque | 24 px | Columnas, bloques, ofertas y hojas de vida |
| radio-panel | 28 px | Menú y panel lateral |
| radio-redondo | la mitad del alto | Chips, interruptores y "Agregar" |
| sombra-tarjeta | 0 8px 18px -14px rgba(43, 33, 64, .5) | Tarjetas |
| sombra-bloque | 0 10px 26px -18px rgba(43, 33, 64, .5) | Menú y bloques |
| sombra-panel | -18px 0 50px -24px rgba(43, 33, 64, .45) | Panel lateral |
| sombra-agregar | 0 10px 20px -10px rgba(70, 51, 122, .8) | "Agregar" |
| desenfoque-vidrio | blur 15 px, saturación 1.4 | Con vidrio |
| desenfoque-panel | blur 22 px, saturación 1.7 | Con vidrio-panel |
| foco | contorno de 3 px en accion, a 2 px del control | Todo lo que se puede tocar. En tarjetas va por dentro |
| mover-rapido | 160 ms, ease-out | Pasar el cursor, prender y apagar. La tarjeta sube 2 px |
| mover-panel | 220 ms, ease-out | Entrada del panel, 28 px desde la derecha |
| mover-trazo | 700 ms, ease-out, espera 150 ms | El subrayado del título se dibuja una vez |
| mover-espera | 1600 ms, ida y vuelta, de 100 % a 45 % | Barras mientras carga |
| duracion-aviso | 5 s | Aviso de confirmación. En el prototipo dura 3.5 s, poco para leer dos frases |
| celular-pequeno | hasta 420 px | El menú muestra solo íconos, salvo la sección activa |
| celular | hasta 560 px | Buscador a todo el ancho |
| tableta | hasta 820 px | El menú pasa abajo y "Agregar" flota encima |
| computador | hasta 1180 px | Encabezados de dos columnas pasan a una |
| pantalla-amplia | desde 1421 px | Medidas completas del tablero |
