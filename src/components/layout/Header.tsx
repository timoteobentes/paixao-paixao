import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { useLanguage } from '@/i18n/languageContext';
import { SectionLink } from '@/components/ui/SectionLink';
import { ROUTES, SECTIONS } from '@/lib/routes';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';

/** Um item do menu: ou uma página (to) ou uma seção da página inicial (section). */
type NavItem = { label: string; to: string } | { label: string; section: string };

export function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const isHome = pathname === ROUTES.home;

  const items: NavItem[] = [
    { label: t.nav.areas, section: SECTIONS.areas },
    { label: t.nav.team, section: SECTIONS.team },
    { label: t.nav.publications, to: ROUTES.publications },
    { label: t.nav.faq, section: SECTIONS.faq },
    { label: t.nav.contact, to: ROUTES.contact },
  ];

  const sectionIds = items.flatMap((item) => ('section' in item ? [item.section] : []));
  const activeSection = useActiveSection(sectionIds, isHome);

  const isCurrent = (item: NavItem) =>
    'section' in item ? item.section === activeSection : pathname.startsWith(item.to);

  // Esc fecha o menu do celular.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-white/95 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled ? 'border-transparent shadow-[0_10px_30px_-18px_rgb(20_22_58/0.35)]' : 'border-line'
      }`}
    >
      <div className="site-wrap flex h-[88px] items-center justify-between gap-4 lg:gap-8">
        <Link to={ROUTES.home} aria-label={t.nav.home} onClick={closeMenu}>
          <Logo />
        </Link>

        <nav aria-label={t.nav.main} className="hidden gap-[34px] text-[15px] lg:flex">
          {items.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              aria-current={isCurrent(item) ? 'page' : undefined}
              className="relative py-1 text-ink transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-sky after:transition-transform after:duration-300 hover:text-link hover:after:scale-x-100 aria-[current=page]:text-link aria-[current=page]:after:scale-x-100"
            />
          ))}
        </nav>

        <div className="flex items-center gap-[22px]">
          <LanguageSwitch className="hidden lg:flex" />
          <Link to={ROUTES.contact} className="btn btn-primary hidden lg:inline-flex">
            {t.nav.schedule}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px] text-ink lg:hidden"
          >
            {menuOpen ? t.nav.close : t.nav.menu}
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={t.nav.menu} className="site-wrap flex animate-fade flex-col bg-white pt-2 pb-8 lg:hidden">
          {items.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              onClick={closeMenu}
              className="border-b border-line py-3.5 font-display text-[30px] text-ink transition-colors hover:text-link"
            />
          ))}
          <LanguageSwitch className="mt-4 flex text-[15px]" />
          <Link to={ROUTES.contact} onClick={closeMenu} className="btn btn-primary mt-5 min-h-[50px] text-[15px]">
            {t.nav.schedule}
          </Link>
        </nav>
      )}
    </header>
  );
}

interface NavLinkProps {
  item: NavItem;
  className: string;
  onClick?: () => void;
  'aria-current'?: 'page';
}

/** Desenha o item do menu com o tipo de link certo (página ou seção). */
function NavLink({ item, ...props }: NavLinkProps) {
  return 'section' in item ? (
    <SectionLink section={item.section} {...props}>
      {item.label}
    </SectionLink>
  ) : (
    <Link to={item.to} {...props}>
      {item.label}
    </Link>
  );
}

/** Duas linhas que viram um "×" quando o menu abre. */
function MenuIcon({ open }: { open: boolean }) {
  const line = 'origin-center transition-transform duration-300 [transform-box:fill-box]';
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true" className="overflow-visible">
      <path d="M0 1h22" stroke="currentColor" strokeWidth="1.5" className={`${line} ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
      <path d="M0 11h22" stroke="currentColor" strokeWidth="1.5" className={`${line} ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
    </svg>
  );
}
