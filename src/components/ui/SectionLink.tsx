import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import { ROUTES, type SectionState } from '@/lib/routes';

type SectionLinkProps = Omit<ComponentProps<typeof Link>, 'to' | 'state'> & {
  /** id da seção da página inicial, por exemplo "areas". */
  section: string;
};

/**
 * Link para uma seção da página inicial sem colocar "#" na URL.
 * Funciona de qualquer página: leva para "/" e rola até a seção.
 */
export function SectionLink({ section, ...props }: SectionLinkProps) {
  const state: SectionState = { section };
  return <Link to={ROUTES.home} state={state} {...props} />;
}
