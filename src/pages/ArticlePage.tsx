import { useRef } from 'react';
import { Link, useParams } from 'react-router';
import { PageHero } from '@/components/ui/PageHero';
import { PostRow } from '@/components/ui/PostRow';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { SectionLink } from '@/components/ui/SectionLink';
import { Reveal } from '@/components/ui/Reveal';
import { TEAM } from '@/content/office';
import { findPost, posts } from '@/content/posts';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';
import { formatDate } from '@/lib/format';
import { ROUTES, SECTIONS } from '@/lib/routes';
import NotFoundPage from './NotFoundPage';

/** Página de um artigo (/publicacoes/:slug). */
export default function ArticlePage() {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const articleRef = useRef<HTMLElement>(null);
  const post = findPost(slug);
  usePageTitle(post?.text[language].title);

  if (!post) return <NotFoundPage />;

  const text = post.text[language];
  const author = TEAM.find((member) => member.id === post.author);
  const authorRole = author && [t.team.members[author.id].role, author.registration].filter(Boolean).join(', ');
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <ReadingProgress target={articleRef} label={t.article.progress} />

      <PageHero
        title={text.title}
        wide
        breadcrumb={
          <>
            <Link to={ROUTES.publications} className="border-b border-muted/40 transition-colors hover:text-link">
              {t.publications.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{t.publications.categories[post.category]}</span>
          </>
        }
      >
        <p className="mt-7 mb-0 flex flex-wrap gap-x-[22px] gap-y-1.5 text-base text-muted">
          {author && (
            <span>
              {t.article.by} <strong className="font-medium text-ink">{author.name}</strong>
            </span>
          )}
          <time dateTime={post.date}>{formatDate(post.date, language)}</time>
        </p>
      </PageHero>

      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="site-wrap">
          <div className="grid-12 gap-y-12">
            <article ref={articleRef} className="col-span-12 max-w-[42rem] lg:col-span-8">
              <p className="mt-0 mb-11 font-serif text-[clamp(1.25rem,1.12rem+0.5vw,1.5rem)] leading-[1.55]">{text.summary}</p>
              {text.body.map((paragraph) => (
                <p key={paragraph} className="mt-0 mb-[1.3em] text-lg leading-[1.78] text-body">
                  {paragraph}
                </p>
              ))}
            </article>

            {author && (
              <aside aria-label={t.article.author} className="col-span-12 lg:col-span-3 lg:col-start-10">
                <div className="lg:sticky lg:top-[116px]">
                  <p className="m-0 text-sm text-muted">{t.article.author}</p>
                  <img
                    src={author.photo}
                    alt={author.name}
                    width={96}
                    height={96}
                    className="mt-3.5 block size-24 rounded-[2px] object-cover object-[50%_18%]"
                  />
                  <span className="mt-3.5 block font-serif text-xl leading-[1.25]">{author.name}</span>
                  <span className="mt-1 block text-[15px] text-muted">{authorRole}</span>
                  <SectionLink section={`${SECTIONS.team}-${author.id}`} className="link-line mt-3 inline-block text-[15px]">
                    {t.article.readProfile}
                  </SectionLink>
                  <div className="mt-9 border-t border-line pt-6">
                    <p className="m-0 text-sm text-muted">{t.article.topics}</p>
                    <ul className="mt-3 mb-0 flex list-none flex-wrap gap-2 p-0">
                      {post.tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-body">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {related.length > 0 && (
            <Reveal className="mt-[clamp(56px,6vw,80px)] border-t border-line pt-[clamp(40px,5vw,56px)]">
              <h2 className="m-0 mb-2 font-display text-[clamp(1.55rem,1.3rem+1vw,2.1rem)] leading-[1.15] font-normal">
                {t.article.readAlso}
              </h2>
              {related.map((item) => (
                <PostRow key={item.slug} post={item} />
              ))}
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
