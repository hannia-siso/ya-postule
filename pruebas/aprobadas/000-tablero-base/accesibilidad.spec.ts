import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { abrirTablero, columna, COLUMNAS, DIRECCIONES, enlaceMenu, menu, pie, SECCIONES, titulo, TITULO } from './ejemplos';

const COMPUTADOR = { width: 1440, height: 900 };
const CELULAR = { width: 390, height: 844 };

for (const [aparato, medida] of Object.entries({ computador: COMPUTADOR, celular: CELULAR })) {
  for (const direccion of [...DIRECCIONES, 'esto-no-existe']) {
    test(`AC12: /${direccion} en ${aparato} no tiene fallas de accesibilidad`, async ({ page }) => {
      await page.setViewportSize(medida);
      await page.goto(direccion);
      await expect(titulo(page)).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

async function tabHasta(page: Page, destino: Locator) {
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab');
    if (await destino.evaluate((e) => e === document.activeElement)) return;
  }
  throw new Error(`Con Tab no se llega a ${destino}`);
}

test('AC13: con Tab se puede saltar el menú', async ({ page }) => {
  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);
  await page.keyboard.press('Tab');
  const saltar = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(saltar).toBeFocused();
  await expect(saltar).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('AC13: el menú se recorre y se usa con teclado, y se ve dónde estás', async ({ page }) => {
  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);
  for (const { nombre } of SECCIONES) {
    const enlace = enlaceMenu(page, nombre);
    await tabHasta(page, enlace);
    const contorno = await enlace.evaluate((e) => {
      const { outlineStyle, outlineWidth } = getComputedStyle(e);
      return outlineStyle === 'none' ? 0 : parseFloat(outlineWidth);
    });
    expect(contorno, `contorno del foco en ${nombre}`).toBeGreaterThanOrEqual(2);
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveTitle('Perfil · Ya postulé');
});

test('AC13: quien pide menos movimiento no ve animaciones', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

async function caja(destino: Locator) {
  const c = await destino.boundingBox();
  if (!c) throw new Error(`No se ve ${destino}`);
  return { izquierda: c.x, derecha: c.x + c.width, arriba: c.y, abajo: c.y + c.height };
}

const seSaleDeLado = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

test('AC14: en celular el menú va abajo, nada se sale y se llega a las cinco columnas', async ({ page }) => {
  await page.setViewportSize(CELULAR);
  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);

  expect(await seSaleDeLado(page)).toBe(false);
  const cabeza = await caja(titulo(page));
  expect(cabeza.izquierda).toBeGreaterThanOrEqual(0);
  expect(cabeza.derecha).toBeLessThanOrEqual(CELULAR.width);

  expect((await caja(menu(page))).arriba).toBeGreaterThan(CELULAR.height / 2);
  for (const { nombre } of SECCIONES) await expect(enlaceMenu(page, nombre)).toBeInViewport({ ratio: 1 });

  for (const { estado } of COLUMNAS) {
    const nombre = columna(page, estado).getByRole('heading', { level: 2 });
    await nombre.scrollIntoViewIfNeeded();
    await expect(nombre).toBeInViewport({ ratio: 1 });
  }

  // Al llegar al final, el menú no tapa la última línea.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(pie(page)).toBeInViewport({ ratio: 1 });
  expect((await caja(pie(page))).abajo).toBeLessThanOrEqual((await caja(menu(page))).arriba);
});

for (const medida of [COMPUTADOR, { width: 1366, height: 768 }, { width: 1024, height: 768 }]) {
  test(`AC14: a ${medida.width} de ancho el menú va a la izquierda, completo y sin tapar nada`, async ({ page }) => {
    await page.setViewportSize(medida);
    await abrirTablero(page);
    await expect(titulo(page)).toHaveText(TITULO);
    expect(await seSaleDeLado(page)).toBe(false);
    for (const { nombre } of SECCIONES) await expect(enlaceMenu(page, nombre)).toBeInViewport({ ratio: 1 });
    expect((await caja(menu(page))).derecha).toBeLessThanOrEqual((await caja(titulo(page))).izquierda);
  });
}
