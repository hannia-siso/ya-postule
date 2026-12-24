// Sirve dist/ como lo hace GitHub Pages: todo cuelga de /ya-postule/, "/ofertas" abre ofertas.html,
// y lo que no existe responde 404 con el contenido de 404.html. Está bajo candado.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const PUERTO = 4317;
const BASE = '/ya-postule/';
const RAIZ = path.resolve('dist');
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

async function leer(relativa) {
  const archivo = path.resolve(RAIZ, relativa);
  if (archivo !== RAIZ && !archivo.startsWith(RAIZ + path.sep)) return null;
  try {
    return { archivo, contenido: await readFile(archivo) };
  } catch {
    return null;
  }
}

createServer(async (pedido, respuesta) => {
  const ruta = decodeURIComponent(new URL(pedido.url, 'http://sitio').pathname);
  if (ruta + '/' === BASE) {
    respuesta.writeHead(301, { location: BASE }).end();
    return;
  }

  let hallado = null;
  if (ruta.startsWith(BASE)) {
    const relativa = ruta.slice(BASE.length);
    hallado = relativa === '' || relativa.endsWith('/')
      ? await leer(relativa + 'index.html')
      : (await leer(relativa)) ?? (await leer(relativa + '.html'));
  }

  const estado = hallado ? 200 : 404;
  hallado ??= await leer('404.html');
  respuesta.writeHead(estado, {
    'content-type': (hallado && TIPOS[path.extname(hallado.archivo)]) ?? 'text/plain; charset=utf-8',
    'cache-control': 'no-store',
  });
  respuesta.end(hallado?.contenido ?? 'No existe');
}).listen(PUERTO, '127.0.0.1');
