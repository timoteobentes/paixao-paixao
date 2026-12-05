import { useState } from 'react';
import { Link } from 'react-router';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { useTabKeys } from '@/hooks/useTabKeys';
import { useLanguage } from '@/i18n/languageContext';
import { ROUTES } from '@/lib/routes';

/** "Quando procurar o escritório": situações comuns e o passo a passo de cada uma. */
export function Situations() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const situation = t.situations.items[current];
  const relatedArea = t.areas.items.find((area) => area.slug === situation.area);
  const onKeyDown = useTabKeys(t.situations.items.length, current, setCurrent);

  return (
    <section aria-labelledby="situations-title" className="section-y bg-ink text-white">
      <div className="site-wrap grid-12 gap-y-12">
        <SectionIntro id="situations-title" title={t.situations.title} subtitle={t.situations.subtitle} dark />

        <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div
            role="tablist"
            aria-label={t.situations.title}
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-x-[26px] border-b border-white/15"
          >
            {t.situations.items.map((item, index) => {
              const selected = index === current;
              return (
                <button
                  key={item.tab}
                  type="button"
                  role="tab"
                  id={`situation-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="situation-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCurrent(index)}
                  className={`-mb-px cursor-pointer border-b-2 pt-3 pb-3.5 text-[15px] transition-colors duration-200 ${
                    selected ? 'border-glow text-white' : 'border-transparent text-dim hover:text-white'
                  }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            key={current}
            id="situation-panel"
            role="tabpanel"
            aria-labelledby={`situation-tab-${current}`}
            className="animate-fade pt-[clamp(36px,4vw,56px)]"
          >
            <h3 className="m-0 max-w-[18em] font-display text-[clamp(1.9rem,1.35rem+1.7vw,2.8rem)] leading-[1.12] font-normal text-balance">
              {situation.title}
            </h3>
            {situation.note && <p className="mt-4 mb-0 font-serif text-lg italic text-[#8fd3f7]">{situation.note}</p>}

            <p className="mt-10 mb-[18px] text-[15px] font-semibold text-[#8fd3f7]">{t.situations.howWeAct}</p>
            <ol className="m-0 list-none p-0">
              {situation.steps.map((step, index) => (
                <li
                  key={step}
                  className="relative grid animate-fade grid-cols-[40px_minmax(0,1fr)] gap-x-5 pb-[26px]"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  {/* Linha vertical ligando um passo ao próximo */}
                  {index < situation.steps.length - 1 && (
                    <span aria-hidden="true" className="absolute top-10 bottom-0 left-5 w-px bg-glow/35" />
                  )}
                  <span className="flex size-10 items-center justify-center rounded-full border border-glow font-serif text-[17px] text-glow">
                    {index + 1}
                  </span>
                  <span className="pt-[7px] text-[#e6e8f2]">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link to={ROUTES.contact} className="btn btn-light min-h-[50px] px-6 text-[15px]">
                {t.situations.cta}
              </Link>
              {relatedArea && (
                <Link
                  to={ROUTES.solution(relatedArea.slug)}
                  className="text-[15px] text-glow underline decoration-glow/40 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white"
                >
                  {t.situations.related}: {relatedArea.short}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
