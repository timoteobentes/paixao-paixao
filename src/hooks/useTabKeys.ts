import type { KeyboardEvent } from 'react';

/**
 * Navegação de abas pelo teclado (padrão de acessibilidade WAI-ARIA):
 * setas trocam de aba, Home vai para a primeira e End para a última.
 */
export function useTabKeys(count: number, current: number, select: (index: number) => void, vertical = false) {
  const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
  const next = vertical ? 'ArrowDown' : 'ArrowRight';

  return (event: KeyboardEvent<HTMLElement>) => {
    const moves: Record<string, number> = {
      [prev]: (current - 1 + count) % count,
      [next]: (current + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const target = moves[event.key];
    if (target === undefined) return;

    event.preventDefault();
    select(target);
    // Leva o foco junto para a aba escolhida.
    const tabs = event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs[target]?.focus();
  };
}
