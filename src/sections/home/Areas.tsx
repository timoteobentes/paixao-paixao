import { useState } from 'react';
import { Link } from 'react-router';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { useTabKeys } from '@/hooks/useTabKeys';
import { useLanguage } from '@/i18n/languageContext';
import { ROUTES, SECTIONS } from '@/lib/routes';

/** "Áreas de atuação": lista de abas à esquerda e o detalhe da área à direita. */
export function Areas() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const area = t.areas.items[current];
  const onKeyDown = useTabKeys(t.areas.items.length, current, setCurrent, true);

  return (
    <section id={SECTIONS.areas} aria-labelledby="areas-title" className="section-y bg-mist">
      <div className="site-wrap grid-12 gap-y-12">
        <SectionIntro id="areas-title" title={t.areas.title} subtitle={t.areas.subtitle}>
          <div
            role="tablist"
            aria-label={t.areas.title}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="mt-9 flex flex-col items-stretch border-t border-line-strong"
          >
            {t.areas.items.map((item, index) => {
              const selected = index === current;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  id={`area-tab-${item.slug}`}
                  aria-selected={selected}
                  aria-controls="area-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCurrent(index)}
                  className={`cursor-pointer border-b border-line-strong py-3.5 text-left font-serif text-[clamp(1.15rem,1.02rem+0.5vw,1.4rem)] leading-[1.3] transition-[color,padding,box-shadow] duration-300 ${
                    selected ? 'pl-4 text-ink shadow-[inset_3px_0_0_var(--color-sky)]' : 'text-tab hover:text-ink'
                  }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>
        </SectionIntro>

        <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          {/* A chave recria o painel a cada troca, para ele entrar com fade */}
          <div key={area.slug} id="area-panel" role="tabpanel" aria-labelledby={`area-tab-${area.slug}`} className="animate-fade">
            <h3 className="m-0 font-display text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)] leading-[1.1] font-normal">{area.name}</h3>
            <p className="mt-[22px] mb-0 max-w-[34em] font-serif text-[clamp(1.1rem,1.02rem+0.35vw,1.28rem)] leading-[1.6] text-body">
              {area.intro}
            </p>
            <p className="mt-9 mb-2 text-[15px] font-semibold text-link">{t.areas.whatWeDo}</p>
            <ul className="m-0 list-none border-t border-line-strong p-0">
              {area.services.map((service) => (
                <li key={service} className="border-b border-line-strong py-3.5">
                  {service}
                </li>
              ))}
            </ul>
            <Link to={ROUTES.solution(area.slug)} className="link-line mt-8 inline-flex min-h-11 items-center text-[15px]">
              {area.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
