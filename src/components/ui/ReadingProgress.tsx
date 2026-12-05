import { useEffect, useRef, type RefObject } from 'react';

/**
 * Barra fina no topo da tela que enche conforme a pessoa lê o artigo.
 * Atualiza o estilo direto no elemento (sem re-renderizar o React).
 */
export function ReadingProgress({ target, label }: { target: RefObject<HTMLElement | null>; label: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const article = target.current;
      const bar = barRef.current;
      if (!article || !bar) return;

      const { top, height } = article.getBoundingClientRect();
      const readable = height - window.innerHeight * 0.6;
      const progress = Math.min(1, Math.max(0, -top / Math.max(readable, 1)));
      bar.style.transform = `scaleX(${progress})`;
      bar.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    };

    // requestAnimationFrame: no máximo uma atualização por quadro.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [target]);

  return (
    <div
      ref={barRef}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-brand via-link to-sky"
    />
  );
}
