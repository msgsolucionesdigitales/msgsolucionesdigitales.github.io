// Equipo de MSG Soluciones Digitales: áreas e integrantes. Para sumar a alguien, agregarlo en FOUNDERS con su área.

// Áreas del equipo, en el orden en que se muestran.
export const AREAS_EQUIPO = [
  { id: 'cofundadores', nombre: 'Co-founders' },
  { id: 'ciberseguridad', nombre: 'Ciberseguridad' },
  { id: 'qa', nombre: 'QA, testing y análisis funcional' },
  { id: 'backend', nombre: 'Backend' },
  { id: 'fullstack', nombre: 'Full Stack' },
  { id: 'devops', nombre: 'DevOps' },
  { id: 'frontend', nombre: 'Frontend' },
  { id: 'electronica', nombre: 'Electrónica y robótica' },
  { id: 'diseno', nombre: 'Diseño ux/ui' },
  { id: 'disenografico', nombre: 'Diseño gráfico' },
  { id: 'disenodigital', nombre: 'Diseño digital' },
  { id: 'animacion', nombre: 'Animación web' },
  { id: 'redes', nombre: 'Redes sociales' },
  { id: 'ventas', nombre: 'Ventas' },
  { id: 'mejora', nombre: 'Mejora continua' },
  { id: 'operaciones', nombre: 'Operaciones, RR. HH. y Administración' },
] as const;

export type AreaEquipo = (typeof AREAS_EQUIPO)[number]['id'];

export interface Founder {
  name: string;
  area: AreaEquipo;
  role: string;
  specialty: string;
  badge: string;
  /** Opcional: sin LinkedIn la ficha se muestra igual, sin los links. */
  linkedin?: string;
  /** Opcional: nombre para las fichas angostas de la landing, cuando sacar el primero y el último no alcanza. */
  corto?: string;
  /** Opcional: otras áreas donde también trabaja (aparece en cada una, con su rol ahí). Cuenta como una sola persona. */
  otrasAreas?: { area: AreaEquipo; badge: string }[];
  /** Opcional: de dónde es, para el mapamundi del equipo. */
  ubicacion?: Ubicacion;
  /** Opcional: fundó la empresa aunque hoy trabaje en otra área (aparece entre los fundadores de la web). */
  fundador?: boolean;
  /** Opcional: emoji que se muestra en el mapamundi mientras no haya foto. */
  emoji?: string;
  /** Opcional: foto (por ejemplo '/equipo/sofia.jpg' dentro de public/). Si está, reemplaza al emoji. */
  foto?: string;
}

export interface Ubicacion {
  lugar: string;
  lat: number;
  lon: number;
}

// Lugares del equipo (para el mapamundi). Para sumar a alguien de otra ciudad, agregar el lugar acá.
export const LUGARES = {
  rosario: { lugar: 'Rosario, Santa Fe, Argentina', lat: -32.9468, lon: -60.6393 },
} satisfies Record<string, Ubicacion>;

export const FOUNDERS: Founder[] = [
  {
    name: 'María Sofía Genta',
    area: 'qa',
    role: 'CEO y fundadora',
    specialty: 'Técnica Superior en Análisis Funcional de Sistemas Informáticos y QA manual',
    badge: 'Técnica Superior en Análisis Funcional de Sistemas Informáticos, QA Manual y estudiante de la carrera de QA Manager',
    corto: 'María Sofía Genta',
    linkedin: 'https://www.linkedin.com/in/mariiasof%C3%ADagenta/',
    ubicacion: LUGARES.rosario,
    emoji: '👩‍💻',
  },
];

// El equipo agrupado por área. Dentro de cada área, en orden alfabético por nombre.
export const equipoPorArea = () =>
  AREAS_EQUIPO.map((a) => ({
    ...a,
    integrantes: FOUNDERS.flatMap((f): Founder[] => {
      if (f.area === a.id) return [f];
      const otra = f.otrasAreas?.find((o) => o.area === a.id);
      return otra ? [{ ...f, area: a.id, badge: otra.badge }] : [];
    }).sort((x, y) => x.name.localeCompare(y.name, 'es', { sensitivity: 'base' })),
  })).filter((a) => a.integrantes.length > 0);
