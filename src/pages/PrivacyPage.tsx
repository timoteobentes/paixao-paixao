import { PageHero } from '@/components/ui/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';

/** Política de privacidade. O texto fica em content/pt.ts e content/en.ts. */
export default function PrivacyPage() {
  const { t } = useLanguage();
  usePageTitle(t.privacy.title);

  return (
    <>
      <PageHero title={t.privacy.title}>
        <p className="mt-6 mb-0 text-muted">{t.privacy.updated}</p>
      </PageHero>

      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="site-wrap">
          <div className="max-w-[42rem]">
            {t.privacy.sections.map((section) => (
              <div key={section.title} className="mb-12">
                <h2 className="m-0 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.8rem)] leading-[1.2] font-normal">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 mb-0 text-lg leading-[1.7] text-body">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-4 mb-0 list-disc space-y-2 pl-6 text-lg leading-[1.7] text-body marker:text-sky">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
