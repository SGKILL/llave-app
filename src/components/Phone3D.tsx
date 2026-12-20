'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { fragments, phoneScreens } from '@/content/product';
import { asset } from '@/lib/assets';

const SCREEN_W = 1.84;
const SCREEN_H = 3.98;

function ScreenTexture({ onReady }: { onReady: () => void }) {
  const textures = useTexture(phoneScreens.map(asset));
  const bottom = useRef<THREE.MeshBasicMaterial>(null);
  const top = useRef<THREE.MeshBasicMaterial>(null);
  const state = useRef({ index: 0, timer: 0, phase: 'hold' as 'hold' | 'in', mix: 0 });

  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
    });
    onReady();
  }, [textures, onReady]);

  useFrame((_, delta) => {
    const machine = state.current;
    machine.timer += delta;

    if (machine.phase === 'hold' && machine.timer > 4) {
      // Crossfade: la lámina nueva entra encima sin apagar la anterior.
      machine.phase = 'in';
      machine.mix = 0;
      machine.timer = 0;
      if (top.current) {
        top.current.map = textures[(machine.index + 1) % textures.length];
        top.current.needsUpdate = true;
        top.current.opacity = 0;
      }
    } else if (machine.phase === 'in') {
      machine.mix = Math.min(1, machine.mix + delta / 0.35);
      if (top.current) top.current.opacity = machine.mix;
      if (machine.mix >= 1) {
        machine.index = (machine.index + 1) % textures.length;
        if (bottom.current) {
          bottom.current.map = textures[machine.index];
          bottom.current.needsUpdate = true;
        }
        if (top.current) top.current.opacity = 0;
        machine.phase = 'hold';
        machine.timer = 0;
      }
    }
  });

  return (
    <>
      <mesh position={[0, 0, 0.114]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial ref={bottom} map={textures[0]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.1155]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial ref={top} map={textures[0]} transparent opacity={0} toneMapped={false} />
      </mesh>
    </>
  );
}

function GlassPanel({
  texture,
  position,
  rotation,
  scale,
}: {
  texture: THREE.Texture;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number];
}) {
  useEffect(() => {
    // Los mapas cargados por drei necesitan el espacio de color sRGB para verse fieles.
    // eslint-disable-next-line react-hooks/immutability
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
  }, [texture]);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[scale[0] + 0.06, scale[1] + 0.06]} />
        <meshBasicMaterial color="#0f1a30" transparent opacity={0.72} />
      </mesh>
      <mesh position={[0, 0, 0.014]}>
        <planeGeometry args={scale} />
        <meshBasicMaterial map={texture} toneMapped={false} transparent opacity={0.96} />
      </mesh>
    </group>
  );
}

function PhoneModel({
  animate,
  compact,
  onReady,
}: {
  animate: boolean;
  compact: boolean;
  onReady: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const fragmentTextures = useTexture([fragments.otpCard, fragments.pinpad].map(asset));

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const parallax = animate ? 1 : 0.35;
    const targetY = (animate ? Math.sin(t * 0.35) * 0.14 : 0) + state.pointer.x * 0.09 * parallax;
    const targetX = (animate ? Math.sin(t * 0.6) * 0.02 : 0) - state.pointer.y * 0.06 * parallax;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3.2, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3.2, delta);
    group.current.position.y = animate ? Math.sin(t * 0.8) * 0.04 : 0;
  });

  const panelScale = useMemo(() => {
    const otp: [number, number] = [1.3, 1.3 * (462 / 700)];
    const pin: [number, number] = [0.92, 0.92 * (822 / 684)];
    return { otp, pin };
  }, []);

  return (
    <group ref={group} scale={0.78}>
      {/* Cuerpo */}
      <RoundedBox args={[2.1, 4.4, 0.22]} radius={0.2} smoothness={7} position={[0, 0, 0]}>
        <meshStandardMaterial color="#10141d" metalness={0.86} roughness={0.32} />
      </RoundedBox>
      {/* Bisel interior */}
      <RoundedBox args={[1.98, 4.28, 0.1]} radius={0.17} smoothness={5} position={[0, 0, 0.055]}>
        <meshStandardMaterial color="#05080f" metalness={0.4} roughness={0.5} />
      </RoundedBox>
      {/* Pantalla */}
      <ScreenTexture onReady={onReady} />
      {/* Brillo del cristal */}
      <mesh position={[-0.55, 1.35, 0.121]} rotation={[0, 0, -0.5]}>
        <planeGeometry args={[0.9, 2.6]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.03} depthWrite={false} />
      </mesh>
      {/* Botón lateral */}
      <RoundedBox args={[0.045, 0.5, 0.06]} radius={0.02} smoothness={3} position={[1.075, 0.5, 0]}>
        <meshStandardMaterial color="#1c2330" metalness={0.9} roughness={0.3} />
      </RoundedBox>
      {/* Paneles de vidrio con fragmentos reales */}
      {!compact ? (
        <>
          <GlassPanel
            texture={fragmentTextures[0]}
            position={[-1.5, 0.82, 0.52]}
            rotation={[0.02, 0.46, -0.04]}
            scale={panelScale.otp}
          />
          <GlassPanel
            texture={fragmentTextures[1]}
            position={[1.5, -0.72, 0.5]}
            rotation={[-0.02, -0.46, 0.05]}
            scale={panelScale.pin}
          />
        </>
      ) : null}
    </group>
  );
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Phone3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    // Detección en cliente: WebGL y preferencias solo existen tras montar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(hasWebGL());

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(motionQuery.matches);
    const onMotion = () => setReduced(motionQuery.matches);
    motionQuery.addEventListener('change', onMotion);

    const widthQuery = window.matchMedia('(max-width: 768px)');
    setCompact(widthQuery.matches);
    const onWidth = () => setCompact(widthQuery.matches);
    widthQuery.addEventListener('change', onWidth);

    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: '140px' },
    );
    if (wrapRef.current) observer.observe(wrapRef.current);

    return () => {
      motionQuery.removeEventListener('change', onMotion);
      widthQuery.removeEventListener('change', onWidth);
      observer.disconnect();
    };
  }, []);

  const onReady = () => setReady(true);

  return (
    <div
      ref={wrapRef}
      className="phone-stage"
      role="img"
      aria-label="Teléfono con capturas reales de la interfaz de Llave"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="phone-canvas" aria-hidden="true">
        {webgl !== true || !ready ? (
          <div className="phone-poster">
            <div className="phone-frame">
              <span className="phone-notch" />
              <img src={asset('/screens/03-cuentas.png')} alt="" />
            </div>
          </div>
        ) : null}
        {webgl ? (
          <Canvas
            dpr={[1, 2]}
            camera={{ fov: 35, position: [0, 0, 7] }}
            frameloop={inView ? (reduced ? 'demand' : 'always') : 'never'}
            gl={{ antialias: true, alpha: true }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.05;
            }}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[3, 4, 5]} intensity={2.1} />
            <pointLight position={[-3, 2, 3]} intensity={14} color="#ffce00" />
            <pointLight position={[3.5, -2.5, 2]} intensity={18} color="#2f6bff" />
            <Suspense fallback={null}>
              <PhoneModel animate={!reduced} compact={compact} onReady={onReady} />
            </Suspense>
          </Canvas>
        ) : null}
      </div>
      <p className="sr-only-phone">
        Vista de un teléfono con la app Llave: lista de cuentas TOTP con códigos de seis dígitos,
        contador circular, desbloqueo con PIN y tutorial guiado. Las capturas son reales.
      </p>
    </div>
  );
}
