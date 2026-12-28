import type { ComponentProps, ReactNode } from 'react'

export function Wrap({ className = '', ...rest }: ComponentProps<'div'>) {
  return <div className={`mx-auto w-full max-w-[1200px] px-[clamp(16px,4vw,40px)] ${className}`} {...rest} />
}

const LOOKS = {
  solid: 'bg-ink text-plate hover:bg-white',
  quiet: 'bg-raised text-ink hover:bg-line',
}

export function Button({
  look = 'solid',
  small = false,
  ...rest
}: Omit<ComponentProps<'a'>, 'className'> & { look?: keyof typeof LOOKS; small?: boolean }) {
  const size = small ? 'min-h-11 px-5' : 'min-h-13 px-6.5'
  return (
    <a
      className={`inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap ${size} ${LOOKS[look]}`}
      {...rest}
    />
  )
}

/** A screenshot of the app, drawn as a window. */
export function AppWindow({ className = '', ...rest }: ComponentProps<'img'>) {
  return (
    <img
      className={`h-auto max-w-full rounded-[14px] shadow-[0_0_0_1px_#ffffff1f,0_24px_60px_#0000006b] ${className}`}
      {...rest}
    />
  )
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="pt-[clamp(48px,7vw,96px)] last:pb-[clamp(48px,7vw,96px)]">
      <Wrap>
        <h2>{title}</h2>
        <p className="text-soft mt-3.5">{intro}</p>
        {children}
      </Wrap>
    </section>
  )
}
