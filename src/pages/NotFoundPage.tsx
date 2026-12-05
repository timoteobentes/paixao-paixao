import { Link } from 'react-router';
import { PageHero } from '@/components/ui/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/i18n/languageContext';
import { ROUTES } from '@/lib/routes';

/** Endereço que não existe. */
export default function NotFoundPage() {
  const { t } = useLanguage();
  usePageTitle(t.notFound.title);

  return (
    <PageHero title={t.notFound.title}>
      <p className="mt-6 mb-0 text-[clamp(1.1rem,1.04rem+0.3vw,1.28rem)] text-muted">{t.notFound.text}</p>
      <Link to={ROUTES.home} className="btn btn-primary mt-8 min-h-[50px] px-6 text-[15px]">
        {t.notFound.back}
      </Link>
    </PageHero>
  );
}
