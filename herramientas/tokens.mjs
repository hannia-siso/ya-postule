// src/estilos/tokens.css dice lo mismo que design/tokens.md, que es el que manda.
import { anchosAjenos, leer, leerCss } from './comun.mjs';

const MANDA = '.relevo/design/tokens.md';
const CSS = 'src/estilos/tokens.css';

// Los cinco anchos de pantalla van en @media, y estos dos no tienen número.
const SIN_VARIABLE = new Set([
  'celular-pequeno',
  'celular',
  'tableta',
  'computador',
  'pantalla-amplia',
  'radio-redondo',
  'logo-aire',
]);

/** Las filas de las tablas cuyo encabezado empieza por "Token". */
function filasDeTokens(texto) {
  const filas = new Map();
  let enTabla = false;
  for (const linea of texto.split('\n')) {
    if (!linea.startsWith('|')) {
      enTabla = false;
      continue;
    }
    const [nombre, valor] = linea.split('|').slice(1).map((celda) => celda.trim());
    if (nombre === 'Token') enTabla = true;
    else if (enTabla && !/^-+$/.test(nombre)) filas.set(nombre, valor);
  }
  return filas;
}

const esColor = (valor) => /^(#|rgba?\()/i.test(valor);
const color = (valor) => valor.toLowerCase().replace(/\s/g, '').replace(/([(,])0\./g, '$1.');
const numeros = (valor) => (valor.match(/-?(\d+(\.\d+)?|\.\d+)/g) ?? []).map(Number);
const ordenados = (lista) => [...lista].sort((a, b) => a - b).join(' ');

export function revisarTokens() {
  const errores = [];
  const filas = filasDeTokens(leer(MANDA));
  if (filas.size === 0) return [`no se encontró ningún token en ${MANDA}`];

  // Cada variable pertenece a la fila de su nombre, o a la más larga con la que empieza.
  const variables = new Map();
  for (const { preludio, propiedad, valor } of leerCss(leer(CSS))) {
    if (preludio !== undefined) {
      for (const ancho of anchosAjenos(preludio)) errores.push(`${CSS}: ${ancho} no es un ancho de pantalla de los tokens`);
      continue;
    }
    if (!propiedad.startsWith('--')) {
      errores.push(`${CSS}: solo declara variables, y tiene "${propiedad}"`);
      continue;
    }
    const nombre = propiedad.slice(2);
    const fila = [...filas.keys()]
      .filter((f) => nombre === f || nombre.startsWith(`${f}-`))
      .sort((a, b) => b.length - a.length)[0];
    if (fila) variables.set(fila, [...(variables.get(fila) ?? []), valor]);
    else errores.push(`${CSS}: --${nombre} no está en ${MANDA}`);
  }

  for (const [fila, esperado] of filas) {
    if (SIN_VARIABLE.has(fila)) continue;
    const valores = variables.get(fila);
    if (!valores) {
      errores.push(`${CSS}: falta el token ${fila}`);
    } else if (esColor(esperado)) {
      if (valores.length !== 1 || color(valores[0]) !== color(esperado)) {
        errores.push(`${CSS}: el token ${fila} vale ${valores.join(' y ')}, y en ${MANDA} vale ${esperado}`);
      }
    } else if (ordenados(valores.flatMap(numeros)) !== ordenados(numeros(esperado))) {
      errores.push(`${CSS}: el token ${fila} vale ${valores.join(' y ')}, y en ${MANDA} vale "${esperado}"`);
    }
  }

  return errores;
}
