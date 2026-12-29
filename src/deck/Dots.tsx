export function Dots({ names, now, dark, go }: { names: string[]; now: number; dark: boolean; go: (i: number) => void }) {
  return (
    <nav
      aria-label="Slides"
      className={`fixed top-1/2 right-[clamp(4px,1.6vw,22px)] z-10 flex -translate-y-1/2 flex-col transition-colors duration-600 phone:hidden low:hidden ${dark ? 'text-ink' : 'text-paper'}`}
    >
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-current={i === now || undefined}
          onClick={() => go(i)}
          className="group grid h-6.5 w-7 cursor-pointer place-items-center"
        >
          <i className="col-start-1 row-start-1 size-[7px] rounded-full bg-current opacity-35" />
          <i className="ease-settle col-start-1 row-start-1 h-5 w-[7px] scale-y-35 rounded-full bg-current opacity-0 transition-[scale,opacity] duration-500 group-aria-current:scale-y-100 group-aria-current:opacity-100" />
        </button>
      ))}
    </nav>
  )
}
