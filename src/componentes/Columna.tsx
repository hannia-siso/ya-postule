// Un estado del tablero, con su nombre, cuántas hay, su mancha y su scribble (D22).
import { useId } from 'react';
import { Dibujo, type NombreDibujo } from './Dibujo';
import { Tarjeta, type DatosDeTarjeta } from './Tarjeta';
import './Columna.css';

export type Color = 'azul' | 'morado' | 'rosa' | 'verde' | 'beige';

interface Props {
  nombre: string;
  color: Color;
  mancha: NombreDibujo;
  scribble: NombreDibujo;
  /** "4 postulaciones": a la vista solo queda el número. */
  cuantas: string;
  tarjetas: DatosDeTarjeta[];
}

export function Columna({ nombre, color, mancha, scribble, cuantas, tarjetas }: Props) {
  const titulo = useId();
  const [numero, ...palabra] = cuantas.split(' ');

  return (
    <section className={`columna columna--${color}`} aria-labelledby={titulo}>
      <Dibujo nombre={mancha} clase="columna__mancha" />
      <h2 className="columna__titulo" id={titulo}>
        <span>{nombre}</span>{' '}
        <span className="columna__numero">
          {numero}
          <span className="solo-lector"> {palabra.join(' ')}</span>
        </span>
      </h2>
      {tarjetas.length > 0 ? (
        <ul className="columna__tarjetas">
          {tarjetas.map(({ id, ...tarjeta }) => (
            <Tarjeta key={id} {...tarjeta} />
          ))}
        </ul>
      ) : (
        <p className="columna__vacia">Aún no tienes postulaciones aquí</p>
      )}
      <Dibujo nombre={scribble} clase="columna__scribble" />
    </section>
  );
}
