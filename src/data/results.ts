export interface TestScore {
  test: string
  raw: number
}

export interface TeamResult {
  event: string
  year: number
  location: string
  dates: string
  league: "international" | "domestic"
  place: number | null
  of: number | null
  finals: boolean
  scores: TestScore[]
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
    of: 24,
    finals: true,
    scores: [
      { test: "Doing Laundry", raw: 319 },
      { test: "GPSR", raw: 760 },
      { test: "HRI Challenge", raw: 940 },
      { test: "Pick and Place", raw: 75 },
      { test: "Restaurant", raw: 880 },
      { test: "Finals", raw: 628 },
      { test: "Poster", raw: 32.4 },
    ],
    sourceUrl:
      "https://johaq.github.io/robocup-home-redesign/competition?id=rc2026",
    improvementsAfter: null,
  },
]

export interface LabAward {
  event: string
  result: string
}

export const MEMBER_LAB_AWARDS: LabAward[] = [
  {
    event: "DARPA Robotics Challenge Finals 2015",
    result: "1st Place",
  },
  {
    event: "Virtual RobotX Challenge 2019",
    result: "1st Place",
  },
  {
    event: "ICRA 2024 Workshop on Construction Robots",
    result: "Best Research Award",
  },
]
