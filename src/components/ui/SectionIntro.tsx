import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionIntroProps {
  id: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
  dark?: boolean;
}

/**
 * Coluna da esquerda das seções da página inicial: título e subtítulo que
 * ficam "grudados" na tela enquanto o conteúdo da direita rola.
 */
export function SectionIntro({ id, title, subtitle, children, dark = false }: SectionIntroProps) {
  return (
    <div className="col-span-12 lg:col-span-4">
      <Reveal className="lg:sticky lg:top-32">
        <h2 id={id} className={`text-section m-0 font-normal ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
        </h2>
        <p className={`mt-[18px] max-w-[16em] font-serif text-lg italic leading-normal ${dark ? 'text-dim' : 'text-muted'}`}>
          {subtitle}
        </p>
        {children}
      </Reveal>
    </div>
  );
}
