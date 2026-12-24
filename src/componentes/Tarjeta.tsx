// Una postulación en el tablero (D5). Abrir su detalle llega con la spec 001.
import { Dibujo } from './Dibujo';
import { Etiqueta } from './Etiqueta';
import './Tarjeta.css';

export interface DatosDeTarjeta {
  id: string;
  cargo: string;
  empresa: string;
  hoja: string;
  fecha: string;
  verificada: boolean;
  /** La próxima fecha o, si está cerrada, el motivo. */
  nota?: string;
}

export function Tarjeta({ cargo, empresa, hoja, fecha, verificada, nota }: Omit<DatosDeTarjeta, 'id'>) {
  return (
    <li className="tarjeta vidrio">
      <h3 className="tarjeta__cargo">{cargo}</h3>
      <p>{empresa}</p>
      <p className="tarjeta__dato tarjeta__dato--primero">
        <Dibujo nombre="hoja" />
        <span className="solo-lector">Hoja de vida: </span>
        {hoja}
      </p>
      <p className="tarjeta__dato">
        <Dibujo nombre="fecha" />
        <span className="solo-lector">Enviada el </span>
        {fecha}
      </p>
      <Etiqueta verificada={verificada} />
      {nota && <p className="tarjeta__nota">{nota}</p>}
    </li>
  );
}
