import { useEffect, useState } from 'react';

/**
 * Descobre qual seção está no meio da tela, para destacar o link certo
 * no menu. Recebe os ids das seções; devolve o id ativo (ou null).
 */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!enabled) return;

    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    // A "linha de leitura" é uma faixa fina no meio da tela.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          // Entrou na faixa: fica ativa. Saiu e era a ativa: nenhum link fica destacado.
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [key, enabled]);

  return enabled ? active : null;
}
