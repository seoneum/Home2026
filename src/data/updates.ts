import { SITE } from "./site"

export interface UpdateItem {
  date: string
  title: string
  detail: string | null
  href: string | null
  external?: boolean
}

export const UPDATES: readonly UpdateItem[] = [
  {
    date: "2026-07",
    title: "RoboCup@Home 2026 Incheon — 4th of 24, Finals",
    detail: null,
    href: "#results",
  },
  {
    date: "2026-02",
    title: "Team Description Paper 2026 published",
    detail: null,
    href: SITE.tdpPath,
    external: true,
  },
  {
    date: "2025-11",
    title: "Team website launched",
    detail: null,
    href: null,
  },
]
