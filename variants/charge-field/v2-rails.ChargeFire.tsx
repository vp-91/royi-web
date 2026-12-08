'use client';

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react';
import { useExperience } from '@/lib/experience';
import { haptic } from '@/lib/haptics';
import * as sfx from '@/lib/sfx';
import { cx } from '@/lib/cx';
import { Dither, PixelCoin, Sparkle } from '@/mascot/pixels';
import { Button, Icon } from '@/ui';
import { confirmMode } from './review';
import styles from './send.module.css';

const CHARGE_MS = 600;
const FIRE_PX = 64;
const MAX_PULL = 96;
const LAUNCH_MS = 170;

export interface ChargeFireLabels {
  /** Accessible name of the coin button, e.g. "Send $120.00". */
  send: string;
  hold: string;
  charging: string;
  /** On the button while the charge fills, e.g. "Keep holding…". */
  keep: string;
  swipe: string;
  hint: string;
  /** Visible path for anyone who cannot or would rather not do the gesture. */
  fallback: string;
  confirmQuestion: string;
  confirmYes: string;
  cancel: string;
}

interface ChargeFireProps {
  labels: ChargeFireLabels;
  onFire: () => void;
  disabledReason?: string | null;
}

type Phase = 'idle' | 'charging' | 'charged' | 'fired';

/** Charge and fire: hold the button until the charge fills, then swipe up to send. Letting go without the swipe cancels. */
export function ChargeFire({ labels, onFire, disabledReason }: ChargeFireProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const [pull, setPull] = useState(0);
  const { experience } = useExperience();
  const tap = confirmMode(experience) === 'tap';
  const [asking, setAsking] = useState(false);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const live = useRef({ phase: 'idle' as Phase, y: 0, baseY: 0 });
  const latest = useRef(onFire);
  latest.current = onFire;

  const set = (next: Phase) => {
    live.current.phase = next;
    setPhase(next);
  };
  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);
    sfx.chargeStop();
  }, []);

  const fire = () => {
    if (live.current.phase === 'fired') return;
    cancelAnimationFrame(frame.current);
    set('fired');
    haptic('fire');
    sfx.fire();
    timer.current = setTimeout(() => latest.current(), tap ? 0 : LAUNCH_MS);
  };

  const reset = () => {
    if (live.current.phase === 'fired') return;
    cancelAnimationFrame(frame.current);
    sfx.chargeStop();
    set('idle');
    setProgress(0);
    setPull(0);
  };

  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabledReason || live.current.phase !== 'idle') return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Capture only keeps the drag alive outside the button; the gesture still works without it.
    }
    live.current.y = e.clientY;
    set('charging');
    haptic('tap');
    sfx.chargeStart();
    const began = performance.now();
    let lastTick = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - began) / CHARGE_MS);
      setProgress(p);
      sfx.chargeProgress(p);
      const tick = Math.floor(p * 4);
      if (tick > lastTick && tick < 4) {
        lastTick = tick;
        haptic('holdTick');
      }
      if (p < 1) {
        frame.current = requestAnimationFrame(step);
        return;
      }
      live.current.baseY = live.current.y;
      set('charged');
      haptic('charged');
    };
    frame.current = requestAnimationFrame(step);
  };

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    live.current.y = e.clientY;
    if (live.current.phase !== 'charged') return;
    const dy = Math.max(-MAX_PULL, Math.min(0, e.clientY - live.current.baseY));
    setPull(dy);
    if (dy <= -FIRE_PX) fire();
  };

  // A click with detail 0 comes from the keyboard or assistive tech, where the gesture is not possible.
  const click = (e: MouseEvent) => {
    if (!disabledReason && live.current.phase !== 'fired' && e.detail === 0) setAsking(true);
  };

  if (asking)
    return (
      <div className={styles.confirm} role="group" aria-label={labels.confirmQuestion}>
        <strong>{labels.confirmQuestion}</strong>
        <div className={styles.confirmActions}>
          <Button block onClick={() => setAsking(false)}>{labels.cancel}</Button>
          <Button block variant="primary" coin data-autofocus autoFocus data-send-confirm onClick={fire}>{labels.confirmYes}</Button>
        </div>
      </div>
    );

  if (tap)
    return (
      <Button variant="primary" size="lg" block coin disabledReason={disabledReason} onClick={() => setAsking(true)}>{labels.send}</Button>
    );

  const charged = phase === 'charged' || phase === 'fired';
  const text = charged ? labels.swipe : phase === 'charging' ? labels.charging : labels.hold;
  const label = <span className={styles.fireLabel}><PixelCoin px={2} /><span className="truncate">{phase === 'idle' ? labels.hold : labels.keep}</span></span>;
  return (
    <div className={styles.pad} data-phase={phase} aria-disabled={!!disabledReason || undefined} style={{ '--p': progress, '--pull': `${pull}px` } as CSSProperties}>
      <div className={styles.over}>
      <div className={styles.lane} aria-hidden="true">
        <span className={styles.crt} />
        <svg className={styles.rails} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="6" y1="100" x2="40" y2="0" />
          <line x1="94" y1="100" x2="60" y2="0" />
          <line className={styles.runway} x1="50" y1="100" x2="50" y2="0" />
        </svg>
        <span className={styles.chevrons}>
          <Icon name="chevronDown" size={22} /><Icon name="chevronDown" size={22} /><Icon name="chevronDown" size={22} />
        </span>
        <Sparkle big px={3} className={styles.sparkA} />
        <Sparkle px={3} color="var(--orange)" className={styles.sparkB} />
        <Sparkle big px={2} color="var(--ink)" className={styles.sparkC} />
        <span className={styles.coinFloat}>
          <PixelCoin px={5} />
          <span className={styles.exhaust}><span /><span /><span /><span /></span>
        </span>
      </div>
      <div className={styles.meter}>
        <span className={styles.meterLabel} aria-live="polite">
          {charged ? <span className={styles.meterUp} aria-hidden="true"><Icon name="chevronDown" size={16} /></span> : <span className={styles.meterRing} aria-hidden="true" />}
          <span>{text}</span>
          {charged ? null : <span className={cx(styles.meterValue, 'num')}>{Math.round(progress * 100)}%</span>}
        </span>
      </div>
      </div>
      <button
        type="button" className={styles.fireButton} aria-label={labels.send} aria-disabled={!!disabledReason || undefined}
        onPointerDown={down} onPointerMove={move} onPointerUp={reset} onPointerCancel={reset}
        onContextMenu={(e) => e.preventDefault()} onClick={click}
      >
        <span className={styles.track}>{label}</span>
        <span className={styles.fill}>
          <span className={styles.fillInner}>
            {label}
          </span>
        </span>
        <Dither id="charge-edge" cols={11} rows={15} px={4} from="left" reach={1} mono="#C47295" className={styles.edge} />
      </button>
      <span className={styles.padHint} role="note">{disabledReason ?? labels.hint}</span>
      {disabledReason ? null : (
        <button type="button" className={styles.fallback} data-send-fallback onClick={() => setAsking(true)}>{labels.fallback}</button>
      )}
    </div>
  );
}
