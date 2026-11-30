import { useEffect, useState } from "react"

import { reposFromSnapshot, SNAPSHOT_DATE, type Repo } from "@/data/repos"

const GITHUB_ORG_REPOS_API =
  "https://api.github.com/orgs/inha-united-athome/repos?per_page=100"

interface GitHubRepoApiItem {
  name?: unknown
  pushed_at?: unknown
  stargazers_count?: unknown
}

export interface LiveReposState {
  repos: Repo[]
  asOf: Date
  updatedDate: string
  isLive: boolean
}

export function useLiveRepos(): LiveReposState {
  const [repos, setRepos] = useState<Repo[]>(() => reposFromSnapshot())
  const [asOf, setAsOf] = useState<Date>(
    () => new Date(`${SNAPSHOT_DATE}T23:59:59Z`)
  )
  const [updatedDate, setUpdatedDate] = useState<string>(SNAPSHOT_DATE)
  const [isLive, setIsLive] = useState<boolean>(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchLiveRepos() {
      try {
        const response = await fetch(GITHUB_ORG_REPOS_API, {
          headers: { Accept: "application/vnd.github+json" },
          signal: controller.signal,
        })
        if (!response.ok) return

        const payload: unknown = await response.json()
        if (!Array.isArray(payload)) return

        const liveByName = new Map<
          string,
          { pushedAt?: string; stars?: number }
        >()

        for (const item of payload as GitHubRepoApiItem[]) {
          if (typeof item.name !== "string") continue
          liveByName.set(item.name, {
            pushedAt:
              typeof item.pushed_at === "string" ? item.pushed_at : undefined,
            stars:
              typeof item.stargazers_count === "number"
                ? item.stargazers_count
                : undefined,
          })
        }

        if (liveByName.size === 0) return

        const now = new Date()
        setRepos((current) =>
          current.map((repo) => {
            const live = liveByName.get(repo.name)
            if (!live) return repo
            return {
              ...repo,
              pushedAt: live.pushedAt ?? repo.pushedAt,
              stars: live.stars ?? repo.stars,
            }
          })
        )
        setAsOf(now)
        setUpdatedDate(now.toISOString().slice(0, 10))
        setIsLive(true)
      } catch {
        // Silently keep snapshot data when offline or rate-limited
      }
    }

    void fetchLiveRepos()
    return () => controller.abort()
  }, [])

  return { repos, asOf, updatedDate, isLive }
}
