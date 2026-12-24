import { expect, test } from '@playwright/test';
import { abrirTablero, DIRECCIONES, enlaceMenu, menu, pie, SECCIONES, titulo, TITULO } from './ejemplos';

for (const { nombre, direccion } of SECCIONES.slice(1)) {
  test(`AC7: el menú lleva a ${nombre}, y se puede recargar y volver`, async ({ page }) => {
    await abrirTablero(page);
    await expect(page).toHaveTitle('Postulaciones · Ya postulé');
    await expect(enlaceMenu(page, 'Postulaciones')).toHaveAttribute('aria-current', 'page');

    await enlaceMenu(page, nombre).click();
    await expect(page).toHaveURL(new RegExp(`/ya-postule/${direccion}$`));
    await expect(page).toHaveTitle(`${nombre} · Ya postulé`);
    await expect(page.getByRole('main')).toBeFocused();

    await page.reload();
    await expect(page).toHaveTitle(`${nombre} · Ya postulé`);
    await expect(enlaceMenu(page, nombre)).toHaveAttribute('aria-current', 'page');
    await expect(menu(page).locator('[aria-current]')).toHaveCount(1);

    await page.goBack();
    await expect(titulo(page)).toHaveText(TITULO);
  });
}

for (const direccion of DIRECCIONES) {
  test(`AC8: /${direccion} abre directo, sin la página de error de GitHub`, async ({ page }) => {
    const respuesta = await page.goto(direccion);
    expect(respuesta?.status()).toBe(200);
    await expect(page).toHaveTitle(/ · Ya postulé$/);
  });
}

test('AC8: el tablero abre también con una barra al final', async ({ page }) => {
  await page.goto('postulaciones/');
  await expect(titulo(page)).toHaveText(TITULO);
});

test('AC9: una dirección que no existe lo dice y lleva al tablero', async ({ page }) => {
  await page.goto('esto-no-existe');
  await expect(titulo(page)).toHaveText('No encontramos esta página');
  await page.getByRole('main').getByRole('link', { name: 'Ir a tus postulaciones' }).click();
  await expect(titulo(page)).toHaveText(TITULO);
});

for (const direccion of [...DIRECCIONES, 'esto-no-existe']) {
  test(`AC10: /${direccion} dice que es un prototipo y no sale en buscadores`, async ({ page }) => {
    await page.goto(direccion);
    await expect(pie(page)).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });
}

test('AC11: todo sale del mismo sitio, nada falla al cargar y se usan las dos letras', async ({ page, baseURL }) => {
  const ajenos: string[] = [];
  const fallidos: string[] = [];
  page.on('request', (r) => {
    if (/^https?:/.test(r.url()) && !r.url().startsWith(baseURL!)) ajenos.push(r.url());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) fallidos.push(r.url());
  });
  page.on('requestfailed', (r) => fallidos.push(r.url()));

  await abrirTablero(page);
  await expect(titulo(page)).toHaveText(TITULO);
  const letras = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(' ');
  });
  expect(letras).toContain('Fraunces');
  expect(letras).toContain('Schibsted Grotesk');
  expect(ajenos).toEqual([]);
  expect(fallidos).toEqual([]);
});
