/** `tone` is the color of what is behind it. The home page has its slides right here, other pages link to them. */
export function Header({ tone = 'light', at }: { tone?: 'light' | 'dark' | 'indigo'; at?: 'home' | 'download' }) {
  const home = at === 'home'
  return (
    <header
      className={`${home ? 'fixed inset-x-0 top-0 z-10' : ''} flex h-15 items-center gap-2.5 px-[clamp(18px,4vw,44px)] transition-colors duration-600 phone:gap-1 phone:px-4 ${tone === 'light' ? 'text-ink' : 'text-paper'}`}
    >
      <a
        href={home ? '#top' : './'}
        className="mr-auto inline-flex min-h-11 items-center gap-2.5 text-[19px] font-[650] tracking-[-0.02em] phone:gap-2 phone:text-[17px]"
      >
        <img src="./assets/icon.svg" alt="" width="30" height="30" />
        Duckify
      </a>
      <a href={home ? '#why' : './#why'} className="inline-flex min-h-11 items-center px-2.5 text-[15px] font-medium whitespace-nowrap phone:px-2">
        Why Duckify
      </a>
      {at !== 'download' && (
        <a
          href="./download.html"
          className={`inline-flex min-h-9 items-center rounded-full px-4.25 text-[15px] font-semibold phone:px-3.5 ${tone === 'indigo' ? 'text-ink bg-white' : 'bg-indigo text-white'}`}
        >
          Download
        </a>
      )}
    </header>
  )
}
