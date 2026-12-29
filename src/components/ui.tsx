import type { ReactNode } from 'react'

/** A full-width band of color on the pages that scroll. */
export function Band({ id, className, title, intro, children }: { id?: string; className: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className={`px-[clamp(20px,5vw,72px)] text-white ${className}`}>
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-[clamp(34px,4.6vw,64px)]">{title}</h2>
        {intro && <p className="mt-4 max-w-[640px] text-[#dbe6f6]">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
