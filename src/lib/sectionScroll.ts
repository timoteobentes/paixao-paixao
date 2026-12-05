/**
 * Rola a página até uma seção e leva o foco do teclado para ela
 * (assim quem usa leitor de tela "chega" junto na seção).
 *
 * behavior 'auto' segue o CSS: rolagem suave, ou instantânea para quem
 * pediu "reduzir movimento" no sistema.
 */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'auto') {
  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({ behavior });

  if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
}
