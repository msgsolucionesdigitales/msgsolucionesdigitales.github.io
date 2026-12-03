import React from 'react';

// Marcio, el asistente de MSG Soluciones Digitales. Diseño sobrio: un asistente de software con visor,
// auriculares de soporte y el globo de la marca en el pecho. Solo azul, blanco y negro.
// `saludando` levanta apenas la mano; las animaciones se apagan con "reducir movimiento".
export const Marcianito: React.FC<{ className?: string; saludando?: boolean }> = ({ className, saludando = true }) => (
  <svg viewBox="0 0 120 140" className={className} role="img" aria-label="Marcio, asistente de MSG Soluciones Digitales">
    <style>{`
      @keyframes marci-saludo { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } }
      @keyframes marci-parpadeo { 0%,94%,100% { transform: scaleY(1); } 97% { transform: scaleY(0.15); } }
      @keyframes marci-pulso { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
      .marci-brazo { transform-origin: 88px 92px; }
      .marci-saluda .marci-brazo { animation: marci-saludo 3.2s ease-in-out infinite; }
      .marci-ojo { transform-box: fill-box; transform-origin: center; animation: marci-parpadeo 5s infinite; }
      .marci-pulso { animation: marci-pulso 2.8s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .marci-brazo, .marci-ojo, .marci-pulso { animation: none !important; } }
    `}</style>
    <g className={saludando ? 'marci-saluda' : ''}>
      {/* base: flota sobre un halo, sin piernas */}
      <ellipse cx="60" cy="133" rx="24" ry="4" fill="#3B7BFF" opacity="0.28" className="marci-pulso" />
      <path d="M46 114 H74 L68 126 H52 Z" fill="#17357A" />
      {/* brazo izquierdo */}
      <path d="M33 90 Q24 98 27 110" stroke="#0F224F" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* torso */}
      <path d="M34 84 Q34 76 44 76 H76 Q86 76 86 84 V106 Q86 116 76 116 H44 Q34 116 34 106 Z" fill="#0F224F" />
      <path d="M34 86 Q34 76 44 76 H76 Q86 76 86 86" fill="none" stroke="#3B7BFF" strokeWidth="2.5" />
      {/* globo de MSG en el pecho */}
      <g transform="translate(48 86) scale(0.24)">
        <path d="M26 14H74A18 18 0 0 1 92 32V64A18 18 0 0 1 74 82H45L24 101V82A18 18 0 0 1 8 64V32A18 18 0 0 1 26 14Z" fill="#3B7BFF" />
        <path d="M30 36L44 48L30 60" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="54" width="22" height="8" rx="4" fill="#FFFFFF" />
      </g>
      {/* cuello */}
      <rect x="53" y="68" width="14" height="10" rx="3" fill="#17357A" />
      {/* cabeza */}
      <rect x="27" y="20" width="66" height="52" rx="18" fill="#F8FAFF" />
      <rect x="27" y="20" width="66" height="52" rx="18" fill="none" stroke="#DCE8FF" strokeWidth="2" />
      {/* visor */}
      <rect x="35" y="33" width="50" height="25" rx="12.5" fill="#06080D" />
      <rect x="46" y="41" width="9" height="9" rx="4.5" fill="#5E93FF" className="marci-ojo" />
      <rect x="65" y="41" width="9" height="9" rx="4.5" fill="#5E93FF" className="marci-ojo" />
      <path d="M40 38 Q48 34 58 34" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.35" />
      {/* auriculares de soporte con micrófono */}
      <path d="M27 46 Q27 12 60 12 Q93 12 93 46" fill="none" stroke="#3B7BFF" strokeWidth="4" strokeLinecap="round" />
      <rect x="21" y="38" width="10" height="18" rx="5" fill="#3B7BFF" />
      <rect x="89" y="38" width="10" height="18" rx="5" fill="#3B7BFF" />
      <path d="M26 56 Q26 66 40 66" fill="none" stroke="#3B7BFF" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="42" cy="66" r="3" fill="#3B7BFF" className="marci-pulso" />
      {/* brazo derecho, con un saludo discreto */}
      <g className="marci-brazo">
        <path d="M87 90 Q97 86 99 74" stroke="#0F224F" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="99" cy="72" r="5.5" fill="#F8FAFF" />
      </g>
      <circle cx="27" cy="111" r="5.5" fill="#F8FAFF" />
    </g>
  </svg>
);
