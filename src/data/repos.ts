import rawSnapshot from "./repos.snapshot.json"

export interface Repo {
  name: string
  url: string
  description: string
  fork: boolean
  parent: string | null
}

interface SnapshotRepo {
  name: string
  url: string
  description: string
  fork: boolean
  parent?: string
}

interface RepoSnapshot {
  repos: SnapshotRepo[]
}

const PROFILE_README_DESCRIPTIONS: Record<string, string> = {
  rby1_LIBERO: "LIBERO benchmark integration for RB-Y1",
  "rby1-lerobot_dataset": "LeRobot compatible dataset for RB-Y1",
  GraspGen_inha:
    "GraspGen integration for Inha-United (grasp generation module)",
}

const snapshot = rawSnapshot as RepoSnapshot

export const FEATURED_REPO_NAMES: readonly string[] = [
  "rby1_LIBERO",
  "rby1-lerobot_dataset",
  "rby1-isaacsim-ros2",
  "rby1-mujoco-ros2",
  "GraspGen_inha",
  "RobotUI",
]

const snapshotByName = new Map<string, SnapshotRepo>(
  snapshot.repos.map((repo): [string, SnapshotRepo] => [repo.name, repo])
)

export const FEATURED_REPOS: readonly Repo[] = FEATURED_REPO_NAMES.flatMap(
  (name): Repo[] => {
    const repo = snapshotByName.get(name)
    if (!repo) return []

    const trimmed = repo.description.trim()
    const description =
      trimmed.length > 0
        ? trimmed
        : (PROFILE_README_DESCRIPTIONS[repo.name] ?? "")

    return [
      {
        name: repo.name,
        url: repo.url,
        description,
        fork: repo.fork,
        parent: repo.parent ?? null,
      },
    ]
  }
)
