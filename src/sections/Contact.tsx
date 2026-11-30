import { Mail, MapPin } from "lucide-react"

import { SectionHeading } from "@/components/site/SectionHeading"
import { LAB_ORDER, LABS, type LabId } from "@/data/labs"
import { SITE } from "@/data/site"
import { assetUrl } from "@/lib/asset"
import { cn } from "@/lib/utils"

const LOGO_HEIGHT_CLASS: Record<LabId, string> = {
  sparo: "max-h-16 sm:max-h-20",
  rcv: "max-h-20 sm:max-h-24",
  artemis: "max-h-20 sm:max-h-24",
  rils: "max-h-24 sm:max-h-28",
}

export function Contact() {
  return (
    <footer
      id="contact"
      className="py-20 md:py-24"
      style={{ background: "var(--bg-gradient-contact)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        <SectionHeading className="mb-8">Contact</SectionHeading>

        <div className="flex flex-col items-center gap-2 text-base leading-relaxed sm:text-lg">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Mail
              className="size-5 shrink-0 text-accent-brand"
              aria-hidden="true"
            />
            <span>{SITE.email}</span>
          </a>

          <p className="inline-flex items-center justify-center gap-2 text-foreground">
            <MapPin
              className="size-5 shrink-0 text-accent-brand"
              aria-hidden="true"
            />
            <span>{SITE.address}</span>
          </p>
        </div>

        <div className="mt-14 grid w-full max-w-4xl grid-cols-2 items-end gap-x-6 gap-y-10 sm:flex sm:flex-wrap sm:items-end sm:justify-center sm:gap-12">
          {LAB_ORDER.map((labId) => {
            const lab = LABS[labId]
            return (
              <a
                key={lab.id}
                href={lab.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-end rounded-lg p-2 text-foreground transition-transform duration-200 hover:-translate-y-1 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex h-20 items-center justify-center sm:h-28">
                  <img
                    src={assetUrl(lab.logo)}
                    alt={lab.name}
                    loading="lazy"
                    className={cn(
                      "w-auto max-w-[150px] object-contain opacity-90 transition-[opacity,transform] duration-200 group-hover:scale-105 group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-none sm:max-w-[180px]",
                      LOGO_HEIGHT_CLASS[lab.id]
                    )}
                  />
                </div>
                <span className="mt-3 text-sm font-semibold text-muted-foreground transition-colors duration-150 group-hover:text-primary sm:text-base">
                  {lab.name}
                </span>
              </a>
            )
          })}
        </div>

        <div className="mt-14 flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
          <p>
            About{" "}
            <a
              href={SITE.robocupAtHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline transition-colors duration-150 hover:text-primary focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0"
            >
              RoboCup@Home
            </a>
          </p>
          <p>License: see each repository</p>
          <p className="tabular-nums">Last updated {SITE.lastUpdated}</p>
        </div>
      </div>
    </footer>
  )
}
