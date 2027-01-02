import { test, expect } from '@playwright/test';

test.describe('Páginas web realizadas', () => {
  test('PW-01 · se llega desde el menú y muestra el trabajo con su enlace', async ({ page, isMobile }) => {
    await page.goto('/contacto/');
    if (isMobile) await page.getByLabel('Abrir menú de navegación').click();
    await page.getByRole('button', { name: 'Páginas web', exact: true }).locator('visible=true').first().click();
    await expect(page).toHaveURL(/\/paginas-web\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Páginas web realizadas' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Visitar la página' })).toHaveAttribute('href', 'https://msgsolucionesdigitales.com.ar/pagina-web-artedigital-MCR/');
    await expect(page.getByRole('heading', { name: 'Qué es el SEO' })).toBeVisible();
  });
});
