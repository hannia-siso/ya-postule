// El menú, en el orden aprobado: logo, espacio, secciones, espacio y Perfil.
// "Agregar" (spec 002) y "Avisos" (spec 007) entran cuando funcionen.
import type { MouseEvent } from 'react';
import { NavLink } from 'react-router';
import { Dibujo, type NombreDibujo } from './Dibujo';
import './Menu.css';

const SECCIONES: { nombre: string; direccion: string; icono?: NombreDibujo }[] = [
  { nombre: 'Postulaciones', direccion: '/postulaciones', icono: 'columnas' },
  { nombre: 'Ofertas', direccion: '/ofertas', icono: 'si' },
  { nombre: 'Hojas de vida', direccion: '/hojas-de-vida', icono: 'hoja' },
  { nombre: 'Comunidad', direccion: '/comunidad', icono: 'comunidad' },
  // Perfil no lleva ícono: lleva las iniciales de la persona sobre una mancha.
  { nombre: 'Perfil', direccion: '/perfil' },
];

/** "alElegir" avisa que se cambió de sección con el menú, no que se abrió en otra pestaña. */
export function Menu({ iniciales, alElegir }: { iniciales: string; alElegir: () => void }) {
  const alPulsar = (e: MouseEvent) => {
    if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) alElegir();
  };

  return (
    <nav className="menu vidrio" aria-label="Principal">
      <span className="menu__logo" role="img" aria-label="Ya postulé">
        <Dibujo nombre="logo-pila" />
      </span>
      <ul className="menu__secciones">
        {SECCIONES.map(({ nombre, direccion, icono }) => (
          <li key={direccion}>
            <NavLink className="menu__enlace" to={direccion} onClick={alPulsar}>
              <span className="menu__marca">
                <Dibujo nombre="t-cerco" clase="menu__cerco" />
                {icono ? (
                  <Dibujo nombre={icono} clase="dibujo--menu" />
                ) : (
                  <span className="menu__persona" aria-hidden="true">
                    <Dibujo nombre="m2" clase="menu__mancha" />
                    <span className="menu__iniciales">{iniciales}</span>
                  </span>
                )}
              </span>
              <span className="menu__nombre">{nombre}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
