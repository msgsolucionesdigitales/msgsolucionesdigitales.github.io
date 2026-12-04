import { test, expect, type Page } from '@playwright/test';
import { hoyISO, textoDelEnlace } from './ayudas';

const abrir = async (page: Page) => {
  await page.goto('/contacto');
  await page.locator('footer').getByText(/arrepentimiento/i).first().click();
  const panel = page.getByRole('dialog').filter({ hasText: 'Nombre o empresa' });
  await expect(panel).toBeVisible();
  return panel;
};

test.describe('Botón de arrepentimiento', () => {
  test('AR-01 · se abre desde el pie de la página y se cierra con la X y con Escape', async ({ page }) => {
    let panel = await abrir(page);
    await expect(panel.getByRole('heading', { name: /arrepentimiento/i })).toBeVisible();
    await panel.getByRole('button', { name: 'Cerrar' }).click();
    await expect(panel).toBeHidden();
    panel = await abrir(page);
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  });

  test('AR-02 · tiene las dos opciones: «Me arrepentí» y «Dar de baja»', async ({ page }) => {
    const panel = await abrir(page);
    const arrepenti = panel.getByRole('tab', { name: 'Me arrepentí' });
    const baja = panel.getByRole('tab', { name: 'Dar de baja' });
    await expect(arrepenti).toHaveAttribute('aria-selected', 'true');
    await expect(panel.getByText(/10 días corridos/)).toBeVisible();
    await baja.click();
    await expect(baja).toHaveAttribute('aria-selected', 'true');
    await expect(panel.getByText(/sin penalidad/)).toBeVisible();
  });

  test('AR-03 · sin los datos obligatorios, los botones de envío están apagados', async ({ page }) => {
    const panel = await abrir(page);
    for (const nombre of ['Enviar por e-mail', 'Enviar por WhatsApp']) {
      const boton = panel.getByRole('link', { name: nombre }).or(panel.getByText(nombre)).first();
      await expect(boton).toHaveAttribute('aria-disabled', 'true');
      expect(await boton.getAttribute('href')).toBeNull();
    }
  });

  test('AR-04 · avisa cuando el e-mail está mal escrito', async ({ page }) => {
    const panel = await abrir(page);
    const email = panel.getByLabel('Email *');
    await email.fill('persona@');
    await email.blur();
    await expect(panel.locator('#arrep-email-error')).toBeVisible();
    await email.fill('persona@correo.com');
    await expect(panel.locator('#arrep-email-error')).toBeHidden();
  });

  test('AR-05 · la lista de servicios se abre hacia abajo y deja elegir uno', async ({ page }) => {
    const panel = await abrir(page);
    const boton = panel.getByRole('button', { name: /Elegí el servicio/ });
    await boton.click();
    const lista = panel.getByRole('listbox');
    await expect(lista).toBeVisible();
    const cajaBoton = (await boton.boundingBox())!;
    const cajaLista = (await lista.boundingBox())!;
    expect(cajaLista.y).toBeGreaterThanOrEqual(cajaBoton.y + cajaBoton.height - 1);
    await lista.getByRole('option').nth(1).click();
    await expect(lista).toBeHidden();
    await expect(panel.getByRole('button', { name: /Elegí el servicio/ })).toHaveCount(0);
  });

  test('AR-06 · la fecha de contratación solo admite desde 2026 hasta hoy', async ({ page }) => {
    const panel = await abrir(page);
    const fecha = panel.locator('input[type="date"]');
    await expect(fecha).toHaveAttribute('min', '2026-01-01');
    await expect(fecha).toHaveAttribute('max', hoyISO());
    await fecha.fill('2031-01-15');
    await expect(panel.getByText(/2026 en adelante y no posterior a hoy/).first()).toBeVisible();
    await fecha.fill('2025-12-31');
    await expect(panel.getByText(/2026 en adelante y no posterior a hoy/).first()).toBeVisible();
    await fecha.fill('2026-01-01');
    await expect(panel.getByText(/2026 en adelante y no posterior a hoy/)).toHaveCount(0);
  });

  test('AR-07 · con todo completo, el mensaje lleva los datos y la cita legal', async ({ page }) => {
    const panel = await abrir(page);
    await panel.getByLabel('Nombre o empresa *').fill('Ferretería Norte');
    await panel.getByLabel('Email *').fill('compras@ferreterianorte.com');
    await panel.getByRole('button', { name: /Elegí el servicio/ }).click();
    const opcion = panel.getByRole('option').nth(2);
    const servicio = (await opcion.innerText()).trim();
    await opcion.click();
    await panel.locator('input[type="date"]').fill('2026-03-10');

    const whatsapp = panel.getByRole('link', { name: 'Enviar por WhatsApp' });
    await expect(whatsapp).not.toHaveAttribute('aria-disabled', 'true');
    const texto = textoDelEnlace((await whatsapp.getAttribute('href'))!);
    expect(texto).toContain('Ferretería Norte');
    expect(texto).toContain('compras@ferreterianorte.com');
    expect(texto).toContain(servicio);
    expect(texto).toContain('2026-03-10');
    expect(texto).toMatch(/arrepentimiento/i);
    expect(texto).toContain('24.240');

    const mail = panel.getByRole('link', { name: 'Enviar por e-mail' });
    expect(textoDelEnlace((await mail.getAttribute('href'))!)).toContain('msgsolucionesdigitales@gmail.com');
  });
});
