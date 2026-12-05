'use client';

import React from 'react';

// Marcio, el asistente de MSG Soluciones Digitales. Simpático y con movimiento: sonríe, guiña un ojo,
// saluda con ganas, ladea la cabeza y le rebota la antena. Lleva auriculares y el globo de la marca en el pecho.
// `saludando` mueve la mano; las animaciones se apagan con "reducir movimiento".
export const Marcianito: React.FC<{ className?: string; saludando?: boolean }> = ({ className, saludando = true }) => (
  <svg viewBox="0 0 120 140" className={className} role="img" aria-label="Marcio, asistente de MSG Soluciones Digitales">
    <style>{`
      @keyframes marci-saludo { 0%,100% { transform: rotate(6deg); } 25% { transform: rotate(-24deg); } 50% { transform: rotate(-4deg); } 75% { transform: rotate(-24deg); } }
      @keyframes marci-parpadeo { 0%,92%,100% { transform: scaleY(1); } 95% { transform: scaleY(0.12); } }
      @keyframes marci-guino { 0%,60%,74%,100% { transform: scaleY(1); } 66% { transform: scaleY(0.12); } }
      @keyframes marci-pulso { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
      @keyframes marci-cabeza { 0%,100% { transform: rotate(-3deg); } 50% { transform: rotate(4deg); } }
      @keyframes marci-antena { 0%,100% { transform: rotate(-10deg); } 50% { transform: rotate(12deg); } }
      @keyframes marci-rebote { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
      .marci-brazo { transform-origin: 88px 92px; }
      .marci-saluda .marci-brazo { animation: marci-saludo 1.6s ease-in-out infinite; }
      .marci-ojo { transform-box: fill-box; transform-origin: center; animation: marci-parpadeo 4.5s infinite; }
      .marci-ojo-der { animation: marci-guino 6s infinite; }
      .marci-pulso { animation: marci-pulso 2.8s ease-in-out infinite; }
      .marci-cabeza { transform-origin: 60px 72px; animation: marci-cabeza 3.6s ease-in-out infinite; }
      .marci-antena { transform-origin: 60px 20px; animation: marci-antena 1.8s ease-in-out infinite; }
      .marci-cuerpo { animation: marci-rebote 2.2s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .marci-brazo, .marci-ojo, .marci-pulso, .marci-cabeza, .marci-antena, .marci-cuerpo { animation: none !important; } }
    `}</style>
    <g className={saludando ? 'marci-saluda' : ''}>
      {/* base: flota sobre un halo, sin piernas */}
      <ellipse cx="60" cy="133" rx="24" ry="4" fill="#3B7BFF" opacity="0.28" className="marci-pulso" />
      <g className="marci-cuerpo">
        <path d="M46 114 H74 L68 126 H52 Z" fill="#0B1F3A" />
        {/* brazo izquierdo */}
        <path d="M33 90 Q24 98 27 110" stroke="#0B1F3A" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="27" cy="111" r="5.5" fill="#FFFFFF" />
        {/* torso */}
        <path d="M34 84 Q34 76 44 76 H76 Q86 76 86 84 V106 Q86 116 76 116 H44 Q34 116 34 106 Z" fill="#0B1F3A" />
        <path d="M34 86 Q34 76 44 76 H76 Q86 76 86 86" fill="none" stroke="#3B7BFF" strokeWidth="2.5" />
        {/* globo de MSG en el pecho */}
        <g transform="translate(48 86) scale(0.24)">
          <path d="M26 14H74A18 18 0 0 1 92 32V64A18 18 0 0 1 74 82H45L24 101V82A18 18 0 0 1 8 64V32A18 18 0 0 1 26 14Z" fill="#3B7BFF" />
          <path d="M30 36L44 48L30 60" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="52" y="54" width="22" height="8" rx="4" fill="#FFFFFF" />
        </g>
        {/* cuello */}
        <rect x="53" y="68" width="14" height="10" rx="3" fill="#0B1F3A" />
        {/* cabeza: se ladea */}
        <g className="marci-cabeza">
          {/* antena con una bolita que rebota */}
          <g className="marci-antena">
            <path d="M60 20 V8" stroke="#3B7BFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="60" cy="6" r="4.5" fill="#34D399" className="marci-pulso" />
          </g>
          <rect x="27" y="20" width="66" height="52" rx="20" fill="#FFFFFF" />
          {/* visor */}
          <rect x="34" y="31" width="52" height="30" rx="15" fill="#0B1F3A" />
          {/* ojos grandes, con brillo; el derecho guiña */}
          <g className="marci-ojo">
            <circle cx="49" cy="43" r="5.5" fill="#38BDF8" />
            <circle cx="50.8" cy="41.2" r="1.7" fill="#FFFFFF" />
          </g>
          <g className="marci-ojo marci-ojo-der">
            <circle cx="71" cy="43" r="5.5" fill="#38BDF8" />
            <circle cx="72.8" cy="41.2" r="1.7" fill="#FFFFFF" />
          </g>
          {/* sonrisa */}
          <path d="M53 51 Q60 58 67 51" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          {/* mejillas */}
          <circle cx="41" cy="52" r="2.6" fill="#F472B6" opacity="0.75" />
          <circle cx="79" cy="52" r="2.6" fill="#F472B6" opacity="0.75" />
          {/* auriculares de soporte con micrófono */}
          <path d="M27 46 Q27 14 60 14 Q93 14 93 46" fill="none" stroke="#3B7BFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="21" y="38" width="10" height="18" rx="5" fill="#3B7BFF" />
          <rect x="89" y="38" width="10" height="18" rx="5" fill="#3B7BFF" />
          <path d="M26 56 Q26 67 39 67" fill="none" stroke="#3B7BFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="41" cy="67" r="3" fill="#FBBF24" className="marci-pulso" />
        </g>
        {/* brazo derecho: saluda con ganas */}
        <g className="marci-brazo">
          <path d="M87 90 Q98 86 101 72" stroke="#0B1F3A" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="101.5" cy="70" r="6" fill="#FFFFFF" />
        </g>
      </g>
    </g>
  </svg>
);
