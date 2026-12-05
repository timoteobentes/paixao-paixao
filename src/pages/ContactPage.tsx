import { useSearchParams } from 'react-router';
import { ContactList } from '@/components/ui/ContactList';
import { PageHero } from '@/components/ui/PageHero';
import { OFFICE } from '@/content/office';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';
import { ContactForm } from '@/sections/contact/ContactForm';

/** Página de contato: formulário à esquerda, informações à direita. */
export default function ContactPage() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  usePageTitle(t.nav.contact);

  // ?assunto=contratos-digitais já deixa o assunto escolhido.
  const initialSubject = t.areas.items.find((area) => area.slug === params.get('assunto'))?.slug;

  return (
    <div className="bg-mist">
      <PageHero title={t.nav.contact}>
        <p className="mt-6 mb-0 max-w-[37em] text-[clamp(1.1rem,1.04rem+0.3vw,1.28rem)] leading-[1.55] text-muted">
          {t.contact.text}
        </p>
      </PageHero>

      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="site-wrap grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <ContactForm key={initialSubject} initialSubject={initialSubject} />
          </div>

          <aside aria-label={t.contact.info.label} className="col-span-12 animate-fade [animation-delay:150ms] lg:col-span-4 lg:col-start-9">
            <ContactList>
              <div className="border-t border-line py-[18px]">
                <dt className="text-sm text-muted">{t.contact.info.address}</dt>
                <dd className="mt-1 mb-0 ml-0">
                  {t.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="border-t border-line py-[18px]">
                <dt className="text-sm text-muted">{t.contact.info.hours}</dt>
                <dd className="mt-1 mb-0 ml-0">{t.contact.hoursText}</dd>
              </div>
            </ContactList>

            <div className="mt-9">
              <a href={OFFICE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-line inline-flex min-h-11 items-center text-[15px]">
                {t.contact.maps}
              </a>
              <p className="mt-2.5 mb-0 max-w-[22em] text-sm leading-normal text-muted">{t.contact.mapsNote}</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
