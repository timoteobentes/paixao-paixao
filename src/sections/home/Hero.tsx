import { Link } from 'react-router';
import { TEAM } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';
import { SectionLink } from '@/components/ui/SectionLink';
import { ROUTES, SECTIONS } from '@/lib/routes';

/** Topo da página inicial: frase principal, texto curto e as fotos da equipe. */
export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="pt-[clamp(56px,7vw,104px)] pb-[clamp(64px,8vw,112px)]">
      <div className="site-wrap">
        <div className="grid-12 items-end gap-y-8">
          <h1 className="col-span-12 m-0 animate-fade font-display text-[clamp(2.6rem,1.3rem+4vw,5rem)] leading-[1.02] font-normal tracking-[-0.018em] text-balance lg:col-span-8">
            {t.hero.title}
          </h1>
          <div className="col-span-12 animate-fade [animation-delay:150ms] lg:col-span-4 lg:col-start-9">
            <p className="m-0 text-body">{t.hero.text}</p>
            <Link to={ROUTES.contact} className="btn btn-primary mt-7 min-h-[50px] px-6 text-[15px]">
              {t.nav.schedule}
            </Link>
          </div>
        </div>

        <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-2 gap-x-[3px] gap-y-7 md:grid-cols-4 md:gap-y-[3px]">
          {TEAM.map((member, index) => (
            <SectionLink key={member.id} section={`${SECTIONS.team}-${member.id}`} className="group block text-ink">
              <div className="overflow-hidden bg-mist">
                {/* A foto "abre" de baixo para cima, uma depois da outra */}
                <img
                  src={member.photo}
                  alt={member.name}
                  width={510}
                  height={680}
                  className="block aspect-[3/4] w-full animate-photo object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{ animationDelay: `${index * 120}ms` }}
                />
              </div>
              <span className="mt-3.5 block font-serif text-[17px] leading-snug group-hover:underline-title">{member.name}</span>
              <span className="mt-0.5 block text-sm text-muted">
                {member.registration ?? t.team.members[member.id].role}
              </span>
            </SectionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
