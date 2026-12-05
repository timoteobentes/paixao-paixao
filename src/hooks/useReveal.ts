import { useEffect, useRef } from 'react';

/**
 * Um único "observador" para a página toda: quando um elemento entra na tela,
 * ganha a classe .is-visible (o CSS faz a animação) e deixa de ser observado.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  return observer;
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const io = getObserver();
    io.observe(element);
    return () => io.unobserve(element);
  }, []);

  return ref;
}
