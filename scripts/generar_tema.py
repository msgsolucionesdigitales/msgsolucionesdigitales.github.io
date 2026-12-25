"""Genera src/tema-claro.css: pasa el sitio de azul oscuro a tema claro sin tocar cada componente.
Invierte la escala de grises (slate), oscurece los textos de color pensados para fondo oscuro
y cambia los fondos azul marino fijos por blancos. Se vuelve a correr si se agregan clases nuevas."""
import re, glob, collections
import os
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
ACENTOS = 'cyan emerald amber violet sky rose red accion blue green yellow orange pink indigo purple teal lime fuchsia'.split()
MAPA = {'50': '900', '100': '900', '200': '800', '300': '700', '400': '600'}
MEDIOS = {'sm': '40rem', 'md': '48rem', 'lg': '64rem', 'xl': '80rem', '2xl': '96rem'}
texto = ''.join(open(f).read() for f in glob.glob(SRC + '/**/*.ts*', recursive=True))
patron = re.compile(r'(?<![\w/-])((?:[a-z0-9-]+:)*)(text|decoration|placeholder|caret|fill|stroke)-(white|' + '|'.join(ACENTOS) + r')(?:-(50|100|200|300|400))?(?:/(\d+))?(?![\w/-])')
vistos = collections.OrderedDict()
for m in patron.finditer(texto):
    pref, prop, color, tono, op = m.groups()
    if color == 'white' and tono: continue
    if color != 'white' and not tono: continue
    vistos[(pref, prop, color, tono, op)] = m.group(0)

def esc(c): return re.sub(r'([^\w-])', r'\\\1', c)
PROP = {'text': 'color', 'decoration': 'text-decoration-color', 'placeholder': 'color', 'caret': 'caret-color', 'fill': 'fill', 'stroke': 'stroke'}
# fondos de color pleno sobre los que el texto blanco tiene que seguir blanco
PLENOS = ['bg-cyan-5', 'bg-cyan-6', 'bg-cyan-7', 'bg-blue-5', 'bg-blue-6', 'bg-blue-7', 'bg-emerald-5', 'bg-emerald-6', 'bg-emerald-7', 'bg-red-5', 'bg-red-6', 'bg-violet-5', 'bg-violet-6', 'bg-violet-7',
          'bg-rose-5', 'bg-rose-6', 'bg-sky-5', 'bg-sky-6', 'bg-green-5', 'bg-green-6', 'bg-accion-5', 'bg-accion-6', 'bg-pink-5', 'bg-indigo-5', 'bg-orange-5', 'bg-[#3B7BFF]', 'bg-[#0A66C2]', 'bg-black', 'from-cyan-5', 'from-blue-', 'from-emerald-5', 'from-violet-5']
sobre_pleno = ':is(' + ','.join(f'[class*="{p}"]' for p in PLENOS) + ')' + ''.join(f':not([class*="{p}00/"])' for p in ('bg-cyan-5', 'bg-cyan-6', 'bg-blue-5', 'bg-blue-6', 'bg-emerald-5', 'bg-emerald-6', 'bg-red-5', 'bg-violet-5', 'bg-violet-6', 'bg-rose-5', 'bg-sky-5', 'bg-accion-5', 'bg-black'))
reglas = []
for (pref, prop, color, tono, op), clase in vistos.items():
    partes = [p for p in pref.split(':') if p]; sel = '.' + esc(clase); medio = None; ok = True
    for p in partes:
        if p in ('hover', 'focus', 'active', 'focus-visible', 'disabled'): sel += ':' + p
        elif p == 'group-hover': sel = '.group:hover ' + sel
        elif p == 'selection': sel += ' *::selection, ' + sel + '::selection'
        elif p == 'placeholder': sel += '::placeholder'
        elif p in MEDIOS: medio = MEDIOS[p]
        elif p in ('motion-safe', 'motion-reduce', 'print', 'dark'): ok = False
        else: ok = False
    if not ok: continue
    valor = 'var(--tinta)' if color == 'white' else f'var(--color-{color}-{MAPA[tono]})'
    if op: valor = f'color-mix(in oklab, {valor} {max(int(op), 70) if color == "white" else int(op)}%, transparent)'
    # dentro de una .zona-oscura los textos conservan su color original
    fuera = '' if ('selection' in partes or 'placeholder' in partes) else ':not(.zona-oscura *)'
    sel_final = sel + fuera if color != 'white' else f'{sel}:not({sobre_pleno}):not(.blanco-fijo){fuera}'
    if prop == 'placeholder': sel_final += '::placeholder'
    regla = f'{sel_final} {{ {PROP[prop]}: {valor}; }}'
    reglas.append(f'@media (min-width: {medio}) {{ {regla} }}' if medio else regla)

css = '''/* ── TEMA CLARO de MSG Soluciones Digitales ────────────────────────────────
   Archivo generado por generar_tema.py: el sitio se diseñó sobre azul oscuro y acá se lo pasa a claro
   sin reescribir cada componente. Tres pasos: 1) la escala de grises va al revés, 2) los textos de color
   pensados para fondo oscuro pasan a su versión oscura, 3) los fondos azul marino fijos pasan a blanco.
   Lo que tiene que seguir oscuro (videos, chat de muestra, equipos 3D) lleva la clase .zona-oscura. */
:root {
  --tinta: #0B1F3A;                 /* el azul marino de la marca, ahora como color de texto */
  --papel: #F4F7FB;                 /* fondo general */
  --color-slate-950: #F4F7FB;
  --color-slate-900: #FFFFFF;
  --color-slate-800: #E3E9F2;
  --color-slate-700: #CBD5E1;
  --color-slate-600: #94A3B8;
  --color-slate-500: #64748B;
  --color-slate-400: #475569;
  --color-slate-300: #334155;
  --color-slate-200: #1E293B;
  --color-slate-100: #0F172A;
  --color-slate-50: #020617;
  --color-accion-700: #1C4CC0;
  --color-accion-800: #1B419B;
  --color-accion-900: #1B3A7A;
  color-scheme: light;
}
/* dentro de una zona oscura todo vuelve a la escala original */
.zona-oscura {
  --color-slate-950: #020617; --color-slate-900: #0F172A; --color-slate-800: #1E293B; --color-slate-700: #334155; --color-slate-600: #475569;
  --color-slate-500: #64748B; --color-slate-400: #94A3B8; --color-slate-300: #CBD5E1; --color-slate-200: #E2E8F0; --color-slate-100: #F1F5F9; --color-slate-50: #F8FAFC;
  --tinta: #FFFFFF; color: #F1F5F9; color-scheme: dark;
}
body { background: var(--papel) !important; color: #0F172A; }
::-webkit-scrollbar-track { background: #E3E9F2; }
::-webkit-scrollbar-thumb { background: #A8B6CC; }
::-webkit-scrollbar-thumb:hover { background: #7C8DA8; }
.bg-grid-pattern { background-image: linear-gradient(to right, rgba(11, 31, 58, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 31, 58, 0.045) 1px, transparent 1px); }
.bg-dots-pattern { background-image: radial-gradient(rgba(11, 31, 58, 0.12) 1px, transparent 1px); }

/* textos oscuros que ya eran oscuros (sobre botones y globos de color): siguen oscuros */
.text-slate-950, .text-slate-900, .text-black { color: #0B1F3A; }
.text-slate-700 { color: #334155; } .text-slate-600 { color: #475569; }
.hover\\:text-slate-950:hover { color: #0B1F3A; }
.fill-slate-950 { fill: #0B1F3A; }
/* fondos azul marino fijos */
.bg-\\[\\#071426\\]:not(.zona-oscura *) { background-color: #FFFFFF; } .bg-\\[\\#071426\\]\\/90:not(.zona-oscura *) { background-color: rgb(255 255 255 / 0.92); }
.bg-\\[\\#081729\\]:not(.zona-oscura *) { background-color: #EEF2F8; } .bg-\\[\\#081729\\]\\/60:not(.zona-oscura *) { background-color: rgb(238 242 248 / 0.6); } .bg-\\[\\#081729\\]\\/85:not(.zona-oscura *) { background-color: rgb(238 242 248 / 0.85); } .bg-\\[\\#081729\\]\\/90:not(.zona-oscura *) { background-color: rgb(238 242 248 / 0.9); }
.bg-\\[\\#091A32\\]:not(.zona-oscura *) { background-color: #FFFFFF; } .bg-\\[\\#091A32\\]\\/98:not(.zona-oscura *) { background-color: rgb(255 255 255 / 0.98); }
.bg-\\[\\#0B1F3A\\]:not(.zona-oscura *) { background-color: #FFFFFF; } .bg-\\[\\#0B1F3A\\]\\/90:not(.zona-oscura *) { background-color: rgb(255 255 255 / 0.9); } .bg-\\[\\#0B1F3A\\]\\/95:not(.zona-oscura *) { background-color: rgb(255 255 255 / 0.95); }
.hover\\:bg-\\[\\#0F2644\\]:hover:not(.zona-oscura *) { background-color: #E3E9F2; }
.to-\\[\\#081729\\] { --tw-gradient-to: #EEF2F8; } .via-\\[\\#0F2644\\] { --tw-gradient-via: #E3E9F2; }
/* botones de la barra de arriba (Colaborá con nosotros, Contacto): verdes sobre tema claro */
.boton-barra { background-color: transparent !important; border-color: #2460E6 !important; color: #1B419B !important; }
.boton-barra:hover { background-color: #EFF5FF !important; border-color: #1C4CC0 !important; color: #1B3A7A !important; }
/* los destellos blancos de Navidad no se verían sobre claro: pasan a dorado */
.destello-navidad[style*="rgb(255, 255, 255)"], .destello-navidad[style*="#FFFFFF"] { color: #F59E0B !important; }
/* sombras: sobre claro, las negras fuertes quedan pesadas */
[class*="shadow-black"] { --tw-shadow-color: rgb(11 31 58 / 0.14); }
/* las aves: el borde de luz solo hace falta sobre fondo oscuro */
.golondrina-ave:not(.zona-oscura *) { filter: none; }
/* los nombres «Golondrina» y «CHAJÁ» de la portada: en azul de la marca y, al pasar el mouse, cambian de color como en tema oscuro */
.nombre-ave { color: #2563EB !important; }
.nombre-ave:hover { color: #047857 !important; }

/* los tintes muy oscuros de color (fondos de avisos y tarjetas destacadas) pasan a su tinte claro */
:root { --color-emerald-950: var(--color-emerald-100); --color-violet-950: var(--color-violet-100); --color-amber-950: var(--color-amber-100); --color-red-950: var(--color-red-100); --color-rose-950: var(--color-rose-100); --color-green-950: var(--color-green-100); --color-indigo-950: var(--color-indigo-100); --color-blue-950: var(--color-blue-100); --color-sky-950: var(--color-sky-100); --color-purple-950: var(--color-purple-100); --color-cyan-950: var(--color-cyan-100); }
.zona-oscura { --color-emerald-950: #022C22; --color-violet-950: #2E1065; --color-amber-950: #451A03; --color-red-950: #450A0A; --color-rose-950: #4C0519; --color-green-950: #052E16; --color-indigo-950: #1E1B4B; --color-blue-950: #172554; --color-sky-950: #082F49; --color-purple-950: #3B0764; --color-cyan-950: #081729; }

/* textos blancos y de color claro → versión oscura (lista generada) */
''' + '\n'.join(reglas) + '\n'
# Todo el tema va adentro de html[data-tema="claro"]: así se puede elegir entre claro y oscuro.
cabecera, cuerpo = css.split('*/', 1)
cuerpo = re.sub(r'^:root \{', '& {', cuerpo, flags=re.M)
cuerpo = '\n'.join(('  ' + l if l.strip() else l) for l in cuerpo.splitlines())
css = cabecera + '*/\nhtml[data-tema="claro"] {' + cuerpo + '\n}\n'
open(SRC + '/tema-claro.css', 'w').write(css); print(len(reglas), 'reglas')
