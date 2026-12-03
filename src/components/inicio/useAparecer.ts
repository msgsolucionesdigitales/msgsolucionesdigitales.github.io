// Los bloques de cada página aparecen suavemente a medida que se baja.
import { useEffect } from 'react';

export const useAparecer = (ruta: string) => {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('aparecio');
        e.target.classList.remove('por-aparecer');
        obs.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    );
    const marcar = () => {
      document.querySelectorAll<HTMLElement>('main section > div').forEach((el) => {
        if (el.dataset.aparece) return;
        el.dataset.aparece = '1';
        // Lo que ya está a la vista al entrar no se esconde.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        el.classList.add('por-aparecer');
        obs.observe(el);
      });
    };
    marcar();
    // Las páginas que cargan después (pesadas) se marcan cuando llegan.
    const t1 = window.setTimeout(marcar, 500);
    const t2 = window.setTimeout(marcar, 1600);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); obs.disconnect(); document.querySelectorAll('.por-aparecer').forEach((el) => el.classList.remove('por-aparecer')); };
  }, [ruta]);
};
