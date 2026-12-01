import { ArrowUpRight, Calendar, MapPin } from "lucide-react"

import { SectionHeading } from "@/components/site/SectionHeading"
import { TEAM_RESULTS, type TeamResult } from "@/data/results"

function formatOrdinal(n: number): string {
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 13) {
    return `${n}th`
  }
  switch (n % 10) {
    case 1:
      return `${n}st`
    case 2:
      return `${n}nd`
    case 3:
      return `${n}rd`
    default:
      return `${n}th`
  }
}

function ResultCard({ result }: { result: TeamResult }) {
  return (
    <article className="rounded-2xl border border-border border-l-[3px] border-l-accent-brand bg-card p-5 shadow-[0_6px_16px_rgba(0,0,0,0.08)] sm:p-7">
      <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-foreground sm:text-2xl">
            {result.event}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{result.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{result.dates}</span>
            </span>
          </div>
        </div>

        {result.place !== null && (
          <p className="shrink-0 text-3xl leading-none font-bold tracking-[-0.02em] text-primary tabular-nums sm:text-4xl">
            {formatOrdinal(result.place)} place
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <a
          href={result.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0"
        >
          <span>Official scoreboard</span>
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {result.improvementsAfter !== null && (
        <div className="mt-5 rounded-xl border border-border bg-muted/60 p-4">
          <h4 className="text-sm font-semibold text-foreground">
            What we improved since
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {result.improvementsAfter}
          </p>
        </div>
      )}
    </article>
  )
}

export function Results() {
  const internationalResults = TEAM_RESULTS.filter(
    (result) => result.league === "international"
  )
  const domesticResults = TEAM_RESULTS.filter(
    (result) => result.league === "domestic"
  )

  return (
    <section id="results" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 sm:px-6">
        <SectionHeading>Results</SectionHeading>

        {internationalResults.length > 0 && (
          <div className="flex flex-col gap-6">
            {internationalResults.map((result) => (
              <ResultCard
                key={`${result.league}-${result.event}-${result.year}`}
                result={result}
              />
            ))}
          </div>
        )}

        {domesticResults.length > 0 && (
          <div className="flex flex-col gap-5">
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
              Domestic Competitions
            </h3>
            <div className="flex flex-col gap-6">
              {domesticResults.map((result) => (
                <ResultCard
                  key={`${result.league}-${result.event}-${result.year}`}
                  result={result}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
