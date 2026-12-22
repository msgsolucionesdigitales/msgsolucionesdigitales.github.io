'use client';

// Detalles de Navidad: un gorro de Papá Noel para Marcio y para el logo de MSG.
// Se muestran solos del 1 de diciembre al 6 de enero y después desaparecen, sin tocar nada.
import React, { useEffect, useState } from 'react';

const esNavidad = (hoy: Date) => {
  const mes = hoy.getMonth() + 1;
  const dia = hoy.getDate();
  return mes === 12 || (mes === 1 && dia <= 6);
};

/** true durante las fiestas. Se calcula en el navegador (la página se genera una sola vez, sin fecha). */
export const useNavidad = () => {
  const [activa, setActiva] = useState(false);
  useEffect(() => setActiva(esNavidad(new Date())), []);
  return activa;
};

/** El gorro: rojo, con el borde y el pompón blancos. Se ubica con `className` y `style` sobre lo que adorna. */
export const GorroNavidad: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg viewBox="0 0 100 86" className={`gorro-navidad pointer-events-none select-none ${className}`} style={style} aria-hidden="true">
    {/* cuerpo del gorro, con la punta caída hacia la derecha */}
    <path d="M14 62 C16 30 38 6 62 8 C78 10 88 24 90 44 C84 34 76 30 68 32 C76 42 80 54 80 64 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M30 40 C36 24 48 14 62 13" fill="none" stroke="#F87171" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    {/* pompón */}
    <circle cx="90" cy="48" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    {/* borde de piel */}
    <rect x="6" y="58" width="82" height="20" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
  </svg>
);

// Bolas de Navidad colgadas arriba a la derecha (debajo de la barra; en el celular solo dos, para no tapar texto) y destellos que titilan en los bordes de la
// pantalla, lejos del texto. Todo es decoración: no se puede tocar y no tapa botones. Solo durante las fiestas.
const BOLAS = [
  { x: 14, largo: 34, radio: 15, color: '#DC2626', brillo: '#FCA5A5', demora: 0 },
  { x: 50, largo: 62, radio: 18, color: '#FBBF24', brillo: '#FEF3C7', demora: -1.3 },
  { x: 88, largo: 26, radio: 13, color: '#34D399', brillo: '#D1FAE5', demora: -0.6 },
  { x: 120, largo: 50, radio: 14, color: '#38BDF8', brillo: '#E0F2FE', demora: -2.1 },
];
// Posiciones fijas de los destellos: cerca de los bordes, repartidos de arriba a abajo.
const DESTELLOS = [
  { x: '2%', y: '16%', t: 10, c: '#FBBF24', d: 0 }, { x: '97%', y: '34%', t: 12, c: '#F87171', d: 0.8 },
  { x: '4%', y: '48%', t: 8, c: '#FFFFFF', d: 1.9 }, { x: '95%', y: '58%', t: 9, c: '#FBBF24', d: 2.6 },
  { x: '1.5%', y: '74%', t: 12, c: '#34D399', d: 1.2 }, { x: '98%', y: '80%', t: 8, c: '#FFFFFF', d: 3.3 },
  { x: '6%', y: '90%', t: 9, c: '#F87171', d: 2.2 }, { x: '92%', y: '18%', t: 8, c: '#38BDF8', d: 3.9 },
  { x: '30%', y: '12.5%', t: 8, c: '#FBBF24', d: 1.5 }, { x: '62%', y: '13.5%', t: 9, c: '#FFFFFF', d: 2.9 },
  { x: '45%', y: '97%', t: 9, c: '#FBBF24', d: 0.4 }, { x: '78%', y: '96%', t: 8, c: '#34D399', d: 3.1 },
];

export const AdornosNavidad: React.FC = () => {
  const navidad = useNavidad();
  if (!navidad) return null;
  return (
    <div className="adornos-navidad pointer-events-none select-none" aria-hidden="true">
      <svg className="bolas-navidad fixed z-30 -right-2 sm:right-3 top-[60px] sm:top-[72px] w-[104px] sm:w-[136px] h-auto" viewBox="0 0 136 104">
        {BOLAS.map((b, i) => (
          <g key={b.x} className={`bola-navidad ${i < 2 ? 'max-sm:hidden' : ''}`} style={{ transformOrigin: `${b.x}px 0px`, animationDelay: `${b.demora}s` }}>
            <line x1={b.x} y1="0" x2={b.x} y2={b.largo} stroke="#94A3B8" strokeWidth="1.5" />
            <rect x={b.x - 3.5} y={b.largo - 1} width="7" height="5" rx="1.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            <circle cx={b.x} cy={b.largo + 3 + b.radio} r={b.radio} fill={b.color} stroke="rgba(15,23,42,0.45)" strokeWidth="1.5" />
            <ellipse cx={b.x - b.radio * 0.35} cy={b.largo + 3 + b.radio * 0.62} rx={b.radio * 0.28} ry={b.radio * 0.18} fill={b.brillo} opacity="0.9" />
          </g>
        ))}
      </svg>
      <div className="fixed inset-0 z-[25]">
        {DESTELLOS.map((e, i) => (
          <svg key={i} className="destello-navidad absolute" viewBox="0 0 24 24" style={{ left: e.x, top: e.y, width: e.t, height: e.t, color: e.c, animationDelay: `${e.d}s` }}>
            <path d="M12 0 C12.8 7 17 11.2 24 12 C17 12.8 12.8 17 12 24 C11.2 17 7 12.8 0 12 C7 11.2 11.2 7 12 0 Z" fill="currentColor" />
          </svg>
        ))}
      </div>
    </div>
  );
};
