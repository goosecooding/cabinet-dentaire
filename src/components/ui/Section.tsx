import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export function Section({
  title,
  eyebrow,
  subtitle,
  children,
  className = "",
  id,
}: {
  title?: string;
  eyebrow?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`}>
      <div className={container}>
        {(title || eyebrow) && (
          <header className="mb-8 max-w-2xl sm:mb-12">
            {eyebrow && (
              <p
                data-reveal
                className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase"
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                data-split
                className="text-ink text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p data-words className="text-muted mt-4 text-lg">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Page-level hero header with the page's single h1. */
export function PageHeader({
  title,
  intro,
  eyebrow,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
}) {
  return (
    <div className="bg-primary-soft">
      <div className={`${container} py-12 sm:py-16`}>
        {eyebrow && (
          <p
            data-intro="fade"
            className="text-primary mb-2 text-sm font-semibold tracking-wide uppercase"
          >
            {eyebrow}
          </p>
        )}
        <h1
          data-intro="split"
          className="text-ink max-w-3xl text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl"
        >
          {title}
        </h1>
        {intro && (
          <p data-intro="fade" className="text-muted mt-5 max-w-2xl text-lg">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
