import type { ReactNode } from 'react';
import { OFFICE } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';

/** Lista "Telefone / E-mail" com links clicáveis. Aceita linhas extras. */
export function ContactList({ children, compact = false }: { children?: ReactNode; compact?: boolean }) {
  const { t } = useLanguage();
  const row = `border-t border-line ${compact ? 'py-3.5' : 'py-[18px]'}`;
  const label = compact ? 'text-[13px] text-muted' : 'text-sm text-muted';

  return (
    <dl className="m-0 border-b border-line">
      <div className={row}>
        <dt className={label}>{t.contact.info.phone}</dt>
        <dd className="mt-0.5 mb-0 ml-0">
          <a href={OFFICE.phoneHref} className="transition-colors hover:text-link">
            {OFFICE.phone}
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className={label}>{t.contact.info.email}</dt>
        <dd className="mt-0.5 mb-0 ml-0">
          <a href={`mailto:${OFFICE.email}`} className="transition-colors hover:text-link">
            {OFFICE.email}
          </a>
        </dd>
      </div>
      {children}
    </dl>
  );
}
