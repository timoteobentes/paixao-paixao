import { Link } from 'react-router';
import { Reveal } from '@/components/ui/Reveal';
import { OFFICE } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';
import { ROUTES } from '@/lib/routes';

/** Faixa roxa final: "Fale com o escritório", endereço, telefone e botão. */
export function ContactCta() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="cta-title" className="bg-brand py-[clamp(72px,8vw,112px)] text-white">
      <Reveal className="site-wrap grid-12 items-end gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="cta-title" className="m-0 font-display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)] leading-[1.05] font-normal">
            {t.cta.title}
          </h2>
          <p className="mt-6 mb-0 max-w-[34em] text-[#d5d1ea]">{t.cta.text}</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <p className="m-0 font-serif text-xl leading-normal">
            <a href={OFFICE.phoneHref} className="transition-colors hover:text-glow">
              {OFFICE.phone}
            </a>
            <br />
            <a href={`mailto:${OFFICE.email}`} className="transition-colors hover:text-glow">
              {OFFICE.email}
            </a>
          </p>
          <Link to={ROUTES.contact} className="btn btn-light mt-7 min-h-[50px] px-6 text-[15px]">
            {t.nav.schedule}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
