import { Link } from 'react-router';
import type { Post } from '@/content/posts';
import { useLanguage } from '@/i18n/languageContext';
import { formatDate } from '@/lib/format';
import { ROUTES } from '@/lib/routes';

/** Uma publicação na lista: ano grande à esquerda, título e resumo à direita. */
export function PostRow({ post }: { post: Post }) {
  const { t, language } = useLanguage();
  const text = post.text[language];

  return (
    <Link
      to={ROUTES.post(post.slug)}
      className="group grid grid-cols-1 items-start gap-x-[clamp(24px,4vw,56px)] gap-y-4 border-b border-line py-8 text-ink md:grid-cols-[2fr_8fr]"
    >
      <span className="font-display text-[clamp(2.2rem,1.8rem+1.6vw,3.2rem)] leading-none text-brand">
        {post.date.slice(0, 4)}
      </span>
      <span className="block">
        <span className="block text-[15px] text-muted">
          {t.publications.categorySingular[post.category]}, {formatDate(post.date, language)}
        </span>
        <span className="mt-3 block font-serif text-[clamp(1.45rem,1.25rem+0.8vw,2rem)] leading-tight group-hover:underline-title">
          {text.title}
        </span>
        <span className="mt-3.5 block max-w-[38em] text-body">{text.summary}</span>
        <span className="link-line mt-4.5 inline-block text-[15px]">{t.publications.read}</span>
      </span>
    </Link>
  );
}
