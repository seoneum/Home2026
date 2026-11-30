import rawSnapshot from "./repos.snapshot.json"

export type RepoCategory =
  | "Simulation & Learning"
  | "Datasets"
  | "Manipulation"
  | "Navigation"
  | "Perception"
  | "HRI"
  | "Tools"

export const REPO_CATEGORIES: readonly RepoCategory[] = [
  "Simulation & Learning",
  "Datasets",
  "Manipulation",
  "Navigation",
  "Perception",
  "HRI",
  "Tools",
]

export const REPO_CATALOG: Record<string, RepoCategory> = {
  "rby1-isaacsim-ros2": "Simulation & Learning",
  "rby1-mujoco-ros2": "Simulation & Learning",
  rby1_LIBERO: "Simulation & Learning",
  "rby1-lerobot_dataset": "Datasets",
  "inha-rby1-dataset": "Datasets",
  "rby1-vr-teleop-data": "Datasets",
  GraspGen_inha: "Manipulation",
  anyplace: "Manipulation",
  rby1_inha_nav2: "Navigation",
  close_approach: "Navigation",
  FoundationPoseROS2: "Perception",
  inha_perception: "Perception",
  get_seg_3d_coord: "Perception",
  "concept-graphs": "Perception",
  "Posture-Gesture-Recognition": "Perception",
  iris: "Perception",
  inha_audio: "HRI",
  inha_face: "HRI",
  inha_hri: "HRI",
  easy_handeye2: "Tools",
  RobotUI: "Tools",
}

export type Activity = "active" | "maintained" | "inactive"

export function activityOf(pushedAt: string, asOf: Date): Activity {
  const pushedMs = Date.parse(pushedAt)
  if (Number.isNaN(pushedMs)) {
    return "inactive"
  }
  const days = (asOf.getTime() - pushedMs) / (1000 * 60 * 60 * 24)
  if (days <= 90) {
    return "active"
  }
  if (days <= 365) {
    return "maintained"
  }
  return "inactive"
}

export interface Repo {
  name: string
  url: string
  description: string
  category: RepoCategory
  fork: boolean
  parent: string | null
  archived: boolean
  pushedAt: string
  stars: number
  hasInstall: boolean
  hasUsage: boolean
}

interface SnapshotRepo {
  name: string
  url: string
  description: string
  fork: boolean
  archived: boolean
  pushedAt: string
  stars: number
  parent?: string
  readmeLines: number
  hasInstall: boolean
  hasUsage: boolean
}

interface RepoSnapshot {
  snapshotDate: string
  org: string
  repos: SnapshotRepo[]
}

const PROFILE_README_DESCRIPTIONS: Record<string, string> = {
  rby1_LIBERO: "LIBERO benchmark integration for RB-Y1",
  "rby1-lerobot_dataset": "LeRobot compatible dataset for RB-Y1",
  GraspGen_inha:
    "GraspGen integration for Inha-United (grasp generation module)",
  rby1_inha_nav2: "Navigation stack for RB-Y1",
  inha_perception: "Perception modules for inha-united",
  inha_audio: "Audio processing and speech recognition",
  inha_face: "Face recognition and processing",
}

const snapshot = rawSnapshot as RepoSnapshot

export const SNAPSHOT_DATE: string = snapshot.snapshotDate

export const FEATURED_REPO_NAMES: readonly string[] = [
  "rby1_LIBERO",
  "rby1-lerobot_dataset",
  "rby1-isaacsim-ros2",
  "rby1-mujoco-ros2",
  "GraspGen_inha",
  "RobotUI",
]

export function reposFromSnapshot(): Repo[] {
  return snapshot.repos
    .filter((repo) => repo.readmeLines >= 20 && repo.name in REPO_CATALOG)
    .map((repo) => {
      const trimmed = repo.description.trim()
      const description =
        trimmed.length > 0
          ? trimmed
          : (PROFILE_README_DESCRIPTIONS[repo.name] ?? "")

      return {
        name: repo.name,
        url: repo.url,
        description,
        category: REPO_CATALOG[repo.name],
        fork: repo.fork,
        parent: repo.parent ?? null,
        archived: repo.archived,
        pushedAt: repo.pushedAt,
        stars: repo.stars,
        hasInstall: repo.hasInstall,
        hasUsage: repo.hasUsage,
      }
    })
}
