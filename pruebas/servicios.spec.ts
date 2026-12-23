import { test, expect } from '@playwright/test';

// Cada servicio tiene su página propia, con su título y su texto, para que los buscadores
// puedan mostrar la página justa.
const PAGINAS: [string, RegExp, RegExp][] = [
  ['software-a-medida', /software a medida/i, /Software a medida en Rosario/],
  ['bots-de-whatsapp', /Bots de WhatsApp/i, /Bots de WhatsApp para empresas/],
  ['diagnostico-inicial-gratuito', /Diagnóstico inicial gratuito/i, /Diagnóstico inicial gratuito/],
];

test.describe('Páginas de servicios', () => {
  for (const [slug, h1, titulo] of PAGINAS) {
    test(`SV-01 · /servicios/${slug}/ abre con su título y su encabezado`, async ({ page }) => {
      await page.goto(`/servicios/${slug}/`);
      await expect(page).toHaveTitle(titulo);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      await expect(page.getByRole('heading', { name: 'Qué incluye' })).toBeVisible();
      await expect(page.getByRole('link', { name: /WhatsApp/ }).first()).toHaveAttribute('href', /wa\.me/);
    });
  }

  test('SV-02 · desde la tarjeta del servicio se llega a su página', async ({ page }) => {
    await page.goto('/servicios/');
    await page.locator('#servicio-crm').getByRole('link', { name: 'Ver página' }).click();
    await expect(page).toHaveURL(/\/servicios\/crm\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/CRM/);
  });

  test('SV-03 · desde la página de un servicio se vuelve a la lista', async ({ page }) => {
    await page.goto('/servicios/ciberseguridad/');
    await page.getByRole('link', { name: 'Ver todos los servicios' }).click();
    await expect(page).toHaveURL(/\/servicios\/$/);
    await expect(page.locator('#servicio-ciberseguridad')).toBeVisible();
  });
});
