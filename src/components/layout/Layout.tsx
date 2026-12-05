import type { MouseEvent } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useScrollOnNavigate } from '@/hooks/useScrollOnNavigate';
import { useLanguage } from '@/i18n/languageContext';
import { scrollToSection } from '@/lib/sectionScroll';
import { Footer } from './Footer';
import { Header } from './Header';

/**
 * Moldura de todas as páginas: a faixa colorida com o "&" à esquerda,
 * o cabeçalho, o conteúdo da página e o rodapé.
 */
export function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  useScrollOnNavigate();

  return (
    <div className="grid min-h-screen grid-cols-[clamp(10px,4.4vw,64px)_minmax(0,1fr)]">
      <a href="#conteudo" onClick={skipToContent} className="btn btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.nav.skip}
      </a>

      <div aria-hidden="true" className="bg-[linear-gradient(180deg,#28166e_0%,#28166e_18%,#00468e_42%,#0080c7_72%,#0093dd_100%)]">
        <span className="sticky top-[26px] hidden pt-[26px] text-center font-logo text-[28px] leading-none text-white lg:block">
          &amp;
        </span>
      </div>

      <div className="flex min-w-0 flex-col">
        <Header />
        {/* A chave faz a página nova entrar com um leve fade */}
        <main id="conteudo" key={pathname} tabIndex={-1} className="flex-1 animate-page outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

/** "Pular para o conteúdo": leva o foco ao conteúdo sem colocar "#conteudo" na URL. */
function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  scrollToSection('conteudo', 'instant');
}
