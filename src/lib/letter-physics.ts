export type LetterBody = {
  x: number; y: number; vx: number; vy: number;
  angle: number; spin: number; radius: number; homeX: number; homeY: number;
};
export type LetterBounds = { width: number; height: number };
const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(high, v));
export function containLetter(b: LetterBody, bounds: LetterBounds) {
  const r = b.radius;
  if (b.x < r || b.x > bounds.width - r) {
    b.x = clamp(b.x, r, bounds.width - r);
    if (Math.abs(b.vx) > 25) b.spin = clamp(b.spin + b.vy * .0005, -4, 4);
    b.vx *= -.45;
  }
  if (b.y < r || b.y > bounds.height - r) {
    const floor = b.y > bounds.height - r;
    b.y = clamp(b.y, r, bounds.height - r);
    b.vy = Math.abs(b.vy) < 35 ? 0 : b.vy * -.35;
    if (floor) { b.vx *= .88; b.spin *= .8; }
  }
}
// Fixed-size steps make gravity and collision impulses independent of frame rate.
export function stepLetters(bodies: LetterBody[], bounds: LetterBounds, dt: number, held = -1, gather = false) {
  for (const [i, b] of bodies.entries()) {
    if (i === held) continue;
    if (gather) {
      b.vx += ((b.homeX - b.x) * 65 - b.vx * 16) * dt;
      b.vy += ((b.homeY - b.y) * 65 - b.vy * 16) * dt;
      b.spin += (-b.angle * 65 - b.spin * 16) * dt;
    } else {
      b.vy += 420 * dt; b.vx *= Math.exp(-.6 * dt);
      b.spin = clamp(b.spin * Math.exp(-3.5 * dt), -4, 4);
      if (Math.abs(b.spin) < .04) b.spin = 0;
    }
    b.x += b.vx * dt; b.y += b.vy * dt; b.angle += b.spin * dt; containLetter(b, bounds);
  }
  if (gather) return;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], b = bodies[j]; if (!a || !b) continue;
      const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy);
      const overlap = a.radius + b.radius - distance; if (overlap <= 0) continue;
      const nx = distance > .001 ? dx / distance : 1, ny = distance > .001 ? dy / distance : 0;
      const wa = i === held ? 0 : 1, wb = j === held ? 0 : 1, total = wa + wb; if (!total) continue;
      a.x -= nx * overlap * wa / total; a.y -= ny * overlap * wa / total;
      b.x += nx * overlap * wb / total; b.y += ny * overlap * wb / total;
      const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (speed < 0) {
        const impulse = -speed * 1.52 / total;
        a.vx -= nx * impulse * wa; a.vy -= ny * impulse * wa;
        b.vx += nx * impulse * wb; b.vy += ny * impulse * wb;
        const tangent = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;
        // Resting contacts must not continuously create angular energy.
        if (speed < -25) {
          a.spin = clamp(a.spin + tangent * .0005 * wa, -4, 4);
          b.spin = clamp(b.spin - tangent * .0005 * wb, -4, 4);
        }
      }
    }
    bodies.forEach(b => containLetter(b, bounds));
  }
}
export function throwLetter(b: LetterBody, vx: number, vy: number, leverage: number) {
  b.vx = clamp(vx, -1800, 1800); b.vy = clamp(vy, -1800, 1800);
  b.spin = clamp(b.vx * .0015 - b.vy * leverage * .004, -4, 4);
}
