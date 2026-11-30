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
import { SITE } from "@/data/site"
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
  const lab = person.labId !== null ? LABS[person.labId] : null
  const subtitle = isLeader
    ? person.degree !== null
      ? `${person.degree} · Team Leader`
      : "Team Leader"
    : person.degree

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
            isLeader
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
  const leader = PEOPLE[TEAM_ROLES.leader]
  const contactPerson: Person | null =
    TEAM_ROLES.contact !== null ? (PEOPLE[TEAM_ROLES.contact] ?? null) : null

  return (
    <section id="people" className="bg-surface-alt py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading>People</SectionHeading>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_6px_16px_rgba(0,0,0,0.08)] sm:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            <div className="md:pr-6">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Principal Investigators
              </h3>
              <ul className="mt-3 flex flex-col gap-1">
                {pis.map((pi) => {
                  const lab = pi.labId !== null ? LABS[pi.labId] : null
                  return (
                    <li
                      key={pi.id}
                      className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-sm"
                    >
                      <span className="font-medium text-foreground">
                        {pi.name}
                      </span>
                      {lab !== null && (
                        <a
                          href={lab.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-0.5 text-xs font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-0 md:py-0.5"
                        >
                          <span>{lab.name}</span>
                          <ArrowUpRight
                            className="size-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="border-t border-border pt-5 md:border-t-0 md:px-6 md:pt-0">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Team Leader
              </h3>
              {leader !== undefined && (
                <p className="mt-3 text-base font-semibold text-foreground">
                  {leader.name}
                </p>
              )}
            </div>

            <div className="border-t border-border pt-5 md:border-t-0 md:pt-0 md:pl-6">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Contact
              </h3>
              {contactPerson !== null ? (
                <div className="mt-3 flex flex-col gap-1 text-sm">
                  <p className="text-base font-semibold text-foreground">
                    {contactPerson.name}
                  </p>
                  {contactPerson.links.email !== undefined && (
                    <a
                      href={`mailto:${contactPerson.links.email}`}
                      className="inline-flex min-h-11 items-center gap-1.5 font-semibold break-all text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-0 md:py-0.5"
                    >
                      <Mail className="size-4 shrink-0" aria-hidden="true" />
                      <span>{contactPerson.links.email}</span>
                    </a>
                  )}
                </div>
              ) : (
                <div className="mt-3 text-sm">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold break-all text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-0 md:py-0.5"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <span>{SITE.email}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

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
