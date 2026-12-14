'use client';

import React from 'react';

// Logos de los productos propios: mismo escudo de MSG Soluciones Digitales y la inicial
// dibujada como circuito (T de TERO Security). Golondrina usa su propio dibujo.
const ESCUDO = 'M 50 6 L 89 19 C 89 62 80 92 50 110 C 20 92 11 62 11 19 Z';

type Props = { className?: string; title?: string };

export const TeroLogo: React.FC<Props> = ({ className, title = 'TERO Security' }) => (
  <svg viewBox="0 0 100 115" fill="none" className={className} role="img" aria-label={title}>
    <path d={ESCUDO} fill="#0B1F3A" stroke="#3B7BFF" strokeWidth="6" strokeLinejoin="round" />
    <path d="M30 42 H70 M50 42 V84" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    <circle cx="30" cy="42" r="6" fill="#3B7BFF" />
    <circle cx="70" cy="42" r="6" fill="#3B7BFF" />
    <circle cx="50" cy="84" r="6" fill="#3B7BFF" />
  </svg>
);

// Las aves de los productos (Golondrina y CHAJÁ): cada dibujo está separado en capas (cuerpo, cabeza y ala)
// para poder moverlo. Solas: se balancean apenas (sin subir ni bajar) y parpadean. Con un clic: bajan el pico y abren el ala.
// Arrastrándolas (mouse o dedo) se las gira: de costado siguen al puntero y al soltarlas quedan mirando
// para el lado más cercano; hacia arriba o abajo se inclinan y vuelven solas.
// `quieta` las deja sin movimiento (para lugares muy chicos o donde distrae).
type DatosAve = {
  archivo: string;          // prefijo de las capas en /public: <archivo>-cuerpo.webp, -cabeza.webp, -ala.webp
  ancho: number; alto: number;
  nombre: string;
  // posiciones dentro del dibujo, en porcentaje: ejes de giro de la cabeza y del ala, y el párpado
  estilo: React.CSSProperties;
  parpadea: boolean;        // si guiña el ojo cada tanto
};
const GOLONDRINA: DatosAve = { archivo: 'golondrina', ancho: 560, alto: 425, nombre: 'Golondrina', estilo: {}, parpadea: true };
const CHAJA: DatosAve = {
  archivo: 'chaja', ancho: 520, alto: 622, nombre: 'CHAJÁ', parpadea: true,
  estilo: {
    '--ave-ancho': '84%', '--ave-proporcion': '520 / 622', '--ave-cabeza': '20.6% 18.4%', '--ave-ala': '20% 40.9%',
    '--ave-ojo-x': '22.2%', '--ave-ojo-y': '9.9%', '--ave-ojo-ancho': '5.6%', '--ave-ojo-alto': '3.1%',
    '--ave-ojo-margen': '-1.85% 0 0 -2.8%', '--ave-ojo-color': '#dc3a44',
  } as React.CSSProperties,
};

const Ave: React.FC<Props & { quieta?: boolean; ave: DatosAve }> = ({ className, title, quieta = false, ave }) => {
  const [accion, setAccion] = React.useState(false);
  const reloj = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const giro = React.useRef<HTMLSpanElement>(null);
  // base: hacia dónde quedó mirando (múltiplos de 180°); el resto es el gesto en curso
  const estado = React.useRef({ base: 0, x: 0, y: 0, activo: false, movio: false });
  React.useEffect(() => () => { if (reloj.current) clearTimeout(reloj.current); }, []);

  const pintar = (gy: number, gx: number, suave: boolean) => {
    const el = giro.current;
    if (!el) return;
    el.style.transition = suave ? 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
    el.style.transform = `rotateY(${gy}deg) rotateX(${gx}deg)`;
  };
  const actuar = () => {
    if (quieta || accion || estado.current.movio) return;
    setAccion(true);
    reloj.current = setTimeout(() => setAccion(false), 2400);
  };
  const empezar = (e: React.PointerEvent<HTMLSpanElement>) => {
    // Dentro de un botón o enlace no se arrastra: ahí el toque es para ese botón.
    if (quieta || (e.target as HTMLElement).closest('button, a')) return;
    estado.current = { ...estado.current, x: e.clientX, y: e.clientY, activo: true, movio: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const mover = (e: React.PointerEvent<HTMLSpanElement>) => {
    const s = estado.current;
    if (!s.activo) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.movio) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      // Con el dedo, deslizar la página hacia arriba o abajo no la gira: solo un gesto claramente de costado.
      if (e.pointerType !== 'mouse' && Math.abs(dx) < Math.abs(dy) * 1.5) { s.activo = false; return; }
    }
    s.movio = true;
    pintar(s.base + dx * 1.1, e.pointerType === 'mouse' ? Math.max(-35, Math.min(35, -dy * 0.5)) : 0, false);
  };
  const soltar = (e: React.PointerEvent<HTMLSpanElement>) => {
    const s = estado.current;
    if (!s.activo) return;
    s.activo = false;
    if (s.movio) {
      // Si el navegador cortó el gesto (porque la página empezó a deslizarse), vuelve a como estaba.
      if (e.type !== 'pointercancel') s.base = Math.round((s.base + (e.clientX - s.x) * 1.1) / 180) * 180;
      pintar(s.base, 0, true);
      // el clic que llega justo después del arrastre no cuenta como toque
      window.setTimeout(() => { estado.current.movio = false; }, 0);
    }
  };
  return (
    <span
      className={`golondrina ${quieta ? 'golondrina-quieta' : ''} ${accion ? 'golondrina-accion' : ''} ${className ?? ''}`}
      style={ave.estilo}
      role="img"
      aria-label={title ?? ave.nombre}
      title={quieta ? undefined : 'Tocala para que se mueva o arrastrala para girarla'}
      onClick={actuar}
      onPointerDown={empezar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
    >
      <span className="golondrina-giro" ref={giro}>
        <span className="golondrina-ave">
          {/* eslint-disable @next/next/no-img-element */}
          <img src={`/${ave.archivo}-cuerpo.webp`} alt="" width={ave.ancho} height={ave.alto} draggable={false} />
          <span className="golondrina-capa golondrina-ala"><img src={`/${ave.archivo}-ala.webp`} alt="" draggable={false} /></span>
          <span className="golondrina-capa golondrina-cabeza">
            <img src={`/${ave.archivo}-cabeza.webp`} alt="" draggable={false} />
            {ave.parpadea && <i className="golondrina-parpado" aria-hidden="true" />}
          </span>
          {/* eslint-enable @next/next/no-img-element */}
        </span>
      </span>
    </span>
  );
};

export const GolondrinaLogo: React.FC<Props & { quieta?: boolean }> = (p) => <Ave {...p} ave={GOLONDRINA} />;
// CHAJÁ: el dibujo del chajá robot, con los mismos movimientos que Golondrina.
export const ChajaLogo: React.FC<Props & { quieta?: boolean }> = (p) => <Ave {...p} ave={CHAJA} />;
