// Los datos simulados. La persona, las postulaciones y las empresas son inventadas.
import type { Criterios, Datos, Estado, Postulacion } from '../reglas/postulacion';

export const VERSION = 1;

const TODO_CUMPLIDO: Criterios = { nit: true, correoDeEmpresa: true, sinCobros: true, salarioYFunciones: true };

type Extra = Partial<Pick<Postulacion, 'motivo' | 'proxima' | 'ofertaId'>>;

const HOJAS = { 'Diseño UX': 'hoja-diseno', Marketing: 'hoja-marketing' };

/** "dias" es hace cuántos días se envió. */
function ejemplo(
  estado: Estado,
  cargo: string,
  empresa: string,
  hoja: keyof typeof HOJAS,
  plataforma: string,
  dias: number,
  extra: Extra = {},
): Omit<Postulacion, 'id'> {
  return { estado, cargo, empresa, plataforma, enviada: { tipo: 'hace', dias }, hojaId: HOJAS[hoja], ...extra };
}

const POSTULACIONES = [
  ejemplo('enviada', 'Diseño UX/UI junior', 'Estudio Frailejón', 'Diseño UX', 'Computrabajo', 2),
  ejemplo('enviada', 'Asistente de marketing digital', 'Café Tres Cumbres', 'Marketing', 'LinkedIn', 3),
  ejemplo('enviada', 'Diseño de contenido', 'Ruta Clara', 'Diseño UX', 'Sitio de la empresa', 5, {
    ofertaId: 'oferta-ruta-clara',
  }),
  ejemplo('enviada', 'Práctica en investigación de usuarios', 'Lupa Social', 'Diseño UX', 'Indeed', 6),
  ejemplo('revision', 'Diseño de producto junior', 'Andén Digital', 'Diseño UX', 'LinkedIn', 10),
  ejemplo('revision', 'Auxiliar de comunicaciones', 'Fundación Río Arriba', 'Marketing', 'elempleo', 12),
  ejemplo('revision', 'Diseño visual', 'Taller Colibrí', 'Diseño UX', 'Magneto', 15),
  ejemplo('entrevista', 'Community manager', 'Pan de Barrio', 'Marketing', 'Indeed', 21, {
    proxima: { dia: { tipo: 'habil', orden: 1 }, accion: 'entregar la prueba' },
  }),
  ejemplo('entrevista', 'Diseño UX/UI', 'Nube Andina', 'Diseño UX', 'Sitio de la empresa', 18, {
    ofertaId: 'oferta-nube-andina',
    proxima: { dia: { tipo: 'habil', orden: 2 }, hora: '10:00', accion: 'entrevista' },
  }),
  ejemplo('oferta', 'Asistente de diseño', 'Hilo y Papel', 'Diseño UX', 'Computrabajo', 29, {
    proxima: { dia: { tipo: 'habil', orden: 3 }, accion: 'responder la oferta' },
  }),
  ejemplo('cerrada', 'Diseño gráfico', 'Imprenta del Valle', 'Diseño UX', 'Computrabajo', 37, {
    motivo: 'Sin respuesta',
  }),
  ejemplo('cerrada', 'Analista de contenido', 'Señal Medios', 'Marketing', 'elempleo', 44, {
    motivo: 'No seleccionada',
  }),
];

export const EJEMPLOS: Datos = {
  version: VERSION,
  perfil: { nombre: 'Alex Rojas' },
  postulaciones: POSTULACIONES.map((postulacion, i) => ({ id: `ejemplo-${i + 1}`, ...postulacion })),
  hojas: Object.entries(HOJAS).map(([nombre, id]) => ({ id, nombre })),
  ofertas: [
    { id: 'oferta-ruta-clara', criterios: TODO_CUMPLIDO },
    { id: 'oferta-nube-andina', criterios: TODO_CUMPLIDO },
  ],
};
