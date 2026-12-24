// Los usos entre las partes de src/ son solo los de la tabla "Map" de project/architecture.md.
import path from 'node:path';
import ts from 'typescript';
import { archivos, leer, RAIZ } from './comun.mjs';

const PUEDE_USAR = {
  pantallas: ['componentes', 'reglas', 'datos'],
  componentes: [],
  reglas: [],
  datos: ['reglas'],
};

const parteDe = (ruta) => {
  const [src, parte] = ruta.split('/');
  return src === 'src' && parte in PUEDE_USAR ? parte : null;
};

export function revisarPartes() {
  const errores = [];

  for (const archivo of archivos('src', ['.ts', '.tsx', '.js', '.jsx', '.mts', '.mjs'])) {
    const parte = parteDe(archivo);
    if (!parte) continue;
    for (const { fileName } of ts.preProcessFile(leer(archivo), true, true).importedFiles) {
      if (!fileName.startsWith('.')) continue;
      const destino = path.posix.join(path.posix.dirname(archivo), fileName);
      const usada = parteDe(destino);
      if (usada && usada !== parte && !PUEDE_USAR[parte].includes(usada)) {
        errores.push(`${path.join(RAIZ, archivo)}: ${parte}/ no puede usar ${usada}/ ("${fileName}")`);
      }
    }
  }

  return errores;
}
