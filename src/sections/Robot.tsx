import {
  ArrowUpRight,
  Compass,
  Cpu,
  GitBranch,
  Hand,
  Map as MapIcon,
  Users,
} from "lucide-react"

import GlareHover from "@/components/GlareHover"
import { SectionHeading } from "@/components/site/SectionHeading"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { APPROACH_ITEMS, ROBOT_MEDIA, ROBOT_SPECS } from "@/data/robot"
import { RBY1_URL } from "@/data/site"
import { assetUrl } from "@/lib/asset"
import { usePrefersReducedMotion } from "@/lib/media"

function ApproachIcon({ id }: { id: string }) {
  switch (id) {
    case "mission-control":
      return (
        <GitBranch className="size-5 shrink-0 text-primary" aria-hidden="true" />
      )
    case "hybrid-mapping":
      return (
        <MapIcon className="size-5 shrink-0 text-primary" aria-hidden="true" />
      )
    case "navigation-exploration":
      return (
        <Compass className="size-5 shrink-0 text-primary" aria-hidden="true" />
      )
    case "dual-arm-manipulation":
      return <Hand className="size-5 shrink-0 text-primary" aria-hidden="true" />
    case "hri":
      return (
        <Users className="size-5 shrink-0 text-primary" aria-hidden="true" />
      )
    default:
      return <Cpu className="size-5 shrink-0 text-primary" aria-hidden="true" />
  }
}

export function Robot() {
  const prefersReducedMotion = usePrefersReducedMotion()

  const hardwareImage = (
    <img
      src={assetUrl(ROBOT_MEDIA.hardwarePhoto)}
      alt={ROBOT_MEDIA.hardwareAlt}
      loading="lazy"
      width={1200}
      height={900}
      className="aspect-[4/3] w-full bg-white object-contain p-3 sm:p-4"
    />
  )

  return (
    <section id="robot" className="bg-surface-alt py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading>Robot &amp; Approach</SectionHeading>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <figure className="flex flex-col lg:col-span-6">
            {prefersReducedMotion ? (
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
                {hardwareImage}
              </div>
            ) : (
              <GlareHover
                mode="hover"
                width="100%"
                height="auto"
                background="#ffffff"
                borderRadius="1rem"
                borderColor="var(--border)"
                glareColor="#0078ff"
                glareOpacity={0.18}
                glareAngle={-35}
                glareSize={28}
                blendMode="normal"
                rimGlint
                className="w-full shadow-[0_6px_16px_rgba(0,0,0,0.08)]"
              >
                {hardwareImage}
              </GlareHover>
            )}

            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-sm">
              <span className="font-semibold text-foreground">
                {ROBOT_MEDIA.hardwareCaption}
              </span>
              <a
                href={RBY1_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0"
              >
                <span>Rainbow Robotics RB-Y1</span>
                <ArrowUpRight
                  className="size-4 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </figcaption>
          </figure>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_6px_16px_rgba(0,0,0,0.08)] sm:p-6 lg:col-span-6">
            <h3 className="mb-4 text-lg font-bold text-foreground sm:text-xl">
              Hardware Specifications
            </h3>
            <Table aria-label="RB-Y1 robot hardware specifications">
              <TableCaption className="sr-only">
                RB-Y1 robot hardware specifications
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead
                    scope="col"
                    className="w-36 text-xs font-semibold tracking-wide text-muted-foreground uppercase sm:w-44"
                  >
                    Component
                  </TableHead>
                  <TableHead
                    scope="col"
                    className="text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                  >
                    Specification
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ROBOT_SPECS.map((spec) => (
                  <TableRow key={spec.label}>
                    <TableCell className="py-3 align-top font-semibold whitespace-normal text-foreground">
                      {spec.label}
                    </TableCell>
                    <TableCell className="py-3 align-top whitespace-normal text-muted-foreground">
                      {spec.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-2">
          <h3 className="text-center text-xl font-bold tracking-[-0.015em] text-foreground sm:text-2xl">
            Our Approach
          </h3>

          <figure className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-[0_6px_16px_rgba(0,0,0,0.08)] sm:p-5">
            <img
              src={assetUrl(ROBOT_MEDIA.systemOverviewImage)}
              alt={ROBOT_MEDIA.systemOverviewAlt}
              loading="lazy"
              width={1600}
              height={1000}
              className="aspect-[16/10] w-full rounded-lg bg-white object-contain"
            />
            <figcaption className="mt-3 text-center text-xs text-muted-foreground sm:text-sm">
              System overview: multimodal inputs flow through the Mission
              Handler into Mapping &amp; Navigation, Manipulation, and
              Human–Robot Interaction modules.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {APPROACH_ITEMS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-border border-l-[3px] border-l-accent-brand bg-card p-6 text-left shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
              >
                <div className="mb-2.5 flex items-center gap-2.5">
                  <ApproachIcon id={item.id} />
                  <h3 className="text-base font-semibold text-foreground sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
