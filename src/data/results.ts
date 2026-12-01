export interface TeamResult {
  event: string
  year: number
  location: string
  dates: string
  league: "international" | "domestic"
  place: number | null
  sourceUrl: string
  improvementsAfter: string | null
}

export const TEAM_RESULTS: TeamResult[] = [
  {
    event: "RoboCup@Home 2026",
    year: 2026,
    location: "Incheon, South Korea",
    dates: "30 June – 5 July 2026",
    league: "international",
    place: 4,
    sourceUrl:
      "https://johaq.github.io/robocup-home-redesign/competition?id=rc2026",
    improvementsAfter: null,
  },
]
