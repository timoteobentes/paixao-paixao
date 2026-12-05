import { Link, useParams } from 'react-router';
import { ContactList } from '@/components/ui/ContactList';
import { FaqList } from '@/components/ui/FaqList';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLink } from '@/components/ui/SectionLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';
import { ROUTES, SECTIONS } from '@/lib/routes';
import NotFoundPage from './NotFoundPage';

const subheading = 'm-0 font-display text-[clamp(1.55rem,1.3rem+1vw,2.1rem)] leading-[1.15] font-normal';

/** Página de uma área de atuação (/solucoes/contratos-digitais etc.). */
export default function SolutionPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const area = t.areas.items.find((item) => item.slug === slug);
  usePageTitle(area?.name);

  if (!area) return <NotFoundPage />;

  const questions = area.faq.map((key) => t.faq.items[key]);
  const others = t.areas.items.filter((item) => item.slug !== area.slug);

  return (
    <div className="bg-mist">
      <PageHero
        title={area.name}
        breadcrumb={
          <>
            <SectionLink section={SECTIONS.areas} className="border-b border-muted/40 transition-colors hover:text-link">
              {t.solution.breadcrumb}
            </SectionLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{area.short}</span>
          </>
        }
      >
        <p className="mt-6 mb-0 max-w-[37em] text-[clamp(1.1rem,1.04rem+0.3vw,1.28rem)] leading-[1.55] text-muted">
          {area.description}
        </p>
      </PageHero>

      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="site-wrap grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <h2 className={subheading}>{t.areas.whatWeDo}</h2>
              <ul className="mt-7 mb-0 list-none border-b border-line p-0">
                {area.services.map((service) => (
                  <li key={service} className="border-t border-line py-[18px] text-lg leading-[1.45]">
                    {service}
                  </li>
                ))}
              </ul>
            </Reveal>

            {questions.length > 0 && (
              <Reveal className="mt-[clamp(56px,6vw,80px)]">
                <h2 className={`${subheading} mb-5`}>{t.solution.faqTitle}</h2>
                <FaqList items={questions} />
              </Reveal>
            )}
          </div>

          <aside aria-label={t.solution.asideTitle} className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="animate-fade border-t-2 border-ink pt-6 [animation-delay:200ms] lg:sticky lg:top-[120px]">
              <h2 className="m-0 font-display text-2xl leading-[1.2] font-normal">{t.solution.asideTitle}</h2>
              <p className="mt-3 mb-0 text-base text-muted">{t.solution.asideText}</p>
              <Link to={ROUTES.contactAbout(area.slug)} className="btn btn-primary mt-6 flex min-h-[50px] text-[15px]">
                {t.nav.schedule}
              </Link>
              <div className="mt-6">
                <ContactList compact />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="others-title" className="border-t border-line bg-white py-[clamp(64px,8vw,112px)]">
        <div className="site-wrap">
          <h2 id="others-title" className={subheading}>
            {t.solution.others}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {others.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 2) * 100}>
                <Link to={ROUTES.solution(item.slug)} className="group block border-t border-line py-7 text-ink">
                  <strong className="block font-serif text-[21px] leading-snug font-normal transition-colors group-hover:text-link">
                    {item.name}
                    <span aria-hidden="true" className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </strong>
                  <span className="mt-2 block text-muted">{item.summary}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
