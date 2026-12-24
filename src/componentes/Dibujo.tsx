// Los dibujos son decoración: ocultos para lectores de pantalla. "Formas" los pone una vez en la página.
import sprite from './formas.svg?raw';
import './Dibujo.css';

export type NombreDibujo =
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm4'
  | 'm5'
  | 't-enviada'
  | 't-revision'
  | 't-entrevista'
  | 't-oferta'
  | 't-cerrada'
  | 't-subraya'
  | 't-cerco'
  | 'hoja'
  | 'fecha'
  | 'si'
  | 'no'
  | 'columnas'
  | 'comunidad'
  | 'logo-pila';

export function Dibujo({ nombre, clase }: { nombre: NombreDibujo; clase?: string }) {
  return (
    <svg className={`dibujo dibujo--${nombre} ${clase ?? ''}`} aria-hidden="true" focusable="false">
      <use href={`#f-${nombre}`} />
    </svg>
  );
}

export function Formas() {
  // Es un archivo del propio proyecto, incluido al construir: no trae nada de fuera.
  return <div className="formas" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sprite }} />;
}
