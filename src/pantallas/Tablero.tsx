import { useState } from 'react';
import { Columna, type Color } from '../componentes/Columna';
import { Dibujo, type NombreDibujo } from '../componentes/Dibujo';
import type { DatosDeTarjeta } from '../componentes/Tarjeta';
import { leerDatos } from '../datos/almacen';
import { fechaCorta, fechaDe, textoProxima } from '../reglas/fechas';
import type { Datos, Estado, Postulacion } from '../reglas/postulacion';
import { COLUMNAS, cuantas, ordenar, resumen } from '../reglas/tablero';
import { esVerificada } from '../reglas/verificada';
import { useNombreDePestana } from './useNombreDePestana';
import './Tablero.css';

const DIBUJOS: Record<Estado, { color: Color; mancha: NombreDibujo; scribble: NombreDibujo }> = {
  enviada: { color: 'azul', mancha: 'm1', scribble: 't-enviada' },
  revision: { color: 'morado', mancha: 'm2', scribble: 't-revision' },
  entrevista: { color: 'rosa', mancha: 'm3', scribble: 't-entrevista' },
  oferta: { color: 'verde', mancha: 'm4', scribble: 't-oferta' },
  cerrada: { color: 'beige', mancha: 'm5', scribble: 't-cerrada' },
};

function aTarjeta(postulacion: Postulacion, { hojas, ofertas }: Datos, hoy: Date): DatosDeTarjeta {
  const { id, cargo, empresa, hojaId, ofertaId, enviada, estado, motivo, proxima } = postulacion;
  return {
    id,
    cargo,
    empresa,
    hoja: hojas.find((hoja) => hoja.id === hojaId)?.nombre ?? '',
    fecha: fechaCorta(fechaDe(enviada, hoy)),
    verificada: esVerificada(ofertas.find((oferta) => oferta.id === ofertaId)),
    nota: estado === 'cerrada' ? motivo : proxima && textoProxima(proxima, hoy),
  };
}

export function Tablero() {
  useNombreDePestana('Postulaciones');
  // Las fechas salen del día en que se abre el tablero.
  const [{ datos, hoy }] = useState(() => ({ datos: leerDatos(), hoy: new Date() }));
  const { total, activas } = resumen(datos.postulaciones);

  return (
    <>
      <h1 className="tablero__titulo">
        Llevas{' '}
        <span className="tablero__subrayado">
          {total}
          <Dibujo nombre="t-subraya" />
        </span>{' '}
        <span className="tablero__resto">y {activas}.</span>
      </h1>
      {/* Se puede recorrer de lado con el teclado. */}
      <div className="tablero" role="group" aria-label="Tu tablero" tabIndex={0}>
        {COLUMNAS.map(({ estado, nombre }) => {
          const suyas = datos.postulaciones.filter((p) => p.estado === estado);
          return (
            <Columna
              key={estado}
              nombre={nombre}
              {...DIBUJOS[estado]}
              cuantas={cuantas(suyas.length)}
              tarjetas={ordenar(suyas, hoy).map((p) => aTarjeta(p, datos, hoy))}
            />
          );
        })}
      </div>
    </>
  );
}
