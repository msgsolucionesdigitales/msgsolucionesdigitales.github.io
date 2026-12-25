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

  test('PR-01 · arranca en el paso 1, sin el resumen a la vista', async ({ page }) => {
    await expect(paso(page, 'Equipos')).toHaveAttribute('aria-selected', 'true');
    await expect(resumen(page)).toBeHidden();
    await paso(page, 'Resumen').click();
    await expect(resumen(page)).toContainText('Marcá lo que te interesa y acá ves el total.');
    await paso(page, 'Equipos').click();
    await expect(page.getByRole('button', { name: 'Paso anterior' })).toBeDisabled();
  });

  test('PR-02 · las flechas de los costados recorren los pasos y terminan en el resumen', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Siguiente →|← Anterior/ })).toHaveCount(0);
    await page.getByRole('button', { name: 'Paso siguiente' }).click();
    await expect(paso(page, 'Servicios')).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('button', { name: 'Paso siguiente' }).click();
    await expect(paso(page, 'Abonos')).toHaveAttribute('aria-selected', 'true');
    await expect(resumen(page)).toBeHidden();
    await page.getByRole('button', { name: 'Ver el resumen' }).click();
    await expect(paso(page, 'Resumen')).toHaveAttribute('aria-selected', 'true');
    await expect(resumen(page)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Paso siguiente' })).toBeDisabled();
    await page.getByRole('button', { name: 'Paso anterior' }).click();
    await expect(paso(page, 'Abonos')).toHaveAttribute('aria-selected', 'true');
  });

  test('PR-03 · al cambiar de paso la pantalla queda en el presupuesto, no en los combos', async ({ page }) => {
    await page.getByRole('button', { name: 'Paso siguiente' }).click();
    await page.getByRole('button', { name: 'Paso siguiente' }).click();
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

  test('PR-07 · «Ver» lleva a la solapa Resumen, que no pregunta si está bien', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await expect(resumen(page)).toBeHidden();
    await barra(page).click();
    await expect(paso(page, 'Resumen')).toHaveAttribute('aria-selected', 'true');
    await expect(resumen(page)).toBeVisible();
    await expect(resumen(page)).toContainText('Automatizaciones');
    await expect(resumen(page)).not.toContainText('¿está bien?');
    await expect(page.getByRole('button', { name: 'Cambiar algo' })).toHaveCount(0);
  });

  test('PR-11 · la cruz pide confirmar: Cancelar lo deja y Confirmar lo quita', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await page.locator('#facturacion').getByRole('button', { name: /^CRM/ }).first().click();
    await paso(page, 'Resumen').click();
    const cruz = resumen(page).getByRole('button', { name: /Quitar Automatizaciones/ });
    await cruz.click();
    const cartel = page.getByRole('alertdialog');
    await expect(cartel).toContainText('Automatizaciones');
    await cartel.getByRole('button', { name: 'Cancelar' }).click();
    await expect(cartel).toHaveCount(0);
    await expect(resumen(page)).toContainText('Automatizaciones');
    await cruz.click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Confirmar' }).click();
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
    await expect(resumen(page)).not.toContainText('Automatizaciones');
    await expect(resumen(page)).toContainText('CRM');
  });

  test('PR-08 · el pedido por WhatsApp y por e-mail lleva lo elegido', async ({ page }) => {
    await sumarServicio(page, 'Automatizaciones');
    await paso(page, 'Resumen').click();
    const whatsapp = resumen(page).getByRole('link', { name: 'Pedir por WhatsApp' });
    await expect(whatsapp).toHaveAttribute('href', /wa\.me\/5493413130336/);
    expect(textoDelEnlace((await whatsapp.getAttribute('href'))!)).toContain('Automatizaciones');
    expect(textoDelEnlace((await whatsapp.getAttribute('href'))!)).toContain('Quedo a la espera de que me confirmen el presupuesto');
    expect(textoDelEnlace((await whatsapp.getAttribute('href'))!)).not.toContain('Quiero solicitar el diagnóstico inicial');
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
