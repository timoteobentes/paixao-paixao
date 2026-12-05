import { useState } from 'react';
import { PageHero } from '@/components/ui/PageHero';
import { PostRow } from '@/components/ui/PostRow';
import { posts } from '@/content/posts';
import type { PostCategory } from '@/content/types';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';

type Filter = 'todas' | PostCategory;
const FILTERS: Filter[] = ['todas', 'artigos', 'noticias', 'eventos', 'midia'];

const countOf = (filter: Filter) =>
  filter === 'todas' ? posts.length : posts.filter((post) => post.category === filter).length;

/** Lista de publicações com filtro por categoria. */
export default function PublicationsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('todas');
  usePageTitle(t.publications.title);

  const visible = filter === 'todas' ? posts : posts.filter((post) => post.category === filter);

  return (
    <>
      <PageHero title={t.publications.title}>
        <p className="mt-6 mb-0 max-w-[37em] text-[clamp(1.1rem,1.04rem+0.3vw,1.28rem)] leading-[1.55] text-muted">
          {t.publicationsPage.text}
        </p>
      </PageHero>

      <section className="py-[clamp(48px,6vw,80px)]">
        <div className="site-wrap">
          <div role="group" aria-label={t.publications.filterLabel} className="flex flex-wrap gap-x-[26px] border-b border-line">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className="-mb-px min-h-11 cursor-pointer border-b-2 border-transparent text-base text-muted transition-colors hover:text-ink aria-pressed:border-sky aria-pressed:text-ink"
              >
                {t.publications.categories[item]}
                <span className="ml-1.5 text-muted">{countOf(item)}</span>
              </button>
            ))}
          </div>

          {/* A chave faz a lista entrar com fade a cada troca de filtro */}
          <div key={filter} className="animate-fade" aria-live="polite">
            {visible.length > 0 ? (
              visible.map((post) => <PostRow key={post.slug} post={post} />)
            ) : (
              <div className="py-16">
                <p className="m-0 font-display text-[clamp(1.55rem,1.3rem+1vw,2.1rem)] leading-[1.15]">
                  {t.publications.emptyTitle(t.publications.categories[filter])}
                </p>
                <p className="mt-3 mb-0 text-muted">{t.publications.emptyText}</p>
                <button type="button" onClick={() => setFilter('todas')} className="btn btn-primary mt-7 min-h-[50px] cursor-pointer px-6 text-[15px]">
                  {t.publications.showAll}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
