import { SectionHeading } from "@/components/site/SectionHeading"
import { PUBLICATIONS, type Publication } from "@/data/publications"

interface NumberedPublication {
  index: number
  item: Publication
}

interface YearGroup {
  year: number
  label: string
  entries: NumberedPublication[]
}

function groupPublicationsByYear(items: Publication[]): YearGroup[] {
  const map = new Map<number, NumberedPublication[]>()

  items.forEach((item, idx) => {
    const bucket = map.get(item.year)
    const entry: NumberedPublication = { index: idx + 1, item }
    if (bucket) {
      bucket.push(entry)
    } else {
      map.set(item.year, [entry])
    }
  })

  return Array.from(map.entries())
    .sort(([a], [b]) => b - a)
    .map(([year, entries]) => ({
      year,
      label: year === 2022 ? "~2022" : String(year),
      entries,
    }))
}

const YEAR_GROUPS = groupPublicationsByYear(PUBLICATIONS)

export function Publications() {
  return (
    <section id="publication" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6">
        <SectionHeading>Publications</SectionHeading>

        <div className="flex flex-col gap-6">
          {YEAR_GROUPS.map((group) => (
            <div key={group.year} className="flex flex-col gap-1.5">
              <h3 className="rounded bg-[linear-gradient(to_right,rgba(0,120,255,0.10),rgba(255,255,255,0.95))] px-4 py-1.5 text-left text-base font-bold text-primary tabular-nums sm:text-lg">
                {group.label}
              </h3>

              <ol className="flex flex-col gap-1">
                {group.entries.map(({ index, item }) => (
                  <li
                    key={`${item.year}-${index}`}
                    className="flex items-baseline gap-2.5 rounded bg-card px-3 py-2 text-left text-sm leading-relaxed text-foreground transition-colors duration-150 hover:bg-muted sm:text-[15px]"
                  >
                    <span className="min-w-8 shrink-0 font-bold text-primary tabular-nums">
                      [{index}]
                    </span>
                    <p className="min-w-0 flex-1 break-words">
                      <span className="text-muted-foreground">
                        {item.authors},
                      </span>{" "}
                      &ldquo;
                      <span className="font-semibold text-foreground">
                        {item.title}
                      </span>
                      ,&rdquo;{" "}
                      <span className="italic text-primary">{item.venue}</span>,{" "}
                      <span className="tabular-nums">{item.year}</span>.
                      {(item.url !== null || item.pdfUrl !== null) && (
                        <span className="ml-1.5 inline-flex flex-wrap items-center gap-1.5">
                          {item.url !== null && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Paper: ${item.title}`}
                              className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0 sm:py-0.5"
                            >
                              [Paper]
                            </a>
                          )}
                          {item.pdfUrl !== null && (
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`PDF: ${item.title}`}
                              className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0 sm:py-0.5"
                            >
                              [PDF]
                            </a>
                          )}
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
