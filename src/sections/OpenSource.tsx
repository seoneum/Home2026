import { useMemo, useState, type CSSProperties } from "react"
import { ArrowRight, BookOpen, GitFork, Star } from "lucide-react"

import SpotlightCard from "@/components/SpotlightCard"
import { GitHubIcon } from "@/components/site/BrandIcons"
import { SectionHeading } from "@/components/site/SectionHeading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  activityOf,
  REPO_CATEGORIES,
  type Activity,
  type Repo,
  type RepoCategory,
} from "@/data/repos"
import { GITHUB_REPOS_URL } from "@/data/site"
import { useLiveRepos } from "@/hooks/useLiveRepos"
import { useHasFinePointer, usePrefersReducedMotion } from "@/lib/media"
import { cn } from "@/lib/utils"

type CategoryFilter = "All" | RepoCategory

const FILTER_OPTIONS: readonly CategoryFilter[] = ["All", ...REPO_CATEGORIES]

function isCategoryFilter(value: string): value is CategoryFilter {
  return (FILTER_OPTIONS as readonly string[]).includes(value)
}

const ACTIVITY_META: Record<Activity, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "border-emerald-300 bg-emerald-50 text-emerald-800",
  },
  maintained: {
    label: "Maintained",
    className: "border-primary/25 bg-accent text-accent-foreground",
  },
  inactive: {
    label: "Inactive",
    className: "border-border bg-muted text-muted-foreground",
  },
}

const SPOTLIGHT_STYLE: CSSProperties = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "rgba(0, 0, 0, 0.06)",
  "--spotlight-card-shadow": "0 4px 12px rgba(0, 0, 0, 0.06)",
} as CSSProperties

function RepoCardContent({ repo, asOf }: { repo: Repo; asOf: Date }) {
  const activity = activityOf(repo.pushedAt, asOf)
  const activityMeta = ACTIVITY_META[activity]
  const docParts = [
    "README",
    ...(repo.hasInstall ? ["Install"] : []),
    ...(repo.hasUsage ? ["Usage"] : []),
  ]
  const updatedDate = repo.pushedAt.slice(0, 10)

  return (
    <div className="flex h-full flex-col text-left">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <GitHubIcon className="size-5 shrink-0 text-primary" />
          <h3 className="min-w-0 break-words text-base font-semibold text-foreground sm:text-lg">
            {repo.name}
          </h3>
        </div>

        <Badge
          variant="outline"
          className={cn(
            "mt-0.5 shrink-0 px-2 py-0.5 text-xs font-semibold",
            activityMeta.className
          )}
        >
          {activityMeta.label}
        </Badge>
      </div>

      {repo.fork && repo.parent !== null && (
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <GitFork
            className="size-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span className="truncate">Fork of {repo.parent}</span>
        </p>
      )}

      {repo.description.length > 0 && (
        <p className="mb-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {repo.description}
        </p>
      )}

      <p
        className="mt-auto mb-2 flex items-center gap-1.5 pt-2 text-xs font-medium text-muted-foreground"
        aria-label={`Documentation includes ${docParts.join(", ")}`}
      >
        <BookOpen
          className="size-3.5 shrink-0 text-primary"
          aria-hidden="true"
        />
        <span>{docParts.join(" · ")}</span>
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${repo.name} on GitHub`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0 sm:py-1"
        >
          <GitHubIcon className="size-4" />
          <span>View Repository</span>
        </a>

        <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
          {repo.stars > 0 && (
            <span
              className="inline-flex items-center gap-1 font-medium"
              aria-label={`${repo.stars} GitHub ${repo.stars === 1 ? "star" : "stars"}`}
            >
              <Star
                className="size-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{repo.stars}</span>
            </span>
          )}
          <time dateTime={updatedDate}>{updatedDate}</time>
        </div>
      </div>
    </div>
  )
}

export function OpenSource() {
  const { repos, asOf, updatedDate } = useLiveRepos()
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All")
  const prefersReducedMotion = usePrefersReducedMotion()
  const hasFinePointer = useHasFinePointer()
  const useSpotlight = hasFinePointer && !prefersReducedMotion

  const sortedRepos = useMemo(
    () =>
      [...repos].sort(
        (a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt)
      ),
    [repos]
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: sortedRepos.length,
      "Simulation & Learning": 0,
      Datasets: 0,
      Manipulation: 0,
      Navigation: 0,
      Perception: 0,
      HRI: 0,
      Tools: 0,
    }
    for (const repo of sortedRepos) {
      counts[repo.category] += 1
    }
    return counts
  }, [sortedRepos])

  const filteredRepos = useMemo(
    () =>
      selectedCategory === "All"
        ? sortedRepos
        : sortedRepos.filter((repo) => repo.category === selectedCategory),
    [sortedRepos, selectedCategory]
  )

  return (
    <section id="open-source" className="bg-surface-alt py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6">
        <SectionHeading>Open Source</SectionHeading>

        <div className="w-full max-w-full overflow-x-auto pb-1">
          <ToggleGroup
            type="single"
            value={selectedCategory}
            onValueChange={(next: string) => {
              if (isCategoryFilter(next)) {
                setSelectedCategory(next)
              }
            }}
            aria-label="Filter repositories by category"
            variant="outline"
            className="mx-auto flex w-max flex-nowrap gap-2 px-1 py-1 sm:w-fit sm:flex-wrap sm:justify-center"
          >
            {FILTER_OPTIONS.map((category) => (
              <ToggleGroupItem
                key={category}
                value={category}
                className="min-h-11 shrink-0 rounded-full! border-border bg-card px-4! text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary data-[state=on]:border-primary! data-[state=on]:bg-primary! data-[state=on]:text-primary-foreground! sm:min-h-10"
              >
                <span>{category}</span>
                <span className="ml-1 text-xs text-current tabular-nums">
                  ({categoryCounts[category]})
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) =>
            useSpotlight ? (
              <SpotlightCard
                key={repo.name}
                proximity={0}
                ambient={false}
                flare={false}
                theme="light"
                spotlightColor="#006ae0"
                intensity={0.25}
                borderGlow={0.35}
                spotlightSize={220}
                style={SPOTLIGHT_STYLE}
                className="flex h-full flex-col rounded-2xl border-l-[3px] border-l-accent-brand p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:[box-shadow:0_8px_24px_rgba(0,120,255,0.15)]"
              >
                <RepoCardContent repo={repo} asOf={asOf} />
              </SpotlightCard>
            ) : (
              <Card
                key={repo.name}
                className="flex h-full flex-col gap-0 rounded-2xl border-0 border-l-[3px] border-l-accent-brand bg-card p-6 ring-0 shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,120,255,0.15)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <RepoCardContent repo={repo} asOf={asOf} />
              </Card>
            )
          )}
        </div>

        <div className="flex flex-col items-center gap-4 pt-2">
          <Button
            asChild
            className="h-12 rounded-lg bg-primary px-7 text-base font-semibold text-primary-foreground shadow-[0_4px_12px_rgba(0,120,255,0.3)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_6px_16px_rgba(0,120,255,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <a
              href={GITHUB_REPOS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon className="size-4" />
              <span>View More on GitHub</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </Button>

          <div className="flex flex-col items-center gap-1 text-center text-xs text-muted-foreground">
            <p className="tabular-nums">
              Status from GitHub · updated {updatedDate}
            </p>
            <p>Active: updated within 90 days · Maintained: within a year</p>
          </div>
        </div>
      </div>
    </section>
  )
}
