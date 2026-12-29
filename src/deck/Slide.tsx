import type { ReactNode } from 'react'

export type SlideProps = { on: boolean }

/** `behind` is drawn under the text and stays in place while the text steps back. */
export function Slide({
  id,
  name,
  on,
  className,
  style,
  behind,
  front,
  children,
}: {
  id: string
  name: string
  on: boolean
  className: string
  style?: React.CSSProperties
  behind?: ReactNode
  front?: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-label={name}
      data-on={on || undefined}
      style={style}
      className={`slide relative h-dvh snap-start snap-always overflow-hidden low:h-auto low:min-h-[620px] ${className}`}
    >
      {behind}
      <div
        data-stage
        className="absolute inset-0 flex flex-col items-center px-[clamp(20px,5vw,72px)] pt-[clamp(76px,12vh,130px)] pb-[clamp(28px,5vh,56px)] text-center will-change-[transform,opacity] [perspective:1500px] phone:px-6"
      >
        {children}
      </div>
      {front}
    </section>
  )
}

/** The line under a slide's title. */
export const SUB = 'mt-[clamp(12px,2vh,22px)] max-w-[31em]'

export const after = (i: number) => ({ '--i': i }) as React.CSSProperties
