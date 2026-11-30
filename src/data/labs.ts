import type { PersonId } from "./people"

export type LabId = "sparo" | "rcv" | "artemis" | "rils"

export interface Lab {
  id: LabId
  name: string
  website: string
  logo: string
  piId: PersonId
  focus: string | null
}

export const LABS: Record<LabId, Lab> = {
  sparo: {
    id: "sparo",
    name: "SPARO Lab",
    website: "https://sparolab.github.io",
    logo: "img/sparo.png",
    piId: "younggun-cho",
    focus: null,
  },
  rcv: {
    id: "rcv",
    name: "RCV Lab",
    website: "https://rcv-inha.notion.site/webhome",
    logo: "img/RCVLAB.png",
    piId: "inwook-shim",
    focus: null,
  },
  artemis: {
    id: "artemis",
    name: "ARTEMIS Lab",
    website: "https://artemis-inha.github.io/",
    logo: "https://artemis-inha.github.io/assets/images/logo.jpg",
    piId: "junwoo-jang",
    focus: null,
  },
  rils: {
    id: "rils",
    name: "RILS Lab",
    website: "https://wjahn.github.io/rils/",
    logo: "https://rils.inha.ac.kr/assets/images/logo_inha.png",
    piId: "woojin-ahn",
    focus: null,
  },
}

export const LAB_ORDER: LabId[] = ["sparo", "rcv", "artemis", "rils"]
