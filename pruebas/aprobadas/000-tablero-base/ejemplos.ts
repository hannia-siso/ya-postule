// Lo que el tablero debe mostrar, y cómo llegar a cada parte por su nombre accesible.
import type { Page } from '@playwright/test';

export const DIRECCIONES = ['postulaciones', 'ofertas', 'hojas-de-vida', 'comunidad', 'perfil'];

export const SECCIONES = [
  { nombre: 'Postulaciones', direccion: 'postulaciones' },
  { nombre: 'Ofertas', direccion: 'ofertas' },
  { nombre: 'Hojas de vida', direccion: 'hojas-de-vida' },
  { nombre: 'Comunidad', direccion: 'comunidad' },
  { nombre: 'Perfil', direccion: 'perfil' },
];

export const TITULO = 'Llevas 12 postulaciones y 10 siguen activas.';

// Un sábado, a las 3 de la tarde en Colombia. Es el día que muestra el tablero aprobado.
export const SABADO = '2026-12-19T15:00:00-05:00';

export interface Tarjeta {
  cargo: string;
  empresa: string;
  hoja: string;
  fecha: string;
  etiqueta: 'Verificada' | 'Sin verificar';
  /** Próxima fecha, o el motivo si está cerrada. */
  nota?: string;
}

// En el orden en que deben verse, visitando el sitio el SABADO.
export const COLUMNAS: { estado: string; cuantas: string; tarjetas: Tarjeta[] }[] = [
  {
    estado: 'Enviada',
    cuantas: '4 postulaciones',
    tarjetas: [
      { cargo: 'Diseño UX/UI junior', empresa: 'Estudio Frailejón', hoja: 'Diseño UX', fecha: '17 dic', etiqueta: 'Sin verificar' },
      { cargo: 'Asistente de marketing digital', empresa: 'Café Tres Cumbres', hoja: 'Marketing', fecha: '16 dic', etiqueta: 'Sin verificar' },
      { cargo: 'Diseño de contenido', empresa: 'Ruta Clara', hoja: 'Diseño UX', fecha: '14 dic', etiqueta: 'Verificada' },
      { cargo: 'Práctica en investigación de usuarios', empresa: 'Lupa Social', hoja: 'Diseño UX', fecha: '13 dic', etiqueta: 'Sin verificar' },
    ],
  },
  {
    estado: 'En revisión',
    cuantas: '3 postulaciones',
    tarjetas: [
      { cargo: 'Diseño de producto junior', empresa: 'Andén Digital', hoja: 'Diseño UX', fecha: '9 dic', etiqueta: 'Sin verificar' },
      { cargo: 'Auxiliar de comunicaciones', empresa: 'Fundación Río Arriba', hoja: 'Marketing', fecha: '7 dic', etiqueta: 'Sin verificar' },
      { cargo: 'Diseño visual', empresa: 'Taller Colibrí', hoja: 'Diseño UX', fecha: '4 dic', etiqueta: 'Sin verificar' },
    ],
  },
  {
    estado: 'Entrevista o prueba',
    cuantas: '2 postulaciones',
    tarjetas: [
      { cargo: 'Community manager', empresa: 'Pan de Barrio', hoja: 'Marketing', fecha: '28 nov', etiqueta: 'Sin verificar', nota: 'Lunes 21 dic: entregar la prueba' },
      { cargo: 'Diseño UX/UI', empresa: 'Nube Andina', hoja: 'Diseño UX', fecha: '1 dic', etiqueta: 'Verificada', nota: 'Martes 22 dic, 10:00 a. m.: entrevista' },
    ],
  },
  {
    estado: 'Oferta recibida',
    cuantas: '1 postulación',
    tarjetas: [
      { cargo: 'Asistente de diseño', empresa: 'Hilo y Papel', hoja: 'Diseño UX', fecha: '20 nov', etiqueta: 'Sin verificar', nota: 'Miércoles 23 dic: responder la oferta' },
    ],
  },
  {
    estado: 'Cerrada',
    cuantas: '2 postulaciones',
    tarjetas: [
      { cargo: 'Diseño gráfico', empresa: 'Imprenta del Valle', hoja: 'Diseño UX', fecha: '12 nov', etiqueta: 'Sin verificar', nota: 'Sin respuesta' },
      { cargo: 'Analista de contenido', empresa: 'Señal Medios', hoja: 'Marketing', fecha: '5 nov', etiqueta: 'Sin verificar', nota: 'No seleccionada' },
    ],
  },
];

export async function abrirTablero(page: Page, cuando = SABADO) {
  await page.clock.setFixedTime(new Date(cuando));
  return page.goto('postulaciones');
}

export const titulo = (page: Page) => page.getByRole('heading', { level: 1 });
export const menu = (page: Page) => page.getByRole('navigation', { name: 'Principal' });
export const enlaceMenu = (page: Page, nombre: string) => menu(page).getByRole('link', { name: nombre, exact: true });
export const columna = (page: Page, estado: string) => page.getByRole('region', { name: new RegExp(`^${estado}`) });
export const tarjeta = (page: Page, empresa: string) => page.getByRole('main').getByRole('listitem').filter({ hasText: empresa });
export const pie = (page: Page) =>
  page.getByText('Prototipo de un caso de estudio. Las postulaciones y las empresas son inventadas.');
