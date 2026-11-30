import { ArrowUpRight, Award, Calendar, MapPin } from "lucide-react"

import { SectionHeading } from "@/components/site/SectionHeading"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  MEMBER_LAB_AWARDS,
  TEAM_RESULTS,
  type TeamResult,
} from "@/data/results"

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

function formatScore(value: number): string {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

function ResultCard({ result }: { result: TeamResult }) {
  const rawTotal = result.scores.reduce((sum, item) => sum + item.raw, 0)
  const rankingLabel =
    result.place !== null
      ? `${formatOrdinal(result.place)}${result.of !== null ? ` of ${result.of}` : ""}`
      : null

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

        {(result.place !== null || result.finals) && (
          <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
            {result.place !== null && (
              <p className="text-3xl leading-none font-bold tracking-[-0.02em] text-primary tabular-nums sm:text-4xl">
                {formatOrdinal(result.place)}
                {result.of !== null ? ` of ${result.of}` : ""}
              </p>
            )}
            {result.finals && (
              <Badge
                variant="outline"
                className="h-6 border-primary/25 bg-accent px-2.5 text-xs font-semibold text-accent-foreground"
              >
                Finals
              </Badge>
            )}
          </div>
        )}
      </div>

      {result.scores.length > 0 && (
        <div className="mt-5">
          <Table aria-label={`${result.event} raw scores by test`}>
            <TableCaption className="sr-only">
              {result.event} test-by-test raw scores
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead
                  scope="col"
                  className="text-xs font-semibold text-muted-foreground"
                >
                  Test
                </TableHead>
                <TableHead
                  scope="col"
                  className="text-right text-xs font-semibold text-muted-foreground"
                >
                  Raw score
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.scores.map((row) => (
                <TableRow key={row.test}>
                  <TableCell className="py-2.5 font-medium whitespace-normal text-foreground">
                    {row.test}
                  </TableCell>
                  <TableCell className="py-2.5 text-right font-medium text-foreground tabular-nums">
                    {formatScore(row.raw)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell className="py-2.5 font-semibold text-foreground">
                  Raw Total
                </TableCell>
                <TableCell className="py-2.5 text-right font-bold text-primary tabular-nums">
                  {formatScore(rawTotal)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
          <p className="mt-3 text-xs text-muted-foreground">
            Raw scores per test. The official ranking
            {rankingLabel !== null ? ` (${rankingLabel})` : ""} uses normalized
            scores — see the official scoreboard.
          </p>
        </div>
      )}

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

        {MEMBER_LAB_AWARDS.length > 0 && (
          <div className="rounded-2xl border border-border bg-surface-alt p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <Award
                className="size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <h3 className="text-lg font-bold text-foreground sm:text-xl">
                Prior results of member labs
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Results achieved by the participating labs before forming this
              team.
            </p>
            <ul className="mt-4 divide-y divide-border">
              {MEMBER_LAB_AWARDS.map((award) => (
                <li
                  key={award.event}
                  className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="text-sm font-medium text-foreground sm:text-[15px]">
                    {award.event}
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-primary tabular-nums">
                    {award.result}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
