import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Shuffle } from 'lucide-react';
import { containLetter, stepLetters, throwLetter } from '../lib/letter-physics';
import type { LetterBody } from '../lib/letter-physics';
const letters = 'NOTHINGORDINARY'.split('');
export function LetterPlayground() {
  const arena = useRef<HTMLDivElement>(null);
  const elements = useRef<(HTMLButtonElement | null)[]>([]);
  const bodies = useRef<LetterBody[]>([]);
  const controls = useRef({ gathered: false, paused: false, still: false });
  const drag = useRef<{ index: number; pointer: number; offsetX: number; offsetY: number; x: number; y: number; time: number; vx: number; vy: number } | null>(null);
  const [gathered, setGathered] = useState(false), [paused, setPaused] = useState(false), [still, setStill] = useState(false);
  const paint = () => bodies.current.forEach((b, i) => {
    const el = elements.current[i];
    if (el) el.style.transform = `translate3d(${b.x}px,${b.y}px,0) translate(-50%,-50%) rotate(${b.angle}rad)`;
  });
  useEffect(() => {
    const el = arena.current; if (!el) return;
    let raf = 0, last = 0, accumulator = 0, visible = false;
    const resize = () => {
      const width = el.clientWidth, height = el.clientHeight, size = Math.min(width / 8.2, height / 4, 150);
      el.style.setProperty('--letter-size', `${size}px`);
      const old = bodies.current;
      bodies.current = letters.map((_, i) => {
        const row = i < 7 ? 0 : 1, col = row ? i - 7 : i, count = row ? 8 : 7;
        const homeX = width / 2 + (col - (count - 1) / 2) * size * .94, homeY = height * .3 + row * size * 1.15, previous = old[i];
        const b: LetterBody = { x: previous?.x ?? homeX, y: previous?.y ?? homeY, vx: previous?.vx ?? (i % 3 - 1) * 45, vy: previous?.vy ?? -i * 5,
          angle: previous?.angle ?? 0, spin: previous?.spin ?? (i % 3 - 1) * .3, radius: size * .46, homeX, homeY };
        containLetter(b, { width, height }); return b;
      });
      paint(); el.dataset['physicsReady'] = 'true';
    };
    const frame = (time: number) => {
      raf = 0;
      if (!visible || document.hidden || controls.current.still || (controls.current.paused && !controls.current.gathered)) { last = 0; return; }
      accumulator += last ? Math.min((time - last) / 1000, .05) : 1 / 60; last = time;
      while (accumulator >= 1 / 120) {
        stepLetters(bodies.current, { width: el.clientWidth, height: el.clientHeight }, 1 / 120, drag.current?.index ?? -1, controls.current.gathered);
        accumulator -= 1 / 120;
      }
      paint(); raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) { last = 0; accumulator = 0; raf = requestAnimationFrame(frame); } };
    const motion = () => {
      const reduced = document.documentElement.classList.contains('still-mode') || matchMedia('(prefers-reduced-motion: reduce)').matches;
      controls.current.still = reduced; setStill(reduced); drag.current = null; wake();
    };
    const observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? false; wake(); }); observer.observe(el);
    const ro = new ResizeObserver(resize); ro.observe(el);
    const media = matchMedia('(prefers-reduced-motion: reduce)'); resize(); motion();
    media.addEventListener('change', motion); window.addEventListener('motionchange', motion); el.addEventListener('physicswake', wake); document.addEventListener('visibilitychange', wake);
    return () => {
      cancelAnimationFrame(raf); observer.disconnect(); ro.disconnect(); drag.current = null;
      media.removeEventListener('change', motion); window.removeEventListener('motionchange', motion); el.removeEventListener('physicswake', wake); document.removeEventListener('visibilitychange', wake);
    };
  }, []);
  const wake = () => arena.current?.dispatchEvent(new Event('physicswake'));
  const release = (e: React.PointerEvent<HTMLButtonElement>, cancelled = false) => {
    const d = drag.current; if (!d || d.pointer !== e.pointerId) return;
    const b = bodies.current[d.index];
    if (b) { const stale = e.timeStamp - d.time > 100; throwLetter(b, cancelled || stale ? 0 : d.vx, cancelled || stale ? 0 : d.vy, d.offsetX / Math.max(b.radius, 1)); }
    drag.current = null; e.currentTarget.style.zIndex = '';
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); wake();
  };
  const scatter = () => {
    controls.current.gathered = false; setGathered(false); controls.current.paused = false; setPaused(false); drag.current = null;
    bodies.current.forEach(b => throwLetter(b, (Math.random() - .5) * 1000, -450 - Math.random() * 600, Math.random() - .5)); wake();
  };
  const gather = () => {
    const next = !controls.current.gathered; controls.current.gathered = next; setGathered(next); drag.current = null;
    controls.current.paused = false; setPaused(false); if (!next) scatter(); wake();
  };
  return <div className={`letter-playground${gathered ? ' is-gathered' : ''}${still ? ' is-still' : ''}`}>
    <p className="gravity-instructions" id="letter-instructions">{still ? 'A LITTLE ORDER. A LITTLE POSSIBILITY.' : 'DRAG. THROW. LET IT COLLIDE.'}<span>{still ? 'The same idea, without the motion.' : 'Grab any letter. Tab + arrow keys work too; Enter gives it a toss.'}</span></p>
    <div className="letter-arena" ref={arena} data-testid="letter-arena" data-lenis-prevent-touch data-paused={paused}>
      <h2 className="gravity-static">{gathered ? 'Let’s make something.' : 'NOTHING ORDINARY'}</h2>
      <div className="physics-letters" aria-label="Throwable letters" hidden={still} inert={gathered}>
        {letters.map((letter, i) => <button type="button" className="physics-letter" key={i} ref={el => { elements.current[i] = el; }} aria-label={`Letter ${letter}, ${i + 1} of ${letters.length}`} aria-describedby="letter-instructions"
          onPointerDown={e => {
            if (still || gathered || drag.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
            const b = bodies.current[i], box = arena.current?.getBoundingClientRect(); if (!b || !box) return;
            e.preventDefault(); e.currentTarget.style.zIndex = '3'; e.currentTarget.focus({ preventScroll: true }); e.currentTarget.setPointerCapture(e.pointerId);
            const x = e.clientX - box.left, y = e.clientY - box.top;
            drag.current = { index: i, pointer: e.pointerId, offsetX: x - b.x, offsetY: y - b.y, x, y, time: e.timeStamp, vx: 0, vy: 0 }; b.vx = 0; b.vy = 0; b.spin = 0;
          }} onPointerMove={e => {
            const d = drag.current, b = bodies.current[i], box = arena.current?.getBoundingClientRect();
            if (!d || d.index !== i || d.pointer !== e.pointerId || !b || !box) return;
            const x = e.clientX - box.left, y = e.clientY - box.top, dt = Math.max((e.timeStamp - d.time) / 1000, .008);
            d.vx = .3 * d.vx + .7 * (x - d.x) / dt; d.vy = .3 * d.vy + .7 * (y - d.y) / dt;
            d.x = x; d.y = y; d.time = e.timeStamp; b.x = x - d.offsetX; b.y = y - d.offsetY; b.angle += d.vx * .000012;
            containLetter(b, { width: box.width, height: box.height }); paint();
          }} onPointerUp={e => release(e)} onPointerCancel={e => release(e, true)} onLostPointerCapture={e => release(e, true)}
          onKeyDown={e => {
            const b = bodies.current[i], el = arena.current; if (!b || !el || still || gathered) return;
            if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(e.key)) return; e.preventDefault();
            if (e.key === 'Enter' || e.key === ' ') throwLetter(b, (i % 2 ? -1 : 1) * 400, -700, .5);
            else { const x = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0, y = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
              b.x += x * 24; b.y += y * 24; b.vx += x * 180; b.vy = y * 240; }
            containLetter(b, { width: el.clientWidth, height: el.clientHeight }); paint(); wake();
          }}>{letter}</button>)}
      </div>
    </div>
    <div className="gravity-controls">
      {!still && !gathered && <><button type="button" className="playground-control" onClick={scatter}><Shuffle size={16}/> Shake things up</button><button type="button" className="playground-control" onClick={() => { const next = !controls.current.paused; controls.current.paused = next; setPaused(next); drag.current = null; wake(); }}>{paused ? <Play size={16}/> : <Pause size={16}/>} {paused ? 'Resume physics' : 'Pause physics'}</button></>}
      <button type="button" className="round-link" onClick={gather}>{gathered ? 'Break it again' : 'Put it all together'} <ArrowUpRight size={20}/></button>
    </div>
    <p className="playground-status" role="status">{gathered ? 'A little order. Let’s make something.' : paused ? 'Physics paused. You can still arrange the letters by hand.' : 'No right arrangement. Just play.'}</p>
  </div>;
}
