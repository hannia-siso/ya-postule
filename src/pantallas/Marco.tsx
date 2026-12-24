// Lo que rodea a todas las pantallas: saltar al contenido, menú, contenido y la línea del prototipo.
import { useRef, useState, type MouseEvent } from 'react';
import { Outlet } from 'react-router';
import { Dibujo, Formas } from '../componentes/Dibujo';
import { Menu } from '../componentes/Menu';
import { leerDatos } from '../datos/almacen';
import { iniciales } from '../reglas/persona';
import './Marco.css';

export function Marco() {
  const contenido = useRef<HTMLElement>(null);
  const [persona] = useState(() => leerDatos().perfil);

  const irAlContenido = () => {
    contenido.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };

  const saltar = (e: MouseEvent) => {
    e.preventDefault();
    irAlContenido();
  };

  return (
    <>
      <Formas />
      <a className="saltar" href="#contenido" onClick={saltar}>
        Saltar al contenido
      </a>
      <Dibujo nombre="m2" clase="marco__mancha marco__mancha--morada" />
      <Dibujo nombre="m3" clase="marco__mancha marco__mancha--rosa" />
      <div className="marco">
        <Menu iniciales={iniciales(persona.nombre)} alElegir={irAlContenido} />
        <main id="contenido" className="marco__contenido" ref={contenido} tabIndex={-1}>
          <Outlet />
        </main>
        <footer className="marco__pie">Prototipo de un caso de estudio. Las postulaciones y las empresas son inventadas.</footer>
      </div>
    </>
  );
}
