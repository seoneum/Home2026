import { ArrowUpRight, Globe, GraduationCap, Mail } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/site/BrandIcons"
import { SectionHeading } from "@/components/site/SectionHeading"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { LABS } from "@/data/labs"
import {
  MEMBER_ORDER,
  PEOPLE,
  PI_ORDER,
  TEAM_ROLES,
  type Person,
  type PersonLinkKey,
} from "@/data/people"
import { assetUrl } from "@/lib/asset"

const LINK_ORDER: readonly PersonLinkKey[] = [
  "github",
  "linkedin",
  "email",
  "scholar",
  "website",
]

const LINK_LABELS: Record<PersonLinkKey, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "Email",
  scholar: "Google Scholar",
  website: "Website",
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) return ""
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function PersonLinkIcon({ kind }: { kind: PersonLinkKey }) {
  switch (kind) {
    case "github":
      return <GitHubIcon className="size-4" />
    case "linkedin":
      return <LinkedInIcon className="size-4" />
    case "email":
      return <Mail className="size-4" aria-hidden="true" />
    case "scholar":
      return <GraduationCap className="size-4" aria-hidden="true" />
    case "website":
      return <Globe className="size-4" aria-hidden="true" />
  }
}

function PersonCard({ person }: { person: Person }) {
  const isLeader = person.id === TEAM_ROLES.leader
  const isContact =
    TEAM_ROLES.contact !== null && person.id === TEAM_ROLES.contact
  const hasRole = isLeader || isContact
  const lab = person.labId !== null ? LABS[person.labId] : null
  const subtitleParts = [
    ...(person.degree !== null ? [person.degree] : []),
    ...(isLeader ? ["Team Leader"] : []),
    ...(isContact ? ["Contact"] : []),
  ]
  const subtitle = subtitleParts.length > 0 ? subtitleParts.join(" · ") : null

  const linkEntries = LINK_ORDER.flatMap((key) => {
    const value = person.links[key]
    if (!value) return []
    const href = key === "email" ? `mailto:${value}` : value
    return [
      {
        key,
        href,
        external: key !== "email",
        tooltip: LINK_LABELS[key],
        ariaLabel:
          key === "email"
            ? `Email ${person.name}`
            : `${person.name} — ${LINK_LABELS[key]}`,
      },
    ]
  })

  return (
    <article className="flex flex-col items-center rounded-2xl bg-card px-3 py-5 text-center shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-5 sm:py-6">
      <Avatar className="mb-3 size-20 border-[3px] border-accent-brand/35 sm:size-24">
        {person.photo !== null && (
          <AvatarImage
            src={assetUrl(person.photo)}
            alt={person.name}
            loading="lazy"
          />
        )}
        <AvatarFallback className="bg-muted text-sm font-semibold text-primary">
          {getInitials(person.name)}
        </AvatarFallback>
      </Avatar>

      <h4 className="text-sm font-semibold text-foreground sm:text-base lg:text-lg">
        {person.name}
      </h4>

      {subtitle !== null && (
        <p
          className={
            hasRole
              ? "mt-1 text-xs font-semibold text-primary sm:text-sm"
              : "mt-1 text-xs text-muted-foreground sm:text-sm"
          }
        >
          {subtitle}
        </p>
      )}

      {lab !== null && (
        <a
          href={lab.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center gap-0.5 text-xs font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0 sm:py-0.5 sm:text-sm"
        >
          <span>{lab.name}</span>
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      )}

      {lab !== null && lab.focus !== null && (
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {lab.focus}
        </p>
      )}

      {linkEntries.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center justify-center gap-0.5 pt-3">
          {linkEntries.map((entry) => (
            <Tooltip key={entry.key}>
              <TooltipTrigger asChild>
                <a
                  href={entry.href}
                  target={entry.external ? "_blank" : undefined}
                  rel={entry.external ? "noopener noreferrer" : undefined}
                  aria-label={entry.ariaLabel}
                  className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <PersonLinkIcon kind={entry.key} />
                </a>
              </TooltipTrigger>
              <TooltipContent>{entry.tooltip}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      )}
    </article>
  )
}

export function People() {
  const pis = PI_ORDER.map((id) => PEOPLE[id]).filter(
    (person): person is Person => person !== undefined
  )
  const members = MEMBER_ORDER.map((id) => PEOPLE[id]).filter(
    (person): person is Person => person !== undefined
  )

  return (
    <section id="people" className="bg-surface-alt py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading>People</SectionHeading>

        <div className="flex flex-col gap-5">
          <h3 className="text-center text-xl font-bold text-foreground sm:text-2xl">
            Principal Investigator
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {pis.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-center text-xl font-bold text-foreground sm:text-2xl">
            Team Member
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {members.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
