// La forma de los datos (project/architecture.md, "Data"). La postulación es el centro.

export type Estado = 'enviada' | 'revision' | 'entrevista' | 'oferta' | 'cerrada';

/** Un día. El de un ejemplo se cuenta desde la visita, para que no envejezca; el que escriba la persona es fijo. */
export type Dia =
  | { tipo: 'hace'; dias: number }
  | { tipo: 'habil'; orden: number }
  | { tipo: 'fijo'; fecha: string };

export interface Proxima {
  dia: Dia;
  /** En formato de 24 horas, como "10:00". */
  hora?: string;
  accion: string;
}

export interface Postulacion {
  id: string;
  cargo: string;
  empresa: string;
  plataforma: string;
  /** Cuándo se envió. */
  enviada: Dia;
  estado: Estado;
  /** Por qué se cerró. */
  motivo?: string;
  nota?: string;
  proxima?: Proxima;
  hojaId: string;
  ofertaId?: string;
}

export interface HojaDeVida {
  id: string;
  nombre: string;
}

export interface Criterios {
  nit: boolean;
  correoDeEmpresa: boolean;
  sinCobros: boolean;
  salarioYFunciones: boolean;
}

export interface Oferta {
  id: string;
  criterios: Criterios;
}

export interface Datos {
  version: number;
  perfil: { nombre: string };
  postulaciones: Postulacion[];
  hojas: HojaDeVida[];
  ofertas: Oferta[];
}
