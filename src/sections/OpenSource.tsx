import type { CSSProperties } from "react"
import { ArrowRight, GitFork } from "lucide-react"

import SpotlightCard from "@/components/SpotlightCard"
import { GitHubIcon } from "@/components/site/BrandIcons"
import { SectionHeading } from "@/components/site/SectionHeading"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FEATURED_REPOS, type Repo } from "@/data/repos"
import { GITHUB_REPOS_URL } from "@/data/site"
import { useHasFinePointer, usePrefersReducedMotion } from "@/lib/media"

const SPOTLIGHT_STYLE: CSSProperties = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "rgba(0, 0, 0, 0.06)",
  "--spotlight-card-shadow": "0 4px 12px rgba(0, 0, 0, 0.06)",
} as CSSProperties

function RepoCardContent({ repo }: { repo: Repo }) {
  return (
    <div className="flex h-full flex-col text-left">
      <div className="mb-2 flex min-w-0 items-center gap-2">
        <GitHubIcon className="size-5 shrink-0 text-primary" />
        <h3 className="min-w-0 break-words text-base font-semibold text-foreground sm:text-lg">
          {repo.name}
        </h3>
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
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {repo.description}
        </p>
      )}

      <div className="mt-auto">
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
      </div>
    </div>
  )
}

export function OpenSource() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const hasFinePointer = useHasFinePointer()
  const useSpotlight = hasFinePointer && !prefersReducedMotion

  return (
    <section id="open-source" className="bg-surface-alt py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6">
        <SectionHeading>Open Source</SectionHeading>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_REPOS.map((repo) =>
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
                <RepoCardContent repo={repo} />
              </SpotlightCard>
            ) : (
              <Card
                key={repo.name}
                className="flex h-full flex-col gap-0 rounded-2xl border-0 border-l-[3px] border-l-accent-brand bg-card p-6 ring-0 shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,120,255,0.15)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <RepoCardContent repo={repo} />
              </Card>
            )
          )}
        </div>

        <div className="pt-2">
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
        </div>
      </div>
    </section>
  )
}
