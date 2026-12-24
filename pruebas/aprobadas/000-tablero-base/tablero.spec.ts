import { expect, test } from '@playwright/test';
import { abrirTablero, columna, COLUMNAS, tarjeta, titulo, TITULO } from './ejemplos';

test('AC1: el título cuenta las postulaciones y las que siguen activas', async ({ page }) => {
  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);
});

test('AC2: hay cinco columnas, en orden y con cuántas tiene cada una', async ({ page }) => {
  await abrirTablero(page);
  await expect(page.getByRole('main').getByRole('heading', { level: 2 }).filter({ hasText: /\d+\s*postulaci/ })).toHaveText(
    COLUMNAS.map(({ estado, cuantas }) => new RegExp(`^${estado}\\s*${cuantas}$`)),
  );
});

for (const { estado, tarjetas } of COLUMNAS) {
  test(`AC3 y AC4: "${estado}" muestra sus tarjetas completas y en orden`, async ({ page }) => {
    await abrirTablero(page);
    const vistas = columna(page, estado).getByRole('listitem');
    await expect(vistas).toHaveCount(tarjetas.length);

    for (const [i, esperada] of tarjetas.entries()) {
      const vista = vistas.nth(i);
      await expect(vista.getByRole('heading', { level: 3 })).toHaveText(esperada.cargo);
      for (const dato of [esperada.empresa, esperada.hoja, esperada.fecha, esperada.etiqueta, esperada.nota ?? '']) {
        await expect(vista).toContainText(dato);
      }
    }
  });
}

test('AC5: las fechas salen del día de la visita y las próximas caen de lunes a viernes', async ({ page }) => {
  // Miércoles, casi a medianoche en Colombia: en hora universal ya es jueves. Cruza fin de semana y fin de año.
  await abrirTablero(page, '2026-12-30T23:30:00-05:00');
  await expect(tarjeta(page, 'Estudio Frailejón')).toContainText('28 dic');
  await expect(tarjeta(page, 'Señal Medios')).toContainText('16 nov');
  await expect(tarjeta(page, 'Pan de Barrio')).toContainText('Jueves 31 dic: entregar la prueba');
  await expect(tarjeta(page, 'Nube Andina')).toContainText('Viernes 1 ene, 10:00 a. m.: entrevista');
  await expect(tarjeta(page, 'Hilo y Papel')).toContainText('Lunes 4 ene: responder la oferta');
});

test('AC5: si la persona vuelve otro día, las fechas de ejemplo se mueven con ella', async ({ page }) => {
  await abrirTablero(page);
  await expect(tarjeta(page, 'Estudio Frailejón')).toContainText('17 dic');
  await abrirTablero(page, '2027-01-20T09:00:00-05:00');
  await expect(tarjeta(page, 'Estudio Frailejón')).toContainText('18 ene');
  await expect(tarjeta(page, 'Pan de Barrio')).toContainText('Jueves 21 ene: entregar la prueba');
});

test.describe('AC6: si lo guardado en el navegador no sirve, se ven los ejemplos', () => {
  const casos = {
    'no se puede leer': () => localStorage.setItem('ya-postule', '{esto no es'),
    'es de otra versión': () => localStorage.setItem('ya-postule', '{"version":-1,"postulaciones":"nada"}'),
    'no tiene la forma esperada': () => localStorage.setItem('ya-postule', 'null'),
    'el navegador lo bloquea': () =>
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('Bloqueado', 'SecurityError');
        },
      }),
  };
  for (const [caso, preparar] of Object.entries(casos)) {
    test(caso, async ({ page }) => {
      const errores: string[] = [];
      page.on('pageerror', (e) => errores.push(e.message));
      await page.addInitScript(preparar);
      await abrirTablero(page);
      await expect(titulo(page)).toHaveText(TITULO);
      await expect(tarjeta(page, 'Estudio Frailejón')).toContainText('17 dic');
      expect(errores).toEqual([]);
    });
  }
});
