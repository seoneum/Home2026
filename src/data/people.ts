import type { LabId } from "./labs"

export type PersonId = string

export type Degree =
  | "Professor"
  | "PhD Student"
  | "MS Student"
  | "Undergraduate"

export type PersonLinkKey =
  | "github"
  | "linkedin"
  | "scholar"
  | "email"
  | "website"

export interface Person {
  id: PersonId
  name: string
  degree: Degree | null
  photo: string | null
  labId: LabId | null
  links: Partial<Record<PersonLinkKey, string>>
}

export const PEOPLE: Record<PersonId, Person> = {
  "inwook-shim": {
    id: "inwook-shim",
    name: "Inwook Shim",
    degree: "Professor",
    photo:
      "https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=uN8XRMQAAAAJ&citpid=3",
    labId: "rcv",
    links: {
      github: "https://github.com/inugi00",
      email: "iwshim@inha.ac.kr",
      scholar: "https://scholar.google.com/citations?user=uN8XRMQAAAAJ&hl=en",
      website: "https://rcv-inha.notion.site/webhome",
    },
  },
  "younggun-cho": {
    id: "younggun-cho",
    name: "Younggun Cho",
    degree: "Professor",
    photo:
      "https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=W5MOKWIAAAAJ&citpid=2",
    labId: "sparo",
    links: {
      github: "https://github.com/sparo-lab",
      email: "yg.cho@inha.ac.kr",
      scholar: "https://scholar.google.com/citations?user=W5MOKWIAAAAJ&hl=en",
      website: "https://sparolab.github.io",
    },
  },
  "junwoo-jang": {
    id: "junwoo-jang",
    name: "Junwoo Jang",
    degree: "Professor",
    photo:
      "https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=1lbPybMAAAAJ&citpid=3",
    labId: "artemis",
    links: {
      github: "https://github.com/Artemis-inha",
      email: "junwoo@inha.ac.kr",
      scholar: "https://scholar.google.com/citations?user=1lbPybMAAAAJ&hl=en",
      website: "https://artemis-inha.github.io/",
    },
  },
  "woojin-ahn": {
    id: "woojin-ahn",
    name: "Woojin Ahn",
    degree: "Professor",
    photo:
      "https://media.licdn.com/dms/image/v2/D5603AQGrAIBlHg5KCQ/profile-displayphoto-shrink_200_200/B56ZV7n8KJGUAY-/0/1741535822803?e=2147483647&v=beta&t=K1kG55kvd55i8zy0tO0tqMIQgItrRwUywE8A7AIqLvI",
    labId: "rils",
    links: {
      github: "https://github.com/wjahn",
      email: "wjahn@inha.ac.kr",
      scholar: "https://scholar.google.com/citations?user=4Q-TY8YAAAAJ&hl=en",
      website: "https://wjahn.github.io/rils/",
    },
  },
  "minho-lee-a": {
    id: "minho-lee-a",
    name: "Minho Lee",
    degree: null,
    photo: "img/lmh.webp",
    labId: null,
    links: {
      github: "https://github.com/minho0",
      linkedin: "https://linkedin.com/in/minho-lee-144ba6379/",
      email: "mhlee00@inha.edu",
    },
  },
  "dongjin-cho": {
    id: "dongjin-cho",
    name: "Dongjin Cho",
    degree: "MS Student",
    photo:
      "https://sparolab.github.io/img/people/master/%EC%A1%B0%EB%8F%99%EC%A7%84_%EC%A6%9D%EB%AA%85%EC%82%AC%EC%A7%84.jpg",
    labId: null,
    links: {
      github: "https://github.com/dongjineee",
      linkedin: "https://linkedin.com/in/dongineee",
      email: "d22g66@inha.edu",
      scholar: "https://scholar.google.com/citations?hl=en&user=dE64iRYAAAAJ",
    },
  },
  "minho-lee-b": {
    id: "minho-lee-b",
    name: "Minho Lee",
    degree: "MS Student",
    photo:
      "https://sparolab.github.io/img/people/master/%EC%9D%B4%EB%AF%BC%ED%98%B8_%EC%A6%9D%EB%AA%85%EC%82%AC%EC%A7%84.jpg",
    labId: null,
    links: {
      github: "https://github.com/iminolee",
      linkedin: "https://linkedin.com/in/iminolee",
      email: "mino@inha.edu",
      scholar: "https://scholar.google.com/citations?user=96AEAd0AAAAJ&hl=en",
      website: "https://roboxiv.com/",
    },
  },
  "jungtae-kim": {
    id: "jungtae-kim",
    name: "Jungtae Kim",
    degree: "Undergraduate",
    photo: "img/kjt.jpg",
    labId: null,
    links: {
      github: "https://github.com/JungtaeKim02",
      email: "buttontg@naver.com",
    },
  },
  "sanghyun-lee": {
    id: "sanghyun-lee",
    name: "Sanghyun Lee",
    degree: "Undergraduate",
    photo: "img/lsh.jpg",
    labId: null,
    links: {
      github: "https://github.com/sanghyun819",
      email: "12202900@inha.edu",
    },
  },
  "gunwoo-park": {
    id: "gunwoo-park",
    name: "Gunwoo Park",
    degree: "Undergraduate",
    photo: "img/pgw.jpg",
    labId: null,
    links: {
      github: "https://github.com/PGW63",
      email: "adgjl06@inha.edu",
    },
  },
  "wonhyuk-jung": {
    id: "wonhyuk-jung",
    name: "Wonhyuk Jung",
    degree: "Undergraduate",
    photo: "img/jwk.jpg",
    labId: null,
    links: {
      github: "https://github.com/RB3159",
      email: "rebullu3159@inha.edu",
    },
  },
  "jihyun-han": {
    id: "jihyun-han",
    name: "Jihyun Han",
    degree: "Undergraduate",
    photo: "img/hjh.jpg",
    labId: null,
    links: {
      github: "https://github.com/han-jihyun",
      email: "jhjhjh0122@inha.edu",
    },
  },
  "seoneum-kim": {
    id: "seoneum-kim",
    name: "Seon Uem Kim",
    degree: null,
    photo: null,
    labId: null,
    links: {
      github: "https://github.com/seoneum",
    },
  },
  "sohee-kim": {
    id: "sohee-kim",
    name: "Sohee Kim",
    degree: null,
    photo: null,
    labId: null,
    links: {
      github: "https://github.com/kimsh039",
    },
  },
  "doyeon-lee": {
    id: "doyeon-lee",
    name: "Doyeon Lee",
    degree: null,
    photo: null,
    labId: null,
    links: {
      github: "https://github.com/idoyeon156-cloud",
    },
  },
  "changhyun-son": {
    id: "changhyun-son",
    name: "Changhyun Son",
    degree: null,
    photo: null,
    labId: null,
    links: {
      github: "https://github.com/Patrick-SCH03",
    },
  },
  tahira: {
    id: "tahira",
    name: "Tahira",
    degree: null,
    photo: null,
    labId: null,
    links: {
      github: "https://github.com/Taqi14-d",
    },
  },
}

export const PI_ORDER: PersonId[] = [
  "inwook-shim",
  "younggun-cho",
  "junwoo-jang",
  "woojin-ahn",
]

export const MEMBER_ORDER: PersonId[] = [
  "minho-lee-a",
  "dongjin-cho",
  "minho-lee-b",
  "jungtae-kim",
  "sanghyun-lee",
  "gunwoo-park",
  "wonhyuk-jung",
  "jihyun-han",
  "seoneum-kim",
  "sohee-kim",
  "doyeon-lee",
  "changhyun-son",
  "tahira",
]

export const TEAM_ROLES: { leader: PersonId; contact: PersonId | null } = {
  leader: "minho-lee-a",
  contact: null,
}
