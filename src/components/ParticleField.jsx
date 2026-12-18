import { useEffect, useRef } from 'react';

export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastFrame = 0;
    const count = window.innerWidth < 700 ? 26 : 56;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.5 + 0.4,
      speed: Math.random() * 0.00024 + 0.00008,
      drift: (Math.random() - 0.5) * 0.00028,
      alpha: Math.random() * 0.4 + 0.16,
      phase: Math.random() * Math.PI * 2,
    }));

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(0);
    }

    function draw(time) {
      if (!reducedMotion && time - lastFrame < 32) {
        animationFrame = window.requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.y -= particle.speed * 16;
          particle.x += particle.drift * 16 + Math.sin(time * 0.00035 + particle.phase) * 0.00006;
        }
        if (particle.y < -0.02) { particle.y = 1.02; particle.x = Math.random(); }
        context.beginPath();
        context.arc(particle.x * width, particle.y * height, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(190,255,91,${particle.alpha})`;
        context.shadowBlur = 7;
        context.shadowColor = '#a9ff38';
        context.fill();
      });
      context.shadowBlur = 0;
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas className="particle-field" ref={canvasRef} aria-hidden="true" />;
}
