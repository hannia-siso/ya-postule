# 003. La cuenta es simulada y nunca guarda la contraseña

- Status: accepted
- Date: 2026-12-23
- Source: A3

## Context

El enlace es público y cualquiera podría escribir su contraseña real. El diseño presenta la cuenta como si fuera de verdad (D40 a D42, D48, D49).

## Decision

- La contraseña nunca se guarda, se envía ni se escribe en registros. Solo se revisa que tenga 8 caracteres.
- "Continuar con Google" y "Continuar con LinkedIn" entran directo, sin imitar las páginas de esas empresas.
- "Iniciar sesión" abre el tablero con los datos de ejemplo. "Crear cuenta" sigue D41 y puede empezar vacío.
- Las pantallas de cuenta llevan la línea "Esto es un prototipo. No uses una contraseña real". Es un agregado al diseño, aprobado por Hannia.

## Alternatives considered

- Un servicio de cuentas real: guardaría datos personales sin necesidad.
- Quitar la contraseña: cambiaría pantallas ya aprobadas.
- No avisar que es un prototipo: alguien podría usar su contraseña real.

## Consequences

Quien ve el portafolio llega a un tablero lleno en un paso. No hay protección real entre cuentas, y no hace falta: cada persona solo ve lo de su navegador.
