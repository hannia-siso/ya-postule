// GitHub Pages entrega ofertas.html cuando piden /ofertas, y 404.html cuando algo no existe.
// Cada dirección recibe la misma página y la app decide qué mostrar.
import { copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const paginas = ['postulaciones', 'ofertas', 'hojas-de-vida', 'comunidad', 'perfil', '404'];

for (const pagina of paginas) {
  copyFileSync(path.join(dist, 'index.html'), path.join(dist, `${pagina}.html`));
}
