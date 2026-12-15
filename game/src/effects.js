// Transient celebration effects drawn over both panels: expanding rings and
// sparkle particles on a find, a red cross on a miss, and the pulsing hint
// region. Effects live in picture space and are mirrored onto each panel.

const SPARKLE_COLOURS = ['#f2b134', '#e4572e', '#177e89', '#f6c9d4', '#ffd34d'];

export class EffectLayer {
  constructor() {
    this.rings = [];
    this.particles = [];
    this.crosses = [];
    this.hintPulse = null;
  }

  celebrateFind(x, y, radius) {
    this.rings.push({ x, y, radius, age: 0 });
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 55 + Math.random() * 95;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 34,
        age: 0,
        life: 0.65 + Math.random() * 0.4,
        size: 2.4 + Math.random() * 3.2,
        colour: SPARKLE_COLOURS[i % SPARKLE_COLOURS.length],
      });
    }
  }

  markWrongClick(x, y) {
    this.crosses.push({ x, y, age: 0 });
  }

  showHintRegion(x, y, radius) {
    this.hintPulse = { x, y, radius: radius + 34, age: 0 };
  }

  clear() {
    this.rings = [];
    this.particles = [];
    this.crosses = [];
    this.hintPulse = null;
  }

  update(deltaSeconds) {
    for (const ring of this.rings) ring.age += deltaSeconds;
    this.rings = this.rings.filter((ring) => ring.age < 0.75);
    for (const particle of this.particles) {
      particle.age += deltaSeconds;
      particle.x += particle.vx * deltaSeconds;
      particle.y += particle.vy * deltaSeconds;
      particle.vy += 190 * deltaSeconds;
      particle.vx *= 0.96;
    }
    this.particles = this.particles.filter((particle) => particle.age < particle.life);
    for (const cross of this.crosses) cross.age += deltaSeconds;
    this.crosses = this.crosses.filter((cross) => cross.age < 0.7);
    if (this.hintPulse) {
      this.hintPulse.age += deltaSeconds;
      if (this.hintPulse.age > 2.6) this.hintPulse = null;
    }
  }

  draw(ctx, nowMs) {
    if (this.hintPulse) {
      const pulse = 0.72 + Math.sin(nowMs / 130) * 0.28;
      const { x, y, radius } = this.hintPulse;
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -nowMs / 28;
      ctx.strokeStyle = '#e4572e';
      ctx.beginPath();
      ctx.arc(x, y, radius * pulse + 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    for (const ring of this.rings) {
      const t = ring.age / 0.75;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 5 - t * 3;
      ctx.strokeStyle = '#f2b134';
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius * (0.7 + t * 0.85), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    for (const particle of this.particles) {
      ctx.save();
      ctx.globalAlpha = 1 - particle.age / particle.life;
      ctx.fillStyle = particle.colour;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const cross of this.crosses) {
      const t = cross.age / 0.7;
      const arm = 13 + Math.sin(Math.min(t * 3, 1) * Math.PI) * 4;
      ctx.save();
      ctx.globalAlpha = 1 - t * t;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#d64545';
      ctx.beginPath();
      ctx.moveTo(cross.x - arm, cross.y - arm);
      ctx.lineTo(cross.x + arm, cross.y + arm);
      ctx.moveTo(cross.x + arm, cross.y - arm);
      ctx.lineTo(cross.x - arm, cross.y + arm);
      ctx.stroke();
      ctx.restore();
    }
  }
}

// The permanent marker stamped on a found difference, on both panels:
// a bold gold ring with a white halo and a small check badge.
export function drawFoundMarker(ctx, x, y, radius, popScale = 1) {
  const r = Math.max(radius * 0.92, 17) * popScale;
  ctx.save();
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(255,250,240,0.92)';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = '#e4572e';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  const badgeX = x + r * 0.74;
  const badgeY = y - r * 0.74;
  ctx.beginPath(); ctx.arc(badgeX, badgeY, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#35a852'; ctx.fill();
  ctx.lineWidth = 2.4; ctx.strokeStyle = '#22304a'; ctx.stroke();
  ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(badgeX - 4.5, badgeY);
  ctx.lineTo(badgeX - 1, badgeY + 3.8);
  ctx.lineTo(badgeX + 5, badgeY - 4);
  ctx.stroke();
  ctx.restore();
}
