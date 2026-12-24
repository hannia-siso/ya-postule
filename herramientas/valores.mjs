// Fuera de tokens.css no hay colores ni medidas escritos a mano, y los componentes no usan "style".
import { anchosAjenos, archivos, leer, leerCss } from './comun.mjs';

const COLORES_CON_NOMBRE = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown
  burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan
  darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid
  darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet
  deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro
  ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki
  lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow
  lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray
  lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine
  mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise
  mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab
  orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru
  pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown
  seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan
  teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen`.split(/\s+/),
);

function coloresSueltos(valor) {
  const escritos = valor.match(/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/gi) ?? [];
  const nombres = valor.toLowerCase().match(/(?<![-\w.#])[a-z]+(?![-\w(])/g) ?? [];
  return [...escritos, ...nombres.filter((palabra) => COLORES_CON_NOMBRE.has(palabra))];
}

/** Se permiten 0, %, fr, ch, vw, vh, números sin unidad y cálculos con tokens. */
function medidasSueltas(valor) {
  return [...valor.matchAll(/(?<![\w#])(\d*\.?\d+)(px|rem|em|ms|s|pt|pc|cm|mm|in|q|ex)(?![\w%])/gi)]
    .filter(([, numero]) => Number(numero) !== 0)
    .map(([medida]) => medida);
}

export function revisarValores() {
  const errores = [];

  for (const archivo of archivos('src', ['.css'])) {
    if (archivo === 'src/estilos/tokens.css') continue;
    for (const { preludio, propiedad, valor } of leerCss(leer(archivo))) {
      if (preludio !== undefined) {
        for (const ancho of anchosAjenos(preludio)) {
          errores.push(`${archivo}: ${ancho} no es un ancho de pantalla de los tokens (${preludio})`);
        }
        continue;
      }
      const limpio = valor
        .replace(/url\([^)]*\)/g, '')
        .replace(/"[^"]*"|'[^']*'/g, '')
        .replace(/var\(\s*--[\w-]+/g, 'var(');
      for (const color of coloresSueltos(limpio)) {
        errores.push(`${archivo}: color fuera de los tokens, "${color}" en ${propiedad}`);
      }
      for (const medida of medidasSueltas(limpio)) {
        errores.push(`${archivo}: medida fuera de los tokens, "${medida}" en ${propiedad}`);
      }
    }
  }

  for (const archivo of archivos('src', ['.tsx', '.jsx'])) {
    if (/\sstyle\s*=/.test(leer(archivo))) errores.push(`${archivo}: un componente no usa "style"`);
  }

  return errores;
}
