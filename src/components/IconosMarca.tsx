'use client';

// Íconos propios: Instagram con sus colores y Soporte técnico (auriculares).
import React from 'react';
import { Headphones } from 'lucide-react';

export const InstagramColor: React.FC<{ className?: string }> = ({ className }) => {
  const id = React.useId();
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} role="img" aria-label="Instagram">
      <defs>
        <linearGradient id={id} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FEDA75" />
          <stop offset="0.3" stopColor="#FA7E1E" />
          <stop offset="0.55" stopColor="#D62976" />
          <stop offset="0.8" stopColor="#962FBF" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </g>
    </svg>
  );
};

export const IconoSoporte: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <Headphones className={`shrink-0 ${className}`} aria-hidden="true" />
);
