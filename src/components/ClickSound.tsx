'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

let audioContext: AudioContext | null = null;

/** Blip corto sintetizado (sin assets): un tick suave para los clicks de UI. */
function playClick() {
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    audioContext ??= new Ctor();
    const context = audioContext;
    if (context.state === 'suspended') void context.resume();

    const t = context.currentTime;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1720, t);
    osc.frequency.exponentialRampToValueAtTime(430, t + 0.05);
    gain.gain.setValueAtTime(0.045, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Sin audio disponible: el click sigue funcionando en silencio.
  }
}

/**
 * Sonido de click para controles + botón para silenciarlo.
 * La preferencia se guarda en localStorage.
 */
export function ClickSound() {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);

  useEffect(() => {
    const stored = window.localStorage.getItem('llave-sound');
    const on = stored !== 'off';
    enabledRef.current = on;
    // localStorage solo existe tras montar: sincronizar el estado del botón una vez.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(on);

    const onPointerDown = (event: PointerEvent) => {
      if (!enabledRef.current) return;
      const target = event.target as Element | null;
      if (!target?.closest('a, button, [role="button"], input, label, summary')) return;
      playClick();
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const toggle = () => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    window.localStorage.setItem('llave-sound', next ? 'on' : 'off');
  };

  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Silenciar sonidos' : 'Activar sonidos'}
      title={enabled ? 'Silenciar sonidos' : 'Activar sonidos'}
    >
      {enabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
    </button>
  );
}
