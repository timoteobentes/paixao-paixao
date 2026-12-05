/** Marca "PAIXÃO & PAIXÃO / ADVOGADOS ASSOCIADOS" com o traço no meio. */
export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className="inline-flex flex-col items-center leading-none text-ink">
      <span className={`font-logo font-bold whitespace-nowrap tracking-[0.005em] ${small ? 'text-[21px]' : 'text-[20px] sm:text-[23px]'}`}>
        PAIXÃO &amp; PAIXÃO
      </span>
      <span className="mt-[7px] mb-1.5 block h-px w-full bg-rule" />
      <span className={`pl-[0.24em] font-medium tracking-[0.24em] text-muted ${small ? 'text-[9.5px]' : 'text-[10px]'}`}>
        ADVOGADOS ASSOCIADOS
      </span>
    </span>
  );
}
