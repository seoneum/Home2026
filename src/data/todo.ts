import { LABS } from "./labs"
import { TEAM_ROLES } from "./people"
import { PUBLICATIONS } from "./publications"
import { TEAM_RESULTS } from "./results"

export function collectTodos(): string[] {
  const todos: string[] = []

  if (TEAM_ROLES.contact === null) {
    todos.push("연락 담당자(Contact person) 미지정 (src/data/people.ts)")
  }

  if (Object.values(LABS).some((lab) => lab.focus === null)) {
    todos.push("연구실별 역할(focus) 미입력 (src/data/labs.ts)")
  }

  if (!TEAM_RESULTS.some((result) => result.league === "domestic")) {
    todos.push("국내 대회 참가·순위 기록 없음 (src/data/results.ts)")
  }

  if (TEAM_RESULTS.some((result) => result.improvementsAfter === null)) {
    todos.push("2026 대회 이후 개선 내용 미입력 (src/data/results.ts)")
  }

  if (!PUBLICATIONS.some((pub) => pub.year === 2026)) {
    todos.push("2026년 논문 목록 없음 (src/data/publications.ts)")
  }

  todos.push("2기 멤버 영문 이름·학위·사진 확인 (src/data/people.ts)")
  todos.push("2026 단체 사진(팀원+로봇) 필요")

  return todos
}
