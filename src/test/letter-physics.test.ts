import { describe, expect, it } from 'vitest';
import { containLetter, stepLetters, throwLetter } from '../lib/letter-physics';
import type { LetterBody } from '../lib/letter-physics';
const bounds = { width: 600, height: 500 };
const body = (values: Partial<LetterBody> = {}): LetterBody => ({ x: 150, y: 150, vx: 0, vy: 0, angle: 0, spin: 0, radius: 20, homeX: 150, homeY: 150, ...values });
describe('Free letter physics', () => {
  it('falls gently rather than accelerating aggressively', () => {
    const b = body();
    for (let i=0;i<60;i++) stepLetters([b], bounds, 1/120);
    expect(b.y - 150).toBeGreaterThan(40);
    expect(b.y - 150).toBeLessThan(65);
  });
  it('lets a hard throw stop spinning instead of rotating indefinitely', () => {
    const b = body(); throwLetter(b, 1800, -1800, 1);
    expect(Math.abs(b.spin)).toBeLessThanOrEqual(4);
    for (let i=0;i<960;i++) stepLetters([b], bounds, 1/120);
    expect(b.spin).toBe(0);
    const angle = b.angle;
    for (let i=0;i<240;i++) stepLetters([b], bounds, 1/120);
    expect(b.angle).toBe(angle);
  });
  it('does not generate perpetual spin in a resting pile of letters', () => {
    const pile = Array.from({length:15}, (_,i) => body({x:70+(i%7)*65,y:80+Math.floor(i/7)*60,radius:30,spin:4}));
    for (let i=0;i<1440;i++) stepLetters(pile, bounds, 1/120);
    expect(pile.every(b=>b.spin===0)).toBe(true);
  });
  it('keeps a released letter travelling and rotating, rather than snapping to a second location', () => {
    const b = body(); throwLetter(b, 500, -250, .5); stepLetters([b], bounds, 1/120);
    expect(b.x).toBeGreaterThan(150); expect(b.y).toBeLessThan(150); expect(b.angle).not.toBe(0);
    const x = b.x; stepLetters([b], bounds, 1/120); expect(b.x).toBeGreaterThan(x);
  });
  it('separates colliding letters and transfers momentum', () => {
    const a = body({ x: 150, vx: 400 }), b = body({ x: 180 }); stepLetters([a, b], bounds, 1/120);
    expect(Math.hypot(b.x-a.x, b.y-a.y)).toBeGreaterThanOrEqual(39.99); expect(b.vx).toBeGreaterThan(0); expect(a.vx).toBeLessThan(400);
  });
  it('bounces off the edges and keeps every letter reachable inside the arena', () => {
    const b = body({ x: 590, y: 490, vx: 500, vy: 500 }); containLetter(b, bounds);
    expect(b.x).toBe(580); expect(b.y).toBe(480); expect(b.vx).toBeLessThan(0); expect(b.vy).toBeLessThan(0);
    for (let i=0;i<1200;i++) stepLetters([b], bounds, 1/120);
    expect(b.x).toBeGreaterThanOrEqual(20); expect(b.x).toBeLessThanOrEqual(580); expect(b.y).toBeLessThanOrEqual(480);
  });
  it('does not pull a held letter away from the pointer', () => {
    const b = body(); stepLetters([b], bounds, 1/120, 0); expect(b.x).toBe(150); expect(b.y).toBe(150);
  });
  it('gathers freely scattered letters back to a stable readable arrangement', () => {
    const b = body({ x: 450, y: 420, angle: 2, vx: 900 });
    for (let i=0;i<480;i++) stepLetters([b], bounds, 1/120, -1, true);
    expect(b.x).toBeCloseTo(b.homeX, 1); expect(b.y).toBeCloseTo(b.homeY, 1); expect(b.angle).toBeCloseTo(0, 2);
  });
});
