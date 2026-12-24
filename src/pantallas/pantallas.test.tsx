// Lo temporal (AC17) y lo que los ejemplos no muestran. Cambia en las specs siguientes.
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { Navigate, StaticRouter, useRoutes } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Columna } from '../componentes/Columna';
import { rutas } from '../rutas';

function Sitio() {
  return useRoutes(rutas);
}

const abrir = (direccion: string) =>
  renderToStaticMarkup(
    <StaticRouter location={direccion}>
      <Sitio />
    </StaticRouter>,
  );

// Vitest no entrega el contenido de un CSS al importarlo: se lee del archivo.
const css = (nombre: string) => readFileSync(new URL('../componentes/' + nombre, import.meta.url), 'utf8');

const SIN_CONSTRUIR = [
  ['/ofertas', 'Ofertas'],
  ['/hojas-de-vida', 'Hojas de vida'],
  ['/comunidad', 'Comunidad'],
  ['/perfil', 'Perfil'],
];

describe('lo temporal', () => {
  it('lleva la dirección principal al tablero', () => {
    const principal = rutas[0].children?.find((ruta) => ruta.index);
    const destino = principal?.element as React.ReactElement<{ to: string }>;
    expect(destino.type).toBe(Navigate);
    expect(destino.props.to).toBe('/postulaciones');
  });

  it.each(SIN_CONSTRUIR)('%s dice que está en construcción y lleva al tablero', (direccion, seccion) => {
    const pagina = abrir(direccion);
    expect(pagina).toContain(`<h1>${seccion}</h1>`);
    expect(pagina).toContain('Todavía estamos construyendo esta sección.');
    expect(pagina).toMatch(/<a [^>]*href="\/postulaciones"[^>]*>Ir a tus postulaciones<\/a>/);
  });

  it('no muestra lo que todavía no funciona', () => {
    for (const direccion of ['/postulaciones', ...SIN_CONSTRUIR.map(([d]) => d)]) {
      expect(abrir(direccion)).not.toMatch(/Agregar|Avisos|Ver preparación/);
    }
  });

  it('no pone flecha ni efecto al pasar el cursor en la tarjeta y la etiqueta', () => {
    expect(abrir('/postulaciones')).not.toMatch(/#f-va\b|<button/);
    for (const [archivo, clase] of [['Tarjeta.css', '.tarjeta'], ['Etiqueta.css', '.etiqueta']]) {
      expect(css(archivo)).toContain(clase);
      expect(css(archivo)).not.toContain(':hover');
    }
  });
});

describe('columna', () => {
  it('sin tarjetas lo dice', () => {
    const columna = renderToStaticMarkup(
      <Columna nombre="Enviada" color="azul" mancha="m1" scribble="t-enviada" cuantas="0 postulaciones" tarjetas={[]} />,
    );
    expect(columna).toContain('Aún no tienes postulaciones aquí');
    expect(columna).not.toContain('<ul');
  });
});
