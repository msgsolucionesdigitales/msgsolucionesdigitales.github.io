import React, { useState } from 'react';
import { 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Database, 
  Code2, 
  CheckCircle2, 
  Terminal,
  Bot
} from 'lucide-react';

interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'data-cloud' | 'ciberseguridad' | 'qa' | 'robotics';
  description: string;
  badge: string;
  badgeColor: string;
}

const TECH_STACK: TechItem[] = [
  // Frontend
  {
    name: 'React 19 & TypeScript',
    category: 'frontend',
    description: 'Interfaces web ultra rápidas y componentes modulares de alto rendimiento.',
    badge: 'Core UI',
    badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/30',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    description: 'Diseño responsive de alto rendimiento, micro-interacciones fluidas y componentes accesibles.',
    badge: 'Estilos & UX',
    badgeColor: 'border-sky-500/40 text-sky-300 bg-sky-950/30',
  },
  {
    name: 'Vite',
    category: 'frontend',
    description: 'Empaquetado instantáneo, optimización de carga para máxima velocidad de respuesta.',
    badge: 'Build Tooling',
    badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-950/30',
  },

  // Backend & Automatizaciones
  {
    name: 'n8n',
    category: 'backend',
    description: 'Flujos de automatización que conectan planillas, sistemas, mails y WhatsApp para que las tareas repetitivas se hagan solas.',
    badge: 'Automatizaciones',
    badgeColor: 'border-orange-500/40 text-orange-300 bg-orange-950/30',
  },
  {
    name: 'Google APIs',
    category: 'backend',
    description: 'Integraciones con Google Sheets, Gmail, Drive y Calendar para cargar datos, enviar avisos y agendar turnos de forma automática.',
    badge: 'Integraciones',
    badgeColor: 'border-blue-500/40 text-blue-300 bg-blue-950/30',
  },
  {
    name: 'WhatsApp Business API & Webhooks',
    category: 'backend',
    description: 'Bots conversacionales inteligentes para pedidos, presupuestos, soporte y alertas automáticas en tiempo real.',
    badge: 'Mensajería 24/7',
    badgeColor: 'border-green-500/40 text-green-300 bg-green-950/30',
  },

  // Robótica & IA (Proyecto CARANCHO)

  // Bases de Datos & Cloud
  {
    name: 'PostgreSQL',
    category: 'data-cloud',
    description: 'Persistencia relacional estricta para catálogos y gestión operativa de datos.',
    badge: 'ACID Database',
    badgeColor: 'border-indigo-500/40 text-indigo-300 bg-indigo-950/30',
  },
  {
    name: 'Render',
    category: 'data-cloud',
    description: 'Infraestructura cloud con despliegues automatizados (CI/CD) y alta disponibilidad.',
    badge: 'Cloud Host',
    badgeColor: 'border-violet-500/40 text-violet-300 bg-violet-950/30',
  },

  // Ciberseguridad
  {
    name: 'Auditorías de Ciberseguridad & Hardening',
    category: 'ciberseguridad',
    description: 'Mitigación activa de vulnerabilidades OWASP Top 10, validación de permisos RBAC y cifrado integral de datos sensibles.',
    badge: 'Ciberseguridad',
    badgeColor: 'border-rose-500/40 text-rose-300 bg-rose-950/30',
  },
  {
    name: 'Protección de Redes & Análisis de Vulnerabilidades',
    category: 'ciberseguridad',
    description: 'Escaneo de puertos, políticas defensivas de firewall y detección proactiva de riesgos en infraestructuras digitales.',
    badge: 'Seguridad Defensiva',
    badgeColor: 'border-red-500/40 text-red-300 bg-red-950/30',
  },

  // QA & Testing
  {
    name: 'QA Testing Automatizado (Playwright)',
    category: 'qa',
    description: 'Pruebas funcionales de punta a punta (E2E) y verificación continua para garantizar la estabilidad del software en cada entrega.',
    badge: 'Automatización QA',
    badgeColor: 'border-fuchsia-500/40 text-fuchsia-300 bg-fuchsia-950/30',
  },
  {
    name: 'Testing Funcional & Control de Calidad',
    category: 'qa',
    description: 'Diseño riguroso de casos de prueba, análisis funcional preventivo y validación minuciosa de flujos de negocio antes de producción.',
    badge: 'Garantía de Calidad',
    badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-950/30',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'Todo el Stack', icon: Layers },
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Automatizaciones', icon: Terminal },
  { id: 'data-cloud', label: 'Bases de Datos & Cloud', icon: Database },
  { id: 'ciberseguridad', label: 'Ciberseguridad', icon: ShieldCheck },
  { id: 'qa', label: 'QA & Testing', icon: CheckCircle2 },
] as const;

export const StackSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredTechs = activeTab === 'all' 
    ? TECH_STACK 
    : TECH_STACK.filter(t => t.category === activeTab);

  return (
    <section id="stack" className="py-6 sm:py-10 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Cabecera */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>Tecnologías & Estándares</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Nuestro Stack{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Tecnológico
              </span>
            </h1>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Herramientas probadas en producción que garantizan velocidad de carga, escalabilidad y ciberseguridad.
            </p>
          </div>

          <div className="px-5 py-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="text-white font-semibold">100% Código Propio & Auditable</div>
              <div className="text-slate-400 font-mono">Sin dependencias innecesarias</div>
            </div>
          </div>
        </div>

        {/* Filtros de Categorías */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
                <span className={`font-mono text-xs tabular-nums ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>
                  {cat.id === 'all' ? TECH_STACK.length : TECH_STACK.filter(t => t.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grilla de Tecnologías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredTechs.map((tech) => (
            <div
              key={tech.name}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400/40 transition-colors group flex flex-col justify-between"
            >
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-1">
                  {tech.badge}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug mb-2">
                  {tech.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
