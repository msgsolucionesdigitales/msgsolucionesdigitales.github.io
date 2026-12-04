import { test, expect, type Page } from '@playwright/test';
import { textoDelEnlace } from './ayudas';

const paso = (page: Page, nombre: string) => page.getByRole('tab', { name: new RegExp(nombre) });
const resumen = (page: Page) => page.locator('#ticket-presupuesto');
const barra = (page: Page) => page.getByRole('button', { name: /Tu presupuesto/ });
const sumarServicio = async (page: Page, nombre: string) => {
  await paso(page, 'Servicios').click();
  await page.locator('#facturacion').getByRole('button', { name: new RegExp(`^${nombre}`) }).first().click();
};

test.describe('Presupuesto', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/presupuesto');
    await expect(paso(page, 'Equipos')).toBeVisible();
  });

  test('PR-01 · arranca en el paso 1 y con el resumen vacío', async ({ page }) => {
    await expect(paso(page, 'Equipos')).toHaveAttribute('aria-selected', 'true');
    await expect(resumen(page)).toContainText('Marcá lo que te interesa y acá ves el total.');
    await expect(page.getByRole('button', { name: /Anterior/ })).toBeDisabled();
  });

  test('PR-02 · Siguiente y Anterior recorren los tres pasos', async ({ page }) => {
    await page.getByRole('button', { name: /Siguiente/ }).click();
    await expect(paso(page, 'Servicios')).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('button', { name: /Siguiente/ }).click();
    await expect(paso(page, 'Abonos')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('button', { name: /Siguiente/ })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Ver el resumen/ })).toBeVisible();
    await page.getByRole('button', { name: /Anterior/ }).click();
    await expect(paso(page, 'Servicios')).toHaveAttribute('aria-selected', 'true');
  });

  test('PR-03 · al cambiar de paso la pantalla queda en el presupuesto, no en los combos', async ({ page }) => {
    await page.getByRole('button', { name: /Siguiente/ }).click();
    await page.getByRole('button', { name: /Siguiente/ }).click();
    await expect(page.getByRole('heading', { name: /Armá tu presupuesto/ })).toBeInViewport();
  });

  test('PR-04 · sumar un servicio lo muestra en el resumen con su precio', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await expect(resumen(page)).toContainText('Automatizaciones');
    await expect(resumen(page)).toContainText('$500.000');
    await expect(barra(page)).toContainText('$500.000');
  });

  test('PR-05 · sumar dos servicios suma los dos importes', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await page.locator('#facturacion').getByRole('button', { name: /^CRM/ }).first().click();
    await expect(resumen(page)).toContainText('Automatizaciones');
    await expect(resumen(page)).toContainText('CRM');
    await expect(barra(page)).toContainText('$1.500.000');
  });

  test('PR-06 · volver a tocar un servicio lo quita del resumen', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await expect(resumen(page)).toContainText('Automatizaciones');
    await page.locator('#facturacion').getByRole('button', { name: /^Automatizaciones/ }).first().click();
    await expect(resumen(page)).toContainText('Marcá lo que te interesa y acá ves el total.');
  });

  test('PR-07 · «Ver» abre solo el resumen en una ventana y se puede cerrar', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await barra(page).click();
    const ventana = page.getByRole('dialog', { name: 'Resumen de tu presupuesto' });
    await expect(ventana).toBeVisible();
    await expect(ventana).toContainText('Automatizaciones');
    await ventana.getByRole('button', { name: /Cerrar/ }).click();
    await expect(page.getByRole('dialog', { name: 'Resumen de tu presupuesto' })).toHaveCount(0);
  });

  test('PR-08 · el pedido por WhatsApp y por e-mail lleva lo elegido', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    const whatsapp = resumen(page).getByRole('link', { name: 'Pedir por WhatsApp' });
    await expect(whatsapp).toHaveAttribute('href', /wa\.me\/5493413130336/);
    expect(textoDelEnlace((await whatsapp.getAttribute('href'))!)).toContain('Automatizaciones');
    const mail = resumen(page).getByRole('link', { name: 'Pedir por e-mail' });
    const destino = textoDelEnlace((await mail.getAttribute('href'))!);
    expect(destino).toContain('msgsolucionesdigitales@gmail.com');
    expect(destino).toContain('Automatizaciones');
  });

  test('PR-09 · sumar un equipo lo agrega al resumen', async ({ page }) => {
    await page.getByRole('button', { name: '+ Sumar al presupuesto' }).first().click();
    await expect(resumen(page)).toContainText('Golondrina Automatización');
    await expect(resumen(page)).not.toContainText('Marcá lo que te interesa');
  });

  test('PR-10 · los combos están en la página de presupuesto', async ({ page }) => {
    await expect(page.locator('#combos')).toBeAttached();
    await expect(page.locator('#combos')).toContainText('Diagnóstico inicial gratuito');
  });
});
