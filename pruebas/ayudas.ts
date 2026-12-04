import type { Page } from '@playwright/test';

/** Guarda lo que la página intenta abrir en otra pestaña (WhatsApp, Gmail) sin abrirlo de verdad. */
export const capturarAperturas = async (page: Page) => {
  await page.addInitScript(() => {
    (window as unknown as { __abiertos: string[] }).__abiertos = [];
    window.open = ((url?: string | URL) => {
      (window as unknown as { __abiertos: string[] }).__abiertos.push(String(url));
      return null;
    }) as typeof window.open;
  });
  return () => page.evaluate(() => (window as unknown as { __abiertos: string[] }).__abiertos);
};

/** Texto del mensaje que viaja dentro de un enlace de WhatsApp o de e-mail. */
export const textoDelEnlace = (url: string) => decodeURIComponent(url.replace(/\+/g, ' '));

/** Hoy en formato AAAA-MM-DD, en la hora del navegador. */
export const hoyISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
