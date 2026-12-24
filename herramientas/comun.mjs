// Lo que comparten las revisiones: dónde está el proyecto, sus archivos y una lectura simple de CSS.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Anchos de pantalla de design/tokens.md: los únicos que pueden ir en una consulta @media. */
export const ANCHOS = [420, 560, 820, 1180, 1420, 1421];

export const leer = (relativa) => readFileSync(path.join(RAIZ, relativa), 'utf8').replaceAll('\r\n', '\n');

/** Los archivos de una carpeta y de las que tiene dentro, como rutas relativas con "/". */
export function archivos(carpeta, extensiones) {
  if (!existsSync(path.join(RAIZ, carpeta))) return [];
  return readdirSync(path.join(RAIZ, carpeta), { withFileTypes: true }).flatMap((entrada) => {
    const relativa = `${carpeta}/${entrada.name}`;
    if (entrada.isDirectory()) return archivos(relativa, extensiones);
    return !extensiones || extensiones.includes(path.extname(entrada.name)) ? [relativa] : [];
  });
}

/**
 * Parte un CSS en preludios (selectores y reglas "@") y declaraciones.
 * No valida el CSS: solo alcanza para revisar los valores que se escriben.
 */
export function leerCss(texto) {
  const piezas = [];
  let actual = '';
  let comilla = null;
  let parentesis = 0;

  const cerrar = (abreBloque) => {
    const trozo = actual.trim();
    actual = '';
    if (!trozo) return;
    if (abreBloque || trozo.startsWith('@')) {
      piezas.push({ preludio: trozo });
      return;
    }
    const corte = trozo.indexOf(':');
    piezas.push({ propiedad: trozo.slice(0, corte).trim(), valor: trozo.slice(corte + 1).trim() });
  };

  for (const c of texto.replace(/\/\*[\s\S]*?\*\//g, ' ')) {
    if (comilla) {
      if (c === comilla) comilla = null;
    } else if (c === '"' || c === "'") {
      comilla = c;
    } else if (c === '(') {
      parentesis += 1;
    } else if (c === ')') {
      parentesis -= 1;
    } else if (parentesis === 0 && (c === '{' || c === ';' || c === '}')) {
      cerrar(c === '{');
      continue;
    }
    actual += c;
  }
  cerrar(false);
  return piezas;
}

/** Los anchos de una consulta @media que no están en los tokens. */
export function anchosAjenos(preludio) {
  if (!preludio.startsWith('@media') && !preludio.startsWith('@container')) return [];
  return [...preludio.matchAll(/(\d*\.?\d+)(px|r?em)\b/g)]
    .filter(([, numero, unidad]) => unidad !== 'px' || !ANCHOS.includes(Number(numero)))
    .map(([medida]) => medida);
}
