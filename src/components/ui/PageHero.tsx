import type { ReactNode } from 'react';

interface PageHeroProps {
  title: string;
  /** Trilha "Publicações / Artigos" acima do título. */
  breadcrumb?: ReactNode;
  children?: ReactNode;
  wide?: boolean;
}

/** Topo branco das páginas internas: trilha, título e texto de apoio. */
export function PageHero({ title, breadcrumb, children, wide = false }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-white">
      <div className="site-wrap grid-12 pt-[clamp(56px,7vw,104px)] pb-[clamp(48px,5.5vw,80px)]">
        <div className="col-span-12 animate-fade lg:col-span-9">
          {breadcrumb && (
            <nav aria-label="Você está em" className="mb-7 flex flex-wrap gap-2.5 text-[15px] text-muted">
              {breadcrumb}
            </nav>
          )}
          <h1 className={`text-page m-0 font-normal text-balance ${wide ? 'max-w-[17em]' : ''}`}>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}
