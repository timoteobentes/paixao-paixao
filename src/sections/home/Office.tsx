import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { useLanguage } from '@/i18n/languageContext';
import { SECTIONS } from '@/lib/routes';

/** "O escritório": quem somos e como atuamos. */
export function Office() {
  const { t } = useLanguage();

  return (
    <section id={SECTIONS.office} aria-labelledby="office-title" className="section-y border-t border-line bg-white">
      <div className="site-wrap grid-12 gap-y-10">
        <SectionIntro id="office-title" title={t.office.title} subtitle={t.office.subtitle} />
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="m-0 font-serif text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] leading-[1.2] text-balance">{t.office.lead}</p>
          </Reveal>
          <Reveal delay={120} className="mt-10 text-body md:columns-2 md:gap-10">
            {t.office.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-0 mb-4 break-inside-avoid">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
