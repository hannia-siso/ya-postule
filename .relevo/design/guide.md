# Design guide

<!--
The rules that keep the product looking and feeling like the chosen direction.
The implementer reads this and tokens.md. It never copies from the prototypes.
Short: rules, not an essay.
-->

- Status: closed
- Updated: 2026-12-23
- Accessibility mode: base (D2), con contraste AA en todos los textos y siempre un botón como alternativa a arrastrar
- Representative screen: tablero de postulaciones en computador (D4), en `design/prototypes/prototipo.html`. Aprobado por Hannia el 22 de diciembre de 2026

## Brief

Ya postulé es para personas de 18 a 31 años en Colombia que buscan empleo en varias plataformas a la vez y llegan con desgaste y desconfianza. Debe sentirse sereno, cercano y honesto: cuando dos ideas chocan, gana la tranquilidad (D1). Se ve cálido, con blanco hueso, un pastel por estado, vidrio, manchas orgánicas y scribbles (D3, D7, D8, D22), y habla de tú, sin asumir el género. Evita verse como un portal de empleo (D3, D17), las cuentas regresivas, el rojo de alarma, el confeti, las rachas y los rankings (D1, D27, D34). Nunca promete lo que no puede cumplir: dice qué falta revisar, no que una oferta es buena o falsa (D25, D38).

## Using the tokens

**Color**
- `accion` significa "aquí se hace algo". Un solo botón lleno por pantalla o panel; los demás son secundarios o enlaces.
- Cada estado tiene su color: Enviada azul, En revisión morado, Entrevista o prueba rosa, Oferta recibida verde, Cerrada beige (D7). El nombre del estado siempre va escrito: el color nunca informa solo.
- El morado es también el color de la marca: subrayados, círculo del menú y "Un respiro".
- Los tonos suave, mancha y trazo nunca son color de texto. Sobre una mancha sin vidrio solo va `tinta`; `tinta-2` y `error` necesitan vidrio, blanco o fondo detrás.
- `error` es solo para campos con error. Eliminar usa el botón normal: lo explica el texto, no el color.

**Vidrio y profundidad**
- El vidrio va en menú, tarjetas, bloques y panel, donde hay color detrás (D8). Campos, chips y botones son sólidos.
- Tres niveles y no más: fondo con manchas, vidrio, panel. No se pone vidrio sobre vidrio, salvo las tarjetas dentro de su columna.

**Letra**
- Fraunces para títulos y frases de ánimo; Schibsted Grotesk para todo lo que se lee o se toca (D9).
- Un `letra-pagina` por pantalla. No hay texto por debajo de `letra-contador`, ni párrafos por debajo de `letra-apoyo`.

**Espacio**
- Lo que va junto usa espacio-1 a 3; dentro de una tarjeta, espacio-5; entre bloques, espacio-6 o más. Ante la duda, más aire.

**Manchas y scribbles**
- Están en `design/formas.svg`. Son decoración: ocultos para lectores de pantalla y nunca detrás de un texto que no tenga vidrio.
- Cada estado tiene el suyo: avión, bucles, burbuja, flor y ramita (D22). El subrayado marca una idea del título, una sola vez por pantalla; el círculo marca la sección activa.
- Entre dos y cinco por pantalla. En celular pueden cortarse en el borde o no salir.
- El trazo no engorda al agrandar el dibujo.

**Logo**
- Tres versiones en `design/formas.svg`, en trazos: `logo-linea` (Inicio, pantallas de cuenta y franja de Ofertas), `logo-pila` (menú) y `logo-yp` (reducida). `design/logo-icono.svg` es el ícono de la pestaña. Medidas en `tokens.md`.
- La hojita es la tilde de la "é": no se quita, no se mueve y no se separa como adorno.
- Un solo color para todo el logo, hoja incluida: `tinta` sobre fondos claros, `blanco` sobre `accion`. Nunca un pastel ni un degradado.
- No se vuelve a escribir con la fuente, no se estira ni se le agrega sombra. El "YP" va solo donde el nombre no cabe.
- Dentro de un texto el nombre se escribe normal: Ya postulé.

**Movimiento**
- Corto y solo para explicar un cambio. Nada se mueve en bucle, salvo las barras de carga. Con movimiento reducido no hay ninguno; con transparencia reducida, `vidrio-solido`.

**Palabras**
- Frases cortas, en español de Colombia, sin emoji y sin jerga. Los botones dicen lo que hacen: "Agregarlas al tablero", no "Aceptar".
- Cada dato que se pide dice para qué se usa.
- Un error dice qué pasó y qué hacer, sin culpar, y no borra lo escrito (D40, D42).
- Lo que no se puede deshacer lo dice antes y dice también qué no cambia (D45, D49).

## Base components

Se describen aquí. Cada uno se construye en la primera spec que lo usa (Hannia, 23 de diciembre de 2026). Todos llevan foco visible, se usan con teclado y tienen nombre para lectores de pantalla.

| Component | What it is for | States |
|---|---|---|
| Menú | Ir a cada sección. A la izquierda en computador, abajo desde `tableta` | normal, cursor, activa (letra fuerte y círculo), con número de avisos. Sin cuenta no aparece |
| Agregar | La acción principal, en todas las pantallas (D17, D53) | normal, cursor, foco. En celular flota sobre el menú |
| Botón | Hacer algo. Principal (lleno), secundario (borde) y enlace (subrayado) | normal, cursor, foco, trabajando ("Guardando…", no se puede tocar dos veces) |
| Campo | Escribir. Nombre, para qué se usa, campo y error, en ese orden | vacío, escrito, foco, con error (borde, texto y campo unidos), desactivado mientras carga. El error sale al salir del campo |
| Contraseña | Campo con "Mostrar" y la regla de 8 caracteres a la vista | oculta, visible, corta, equivocada |
| Archivo | Adjuntar una hoja de vida en PDF o Word | vacío, elegido, tipo no permitido |
| Chip | Filtrar. Uno elegido a la vez | normal, cursor, elegido (tinta), cargando (barra) |
| Interruptor | Prender o apagar algo que se aplica de inmediato | prendido, apagado, foco |
| Columna | Un estado del tablero, con su nombre y cuántas hay | con tarjetas, vacía ("Aún no tienes postulaciones aquí"), sin resultados ("Nada coincide aquí"), cargando |
| Tarjeta de postulación | Cargo, empresa, hoja de vida, fecha y etiqueta (D5). Toda la tarjeta abre el detalle | normal, cursor, foco, con fecha próxima, con "Ver preparación", cerrada con su motivo, cargando |
| Etiqueta de verificación | Decir si la oferta está revisada y abrir los cuatro criterios (D10) | "Verificada" (tinta), "Sin verificar" (borde), cursor, foco |
| Panel lateral | Detalle, formularios y confirmaciones, sin perder la pantalla | abierto, con error, de confirmación. Se cierra con la X, con Escape o tocando afuera, y el foco vuelve a donde estaba |
| Aviso | Confirmar algo que ya pasó, abajo al centro | visible `duracion-aviso`. Nunca lleva un error ni algo que haya que tocar |
| Tema que se abre | Texto largo en partes, como en "Cómo cuidamos tus datos" | cerrado, abierto |
| Un respiro | Mensaje de ánimo opcional en el tablero (D19) | visible, oculto. No sale después de un rechazo |
| Pantalla sin contenido | Decir qué va ahí y cómo empezar (D41) | primera vez, sin resultados, sin conexión (con "Intentar de nuevo") |

## Known accessibility exceptions

| What | Criterion it breaks | Why it stays |
|---|---|---|
| En pantallas angostas el tablero se recorre de lado, además de hacia abajo | 1.4.10 Reflow (AA) | Las cinco columnas juntas dejan ver en qué va todo. Está por revisar cuando se adapte a celular (`project/backlog.md`) |

Los contrastes están medidos (`tokens.md`). No se ha probado con lector de pantalla ni se ha recorrido todo solo con teclado: se revisa en cada spec.

## Decisions

Todo lo que Hannia decidió en Design, con su número. Las specs lo citan.

### Decidido (19 de diciembre)

- **D1, tono:** cuando los principios chocan, manda la tranquilidad. Habla de tú, cercano y sereno, sin asumir el género. La motivación son hechos del avance propio: sin confeti ni rachas. Los mensajes de ánimo tienen un apartado propio y opcional (D19).
- **D2, accesibilidad:** modo `base`, con contraste AA en todos los textos y un botón como alternativa a arrastrar.
- **D3, referencias:** hacia lo cálido y sobrio (Headspace, Nequi en el lenguaje, Huntr en las columnas; evitar Computrabajo y Magneto), con pasteles, vidrio y blanco hueso o beige.
- **D4 y D6, pantalla y estructura:** el tablero, con la estructura propuesta (resumen, lo que sigue, búsqueda y cinco columnas). Le gusta; hay que complementarla con sus wireframes.
- **D5, tarjeta:** cargo, empresa, hoja de vida enviada, fecha y etiqueta. El detalle muestra plataforma, empresa, hoja de vida enviada y cargo.
- **D7, color:** un pastel por estado: Enviada azul, En revisión morado, Entrevista o prueba rosa, Oferta recibida verde, Cerrada beige. Base hueso. Los pasteles nunca son color de texto.
- **D8, vidrio:** solo en la barra, las tarjetas y el panel, donde hay color detrás. Botones y campos, sólidos.
- **D9, tipografía:** Fraunces, en su versión suave, para títulos y Schibsted Grotesk para texto. Son las gratuitas más parecidas a las de Lyssna (Grenette Pro y Mint Grotesk, de pago).
- **D10, etiqueta:** "Sin verificar" discreta, con borde, y "Verificada" con fondo oscuro. Las dos con ícono y flecha, porque se tocan.
- **D11, nombre:** se mantiene "Ya postulé".
- **D13, hojas de vida:** sección con tarjetas (nombre, fecha y en cuántas postulaciones se usó). Adjuntar el archivo es opcional y simulado. Se puede renombrar, reemplazar o eliminar.
- **D14, editor y bot de hojas de vida:** fuera de esta versión.
- **D16, pantalla principal:** el tablero, con las plataformas como chips para filtrar.
- **D18, favoritos:** corazón en la oferta y filtro "Guardadas" en Ofertas.
- **D19, avisos y ánimo:** la campana avisa entrevistas, pruebas y fechas límite. Hannia quiere mensajes de ánimo: van en un apartado del tablero, se pueden ocultar y no llegan como aviso ni aparecen justo después de un rechazo.
- **D20, inicio:** "Crear cuenta" es la acción principal; al lado, "Iniciar sesión" y mirar ofertas sin cuenta.
- **D21, inicio de sesión:** Google, LinkedIn, o correo y contraseña. Sin GitHub. Dice "Continuar con Google" para no confundirlo con "Conectar tu correo".
- **D22, formas:** las manchas orgánicas de sus dibujos reemplazan los círculos, y Hannia pide además scribbles bonitos y estéticos.
- **D23, tres direcciones:** Hannia decidió saltarlas, porque ya eligió una.
- **D24, orden para ver:** paso a paso. Paso 1, tablero (`design/prototypes/prototipo.html`), hecho y sin aprobar. Siguen Ofertas, Inicio e inicio de sesión, y Hojas de vida y perfil.

### Decidido (20 de diciembre)

- **D15, perfil:** se queda como se propuso: nombre, correo y carrera opcional, cada uno con su para qué, y una forma de color con las iniciales en vez de foto.
- **D19, apartado de ánimo:** "Un respiro", arriba a la derecha del tablero, con "Leer otro" y "Ocultar". Se activa o apaga en el perfil.
- **D22, scribbles:** uno por estado (avión, bucles, burbuja, flor y ramita), subrayado en el título y círculo en la sección activa.
- **D26, plataformas:** Magneto reemplaza a Jobma, que es una plataforma de entrevistas por video y no un portal de ofertas.

- **D27, "Lo que sigue":** como lista de tres fechas daba ansiedad. Ahora es "Lo próximo": solo lo más cercano, con "Ver todo en Avisos", y no aparece si no hay nada pendiente. Sin rojo ni cuentas regresivas.
- **D28, filtro de salario:** no existe, porque muchas ofertas no dicen cuánto pagan y quedarían escondidas. El salario va en la tarjeta, con "Salario sin decir" cuando falta.
- **D17, menú:** el menú no se parece al de Computrabajo. Lo que faltaba era la acción principal: un botón redondo "Agregar" en el color de acción. La franja reparte el espacio: el nombre arriba, aire, Agregar, aire, las secciones, aire, Avisos y Perfil, y aire abajo; nada va pegado a los bordes. En el celular, Agregar flota sobre la barra de abajo, a la derecha, y en pantallas angostas la barra muestra solo íconos, salvo el nombre de la sección actual.
- **D25, revisar una oferta:** en Ofertas, "¿Te llegó una oferta por otro lado?" abre cuatro preguntas de sí, no o no sé (NIT, correo de la empresa, cobros, salario y funciones). El resultado dice qué falta revisar, nunca que la oferta es falsa. Quien sabe copiar un enlace tiene "Tengo el enlace" como segunda opción.
- **D29, conectar plataformas:** Hannia quiere que la app se conecte a Computrabajo, LinkedIn, Magneto, elempleo e Indeed para ver a dónde se enviaron las hojas de vida. Se presenta como una función real del producto (Hannia, 20 de diciembre); en el prototipo es simulada, como todo. Antes de conectar, la app dice qué ve y qué no hace (no se postula por ti, no publica, no ve tu contraseña). Con la plataforma conectada, postularte desde Ofertas no pregunta nada. Sin conectar, una sola pregunta, con la hoja de vida ya elegida, que se puede cambiar en el detalle. Cambia Q12.
- **D31, preparación:** cuando una postulación está en "Entrevista o prueba", su detalle muestra cuatro puntos cortos para la entrevista o para la prueba. No hay sección de guías. Está en el detalle de la postulación (el panel que se abre al tocarla), después de los datos y la etiqueta.
- **D32, apoyo:** "¿Esto te está pesando mucho?" en "Un respiro" abre la línea 192, opción 4 (orientación en salud mental del Ministerio de Salud, gratis) y el 123 para emergencias. La 192 sigue citada en documentos oficiales de 2026; se verificó el 20 de diciembre.
- **D30, buscador de Ofertas:** un solo campo, lleno con la carrera del perfil, que busca por palabra. Debajo dice "Ofertas para Diseño gráfico, la carrera de tu perfil" y "Ver todas".
- **D33, notas:** cada postulación tiene su nota, que se escribe y se guarda en su detalle, después de la preparación. No hay sección de notas.
- **D34, comunidad:** sección "Comunidad" en el menú, con el título "Buscar en compañía pesa menos". Tres tipos de mensaje: "Pido ayuda", "Un consejo" y "Cómo me fue". Seudónimo con el color de la forma del perfil ("Luna morada"); nadie ve el nombre ni a dónde se postuló. Solo respuestas: sin "me gusta" ni rankings. No deja publicar enlaces ni ofertas. Cada mensaje y respuesta se puede reportar, y lo revisa una persona del equipo. Hay moderadores, y quien publique algo contra la ley o los derechos de otras personas pierde el acceso. La línea de apoyo también está ahí. Cambia el alcance: Grill la había dejado fuera.
- **D35, estado automático:** con una plataforma conectada, el estado cambia solo cuando cambia allá, y te avisamos. Siempre se puede cambiar a mano.
- **D36, ver la preparación:** las tarjetas de "Entrevista o prueba" tienen "Ver preparación", que abre el detalle justo en la preparación.
- **D37, roadmap:** actualizado el 20 de diciembre: 001 suma la nota y la preparación, 002 suma conectar plataformas, 003 suma las ofertas de otras plataformas y revisar con cuatro preguntas, M4 con la nueva 005 (comunidad), la nueva 006 (hojas de vida), que D46 puso en M2, y 004 sin "si hay tiempo".
- **D38, mensaje de Inicio:** "Todas tus postulaciones, en un solo lugar." y debajo "Ve en qué va cada una, con qué hoja de vida la enviaste y qué revisar antes de confiar en una oferta." El final cambió respecto a la primera propuesta ("si la oferta es confiable"), porque la app no puede prometer eso: casi todas las ofertas salen "Sin verificar" y D25 nunca dice que una oferta es buena o falsa.
- **D40, crear cuenta:** una sola pantalla: "Continuar con Google", "Continuar con LinkedIn" o correo. Con correo: nombre, correo y contraseña, cada uno con su para qué; "Mostrar" en la contraseña, sin repetirla, y "Mínimo 8 caracteres" visible desde el inicio. Los errores aparecen al salir del campo, no mientras se escribe. Bajo el botón, "Al crear tu cuenta aceptas cómo cuidamos tus datos", con enlace y sin casilla marcada (lugar seguro; en Colombia la Ley 1581 de 2012 pide autorización para tratar datos personales). Al final, "¿Ya tienes cuenta? Inicia sesión".
- **D41, después de crear la cuenta:** una sola pregunta, "¿Conectamos tus plataformas para llenar tu tablero?", con "Ahora no". "Sí" lleva a la pantalla de D29 (qué ve la app y qué no hace). "Ahora no" lleva al tablero vacío con las cuatro formas de agregar y no vuelve a preguntar; la opción queda en "Agregar". Sin tutorial. El 22 de diciembre Hannia pidió decorarla más con scribbles: "tu tablero" va subrayado y alrededor de la tarjeta van la ramita, la flor, la espiral, los bucles y el rayado, nunca detrás del texto.
- **D42, iniciar sesión:** la pantalla de crear cuenta, más corta: Google, LinkedIn, o correo y contraseña, con "¿Olvidaste tu contraseña?" y "¿No tienes cuenta? Créala". Si algo falla: "El correo o la contraseña no coinciden", sin decir cuál, y el correo escrito se queda en su campo. "¿Olvidaste tu contraseña?" pide el correo y responde "Si hay una cuenta con ese correo, te enviamos un enlace" (simulado).

### Decidido (22 de diciembre)

- **D39, qué se ve en Inicio:** A la izquierda el mensaje y los botones: "Crear cuenta" sólido en el color de acción, "Iniciar sesión" secundario y "Mirar ofertas sin cuenta" como enlace. A la derecha, un tablero de ejemplo en vidrio sobre las manchas, con la curva de su dibujo en la esquina superior izquierda. Debajo, tres cosas que hace la app, cada una con su scribble: tablero, ofertas revisadas y comunidad. Hojas de vida no va en Inicio (sin cuenta no hay nada que mostrar).
- **D43, mirar ofertas sin cuenta:** Abre Ofertas con una franja "Crea tu cuenta para guardar ofertas y seguir tus postulaciones". Sin cuenta se puede buscar, ver el detalle y el panel de verificación, revisar una oferta con las cuatro preguntas y tocar "Postularme", que lleva al sitio de la empresa; al volver no pregunta nada. Solo el corazón pide crear la cuenta, en un panel que al terminar devuelve a la misma oferta, ya guardada. Cambia la primera propuesta, que pedía cuenta también para postularse. Sin cuenta, una franja arriba reemplaza el menú lateral.
- **D44, cómo se ve Hojas de vida:** Una tarjeta por hoja de vida, con el dibujo de una hoja en el color de su tarjeta, nombre, fecha, archivo (o "Sin archivo") y en cuántas postulaciones se envió. Al tocarla se abre un panel con esas postulaciones y las acciones. "Agregar otra hoja de vida" es la última tarjeta. Vacía, ofrece agregar una o conectar plataformas.
- **D45, cambiar una hoja de vida:** Renombrar cambia el nombre también en las postulaciones, y si después una plataforma la trae con el nombre viejo, se reconoce como la misma. Reemplazar el archivo de una que ya se envió sugiere agregar una nueva, para no perder cuál recibió cada empresa, y deja seguir. Eliminar pide confirmar, y las postulaciones siguen en el tablero con el nombre. Si una postulación trae una hoja de vida que no estaba, se agrega sola a la sección. Cada tarjeta conserva su color aunque se elimine otra. Imágenes: `vista-d45-1-renombrar.png` a `vista-d45-4-llega.png`.
- **D46, hito de la spec 006:** en M2, después de la 002, porque las hojas de vida se crean al agregar postulaciones. Pasa a depender de la 002.
- **D47, cerrar sesión:** En el perfil, dentro de "Tu cuenta". Sin confirmar, porque no se pierde nada: vuelve a Inicio y avisa "Cerraste sesión. Todo queda guardado para cuando vuelvas". No queda nada escrito en los formularios, por si el computador es compartido.
- **D48, cambiar la contraseña:** Pide la actual y la nueva, con "Mostrar" y la regla de 8 caracteres visible. Al guardar cierra la sesión en otros dispositivos y la deja abierta en este. "¿Olvidaste tu contraseña?" envía un enlace al correo de la cuenta. Quien entra con Google o LinkedIn no ve el botón: dice que su contraseña se cambia allá.
- **D49, eliminar la cuenta:** Un panel dice qué se borra (datos, tablero con notas, hojas de vida y lo escrito en la comunidad) y qué no cambia (las postulaciones ya enviadas siguen en cada plataforma y empresa). Ofrece cerrar sesión a quien solo necesita una pausa. Confirma con la contraseña, o con Google o LinkedIn, y borra de inmediato.
- **D50, qué dice "Cómo cuidamos tus datos":** Un panel, para no perder lo escrito en crear cuenta. Arriba, tres promesas: tu tablero solo lo ves tú, no vendemos tus datos ni se los pasamos a empresas o plataformas, y los borras cuando quieras. Debajo, cinco temas que se abren: qué guardamos y para qué, qué vemos si conectas algo, la comunidad, cuánto tiempo y tus derechos (con D51 salió "quién responde"). Se abre desde crear cuenta y desde "Tu información" en el perfil.
- **D51, quién responde por los datos:** no va. Hannia no quiso dejarlo "por definir" y prefirió saltarse ese paso (22 de diciembre). Por eso tampoco se promete un correo ni plazos de respuesta. Lo que falta para publicar está en `project/backlog.md`.
- **D52, dónde va la frase de aceptación:** encima de los botones, en crear cuenta y en el panel de guardar una oferta: "Al crear tu cuenta, con cualquiera de estas opciones, aceptas cómo cuidamos tus datos". Así vale también para Google y LinkedIn. Ajusta D40, que la tenía bajo el botón.
- **D4, tablero:** aprobado como pantalla representativa. De él salen `tokens.md` y las reglas de esta guía.
- **D53, un solo botón para agregar:** "Agregar" vive en el menú, que está en todas las pantallas. El tablero ya no tiene un segundo botón junto a los filtros.
- **D54, el tablero mientras carga y sin conexión:** aprobado como está en el prototipo. Cargando: el tablero aparece de una vez con sus colores y barras suaves en lugar del texto, sin ruedita girando, y "Un respiro" ya se puede leer. Sin conexión: "No pudimos traer tus postulaciones. No se perdió nada. Revisa tu conexión e inténtalo de nuevo", con un solo botón.
- **D55, logo:** el nombre en Fraunces 550, con una hojita del mismo color como tilde de la "é". La versión reducida es "YP", en Fraunces 400, unidas por el remate de arriba y con la hojita en todos los tamaños. Sale de los bocetos de Hannia (la ramita y el monograma), que probó también su letra a mano y la "t" hecha ramita y prefirió Fraunces. A 16 px la hojita se ve casi como un punto; se le dijo y lo aceptó. Imagen: `vista-logo.png`. Descartadas: `vista-logo-opciones.png`, `vista-logo-v2.png` y `vista-logo-v3.png`.
- **Detalles del paso 3:** quien crea la cuenta desde el corazón vuelve a la oferta guardada sin la pregunta de D41 (la opción de conectar queda en el tablero vacío), y en el tablero vacío las columnas no repiten "Aún no tienes postulaciones aquí". Se le mostraron a Hannia y no pidió cambios.

### Decidido al definir las specs

Con el número de su pregunta en la spec donde se decidió.

- **000, Q2:** lo que todavía no funciona no se muestra como si funcionara.
- **000, Q3:** quien abre directo la dirección del tablero lo ve con los datos de ejemplo, sin iniciar sesión, para poder enlazarlo desde el portafolio. Cambia lo que hacía el prototipo, donde sin cuenta solo se ven Inicio, las pantallas de cuenta y Ofertas.
- **000, Q5:** en cada columna, primero las que tienen fecha próxima, de la más cercana a la más lejana; después las demás, de la más reciente a la más antigua.
- **000, Q7:** cada página termina con la línea "Prototipo de un caso de estudio. Las postulaciones y las empresas son inventadas." en `letra-apoyo` y `tinta-2`.
- **000, Q11:** cada página empieza con "Saltar al contenido", que solo se ve al llegar con Tab.

### Wireframes de Hannia (seis fotos, 19 de diciembre, transcritas)

1. **Inicio:** título "Postulaté"; botones Buscar ofertas, Login y Hojas de vida ("Crear HdV" está tachado). Formas orgánicas alrededor y una curva en la esquina superior izquierda.
2. **Buscar ofertas:** botón Filtro, búsqueda "Carrera / cargo", chips de plataforma (Computrabajo, Indeed, Jobma y elempleo). Debajo, un bloque "Ofertas verificadas" y otro "Ofertas sin verificación", cada oferta con su fecha.
3. **Inicio de sesión:** usuario, contraseña, conectar con Google, con correo, con LinkedIn y con GitHub. Formas orgánicas.
4. **Perfil:** "Completar mi perfil" y "Consejos / ayuda para completar mi perfil".
5. **Adjunte hojas de vida:** tres tarjetas de hoja de vida. Nota: "puede editarlas desde esa pantalla y de paso habrá un bot donde le enseñe cómo hacer hojas de vida".
6. **Pantalla principal:** foto, nombre, carrera y configuración; "Mis aplicaciones" se divide en Computrabajo, Indeed y elempleo; buscar, favoritos y alertas.

### Datos personales, revisado el 22 de diciembre

- El contenido mínimo sale de la Ley 1581 de 2012 (arts. 8, 9, 12, 14 y 15) y el Decreto 1377 de 2013 (art. 13, compilado en el 2.2.2.25.3.1 del Decreto 1074 de 2015), leídos en el Normograma de la Cancillería. Preguntas: 10 días hábiles, más 5. Reclamos: 15, más 8.
- Antes de publicar de verdad: ver la línea del 22 de diciembre en `project/backlog.md`.

## Prototype and way of working

Para quien defina las specs. El prototipo sirve para ver cómo es cada pantalla, nunca para copiar su código.

El prototipo es un solo HTML. Rutas: `#inicio` (la que abre sin ruta), `#crear`, `#entrar`, `#conectar`, `#postulaciones`, `#ofertas`, `#hojas`, `#perfil` y `#comunidad`. Sin cuenta solo se ven Inicio, las pantallas de cuenta y Ofertas; `?sin-cuenta` abre así Ofertas. El parámetro `?panel=` (por ejemplo `detalle-8`, `prep-7`, `hilo-0`, `agregar`, `revisar`, `guardar-0`, `olvide`, `error-entrar`, `error-crear`, `nuevo`) abre un panel o un estado directo, para sacar imágenes con Chrome sin interfaz; con `?panel=` y sin ruta abre el tablero, como antes. Con `#postulaciones`: `cargando` y `falla`. En cualquier ruta: `datos` y `datos-abierto`. Con `#perfil`: `clave`, `clave-error`, `borrar`, `borrar-google` y `google`. Con `#hojas`: `hv-0`, `hvnueva`, `hvnombre-0`, `hvarchivo-0`, `hveliminar-1` y `nuevo` (sección vacía). En el prototipo, una contraseña de menos de 8 caracteres hace de contraseña equivocada al iniciar sesión.

Para sacar una imagen (en bash; cada una tarda pocos segundos):

```
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="<carpeta temporal>" --window-size=1440,900 --virtual-time-budget=5000 --screenshot="<ruta>.png" "file:///<carpeta del proyecto>/.relevo/design/prototypes/prototipo.html?panel=cargando#postulaciones"
```

El navegador integrado sirve para probar con clics, pero abre sin la ruta: queda en Inicio y sin cuenta, así que hay que entrar primero. Ya muestran el logo final: las de Inicio, crear cuenta, iniciar sesión, conectar, Ofertas sin cuenta y el tablero (también cargando, sin conexión y vacío). Las demás son de antes del logo y de igualar el grosor de los íconos.
