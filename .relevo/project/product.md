# Product: Ya postulé, plataforma de seguimiento de postulaciones

- Status: closed
- Updated: 2026-12-22

## Problem

Los jóvenes en Colombia que buscan empleo se registran en varias plataformas (muchas veces por recomendaciones en Instagram o TikTok), envían hojas de vida sin un criterio claro y pierden de vista a quién le enviaron qué y en qué va cada proceso. A eso se suma la desconfianza: circulan ofertas falsas o que cobran al candidato, y no es fácil distinguirlas. El resultado es confusión, frustración y desgaste emocional.

Cada plataforma muestra el estado de sus propias postulaciones (Computrabajo, "Mis inscripciones"; Magneto, "Mis procesos"), pero ninguna junta las de todas. Las herramientas que sí las juntan (Teal, Huntr, Simplify) están en inglés, pensadas para el mercado de EE. UU., y se enfocan en productividad, no en confianza ni en el ánimo de quien busca.

## Evidence

Pruebas de primer clic en Lyssna sobre pantallas de Computrabajo, sin moderar: 3 respuestas en la tarea 1 y 2 en la tarea 2. No hubo preguntas de filtro, así que no se sabe la edad de los participantes. Son observaciones, no porcentajes.

- **Verificar una oferta no es obvio, aunque haya sello.** Nadie hizo clic en "Empresa verificada". Los clics fueron en el filtro "Contrato", junto al nombre de la empresa y en el botón de más opciones. La facilidad para decidir dónde hacer clic fue 2, 3 y 3 sobre 5.
- **Para confiar en una oferta, esperaban encontrar** los términos del contrato, información de la empresa y un enlace al sitio web de la empresa.
- **"¿Qué te faltó?" no dio respuestas útiles** ("No sé", "Deslizar", "No lo sé"). Esa pregunta necesita una sesión moderada.
- **Buscan empleo desde el celular.** Dos dijeron celular y una persona dijo ambos por igual; nadie respondió solo computador.
- **"Mi HdV" se confunde con "Mis Aplicaciones".** Una de las dos personas entró a "Mi HdV" para ver sus postulaciones ("No recuerdo, creo que ahí...").
- **Usan varias plataformas:** Computrabajo (las dos), Magneto, LinkedIn y el Servicio Público de Empleo.
- **Quieren ver** empresa, cargo, hoja de vida enviada y estado del proceso (las dos). Una quiere ver además la fecha. Nadie eligió "página donde apliqué".
- **Conectar sus cuentas les parece bien** (4 y 5 sobre 5). Lo que les preocupa es que la información se desorganice, no la privacidad.
- **Si una página no se puede conectar, las dos personas dijeron que no registrarían la postulación.** Nadie eligió pegar el enlace ni llenar un formulario corto.

El caso de estudio cuenta este límite en un bloque corto: 3 y 2 respuestas sin moderar, sin filtro de edad, observaciones y no porcentajes (Q6). El 12 de diciembre Hannia descartó las pruebas de usabilidad del prototipo por falta de tiempo. Las dos apuestas más arriesgadas, conectar el correo y la verificación, quedan sin validar, y el caso de estudio lo dice así: las presenta como hipótesis y las pruebas como el siguiente paso, con personas de 18 a 31 años.

## User

Personas en Colombia nacidas entre 1995 y 2008 (18 a 31 años) que buscan empleo y usan varias plataformas a la vez, sobre todo desde el celular. Quieren saber de un vistazo a qué se postularon, con qué hoja de vida, en qué va cada proceso y si una oferta es confiable, sin entregar más datos de los necesarios. Es un solo producto para quien busca su primer empleo y para quien ya tiene experiencia, sin caminos separados (Q5).

## Flows

El detalle paso a paso y las 14 pantallas (9 de núcleo) están en `arquitectura-flujos-pantallas.pdf`, de Hannia (en adelante, "el documento de pantallas").

1. Registrarse con nombre, correo y contraseña, viendo para qué se usa cada uno. Sin cédula ni teléfono (documento de pantallas). También se puede entrar con Google o LinkedIn (D21). En Inicio, "Crear cuenta" es la acción principal, y las ofertas se pueden mirar sin cuenta (D20).
2. Registrar una postulación hecha en otra plataforma. "Agregar postulación" está siempre en el menú (D17) y ofrece cuatro opciones, en este orden: conectar las plataformas, conectar el correo, pegar el enlace o llenar a mano (Q8, Q10, D29). Conectar una plataforma (Computrabajo, LinkedIn, Magneto, elempleo, Indeed) trae solas las postulaciones, con la hoja de vida enviada. Se presenta como una función real del producto; en el prototipo es simulada, como todo lo demás (D29). Al conectar el correo, una pantalla pide permiso y muestra las postulaciones encontradas en los correos de confirmación, que llegan apenas la persona se postula (Q4, Q10). En el prototipo la conexión es simulada. De la hoja de vida se anota el nombre de la versión enviada (Q12). Una sección "Hojas de vida" muestra cada versión con su nombre, su fecha y en cuántas postulaciones se usó; adjuntar el archivo es opcional y, en el prototipo, simulado (D13, cambia Q12).
3. Ver el tablero de postulaciones, que es la pantalla principal y se filtra por plataforma (D16), con un resumen del avance propio, y cambiar el estado de una a mano. Si la postulación viene de una plataforma conectada, el estado también cambia solo cuando cambia allá, y la app avisa (D35). Cada postulación tiene una nota que se escribe en su detalle (D33). Las columnas son Enviada, En revisión, Entrevista o prueba, Oferta recibida y Cerrada. Al pasar a Cerrada la persona elige el motivo: No seleccionada, Sin respuesta o La retiré (Q11). Con "No seleccionada" aparece un mensaje sin presión que destaca el avance total y permite archivar (documento de pantallas). Los avisos son solo entrevistas, pruebas y fechas límite. Los mensajes de ánimo van en un apartado del tablero que se puede ocultar, nunca como aviso (D19). Cuando una postulación está en "Entrevista o prueba", su detalle muestra una preparación de cuatro puntos (D31). Desde "Un respiro" se llega a una línea gratuita de apoyo emocional, la 192 opción 4 del Ministerio de Salud (D32).
4. Ver si una oferta está "Verificada" o "Sin verificar" y abrir el panel con los cuatro criterios: NIT en el RUES, correo corporativo, ningún cobro al candidato (la ley ya lo prohíbe: Decreto 1072 de 2015) y salario y funciones claros. Las verificadas son unas pocas ofertas de ejemplo, revisadas a mano, y el caso de estudio lo dice (Q3). Las que vienen de otra plataforma se muestran siempre "Sin verificar", y el panel explica por qué. El detalle de la oferta incluye los términos del contrato y el enlace al sitio web de la empresa (Q13). "Postularme" lleva a ese sitio. Si la plataforma está conectada, la postulación llega sola; si no, al volver pregunta "¿Te postulaste?", con la hoja de vida ya elegida (Q12, cambiado por D29). Una oferta que llegó por otro lado (WhatsApp, Facebook, otra página) se revisa con cuatro preguntas de sí, no o no sé, o pegando su enlace (D25). Una oferta a la que la persona aún no se postula se marca con un corazón y se ve con el filtro "Guardadas" (D18).
5. Entrar a la comunidad para pedir ayuda, dar un consejo o contar cómo le fue en un proceso, con seudónimo (D34). Solo hay respuestas, sin "me gusta" ni rankings. No se pueden publicar enlaces ni ofertas. Todo se puede reportar; hay moderadores, y quien publique algo contra la ley o los derechos de otras personas pierde el acceso. Grill la había dejado fuera; entra por decisión de Hannia en Design, aunque no viene de la investigación.

## Out of scope

Aplicación móvil nativa, chat entre empresas y candidatos, notificaciones motivacionales e interfaz para empresas. También el contenido propio de quien busca su primer empleo, como aprender a hacer la hoja de vida (Q5), y con eso el editor de hojas de vida y el bot que enseña a hacerlas (D14). Todo queda para fases posteriores.

## Stack direction

Es un prototipo para un caso de estudio de portafolio UX/UI, no un producto en producción, y nunca será una aplicación real. Tiene interfaz visual, así que la etapa Design aplica. En español y para Colombia. Sin fecha de entrega: el 13 de diciembre Hannia decidió no seguir la del 14 y trabajar a ritmo normal. Principios de diseño: tranquilidad, motivación y lugar seguro.

El entregable es un prototipo web en código, con datos simulados, construido con Claude (Q1). Hannia hace los wireframes a mano y se los pasa a Claude, que construye a partir de ellos y pregunta antes de cambiar algo para mejorar la experiencia (Q1). Se diseña primero para computador, por elección de Hannia; se había recomendado celular primero por la evidencia (Q2). La adaptación a celular, también como prototipo, dependía de que la web saliera bien en las pruebas (Q2). Como no habrá pruebas antes de la entrega, queda para después.

## Sources

- Propuesta del caso de estudio (Google Docs), con competidores a evaluar, cronograma y guion de entrevista. Enlace privado.
- Arquitectura de información, flujos y pantallas, de Hannia, 11 de diciembre de 2026: `arquitectura-flujos-pantallas.pdf`
- Resultados en Lyssna, tareas 1 y 2. Enlaces privados.

## Open doubts

Ninguna de Design: todo está decidido y en el prototipo (D1 a D55, en `design/guide.md`), también cómo se ve el tablero mientras carga y sin conexión (D54) y el logo (D55). El nombre, Ya postulé, lo decidió Hannia el 12 de diciembre (Q7 había descartado Faro). El orden de las specs está en `roadmap.md` (Q14). El nivel sigue en standard por elección de Hannia; se recomendó light por el plazo (Q15).
