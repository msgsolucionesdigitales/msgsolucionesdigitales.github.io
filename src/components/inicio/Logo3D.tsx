// El logo de MSG en 3D: el visitante lo puede agarrar y girar con el mouse o con el dedo.
// Se carga aparte (three.js) para no demorar la página; si el navegador no tiene 3D, queda la imagen del logo.
import React, { useEffect, useRef, useState } from 'react';

export const Logo3D: React.FC<{ className?: string }> = ({ className = 'h-[320px] sm:h-[420px]' }) => {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [sin3D, setSin3D] = useState(false);

  useEffect(() => {
    let cancelado = false;
    let limpiar = () => {};
    (async () => {
      try {
        const THREE = await import('three');
        if (cancelado || !lienzo.current || !caja.current) return;
        const canvas = lienzo.current;
        const cont = caja.current;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        const escena = new THREE.Scene();
        const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camara.position.set(0, 0, 11.5);
        escena.add(new THREE.AmbientLight(0xffffff, 1.5));
        const luz = new THREE.DirectionalLight(0xffffff, 1.6);
        luz.position.set(3, 4, 6);
        escena.add(luz);

        // Silueta del globo del logo (medidas tomadas del logo original, en píxeles de 1280).
        const p = (x: number, y: number) => [(x - 641) / 250, (650 - y) / 250] as const;
        const f = new THREE.Shape();
        f.moveTo(...p(292, 345));
        f.lineTo(...p(990, 345));
        f.quadraticCurveTo(...p(1140, 345), ...p(1140, 495));
        f.lineTo(...p(1140, 705));
        f.quadraticCurveTo(...p(1140, 855), ...p(990, 855));
        f.lineTo(...p(495, 855));
        f.lineTo(...p(300, 962));
        f.quadraticCurveTo(...p(258, 975), ...p(258, 940));
        f.lineTo(...p(258, 852));
        f.quadraticCurveTo(...p(142, 830), ...p(142, 705));
        f.lineTo(...p(142, 495));
        f.quadraticCurveTo(...p(142, 345), ...p(292, 345));
        const logo = new THREE.Group();
        const globo = new THREE.Mesh(
          new THREE.ExtrudeGeometry(f, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4, curveSegments: 24 }),
          // Frente blanco sin sombreado, para que no se note el recuadro del texto; canto en el azul del logo.
          [new THREE.MeshBasicMaterial({ color: 0xffffff }), new THREE.MeshBasicMaterial({ color: 0x3b7bff })],
        );
        globo.position.z = -0.21;
        logo.add(globo);
        const tex = new THREE.TextureLoader().load('/msg-logo-texto.png');
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        const cara = new THREE.Mesh(new THREE.PlaneGeometry(840 / 250, 350 / 250), new THREE.MeshBasicMaterial({ map: tex }));
        cara.position.set((635 - 641) / 250, (650 - 605) / 250, 0.275);
        logo.add(cara);
        const dorso = cara.clone();
        dorso.rotation.y = Math.PI;
        dorso.position.z = -0.275;
        dorso.position.x = -cara.position.x;
        logo.add(dorso);
        // Placa azul marino detrás del globo, como en la imagen del logo: gira todo junto.
        const lado = 5.12;
        const r = 0.55;
        const q = new THREE.Shape();
        q.moveTo(-lado / 2 + r, -lado / 2);
        q.lineTo(lado / 2 - r, -lado / 2);
        q.quadraticCurveTo(lado / 2, -lado / 2, lado / 2, -lado / 2 + r);
        q.lineTo(lado / 2, lado / 2 - r);
        q.quadraticCurveTo(lado / 2, lado / 2, lado / 2 - r, lado / 2);
        q.lineTo(-lado / 2 + r, lado / 2);
        q.quadraticCurveTo(-lado / 2, lado / 2, -lado / 2, lado / 2 - r);
        q.lineTo(-lado / 2, -lado / 2 + r);
        q.quadraticCurveTo(-lado / 2, -lado / 2, -lado / 2 + r, -lado / 2);
        const placa = new THREE.Mesh(
          new THREE.ExtrudeGeometry(q, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 16 }),
          [new THREE.MeshBasicMaterial({ color: 0x0b1f3a }), new THREE.MeshBasicMaterial({ color: 0x3b7bff })],
        );
        placa.position.z = -0.62;
        logo.add(placa);
        // Del otro lado de la placa, el logo completo.
        const texLogo = new THREE.TextureLoader().load('/msg-logo.png');
        texLogo.colorSpace = THREE.SRGBColorSpace;
        const reverso = new THREE.Mesh(new THREE.PlaneGeometry(lado - 0.1, lado - 0.1), new THREE.MeshBasicMaterial({ map: texLogo }));
        reverso.rotation.y = Math.PI;
        reverso.position.z = -0.68;
        logo.add(reverso);
        escena.add(logo);

        const medir = () => {
          const w = cont.clientWidth;
          const h = cont.clientHeight;
          renderer.setSize(w, h, false);
          camara.aspect = w / h;
          camara.position.z = w / h < 1.1 ? 13 : 11.5;
          camara.updateProjectionMatrix();
        };
        medir();
        const ro = new ResizeObserver(medir);
        ro.observe(cont);

        // Girar con el mouse o el dedo, con un poco de inercia.
        let agarrado = false;
        let ux = 0;
        let uy = 0;
        let vy = 0;
        let vx = 0;
        let giroY = -0.35;
        let giroX = 0.08;
        let tocado = false;
        const baja = (e: PointerEvent) => { agarrado = true; tocado = true; ux = e.clientX; uy = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; };
        const mueve = (e: PointerEvent) => {
          if (!agarrado) return;
          vy = (e.clientX - ux) * 0.012;
          vx = (e.clientY - uy) * 0.008;
          giroY += vy;
          giroX = Math.max(-0.7, Math.min(0.7, giroX + vx));
          ux = e.clientX;
          uy = e.clientY;
        };
        const sube = () => { agarrado = false; canvas.style.cursor = 'grab'; };
        canvas.addEventListener('pointerdown', baja);
        canvas.addEventListener('pointermove', mueve);
        canvas.addEventListener('pointerup', sube);
        canvas.addEventListener('pointercancel', sube);
        canvas.style.cursor = 'grab';

        const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let cuadro = 0;
        const dibujar = (t: number) => {
          cuadro = requestAnimationFrame(dibujar);
          if (!agarrado) {
            giroY += vy;
            vy *= 0.94;
            giroX += (0.08 - giroX) * 0.03;
            if (!tocado && !quieto) giroY = -0.35 + Math.sin(t / 1800) * 0.45; // se mece solo hasta que alguien lo toca
          }
          logo.rotation.y = giroY;
          logo.rotation.x = giroX;
          logo.position.y = quieto ? 0 : Math.sin(t / 1400) * 0.06;
          renderer.render(escena, camara);
        };
        const onLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(cuadro);
          setSin3D(true);
        };
        const onRestored = () => setSin3D(false);
        canvas.addEventListener('webglcontextlost', onLost);
        canvas.addEventListener('webglcontextrestored', onRestored);

        cuadro = requestAnimationFrame(dibujar);
        limpiar = () => {
          cancelAnimationFrame(cuadro);
          ro.disconnect();
          canvas.removeEventListener('webglcontextlost', onLost);
          canvas.removeEventListener('webglcontextrestored', onRestored);
          canvas.removeEventListener('pointerdown', baja);
          canvas.removeEventListener('pointermove', mueve);
          canvas.removeEventListener('pointerup', sube);
          canvas.removeEventListener('pointercancel', sube);
          renderer.dispose();
        };
      } catch {
        setSin3D(true);
      }
    })();
    return () => { cancelado = true; limpiar(); };
  }, []);

  return (
    <div ref={caja} className={`relative w-full ${className}`}>
      {sin3D ? (
        <img src="/msg-logo.png" alt="MSG Soluciones Digitales" className="w-full h-full object-contain" />
      ) : (
        <canvas ref={lienzo} className="w-full h-full touch-pan-y" role="img" aria-label="Logo de MSG Soluciones Digitales en 3D: arrastralo para girarlo" />
      )}
      {!sin3D && (
        <p className="absolute bottom-1 inset-x-0 text-center text-xs font-mono text-slate-400 pointer-events-none">
          Arrastrá el logo 3D para girarlo
        </p>
      )}
    </div>
  );
};

export default Logo3D;
