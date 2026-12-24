// Las pruebas aprobadas, sus datos y su configuración no cambian sin el sí de Hannia.
// El candado avisa, no impide. La lista está en pruebas/candado.json.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { archivos, leer, RAIZ } from './comun.mjs';

// La huella no depende del tipo de salto de línea, porque git puede cambiarlo en Windows.
const huella = (relativa) => createHash('sha256').update(leer(relativa)).digest('hex');

export function revisarCandado(avisar) {
  const errores = [];
  const lista = JSON.parse(leer('pruebas/candado.json')).archivos;

  for (const [archivo, esperada] of Object.entries(lista)) {
    if (!existsSync(path.join(RAIZ, archivo))) errores.push(`falta un archivo bajo candado: ${archivo}`);
    else if (huella(archivo) !== esperada) errores.push(`cambió un archivo bajo candado: ${archivo}`);
  }

  for (const archivo of archivos('pruebas/aprobadas')) {
    if (!(archivo in lista)) avisar(`${archivo} todavía no tiene huella en pruebas/candado.json`);
  }

  return errores;
}
