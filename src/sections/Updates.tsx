import { ArrowUpRight } from "lucide-react"

import { SectionHeading } from "@/components/site/SectionHeading"
import { UPDATES } from "@/data/updates"
import { assetUrl } from "@/lib/asset"

export function Updates() {
  return (
    <section id="updates" className="bg-surface-alt py-16 md:py-20">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 sm:px-6">
        <SectionHeading>Updates</SectionHeading>

        <ol className="relative ml-2 flex flex-col gap-5 border-l-2 border-primary/25 pl-6">
          {UPDATES.map((item) => {
            const href =
              item.href !== null
                ? item.external
                  ? assetUrl(item.href)
                  : item.href
                : null

            return (
              <li key={`${item.date}-${item.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-primary bg-background"
                />
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <time
                    dateTime={item.date}
                    className="w-20 shrink-0 text-sm font-semibold text-primary tabular-nums"
                  >
                    {item.date}
                  </time>
                  {href !== null ? (
                    <a
                      href={href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0 sm:text-base"
                    >
                      <span>{item.title}</span>
                      {item.external && (
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-foreground sm:text-base">
                      {item.title}
                    </span>
                  )}
                </div>
                {item.detail !== null && (
                  <p className="mt-1 text-sm text-muted-foreground sm:pl-24">
                    {item.detail}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
