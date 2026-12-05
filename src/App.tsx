import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router';
import { Layout } from '@/components/layout/Layout';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import ArticlePage from '@/pages/ArticlePage';
import ContactPage from '@/pages/ContactPage';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';
import PrivacyPage from '@/pages/PrivacyPage';
import PublicationsPage from '@/pages/PublicationsPage';
import SolutionPage from '@/pages/SolutionPage';
import { ROUTES } from '@/lib/routes';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="solucoes/:slug" element={<SolutionPage />} />
            <Route path="publicacoes" element={<PublicationsPage />} />
            <Route path="publicacoes/:slug" element={<ArticlePage />} />
            <Route path="contato" element={<ContactPage />} />
            <Route path="privacidade" element={<PrivacyPage />} />

            {/* Endereços do site antigo continuam funcionando */}
            <Route path="servicos/:slug" element={<RedirectWithSlug to={ROUTES.solution} />} />
            <Route path="posts" element={<Navigate to={ROUTES.publications} replace />} />
            <Route path="posts/:slug" element={<RedirectWithSlug to={ROUTES.post} />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

/** Leva /servicos/x para /solucoes/x (e /posts/x para /publicacoes/x). */
function RedirectWithSlug({ to }: { to: (slug: string) => string }) {
  const { slug = '' } = useParams();
  return <Navigate to={to(slug)} replace />;
}
