import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import type { SectionState } from '@/lib/routes';
import { scrollToSection } from '@/lib/sectionScroll';

/**
 * Cuida da rolagem a cada navegação:
 * - link de seção (SectionLink): rola até ela. Na mesma página a rolagem é
 *   suave; vindo de outra página, pula direto (sem "viajar" pela página toda).
 * - página nova sem seção: volta ao topo.
 * - endereço antigo com "#" (ex.: /#equipe): rola até a seção e tira o "#" da URL.
 */
export function useScrollOnNavigate() {
  const { pathname, search, hash, key, state } = useLocation();
  const navigate = useNavigate();
  const previousPath = useRef(pathname);
  const section = (state as SectionState | null)?.section;

  useEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      scrollToSection(id, 'instant');
      navigate({ pathname, search }, { replace: true, state: { section: id } satisfies SectionState });
      return;
    }

    if (section) {
      scrollToSection(section, samePage ? 'auto' : 'instant');
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search, hash, key, section, navigate]);
}
