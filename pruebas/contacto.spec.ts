import { test, expect } from '@playwright/test';
import { capturarAperturas, textoDelEnlace } from './ayudas';

test.describe('Formulario de contacto', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contacto');
    await expect(page.locator('#contacto-nombre')).toBeVisible();
  });

  test('CT-01 · arranca vacío, sin mensaje escrito de antemano', async ({ page }) => {
    await expect(page.locator('#contacto-nombre')).toHaveValue('');
    await expect(page.locator('#contacto-email')).toHaveValue('');
    await expect(page.locator('#contacto-mensaje')).toHaveValue('');
  });

  test('CT-02 · sin completar nada, avisa qué falta y no envía', async ({ page }) => {
    const abiertos = await capturarAperturas(page);
    await page.reload();
    const form = page.locator('#consulta-directa');
    await form.getByRole('button', { name: 'Enviar por WhatsApp' }).click();
    await expect(form.getByText('Escribí tu nombre o el de tu negocio.')).toBeVisible();
    await expect(form.getByText('Dejanos tu e-mail o tu celular para poder responderte.')).toBeVisible();
    await expect(form.getByText('Contanos qué necesitás para poder enviar la consulta.')).toBeVisible();
    expect(await abiertos()).toHaveLength(0);
  });

  test('CT-03 · rechaza un e-mail o celular mal escrito', async ({ page }) => {
    const abiertos = await capturarAperturas(page);
    await page.reload();
    const form = page.locator('#consulta-directa');
    await page.locator('#contacto-nombre').fill('Panadería La Esquina');
    await page.locator('#contacto-email').fill('no-es-un-mail');
    await page.locator('#contacto-mensaje').fill('Quiero automatizar los pedidos.');
    await form.getByRole('button', { name: 'Enviar por WhatsApp' }).click();
    await expect(form.getByText(/e-mail válido/)).toBeVisible();
    expect(await abiertos()).toHaveLength(0);
  });

  test('CT-04 · al corregir un campo, su aviso de error desaparece', async ({ page }) => {
    const form = page.locator('#consulta-directa');
    await form.getByRole('button', { name: 'Enviar por e-mail' }).click();
    const aviso = form.getByText('Contanos qué necesitás para poder enviar la consulta.');
    await expect(aviso).toBeVisible();
    await page.locator('#contacto-mensaje').fill('Necesito una tienda online.');
    await expect(aviso).toBeHidden();
  });

  test('CT-05 · elegir un tema escribe el mensaje solo, y se puede cambiar', async ({ page }) => {
    const form = page.locator('#consulta-directa');
    await form.getByRole('button', { name: /Elegir un tema/ }).click();
    await form.getByRole('button', { name: 'Otras consultas' }).click();
    const opcion = form.getByRole('button', { name: /Diagnóstico inicial gratuito/ }).or(form.getByRole('option', { name: /Diagnóstico inicial gratuito/ })).first();
    if (await opcion.isVisible().catch(() => false)) await opcion.click();
    const mensaje = page.locator('#contacto-mensaje');
    await expect(mensaje).not.toHaveValue('');
    await mensaje.fill('Mi propio mensaje');
    await expect(mensaje).toHaveValue('Mi propio mensaje');
  });

  test('CT-06 · con datos válidos abre WhatsApp con nombre, contacto y consulta', async ({ page }) => {
    const abiertos = await capturarAperturas(page);
    await page.reload();
    const form = page.locator('#consulta-directa');
    await page.locator('#contacto-nombre').fill('Panadería La Esquina');
    await page.locator('#contacto-email').fill('duenia@panaderia.com');
    await page.locator('#contacto-mensaje').fill('Quiero automatizar los pedidos.');
    await form.getByRole('button', { name: 'Enviar por WhatsApp' }).click();
    await expect.poll(abiertos).toHaveLength(1);
    const url = (await abiertos())[0];
    expect(url).toContain('https://wa.me/');
    const texto = textoDelEnlace(url);
    expect(texto).toContain('Panadería La Esquina');
    expect(texto).toContain('duenia@panaderia.com');
    expect(texto).toContain('Quiero automatizar los pedidos.');
  });

  test('CT-07 · acepta un celular en lugar del e-mail', async ({ page }) => {
    const abiertos = await capturarAperturas(page);
    await page.reload();
    const form = page.locator('#consulta-directa');
    await page.locator('#contacto-nombre').fill('Kiosco Sol');
    await page.locator('#contacto-email').fill('3415551234');
    await page.locator('#contacto-mensaje').fill('Consulta por un sistema de stock.');
    await form.getByRole('button', { name: 'Enviar por WhatsApp' }).click();
    await expect.poll(abiertos).toHaveLength(1);
    expect(textoDelEnlace((await abiertos())[0])).toContain('3415551234');
  });

  test('CT-08 · en compu se ven todos los canales; en el celular, solo el botón de WhatsApp y el formulario', async ({ page, isMobile }) => {
    const canales = page.locator('section#contacto, main').first();
    await expect(canales.getByRole('link', { name: /WhatsApp/ }).locator('visible=true').first()).toHaveAttribute('href', /wa\.me\/5493413130336/);
    if (isMobile) {
      await expect(canales.getByRole('link', { name: 'Contactar por WhatsApp' })).toBeVisible();
      await expect(canales.getByRole('link', { name: /Instagram/ }).locator('visible=true')).toHaveCount(0);
      return;
    }
    await expect(canales.getByRole('link', { name: 'msgsolucionesdigitales@gmail.com' }).first()).toBeVisible();
    await expect(canales.getByRole('link', { name: /Instagram/ }).first()).toHaveAttribute('href', /instagram\.com\/msgsolucionesdigitales/);
    await expect(canales.getByRole('link', { name: /LinkedIn/ }).first()).toHaveAttribute('href', /linkedin\.com/);
  });
});
