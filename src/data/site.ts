export interface SiteConfig {
  name: string
  tagline: string
  email: string
  address: string
  tdpPath: string
  github: string
  youtube: string
  youtubeVideoId: "99DyjNcgdy8"
  robocupAtHome: string
}

export const SITE: SiteConfig = {
  name: "Inha-United@Home",
  tagline:
    "RoboCup@Home team from Inha University · 4th place at RoboCup@Home 2026",
  email: "inharobocuphome@gmail.com",
  address: "Inha University, 100 Inha-ro, Michuhol-gu, Incheon, South Korea",
  tdpPath: "Inha_United_Team_Description_Paper.pdf",
  github: "https://github.com/inha-united-athome",
  youtube: "https://www.youtube.com/@Inha-United_Home",
  youtubeVideoId: "99DyjNcgdy8",
  robocupAtHome: "https://athome.robocup.org/",
}

export interface NavItem {
  label: string
  id: string
}

export const NAV: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Robot", id: "robot" },
  { label: "Results", id: "results" },
  { label: "People", id: "people" },
  { label: "Publication", id: "publication" },
  { label: "Media", id: "media" },
  { label: "Contact", id: "contact" },
]

export const GITHUB_REPOS_URL =
  "https://github.com/orgs/inha-united-athome/repositories"

export const RBY1_URL = "https://rainbow-robotics.com/en/products/rb-y1/"
