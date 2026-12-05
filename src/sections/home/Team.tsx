import { Reveal } from '@/components/ui/Reveal';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { TEAM } from '@/content/office';
import { useLanguage } from '@/i18n/languageContext';
import { SECTIONS } from '@/lib/routes';

/** "Equipe": foto, nome, cargo, destaque e a ficha de cada profissional. */
export function Team() {
  const { t } = useLanguage();

  return (
    <section id={SECTIONS.team} aria-labelledby="team-title" className="section-y bg-white">
      <div className="site-wrap grid-12 gap-y-10">
        <SectionIntro id="team-title" title={t.team.title} subtitle={t.team.subtitle} />

        <div className="col-span-12 border-b border-line lg:col-span-7 lg:col-start-6">
          {TEAM.map((member) => {
            const text = t.team.members[member.id];
            const role = member.registration ? `${text.role}, ${member.registration}` : text.role;

            return (
              <Reveal key={member.id}>
                <article id={`${SECTIONS.team}-${member.id}`} className="border-t border-line py-10">
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      width={112}
                      height={149}
                      className="aspect-[3/4] w-28 flex-none object-cover object-[50%_15%]"
                    />
                    <div>
                      <h3 className="m-0 font-display text-[clamp(1.6rem,1.3rem+0.9vw,2.1rem)] leading-[1.12] font-normal">
                        {member.name}
                      </h3>
                      <p className="mt-1.5 mb-0 text-[15px] text-muted">{role}</p>
                      <p className="mt-4 mb-0 max-w-[28em] font-serif text-[clamp(1.05rem,1rem+0.25vw,1.2rem)] leading-normal text-brand italic">
                        {text.highlight}
                      </p>
                    </div>
                  </div>

                  {text.details.length > 0 && (
                    <dl className="mt-[26px] mb-0 sm:ml-[136px]">
                      {text.details.map((detail) => (
                        <div
                          key={detail.label}
                          className="grid grid-cols-1 gap-x-5 gap-y-1 border-t border-dotted border-[#c3c9d8] py-3 md:grid-cols-[120px_minmax(0,1fr)]"
                        >
                          <dt className="text-sm text-muted">{detail.label}</dt>
                          <dd className="m-0 text-body">{detail.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
