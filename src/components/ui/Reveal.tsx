import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em milissegundos, para itens entrarem um depois do outro. */
  delay?: number;
}

/** Envolve um bloco que deve "subir e aparecer" quando entra na tela. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div ref={ref} data-reveal className={className} style={style}>
      {children}
    </div>
  );
}
