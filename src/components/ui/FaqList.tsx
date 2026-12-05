import { useId, useState } from 'react';
import type { Question } from '@/content/types';

/** Lista de perguntas que abrem e fecham com animação. */
export function FaqList({ items }: { items: Question[] }) {
  return (
    <div className="border-b border-line">
      {items.map((item) => (
        <FaqItem key={item.question} item={item} />
      ))}
    </div>
  );
}

/**
 * Uma pergunta. A resposta "desliza": a grade vai de 0fr (altura zero) a 1fr
 * (altura do texto), e o CSS anima essa troca nos dois sentidos.
 */
function FaqItem({ item }: { item: Question }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-t border-line">
      <h3 className="m-0 font-normal">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left font-serif text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] leading-snug text-ink transition-colors hover:text-link"
        >
          {item.question}
          <PlusIcon open={open} />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        // Fechada, a resposta sai da ordem do Tab e do leitor de tela.
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`m-0 max-w-[40em] pb-7 text-body transition-[opacity,translate] duration-500 ${
              open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/** "+" que gira e vira "×" quando a pergunta está aberta. */
function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`mt-1.5 size-4 flex-none text-link transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
        open ? 'rotate-45' : ''
      }`}
    >
      <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
