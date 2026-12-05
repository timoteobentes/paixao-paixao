import { usePageTitle } from '@/hooks/usePageTitle';
import { Areas } from '@/sections/home/Areas';
import { ContactCta } from '@/sections/home/ContactCta';
import { Faq } from '@/sections/home/Faq';
import { Hero } from '@/sections/home/Hero';
import { Office } from '@/sections/home/Office';
import { Publications } from '@/sections/home/Publications';
import { Situations } from '@/sections/home/Situations';
import { Team } from '@/sections/home/Team';

/** Página inicial: as seções na ordem do design. */
export default function HomePage() {
  usePageTitle();

  return (
    <>
      <Hero />
      <Office />
      <Areas />
      <Situations />
      <Team />
      <Publications />
      <Faq />
      <ContactCta />
    </>
  );
}
