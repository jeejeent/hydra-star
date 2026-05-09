import { palette } from './palette';

export function launchStar(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  paletteIdx: number
) {
  const p = palette[paletteIdx % palette.length];
  const star = document.createElement('div');
  const sz = 14;
  star.className = 'fly-star';
  star.style.cssText = `
    width:${sz}px; height:${sz}px;
    left:${fromX - sz / 2}px; top:${fromY - sz / 2}px;
    background:${p.g};
    box-shadow:${p.s};
  `;
  document.body.appendChild(star);

  const dur = 620;
  const t0 = performance.now();

  function tick(now: number) {
    const pct = Math.min((now - t0) / dur, 1);
    const ease = pct < 0.5 ? 2 * pct * pct : 1 - Math.pow(-2 * pct + 2, 2) / 2;
    const cx = fromX + (toX - fromX) * ease;
    const cy = fromY + (toY - fromY) * ease - Math.sin(pct * Math.PI) * 70;
    const sc = 1 + Math.sin(pct * Math.PI) * 0.6;
    const op = pct > 0.75 ? 1 - (pct - 0.75) / 0.25 : 1;
    star.style.left = cx - sz / 2 + 'px';
    star.style.top = cy - sz / 2 + 'px';
    star.style.transform = `scale(${sc})`;
    star.style.opacity = String(op);
    if (pct < 1) requestAnimationFrame(tick);
    else star.remove();
  }
  requestAnimationFrame(tick);
}

export function burst(cx: number, cy: number) {
  const colors = ['#C4A8FF', '#E040FB', '#4488FF', '#22D3EE', '#F472B6', '#FCD34D'];
  for (let i = 0; i < 14; i++) {
    const dot = document.createElement('div');
    dot.className = 'burst-dot';
    const c = colors[i % colors.length];
    dot.style.cssText = `left:${cx}px; top:${cy}px; background:${c}; box-shadow:0 0 5px ${c};`;
    document.body.appendChild(dot);
    const angle = (i / 14) * Math.PI * 2;
    const dist = 55 + Math.random() * 55;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    dot
      .animate(
        [
          { transform: 'translate(-50%,-50%) scale(1)', opacity: '1' },
          {
            transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`,
            opacity: '0',
          },
        ],
        { duration: 550 + Math.random() * 250, easing: 'cubic-bezier(0,0.9,0.57,1)', fill: 'forwards' }
      )
      .addEventListener('finish', () => dot.remove());
  }
}
