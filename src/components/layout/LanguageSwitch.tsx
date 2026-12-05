import type { Language } from '@/content/types';
import { useLanguage } from '@/i18n/languageContext';

const OPTIONS: { value: Language; label: string }[] = [
  { value: 'pt', label: 'PT' },
  { value: 'en', label: 'EN' },
];

/** Botões "PT / EN". O idioma ativo fica em negrito. */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div role="group" aria-label={t.nav.language} className={`items-center gap-1 text-[13px] text-muted ${className}`}>
      {OPTIONS.map((option, index) => (
        <span key={option.value} className="contents">
          {index > 0 && <span aria-hidden="true" className="opacity-50">/</span>}
          <button
            type="button"
            onClick={() => setLanguage(option.value)}
            aria-pressed={language === option.value}
            className="min-h-11 cursor-pointer px-1 transition-colors hover:text-link aria-pressed:font-semibold aria-pressed:text-ink"
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
