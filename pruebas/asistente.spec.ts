import { test, expect, type Page } from '@playwright/test';

// Marcio: hablando de un servicio, «Ver precio» lleva al precio de ese servicio y «Armar presupuesto» al presupuestador.
const abrir = async (page: Page) => {
  await page.goto('/contacto/');
  await page.getByRole('button', { name: /Abrir asistente/ }).first().click();
  await expect(page.getByPlaceholder('Escribí tu pregunta…')).toBeVisible();
};
const boton = (page: Page, nombre: string) => page.locator('[data-mensaje]').getByRole('button', { name: nombre, exact: true }).last();

const SERVICIOS: [string, string][] = [
  ['Automatizaciones', 'automatizacion'], ['Bots de WhatsApp', 'bots-whatsapp'], ['Ciberseguridad', 'ciberseguridad'],
  ['Software a medida', 'software-a-medida'], ['CRM', 'crm'], ['Identidad visual', 'identidad-marca'],
];

test.describe('Asistente', () => {
  for (const [pregunta, id] of SERVICIOS) {
    test(`AS-01 · «Ver precio» de ${pregunta} muestra el precio de ese servicio`, async ({ page }) => {
      await abrir(page);
      await page.getByPlaceholder('Escribí tu pregunta…').fill(pregunta);
      await page.keyboard.press('Enter');
      await boton(page, 'Ver precio').click();
      await expect(page).toHaveURL(/\/servicios\/[a-z0-9-]+\/$/);
      const precio = page.locator(`#precio-${id}`);
      await expect(precio).toContainText('Precio de referencia');
      await page.waitForTimeout(1200);
      await expect(precio).toBeInViewport();
    });
  }

  test('AS-02 · «Armar presupuesto» lleva al presupuestador', async ({ page }) => {
    await abrir(page);
    await page.getByPlaceholder('Escribí tu pregunta…').fill('software a medida');
    await page.keyboard.press('Enter');
    await boton(page, 'Armar presupuesto').click();
    await expect(page).toHaveURL(/\/presupuesto\//);
    await expect(page.locator('#pasos-presupuesto')).toBeVisible();
  });
});
