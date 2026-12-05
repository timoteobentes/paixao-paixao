import { Link } from 'react-router';
import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { posts } from '@/content/posts';
import { useLanguage } from '@/i18n/languageContext';
import { formatMonth } from '@/lib/format';
import { ROUTES } from '@/lib/routes';

/** "Publicações": uma citação em destaque e os artigos mais recentes. */
export function Publications() {
  const { t, language } = useLanguage();

  return (
    <section aria-labelledby="publications-title" className="section-y bg-mist">
      <div className="site-wrap grid-12 gap-y-10">
        <SectionIntro id="publications-title" title={t.publications.title} subtitle={t.publications.subtitle} />

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <blockquote className="m-0">
              <p className="m-0 font-serif text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)] leading-[1.25] text-balance text-brand italic">
                {t.publications.quote}
              </p>
              <footer className="mt-5 text-[15px] text-muted">{t.publications.quoteSource}</footer>
            </blockquote>
          </Reveal>

          <div className="mt-14 border-b border-line-strong">
            {posts.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} delay={index * 100}>
                <Link
                  to={ROUTES.post(post.slug)}
                  className="group grid grid-cols-1 gap-x-6 gap-y-2 border-t border-line-strong py-6 text-ink sm:grid-cols-[120px_minmax(0,1fr)]"
                >
                  <span className="pt-1 text-[15px] text-muted">{formatMonth(post.date, language)}</span>
                  <span>
                    <span className="block font-serif text-[clamp(1.2rem,1.08rem+0.5vw,1.45rem)] leading-snug group-hover:underline-title">
                      {post.text[language].title}
                    </span>
                    <span className="mt-2 block text-body">{post.text[language].teaser}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Link to={ROUTES.publications} className="link-line mt-8 inline-flex min-h-11 items-center text-[15px]">
            {t.publications.seeAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
