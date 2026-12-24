# 008. Un repositorio público, publicado en GitHub Pages

- Status: accepted
- Date: 2026-12-23
- Source: A4, A5, A6, A12, A13

## Context

La carpeta no tenía historial y el prototipo necesita un enlace para el portafolio. Hannia quiso el proyecto conectado a su cuenta de GitHub y público.

## Decision

- Un solo repositorio público, https://github.com/hannia-siso/ya-postule, que incluye `.relevo/`.
- Los cambios se firman como `hannia-siso`, con el correo anónimo de GitHub. Nunca con el personal.
- Lo que no es para mostrar no se escribe en archivos que se suben. Va en `.relevo/notas-privadas.md`, que git ignora.
- Se publica en GitHub Pages, de forma automática con cada cambio que se sube. Reemplaza a Cloudflare Pages, aceptado antes en A4.
- La app funciona bajo `/ya-postule/`, y abrir directo una dirección como `/ya-postule/ofertas` debe funcionar. Se prepara y se comprueba en la spec 000.

## Alternatives considered

- Repositorio privado, propuesto en A6: Hannia lo quiso público.
- Notas en un repositorio privado aparte, propuesto en A12: Hannia prefirió todo público.
- Cloudflare Pages: pide otra cuenta y subir la carpeta cada vez.
- Netlify: varios reportes de 2026 en su foro sobre publicaciones pausadas en el plan gratis.

## Consequences

No cuesta nada y muestra el proceso completo. Todo lo que se sube queda a la vista y puede quedar copiado aunque se borre: se revisa antes de cada subida. `notas-privadas.md` no tiene copia en GitHub. Pasar a otro servicio es fácil, porque el resultado son archivos comunes.
