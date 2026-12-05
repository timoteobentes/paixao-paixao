import { FaqList } from '@/components/ui/FaqList';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { OFFICE } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';
import { SECTIONS } from '@/lib/routes';

/** "Dúvidas frequentes". */
export function Faq() {
  const { t } = useLanguage();
  const questions = t.faq.home.map((key) => t.faq.items[key]);

  return (
    <section id={SECTIONS.faq} aria-labelledby="faq-title" className="section-y bg-white">
      <div className="site-wrap grid-12 gap-y-10">
        <SectionIntro id="faq-title" title={t.faq.title} subtitle={t.faq.subtitle}>
          <p className="mt-7 mb-0 max-w-[18em] text-[15px] text-muted">
            {t.faq.notFound}{' '}
            <a href={`mailto:${OFFICE.email}`} className="link-line">
              {OFFICE.email}
            </a>
            .
          </p>
        </SectionIntro>

        <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6">
          <FaqList items={questions} />
        </Reveal>
      </div>
    </section>
  );
}
