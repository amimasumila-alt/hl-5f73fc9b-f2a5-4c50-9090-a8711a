import { useEffect } from 'react';

export function CursorFX() {
  useEffect(() => {
    // Only on desktop, not reduced motion
    if (window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = document.createElement('div');
    dot.id = 'cursor-dot';
    const halo = document.createElement('div');
    halo.id = 'cursor-halo';
    document.body.appendChild(dot);
    document.body.appendChild(halo);

    let mx = -100, my = -100;
    let hx = -100, hy = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    };

    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position:fixed; left:${e.clientX}px; top:${e.clientY}px;
        width:1px; height:1px;
        border-radius:50%; border:1px solid rgba(197,162,62,0.5);
        transform:translate(-50%,-50%) scale(0);
        animation: ripple-out 0.6s ease forwards;
        pointer-events:none; z-index:99997;
      `;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    };

    const style = document.createElement('style');
    style.textContent = `@keyframes ripple-out {
      to { transform:translate(-50%,-50%) scale(40); opacity:0; }
    }`;
    document.head.appendChild(style);

    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      hx = lerp(hx, mx, 0.12);
      hy = lerp(hy, my, 0.12);
      halo.style.left = `${hx}px`;
      halo.style.top = `${hy}px`;
      raf = requestAnimationFrame(animate);
    };

    const onMouseEnterLink = () => {
      halo.style.transform = 'translate(-50%,-50%) scale(1.8)';
      halo.style.borderColor = 'rgba(197,162,62,0.7)';
      dot.style.transform = 'translate(-50%,-50%) scale(0.5)';
    };
    const onMouseLeaveLink = () => {
      halo.style.transform = 'translate(-50%,-50%) scale(1)';
      halo.style.borderColor = 'rgba(197,162,62,0.4)';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('click', onClick);
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onMouseEnterLink);
      el.addEventListener('mouseleave', onMouseLeaveLink);
    });

    animate();

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      dot.remove();
      halo.remove();
      style.remove();
    };
  }, []);

  return null;
}
