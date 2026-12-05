import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { OFFICE, OFFICE_SOCIALS } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';
import { SectionLink } from '@/components/ui/SectionLink';
import { ROUTES, SECTIONS } from '@/lib/routes';
import { Logo } from './Logo';

const linkClass = 'text-body transition-colors hover:text-link';

export function Footer() {
  const { t } = useLanguage();


  return (
    <footer className="border-t border-line bg-white pt-[72px] pb-8 text-[15px] text-muted">
      <div className="site-wrap">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[4fr_2fr_3fr_3fr]">
          <div>
            <Logo small />
            <p className="mt-6 max-w-[22em] leading-normal">{t.footer.tagline}</p>
          </div>

          <FooterColumn title={t.footer.navigation}>
            <SectionLink section={SECTIONS.areas} className={linkClass}>
              {t.nav.areas}
            </SectionLink>
            <SectionLink section={SECTIONS.team} className={linkClass}>
              {t.nav.team}
            </SectionLink>
            <Link to={ROUTES.publications} className={linkClass}>
              {t.nav.publications}
            </Link>
            <SectionLink section={SECTIONS.faq} className={linkClass}>
              {t.nav.faq}
            </SectionLink>
            <Link to={ROUTES.contact} className={linkClass}>
              {t.nav.contact}
            </Link>
          </FooterColumn>

          <FooterColumn title={t.footer.areas}>
            {t.areas.items.map((area) => (
              <Link key={area.slug} to={ROUTES.solution(area.slug)} className={linkClass}>
                {area.short}
              </Link>
            ))}
          </FooterColumn>

          {OFFICE_SOCIALS.length > 0 && (
            <FooterColumn title={t.footer.social}>
              {OFFICE_SOCIALS.map((social) => (
                <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {social.label}
                </a>
              ))}
            </FooterColumn>
          )}
        </div>

        <address className="mt-14 border-t border-dotted border-[#9aa3bd] pt-[18px] text-left text-[11.5px] leading-[1.9] font-semibold tracking-[0.1em] text-address not-italic uppercase sm:text-right sm:tracking-[0.18em]">
          {OFFICE.address}
          <br />
          {OFFICE.city}
          <br />
          <a href={`mailto:${OFFICE.email}`} className="tracking-[0.08em] normal-case hover:text-link">
            E-mail: {OFFICE.email}
          </a>
          <br />
          <a href={OFFICE.phoneHref} className="hover:text-link">
            {OFFICE.phone}
          </a>
        </address>

        <div className="mt-10 flex flex-wrap justify-between gap-x-7 gap-y-3 text-sm">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}{' '}
            <Link to={ROUTES.privacy} className="transition-colors hover:text-link">
              {t.footer.privacy}
            </Link>
          </span>
          <a href={OFFICE.amadevUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-link">
            {t.footer.credit} <span className="text-ink">AmaDev</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-[18px] text-[15px] font-semibold text-ink">{title}</h2>
      <div className="flex flex-col items-start gap-[11px]">{children}</div>
    </div>
  );
}
